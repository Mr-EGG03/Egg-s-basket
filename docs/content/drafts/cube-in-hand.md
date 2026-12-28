# Sketch: Cube in hand manipulation

<!-- Filled in from Egg's notes. It's on the site already (content/sketches.js). -->

| Field | Value |
| --- | --- |
| `id` | cube-in-hand |
| `title` | Cube in hand manipulation |
| `year` | 2026 |
| `folder` | `codescape/cube-in-hand/` |
| `code` | (none: repo is private) |

## `how`

Needs a webcam: click Start camera and allow it. Make a C shape with your hand, as if holding the cube, to grab and turn it; open your hand to let go. Draw on the faces with the mouse, double-click a face to clear it.

## `text`

The Rubik's-inspired cube stands for the orthographic view cube found in the corner of many CAD programs, and hand tracking gives you the chance to reach out and grab it.

In the same course as Blind Nuance, which focused on exploring digital interactions, we had an assignment on hand tracking as a medium, with meta manipulation as the goal. This project taught me a lot about how we manipulate even digital tools to suit our needs, and how that can affect how useful a tool is.

It also highlighted how little gesture-based input there is in today's technology, and some of the challenges that come with it. This example becomes less meta because you have to get your hand into frame, which disrupts the theoretical main task: drawing a design in CAD software.

## Notes: changes made for the site

- The original got its hand data from the course's separate "sender" page (webcam + MediaPipe) via `@clinth/remote`. That page wasn't in the zip, so `camera.js` now does the same job inside the sketch: it asks for the webcam and runs MediaPipe's HandLandmarker (v1.5.0) in the browser, passing the same `landmarks` / `worldLandmarks` / `handedness` data to `updateFromHands`. The C-grip, pose and cube maths are unchanged.
- The camera is only asked for after clicking **Start camera**, with a short note that video stays on the device. **Just draw** skips the camera.
- The ixfx data display is replaced by a small plain readout (same `SHOW` list).
- A small mirrored camera preview sits bottom-right so people can find their hand in frame.
- The Code scape player now allows the camera (`allow="camera"` on its iframe).
- If the cube turns the wrong way with a real hand, `NORMAL_SIGN` and `FLIP` at the top of script.js are the knobs (the sender may have mirrored the video).

## Checks

- [x] Start screen shows; camera permission is asked on click
- [x] Hand model loads and tracking runs with no errors (tested with a fake camera)
- [ ] Grab and turn with a real hand: **Egg to try**
