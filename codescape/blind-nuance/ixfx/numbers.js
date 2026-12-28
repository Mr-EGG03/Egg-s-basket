// Small stand-ins for the two ixfx functions these sketches use, so they run
// on the site without the full ixfx library. Same behaviour as ixfx's versions.

/** Keeps value between min and max. */
export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/** Moves from a to b by amount (0 = a, 1 = b). */
export const interpolate = (amount, a, b) => a + (b - a) * amount;
