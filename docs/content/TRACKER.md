# Content tracker

What still needs writing, photographing or resizing. Update the status as you go.

Field names in the templates match the site's content files (`content/projects.js`, `sketches.js`, `about.js`, `home.js`).

**Status key:** ⬜ not started · ✏️ draft written · 📷 needs photos / resizing · ✅ on the site

## Pages

| Page / section | Template | Draft | Status | What's missing |
| --- | --- | --- | --- | --- |
| Home: tagline + intro | home.md | [drafts/home.md](drafts/home.md) | ✏️ | final wording |
| Home: 3 featured projects | home.md | [drafts/home.md](drafts/home.md) | ⬜ | pick 3 (ideally 1+ uni project) |
| Home: code teaser | home.md | [drafts/home.md](drafts/home.md) | ⬜ | needs a code sketch first |
| About: portrait + bio | about.md | [drafts/about.md](drafts/about.md) | ✏️ | university name, photo choice |
| About: CV | about.md | [drafts/about.md](drafts/about.md) | ⬜ | CV PDF |
| About: skills (incl. tools) | about.md | [drafts/about.md](drafts/about.md) | ✏️ | Design, Prototyping lists |
| About: contact | about.md | [drafts/about.md](drafts/about.md) | ✏️ | project Instagram |
| Hobby: before/after slider | about.md | [drafts/about.md](drafts/about.md) | 📷 | resize 2 photos |
| Hobby: cards | – | – | ✏️ | come from projects with `hobby: true` |

## Uni / design projects (case studies)

These are the ones recruiters read closest. Add a row for each.

| Project | Template | Draft | Status | What's missing |
| --- | --- | --- | --- | --- |
| [ itSocks? ] | project.md | – | ⬜ | everything |
| [ ... ] | project.md | – | ⬜ | |
| [ ... ] | project.md | – | ⬜ | |

## Code sketches (Code scape)

| Sketch | Template | Draft | Status | What's missing |
| --- | --- | --- | --- | --- |
| [ ... ] | code-sketch.md | – | ⬜ | code files + side panel text |
| [ ... ] | code-sketch.md | – | ⬜ | |

## Hobby projects (from the old A3 site)

Text is pre-filled from the old site. Every one still needs **year, tools, image captions, alt text and `learned`**.

| Project | Draft | Photos | Need resizing | Status | What's missing |
| --- | --- | --- | --- | --- | --- |
| T-62 | [t-62.md](drafts/t-62.md) | 6 | 6 | ✏️📷 | year, tools, captions, alt text, learned |
| Ork Kommandos | [ork-kommandos.md](drafts/ork-kommandos.md) | 12 | 12 | ✏️📷 | same + finished? pick ~6 best photos |
| Death Korps of Krieg | [krieg.md](drafts/krieg.md) | 5 | 5 | ✏️📷 | same + finished? |
| Hawker Hurricane | [hurricane.md](drafts/hurricane.md) | 8 | 1 | ✏️ | same + outcome |
| Churchill Mk VIII | [churchill.md](drafts/churchill.md) | 5 | 2 | ✏️📷 | same |
| Hernkyn Yaegirs | [hernkyn-yaegirs.md](drafts/hernkyn-yaegirs.md) | 6 | 6 | ✏️📷 | same + outcome |
| Tiger I | [tiger.md](drafts/tiger.md) | 10 | 10 | ✏️📷 | same, diorama when done |

"Need resizing" = over 300 KB or over 1600 px. Claude can batch convert these to WebP into `images/projects/<id>/` in one go.

## Assets

| Asset | Status | Notes |
| --- | --- | --- |
| CV PDF | ⬜ | goes in `cv/` |
| Portrait photo | ✏️ | `Me1.png` from the old site, or a new one |
| Favicon | ✏️ | old `egg-friedx24.png` is only 12×12 px; make a 32×32 or SVG |
| Project Instagram | ⬜ | for the contact links |
