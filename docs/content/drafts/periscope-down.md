# Sketch: Down Periscope

<!-- Filled in from Egg's notes. It's on the site already (content/sketches.js); edit there or here. -->

| Field | Value |
| --- | --- |
| `id` | periscope-down |
| `title` | Down Periscope |
| `year` | 2025 |
| `folder` | `codescape/periscope-down/` |
| `code` | (none yet: the repo is private, so a link to it wouldn't open for visitors) |

## `how`

Click the game first. Y moves forward and B moves backward. Slide down T, F, V to turn left and U, J, N to turn right, like a steering wheel.

## `text`

My first solo programming project: a little game where you steer a submarine past sea mines to reach the right side of the screen. Hit three mines and the sub surfaces and you lose control. It was inspired by the submarine I pass on my way to campus in Malmö.

Made for the solo project in my first-year programming course, where the brief was to reimagine what keyboard input could look like. I turned rows of keys into a steering wheel you swipe across.

## Notes

- Change made for the site: mines are no longer placed in the left 15% of the screen, so the sub can't be hit before you've moved (in the smaller player this happened often).
- Could also become a Gallery case study (`sketch: "periscope-down"` in projects.js) with process images: early sketches of the key layout, screenshots, any user testing.

## Checks

- [x] Runs from `index.html` on its own
- [x] Works in the player (tested: sub moves with Y, no hits at start)
- [x] Restart button resets the game (replaces "refresh the page" from the README)
