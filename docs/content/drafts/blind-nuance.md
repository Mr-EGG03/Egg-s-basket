# Sketch: Blind Nuance

<!-- Filled in from Egg's notes. It's on the site already (content/sketches.js), shown as one player with both iterations: stacked in the preview, side by side in fullscreen. -->

| Field | Value |
| --- | --- |
| `id` | blind-nuance |
| `title` | Blind Nuance |
| `year` | 2026 |
| `folder` | `codescape/blind-nuance/` (a wrapper page showing `movement/` and `exposure/` together and passing every key to both) |

## `how`

Click the sketch first. Top (Iteration 3, Movement): hold B to pull the blinds closed, let go and they slowly open, tap B to freeze them. Bottom (Iteration 5, Exposure): hold I to close the iris, let go and it opens, tap I to lock it. Fullscreen puts them side by side.

## `text`

Our first assignment of the new term was to explore the nuance that can be found in a single key on the keyboard. These are two results from our iterative exploration. Our real-world starting point was the roller blinds in our classroom, which we then abstracted.

The top sketch imitates closing the blinds and the effect it has on the room, while slowly becoming more abstract. Working in the abstract is very challenging for me, but still fascinating.

The bottom sketch came near the end of the exploration and almost came back round to the real world, with the visual language of a camera iris. It also folds in the idea that the environment changes over time, so your nuanced desire might too: the background colour changes every 10 seconds, leaving you to decide whether to match it or stay distinctly different.

## Notes

- The sketches imported the ixfx library from `/ixfx/`, which isn't on the site. They only use `clamp` and `interpolate`, so `codescape/blind-nuance/ixfx/` has small stand-ins with the same behaviour, and the import maps point there. The sketch code itself is unchanged.
- In Movement, the two bars (60vw each plus a 5em margin) are wider than the window, so their outer edges are cut off. This is the same in the original at any screen size. Optional fix: `width: 40vw` on `.bar`.
- Iterations 1, 2 and 4 could be added to the wrapper later, or the whole exploration could become a Gallery case study.

## Checks

- [x] Both load in the player with no errors
- [x] B grows the blinds, I closes the iris (tested)
- [x] B and I work at the same time in one player
- [x] Fullscreen switches to side by side, and back to stacked on exit
