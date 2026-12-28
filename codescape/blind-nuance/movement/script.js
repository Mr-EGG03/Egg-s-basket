import { clamp, interpolate } from "@ixfx/numbers.js";
import { Easings } from "@ixfx/modulation.js"
import * as Mod from '@ixfx/modulation.js';
import * as Core from '@ixfx/core.js';

const settings = {
  elLeft: /** @type HTMLElement */(document.querySelector(`#bar-left>.fill`)),
  elRight: /** @type HTMLElement */(document.querySelector(`#bar-right>.fill`)),
  containerLeft: /** @type HTMLElement */(document.querySelector(`#bar-left`)),
updateInterval: 5,

  maxSize: 250,
  growthRate: 0.4,
  shrinkRate: 0.1,
  holdThresholdMs: 180,

};

function measureMaxSize() {
  settings.maxSize = settings.containerLeft.clientHeight;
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
  const { elLeft, elRight, maxSize } = settings;
  const { Value } = state;

 
  elLeft.style.height = `${Value}px`;  //drives the bar height
  elRight.style.height = `${Value}px`;

  const clamped = clamp((Value / maxSize), 0, 1);
  const hue = interpolate((1 - clamped), 30, 50);
  const Darkness = (1.1 - clamped) * 50;
  document.body.style.backgroundColor = `hsl(${hue}, 90%, ${Darkness}%)`;
}
/**
 * @param {KeyboardEvent} event 
 * @returns 
 */
const onKeyDown = (event) => {
  if (event.key.toLowerCase() !== `b`) return;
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
  if (event.key.toLowerCase() !== `b`) return;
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
    saveState({ locked: !state.locked }); // toggles the lock (released before isHolding got set)
  }
}

// Compute state
function update() {
  const { maxSize, growthRate, shrinkRate } = settings;
  const { Value, pressed, isHolding, HoldStartValue, HoldStartTime, TimeKeyUp, SizeAtRelise, locked } = state;

  if (locked) return; // frozen until the next tap

  let newSize = Value;

  if (pressed) {
    if (isHolding) {
      const elapsed = performance.now() - HoldStartTime;
      newSize = clamp(HoldStartValue + elapsed * growthRate, 0, maxSize);
    }
    
  } else {
    const elapsedSinceRelease = performance.now() - TimeKeyUp;
    newSize = clamp(SizeAtRelise - elapsedSinceRelease * shrinkRate, 0, maxSize);
  }

  saveState({
    Value: newSize
  });
}

function setup() {
  measureMaxSize();
  window.addEventListener(`resize`, () => {
    measureMaxSize();
    saveState({ Value: clamp(state.Value, 0, settings.maxSize) });
  });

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
 