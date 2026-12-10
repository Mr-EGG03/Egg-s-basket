/*
  projects.js: YOUR PROJECTS. Everything in the Gallery comes from this list.

  How to add a project:
  1. Make a folder for its images:  images/projects/<id>/
  2. Copy the EMPTY TEMPLATE, paste it into the list below and fill it in.
     Keep the comma after the closing } of each project.
  3. Save and refresh the page.

  Where it shows up:
  - Gallery:            every project (click a card to open its window)
  - Home:               projects with  featured: true  (pick 3)
  - About, hobby part:  projects with  hobby: true
  - Code scape link:    set  sketch  to a sketch id from content/sketches.js

  ------------------------- EMPTY TEMPLATE -------------------------
  {
    id: "",              // short name, no spaces, e.g. "t-62"
    title: "",
    year: "",
    context: "",         // e.g. "Course: Interaction Design 2" or "Personal"
    role: "",            // e.g. "Solo" or "Team of 4, prototyping lead"
    tools: [],           // e.g. ["Figma", "Arduino", "Cardboard"]
    tags: [],            // used for the Gallery filters, e.g. ["interaction", "making"]
    cover: "",           // card image, e.g. "images/projects/t-62/cover.webp"
    coverAlt: "",        // describe the cover image for people who can't see it
    hero: "",            // big image at the top of the window (can be the same as cover)
    heroAlt: "",         // describe the big image
    brief: ``,           // between the `backticks` you can write several lines
    process: ``,
    outcome: ``,
    images: [            // process images: [image path, caption, alt text]
      ["", "", ""],      // alt text describes the image; leave "" to use the caption
    ],
    learned: ``,
    featured: false,     // true = on the Home page
    hobby: false,        // true = in the hobby part of the About page
    sketch: "",          // optional: id of a sketch in content/sketches.js
  },
  ------------------------------------------------------------------
*/

const projects = [
  // EXAMPLE: delete once you have added your own
  {
    id: "example",
    title: "Example project",
    year: "2026",
    context: "Personal",
    role: "Solo",
    tools: ["Figma", "Cardboard"],
    tags: ["example", "making"],
    cover: "images/projects/example/cover.svg",
    coverAlt: "Placeholder egg on a grey background",
    hero: "images/projects/example/cover.svg",
    heroAlt: "Placeholder egg on a grey background",
    brief: `What was the question or problem?`,
    process: `How did you get there? Sketches, prototypes, tests.`,
    outcome: `What did you end up with?`,
    images: [
      ["images/projects/example/before.svg", "An early version", "Grey placeholder labelled before"],
      ["images/projects/example/after.svg", "The final version", "Grey placeholder labelled after"],
    ],
    learned: `What would you do differently next time?`,
    featured: true,
    hobby: true,
    sketch: "example",
  },
];
