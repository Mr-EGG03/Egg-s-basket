# Content kit

This folder is where you **write** content before it goes on the site. Nothing in here is shown on the website.

## How it works

1. Look at **[TRACKER.md](TRACKER.md)** to see what still needs writing or photographing.
2. Copy the right template from **[templates/](templates/)** into **[drafts/](drafts/)** and rename it (e.g. `drafts/hurricane.md`).
3. Fill in every `[ ... ]`. Leave a field as `[ ... ]` if you don't know yet, so it's easy to find later.
4. When a draft is finished, copy each answer into the field with the same name in the site's content file:
   projects → `content/projects.js`, sketches → `content/sketches.js`, About → `content/about.js`, Home → `content/home.js`.
5. Tick it off in the tracker.

## Templates

| Template | Use it for | Ends up on |
| --- | --- | --- |
| [project.md](templates/project.md) | Any project: a full uni case study or a short hobby snapshot | Gallery card + project window, Home if featured |
| [code-sketch.md](templates/code-sketch.md) | An interactive HTML/CSS/JS sketch | Code scape page |
| [about.md](templates/about.md) | Bio, skills, contact, CV, before/after slider | About page and its hobby part |
| [home.md](templates/home.md) | Intro line, featured picks, code teaser | Home page |

## Writing tips

- **Lead with what you did**, not what the thing is. "I scratch-built the internal frame" beats "This is a Hurricane".
- **Short paragraphs.** 2 to 4 sentences each. Recruiters skim.
- **Every image gets a caption** that says what step it shows or what decision you made.
- **Alt text** (`coverAlt`, `heroAlt`, `portraitAlt`...) describes the picture for someone who can't see it: "Hurricane model with the wing skin removed, showing the wooden ribs". A process image without alt text uses its caption.

## Images

- Put a project's photos in `images/projects/<project-id>/`.
- Aim for **under 300 KB** and **about 1600 px** on the long side. Many old photos are 3 to 4 MB at 4032 px, so they need resizing (ask Claude to batch convert them to WebP).
- Name them in order: `cover.webp`, `01.webp`, `02.webp`...
