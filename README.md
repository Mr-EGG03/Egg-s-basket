# Egg-s-basket

EGG carton, an interaction design portfolio. Plain HTML, CSS and JavaScript with no build step: open `index.html` (or use VS Code Live Server).

## Adding content

Everything on the site comes from the files in **`content/`**. Each one starts with an empty template to copy.

| File | What it fills |
| --- | --- |
| `content/projects.js` | Gallery cards and project windows. `featured: true` puts a project on Home, `hobby: true` in the hobby part of About |
| `content/sketches.js` | Code scape: one player per sketch, plus the "Jump to" buttons |
| `content/about.js` | About text, skills & tools, contact links, CV, the before & after slider, and the heading, text and photo collage around it |
| `content/home.js` | Home tagline, intro text and which sketch plays live |

Images go in `images/projects/<project-id>/`. Code sketches go in their own folder in `codescape/` (copy `codescape/example/`). Replace `cv/CV.pdf` with your CV.

## Colours and fonts

`css/colours-fonts.css` holds every colour and font. Your Figma colours (Portfolio 2.0 styles) are at the top, and **Page colours** below them says which set each page uses: Light for tabs and big areas, Mid for the current tab, Dark for the shadows, and Accent for the yolk animation when you click (`css/yolk.css` and `js/yolk.js`).

## Files

| Folder | What's in it |
| --- | --- |
| `index.html`, `about.html`, `gallery.html`, `codescape.html` | the four pages |
| `content/` | your projects, sketches and text |
| `css/` | `colours-fonts` (colours, fonts), `base` (text, buttons, 3D boxes), `nav` (folder tabs), `yolk` (click animation), `cards`, then one per page |
| `js/` | small scripts: `cards` and `yolk` are shared, the rest belong to one page each |
| `images/`, `codescape/`, `cv/` | pictures, code sketches, CV |

Delete the example project, example images and `codescape/example/` once you have your own.
