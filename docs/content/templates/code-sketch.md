# Sketch: [title]

<!-- For interactive HTML/CSS/JS pieces on Code scape. Field names match content/sketches.js. -->

| Field | Value | Notes |
| --- | --- | --- |
| `id` | [ ... ] | short, lowercase: `itsocks` |
| `title` | [ ... ] | shown in the "Jump to" row and above the player |
| `year` | [ ... ] | |
| `folder` | `codescape/[id]/` | the sketch's own folder, must contain index.html |
| `code` | [ ... ] | optional: link to the code on GitHub |

## Several sketches as one topic?

List each under `parts` with its own `title`, `how` and `folder` (they're stacked top to bottom), and leave the main `folder`, `code` and `how` empty. See Blind Nuance in content/sketches.js.

## `how`

<!-- One line: how to interact. "Click the socks to sort them" -->

[ ... ]

## `text`

<!-- What it shows and what you learned making it. 2–3 sentences. -->

[ ... ]

## Checks before adding

- [ ] Runs by opening `index.html` on its own (no build step, no server)
- [ ] Works in a small player, not just full screen
- [ ] Restarts cleanly with the page's Restart button
