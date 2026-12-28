import { clamp, interpolate } from "@ixfx/numbers.js";
import { Easings } from "@ixfx/modulation.js"
import * as Mod from '@ixfx/modulation.js';
import * as Core from '@ixfx/core.js';

const settings = {
  elview: /** @type HTMLElement */(document.querySelector(`#view`)),
  eliris: /** @type HTMLElement */(document.querySelector(`#iris`)),
updateInterval: 5,
BgInterval: 10000,
  maxSize: 250,
  startDiameter: 250 * (2 / 3),
  growthRate: 0.4,
  shrinkRate: 0.1,
  holdThresholdMs: 180,
  backdropLightnessStart: 80,
  backdropLightnessEnd: 20,
};


function measureMaxSize() {
  settings.maxSize = settings.eliris.clientWidth;
  settings.startDiameter = settings.maxSize * (2 / 3);
}

/**
 * Define the type for 'State'
 * @typedef {Readonly<{
 * Value: number
 * TimeKeyDown: number
 * TimeKeyUp: number
 * SizeAtRelise: number
 * HoldStartValue: number
 * HoldStartTime: number
 * locked: boolean,
 * pressed: boolean, 
 * isHolding: boolean
 * }>} State
 */

/** @type State */
let state = Object.freeze({
  Value: 0,
  TimeKeyDown: 0,
  TimeKeyUp: 0,
  SizeAtRelise: 0,
  HoldStartValue: 0,
  HoldStartTime: 0,
  locked: false,
  pressed: false, 
  isHolding: false
});

let holdTimeoutId = /** @type {number|undefined} */ (undefined);

// Use state
function use() {
  const { elview, eliris, startDiameter, backdropLightnessStart, backdropLightnessEnd } = settings;
  const { Value } = state;

  const diameter = clamp(startDiameter - Value, 0, startDiameter);
  elview.style.width = `${diameter}px`;
  elview.style.height = `${diameter}px`;

  const clamped = clamp((Value / startDiameter), 0, 1);

  const hue = interpolate((1 - clamped), 30, 50);
  //const indicatorDarkness = (1.1 - clamped) * 50;  ${indicatorDarkness}
  elview.style.backgroundColor = `hsl(${hue}, 90%, 50%)`;

  const backdropLightness = interpolate(clamped, backdropLightnessStart, backdropLightnessEnd);
  eliris.style.backgroundColor = `hsl(0, 0%, ${backdropLightness}%)`;
}

function setStartingBackground() {
  let hue = interpolate(1-Math.random(), 30, 50);
  const darkness = 1.1 * 50;
  document.body.style.backgroundColor = `hsl(${hue}, 90%, ${darkness}%)`;
}
/**
 * @param {KeyboardEvent} event 
 * @returns 
 */
const onKeyDown = (event) => {
  if (event.key.toLowerCase() !== `i`) return;
  if (event.repeat || state.pressed) return;

  saveState({
    pressed: true,
    isHolding: false,
    TimeKeyDown: performance.now()
  });

  holdTimeoutId = window.setTimeout(() => {
    saveState({
      isHolding: true,
      HoldStartValue: state.Value,
      HoldStartTime: performance.now()
    });
  }, settings.holdThresholdMs);
}

/**
 * @param {KeyboardEvent} event 
 * @returns 
 */
const onKeyUp = (event) => {
  if (event.key.toLowerCase() !== `i`) return;
  if (!state.pressed) return;

  window.clearTimeout(holdTimeoutId);

  const wasHeld = state.isHolding;

  saveState({
    pressed: false,
    isHolding: false,
    TimeKeyUp: performance.now(),
    SizeAtRelise: state.Value
  });

  if (!wasHeld) {
    saveState({ locked: !state.locked }); // toggles the lock
  }
}

// Compute state
function update() {
  const { startDiameter, growthRate, shrinkRate } = settings;
  const { Value, pressed, isHolding, HoldStartValue, HoldStartTime, TimeKeyUp, SizeAtRelise, locked } = state;

  if (locked) return; // frozen until the next tap

  let newSize = Value;

  if (pressed) {
    if (isHolding) {  // Confirmed hold
      const elapsed = performance.now() - HoldStartTime;
      newSize = clamp(HoldStartValue + elapsed * growthRate, 0, startDiameter);
    }

  } else {
    const elapsedSinceRelease = performance.now() - TimeKeyUp;
    newSize = clamp(SizeAtRelise - elapsedSinceRelease * shrinkRate, 0, startDiameter);
  }

  saveState({
    Value: newSize
  });
}

function setup() {
  measureMaxSize();
  setStartingBackground();

  window.addEventListener(`resize`, () => {
    measureMaxSize();
    saveState({ Value: clamp(state.Value, 0, settings.startDiameter) });
  });
  
  setInterval(() => {
    setStartingBackground()
  }, settings.BgInterval);

  setInterval(() => {
    update();
    use();
  }, settings.updateInterval);
  

document.addEventListener(`keydown`, onKeyDown)
document.addEventListener(`keyup`, onKeyUp)
}

/**
 * Saves the state
 * @param {Partial<State>} s 
 * @returns 
 */
function saveState(s) {
  state = Object.freeze({
    ...state,
    ...s
  });
  return state;
}
setup();
