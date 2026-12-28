// The hand data now comes straight from the webcam (camera.js) instead of
// the course's separate sender page, so it works on its own on the website.
import { startCamera } from './camera.js';

const settings = Object.freeze({
  updateRateMs: 100, // How quickly to call update()
  readoutEl: /** @type HTMLElement */(document.querySelector(`#readout`)),
  thingEl: /** @type HTMLElement */(document.querySelector(`#thing`))
});

// =====================================================================
// TUNING VALUES
// =====================================================================

// ---------- C detection thresholds ----------
const C_BEND_MIN = 110;     // average finger bend: below this = too curled (fist)
const C_BEND_MAX = 158;     // above this = too straight (open hand)
const Ci_GAP_MIN = 0.2;     // thumb tip to index tip, relative to palm size
const Ci_GAP_MAX = 0.95;
const Cm_GAP_MIN = 0.2;     // thumb tip to middle tip
const Cm_GAP_MAX = 0.95;
const C_SPREAD_MAX = 0.28;  // fingertips bunched: open ≈ 0.34, C ≈ 0.20-0.22

// ---------- Smoothing / stability (these affect Cgrip and pose) ----------
const SMOOTH = 0.4;         // 0..1 per update tick, higher = faster but less smooth
const HYST_BEND = 5;        // extra room once already in a C
const HYST_GAP = 0.05;
const HYST_SPREAD = 0.03;
const LOST_MS = 500;        // no data for this long = hand gone

// Palm normal direction. Default is for an unmirrored LEFT hand.
// If a palm-to-camera C shows a NEGATIVE sFacing, change this to 1.
const NORMAL_SIGN = -1;

// ---------- Pose switching (enter / exit values differ so poses don't flicker) ----------
const PALM_ENTER = 0.6;     // sFacing above this = palm to camera
const PALM_EXIT = 0.45;
const FCAM_ENTER = -0.03;   // sDepth below this = fingers toward camera
const FCAM_EXIT = -0.02;

// ---------- Cube ----------
// How quickly the cube catches up with the hand (ms). Lower = snappier, higher = smoother.
const FOLLOW_MS = 80;

// Axis flips applied to the hand's rotation to get the cube's rotation.
// If one motion feels backwards, flip the axis that reverses it:
//   x reverses roll + yaw,  y reverses roll + pitch,  z reverses yaw + pitch
const FLIP = { x: false, y: true, z: true };

// ---------- Drawing ----------
const LINE_WIDTH = 4;
const LINE_COLOUR = `hsl(100, 30%, 12%)`;

// ---------- On-screen panel: only these state fields are shown ----------
// Comment lines in/out freely. Any state name works, raw or smoothed.
const SHOW = [
  `Cgrip`,
  `pose`,
  `sBend`,
  `sGapI`,
  `sGapM`,
  `sSpread`,
  `sDepth`,
  //`sRoll`,
  //`sPitch`,
  //`sYaw`,
  //`sFacing`,
];

/**
 * @typedef {Readonly<{
 *  palm:number,
 *  gapIndex:number,
 *  gapMiddle:number,
 *  tipSpread:number,
 *  bendPip:number,
 *  bendMcp:number,
 *  kx:number,
 *  kz:number,
 *  depthDiff:number,
 *  roll:number,
 *  pitch:number,
 *  yaw:number,
 *  facing:number,
 *  quat:number[],
 *  sBend:number,
 *  sGapI:number,
 *  sGapM:number,
 *  sSpread:number,
 *  sDepth:number,
 *  sRoll:number,
 *  sPitch:number,
 *  sYaw:number,
 *  sFacing:number,
 *  lastSeen:number,
 *  Cgrip:boolean,
 *  pose:string
 * }>} State
 */

/** @type State */
let state = {
  palm: 0,
  gapIndex: 0,
  gapMiddle: 0,
  tipSpread: 0,
  bendPip: 0,
  bendMcp: 0,
  kx: 0,
  kz: 0,
  depthDiff: 0,
  roll: 0,
  pitch: 0,
  yaw: 0,
  facing: 0,
  quat: [0, 0, 0, 1],   // raw hand rotation as a quaternion [x, y, z, w]
  sBend: 0,
  sGapI: 0,
  sGapM: 0,
  sSpread: 0,
  sDepth: 0,
  sRoll: 0,
  sPitch: 0,
  sYaw: 0,
  sFacing: 0,
  lastSeen: 0,
  Cgrip: false,
  pose: `off`
};

// ---------- Maths helpers ----------
const DEG = 180 / Math.PI;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length;
const lerp = (a, b, t) => a + (b - a) * t;

/** Wrap an angle difference into -180..180 */
const wrap = (d) => ((d + 540) % 360) - 180;
/** Lerp between angles the short way round */
const lerpAngle = (a, b, t) => a + wrap(b - a) * t;

const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const dot3 = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a, b) => ({
  x: a.y * b.z - a.z * b.y,
  y: a.z * b.x - a.x * b.z,
  z: a.x * b.y - a.y * b.x
});
const norm = (v) => {
  const l = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / l, y: v.y / l, z: v.z / l };
};

/** Distance between two points (x, y, z) */
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

/** Angle in degrees at point b, formed by a-b-c. 180 = straight. */
const angle = (a, b, c) => {
  const v1 = sub(a, b);
  const v2 = sub(c, b);
  const mags = Math.hypot(v1.x, v1.y, v1.z) * Math.hypot(v2.x, v2.y, v2.z);
  if (mags === 0) return 0;
  return Math.acos(clamp(dot3(v1, v2) / mags, -1, 1)) * DEG;
};

// ---------- Rotation helpers (3x3 matrix as [[row0],[row1],[row2]], quaternion as [x,y,z,w]) ----------

/** Rotation matrix -> quaternion */
const quatFromMat = (m) => {
  const t = m[0][0] + m[1][1] + m[2][2];
  let x, y, z, w;
  if (t > 0) {
    const s = Math.sqrt(t + 1) * 2;
    w = 0.25 * s;
    x = (m[2][1] - m[1][2]) / s;
    y = (m[0][2] - m[2][0]) / s;
    z = (m[1][0] - m[0][1]) / s;
  } else if (m[0][0] > m[1][1] && m[0][0] > m[2][2]) {
    const s = Math.sqrt(1 + m[0][0] - m[1][1] - m[2][2]) * 2;
    w = (m[2][1] - m[1][2]) / s;
    x = 0.25 * s;
    y = (m[0][1] + m[1][0]) / s;
    z = (m[0][2] + m[2][0]) / s;
  } else if (m[1][1] > m[2][2]) {
    const s = Math.sqrt(1 + m[1][1] - m[0][0] - m[2][2]) * 2;
    w = (m[0][2] - m[2][0]) / s;
    x = (m[0][1] + m[1][0]) / s;
    y = 0.25 * s;
    z = (m[1][2] + m[2][1]) / s;
  } else {
    const s = Math.sqrt(1 + m[2][2] - m[0][0] - m[1][1]) * 2;
    w = (m[1][0] - m[0][1]) / s;
    x = (m[0][2] + m[2][0]) / s;
    y = (m[1][2] + m[2][1]) / s;
    z = 0.25 * s;
  }
  const l = Math.hypot(x, y, z, w) || 1;
  return [x / l, y / l, z / l, w / l];
};

/** Quaternion -> rotation matrix */
const matFromQuat = ([x, y, z, w]) => [
  [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
  [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
  [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]
];

/** Spherical interpolation between quaternions (takes the short way round) */
const slerp = (a, b, t) => {
  let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  const bb = d < 0 ? b.map(v => -v) : b;
  d = Math.abs(d);
  let ka, kb;
  if (d > 0.9995) {
    ka = 1 - t;
    kb = t;
  } else {
    const theta = Math.acos(d);
    const sinT = Math.sin(theta);
    ka = Math.sin((1 - t) * theta) / sinT;
    kb = Math.sin(t * theta) / sinT;
  }
  const q = a.map((v, i) => v * ka + bb[i] * kb);
  const l = Math.hypot(...q) || 1;
  return q.map(v => v / l);
};

/**
 * Shows only the fields listed in SHOW
 */
const show = () => {
  settings.readoutEl.textContent = SHOW
    .map(k => `${k.padEnd(8)} ${typeof state[k] === `number` ? state[k].toFixed(2) : state[k]}`)
    .join(`\n`);
};

/**
 * Runs periodically: smooths raw values, decides Cgrip and pose
 */
const update = () => {
  const s = state;

  // Hand lost: clear everything instead of holding stale values
  if (Date.now() - s.lastSeen > LOST_MS) {
    if (s.Cgrip || s.sBend !== 0) {
      saveState({ Cgrip: false, pose: `off`, sBend: 0, sGapI: 0, sGapM: 0, sSpread: 0, sDepth: 0 });
    }
    show();
    return;
  }

  // Smooth the measures (snap on the first frame)
  const first = s.sBend === 0;
  const sBend = first ? s.bendPip : lerp(s.sBend, s.bendPip, SMOOTH);
  const sGapI = first ? s.gapIndex : lerp(s.sGapI, s.gapIndex, SMOOTH);
  const sGapM = first ? s.gapMiddle : lerp(s.sGapM, s.gapMiddle, SMOOTH);
  const sSpread = first ? s.tipSpread : lerp(s.sSpread, s.tipSpread, SMOOTH);
  const sDepth = first ? s.depthDiff : lerp(s.sDepth, s.depthDiff, SMOOTH);

  // Orientation readouts (angles use the wrap-aware lerp)
  const sRoll = first ? s.roll : lerpAngle(s.sRoll, s.roll, SMOOTH);
  const sPitch = first ? s.pitch : lerpAngle(s.sPitch, s.pitch, SMOOTH);
  const sYaw = first ? s.yaw : lerpAngle(s.sYaw, s.yaw, SMOOTH);
  const sFacing = first ? s.facing : lerp(s.sFacing, s.facing, SMOOTH);

  // Hysteresis: once in a C, the limits widen slightly
  const hb = s.Cgrip ? HYST_BEND : 0;
  const hg = s.Cgrip ? HYST_GAP : 0;
  const hs = s.Cgrip ? HYST_SPREAD : 0;

  const Cgrip =
    sBend > C_BEND_MIN - hb && sBend < C_BEND_MAX + hb &&
    sGapI > Ci_GAP_MIN - hg && sGapI < Ci_GAP_MAX + hg &&
    sGapM > Cm_GAP_MIN - hg && sGapM < Cm_GAP_MAX + hg &&
    sSpread < C_SPREAD_MAX + hs;

  // Which C pose? Only while Cgrip is on
  let pose = `off`;
  if (Cgrip) {
    if (sFacing > (s.pose === `palmCam` ? PALM_EXIT : PALM_ENTER)) pose = `palmCam`;
    else if (sDepth < (s.pose === `fingersCam` ? FCAM_EXIT : FCAM_ENTER)) pose = `fingersCam`;
    else pose = `side`;
  }

  saveState({ sBend, sGapI, sGapM, sSpread, sDepth, sRoll, sPitch, sYaw, sFacing, Cgrip, pose });
  show();
};

// The rotation the cube is currently showing. It stays put while Cgrip is off.
const held = { q: [0, 0, 0, 1], lastT: 0 };

/**
 * Uses state: turns the cube. Runs every animation frame.
 * @param {number} now timestamp from requestAnimationFrame
 */
function use(now) {
  const { thingEl } = settings;
  if (!thingEl) return;

  const dt = held.lastT ? now - held.lastT : 16;
  held.lastT = now;

  const { pose, quat } = state;

  // Cgrip is the on/off switch: only follow the hand while in a C pose.
  // Time-based easing, so it feels the same at any frame rate.
  if (pose !== `off`) {
    held.q = slerp(held.q, quat, 1 - Math.exp(-dt / FOLLOW_MS));
  }

  // CSS matrix3d is column-major
  const m = matFromQuat(held.q);
  thingEl.style.transform =
    `matrix3d(${m[0][0]},${m[1][0]},${m[2][0]},0,` +
    `${m[0][1]},${m[1][1]},${m[2][1]},0,` +
    `${m[0][2]},${m[1][2]},${m[2][2]},0,` +
    `0,0,0,1)`;
  thingEl.dataset.pose = pose;
}

/**
 * Called with data from MediaPipe: raw measurements only
 * @param {import('./camera.js').HandResult} hands 
 */
const updateFromHands = (hands) => {
  if (!hands || hands.landmarks.length === 0) {
    return;
  }

  // World landmarks only: metric 3D, so all measures share one coordinate space
  const w = hands.worldLandmarks?.[0];
  if (!w) {
    console.warn(`No worldLandmarks in data`);
    return;
  }

  const palm = dist(w[0], w[9]);

  // Thumb tip to index and middle tips
  const gapIndex = dist(w[4], w[8]) / palm;
  const gapMiddle = dist(w[4], w[12]) / palm;

  // Fingertips together?
  const tips = [w[8], w[12], w[16], w[20]];
  const centre = {
    x: mean(tips.map(p => p.x)),
    y: mean(tips.map(p => p.y)),
    z: mean(tips.map(p => p.z))
  };
  const tipSpread = mean(tips.map(p => dist(p, centre))) / palm;

  // Finger angles
  const knuckles = [5, 9, 13, 17];
  const bendPip = mean(knuckles.map(m => angle(w[m], w[m + 1], w[m + 2])));
  const bendMcp = mean(knuckles.map(m => angle(w[0], w[m], w[m + 1])));

  // Knuckle vector 5 -> 17 (kept for reference)
  const kv = norm(sub(w[17], w[5]));

  // Fingertips vs wrist/thumb base (smaller z = closer to camera)
  const depthDiff = mean(tips.map(p => p.z)) - mean([w[0].z, w[1].z]);

  // --- Orientation ---
  // Up vector: wrist -> middle knuckle
  const up = norm(sub(w[9], w[0]));
  const roll = Math.atan2(up.x, -up.y) * DEG;          // 0 = fingers up, + = lean to image right
  const pitch = Math.asin(clamp(-up.z, -1, 1)) * DEG;  // + = fingers toward camera

  // Palm normal: points out of the palm (sign set by NORMAL_SIGN)
  const pn = norm(cross(sub(w[5], w[0]), sub(w[17], w[0])));
  const nx = pn.x * NORMAL_SIGN;
  const nz = pn.z * NORMAL_SIGN;
  const facing = -nz;                                  // +1 palm to camera, -1 back to camera
  const yaw = Math.atan2(nx, -nz) * DEG;               // 0 = palm to camera, ±180 = back to camera

  // --- Full 3D rotation of the hand -> cube ---
  // Hand frame (in MediaPipe space): Z = out of the palm, Y = fingers (made square to Z), X = Y x Z
  const n = { x: pn.x * NORMAL_SIGN, y: pn.y * NORMAL_SIGN, z: pn.z * NORMAL_SIGN };
  const d = dot3(up, n);
  const yAxis = norm({ x: up.x - n.x * d, y: up.y - n.y * d, z: up.z - n.z * d });
  const xAxis = cross(yAxis, n);

  // Rest pose (palm to camera, fingers up) has X=(1,0,0), Y=(0,-1,0), Z=(0,0,-1),
  // so the rotation away from rest is the hand frame with the Y and Z columns negated.
  const rel = [
    [xAxis.x, -yAxis.x, -n.x],
    [xAxis.y, -yAxis.y, -n.y],
    [xAxis.z, -yAxis.z, -n.z]
  ];

  // Move into screen space (CSS: x right, y down, z toward you) by flipping axes
  const sg = [FLIP.x ? -1 : 1, FLIP.y ? -1 : 1, FLIP.z ? -1 : 1];
  const rot = rel.map((row, i) => row.map((v, j) => v * sg[i] * sg[j]));
  const quat = quatFromMat(rot);

  if (quat.some(v => !Number.isFinite(v))) return;   // skip a bad frame

  saveState({
    palm, gapIndex, gapMiddle, tipSpread,
    bendPip, bendMcp,
    kx: kv.x, kz: kv.z,
    depthDiff,
    roll, pitch, yaw, facing,
    quat,
    lastSeen: Date.now()
  });
};

/**
 * Setup and run main loops
 */
function setup() {
  const { updateRateMs } = settings;

  // The camera only starts after a click, so the browser asks permission then
  const startEl = /** @type HTMLElement */(document.querySelector(`#start`));
  document.querySelector(`#btnStart`)?.addEventListener(`click`, async () => {
    try {
      await startCamera(/** @type HTMLVideoElement */(document.querySelector(`#preview`)), updateFromHands);
      startEl.remove();
    } catch (error) {
      const message = /** @type HTMLElement */(document.querySelector(`#startError`));
      message.textContent = `Couldn't start the camera (${error.name || error}). You can still draw on the cube.`;
    }
  });
  document.querySelector(`#btnSkip`)?.addEventListener(`click`, () => startEl.remove());

  // update() at updateRateMs
  const updateLoop = () => {
    update();
    setTimeout(updateLoop, updateRateMs);
  };
  updateLoop();

  // use() every animation frame, so the cube moves smoothly
  const frame = (now) => {
    use(now);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
setup();

/**
 * Update state
 * @param {Partial<State>} s 
 */
function saveState(s) {
  state = Object.freeze({
    ...state,
    ...s
  });
  return state;
}

// =====================================================================
// Press-and-drag drawing on every face of the cube
// =====================================================================
function setupDrawing() {
  const canvases = /** @type {HTMLCanvasElement[]} */([...document.querySelectorAll(`.side canvas`)]);

  for (const canvas of canvases) {
    const ctx = canvas.getContext(`2d`);
    if (!ctx) continue;

    // Match canvas resolution to its on-screen size (sharp on high-DPI screens).
    // Done once: resizing a canvas clears it.
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineWidth = LINE_WIDTH;
    ctx.lineCap = `round`;
    ctx.lineJoin = `round`;
    ctx.strokeStyle = LINE_COLOUR;

    let drawing = false;

    // offsetX/Y are relative to the face itself, so drawing still lands
    // under the pointer while the cube is turning with the hand
    canvas.addEventListener(`pointerdown`, e => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      ctx.beginPath();
      ctx.moveTo(e.offsetX, e.offsetY);
      ctx.lineTo(e.offsetX, e.offsetY); // a click leaves a dot
      ctx.stroke();
    });

    canvas.addEventListener(`pointermove`, e => {
      if (!drawing) return;
      ctx.lineTo(e.offsetX, e.offsetY);
      ctx.stroke();
    });

    const stopDrawing = e => {
      drawing = false;
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    };
    canvas.addEventListener(`pointerup`, stopDrawing);
    canvas.addEventListener(`pointercancel`, stopDrawing);

    // Double-click clears that face
    canvas.addEventListener(`dblclick`, () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
  }
}
setupDrawing();
