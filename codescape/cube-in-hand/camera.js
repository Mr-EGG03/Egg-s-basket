// camera.js: webcam + MediaPipe hand tracking, running in the browser.
// Calls onHands(result) for every video frame with the same data the
// course's sender page used to send: landmarks, worldLandmarks, handedness.

import { FilesetResolver, HandLandmarker } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/vision_bundle.mjs";

const WASM = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm`;
const MODEL = `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`;

/** @typedef {{ landmarks: any[][], worldLandmarks: any[][], handedness: any[][] }} HandResult */

/**
 * Asks for the webcam, loads the hand model and starts tracking.
 * @param {HTMLVideoElement} video shows the camera
 * @param {(hands: any) => void} onHands
 */
export async function startCamera(video, onHands) {
  // ask for the camera first, so the permission prompt shows straight away
  const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 }, audio: false });
  video.srcObject = stream;
  await video.play();
  video.classList.add(`on`);

  const fileset = await FilesetResolver.forVisionTasks(WASM);
  const options = (delegate) => ({
    baseOptions: { modelAssetPath: MODEL, delegate },
    runningMode: `VIDEO`,
    numHands: 1
  });
  // GPU is faster; fall back to the CPU on computers where it isn't available
  const landmarker = await HandLandmarker.createFromOptions(fileset, options(`GPU`))
    .catch(() => HandLandmarker.createFromOptions(fileset, options(`CPU`)));

  let lastTime = -1;
  const loop = () => {
    if (video.currentTime !== lastTime) {
      lastTime = video.currentTime;
      onHands(landmarker.detectForVideo(video, performance.now()));
    }
    requestAnimationFrame(loop);
  };
  loop();
}
