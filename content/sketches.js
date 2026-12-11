/*
  sketches.js: YOUR CODE SKETCHES. Everything on Code scape comes from this list.

  How to add a sketch:
  1. Make a folder in codescape/ with its own index.html, CSS and JS
     (copy codescape/example/ to start).
  2. Copy the EMPTY TEMPLATE, paste it into the list below and fill it in.
  3. Save and refresh. It gets a "Jump to" button and its own player.

  ------------------------- EMPTY TEMPLATE -------------------------
  {
    id: "",            // short name, no spaces, e.g. "itsocks"
    title: "",
    year: "",
    how: "",           // how to interact, e.g. "Click the socks to sort them"
    text: ``,          // what it shows / what you learned making it
    folder: "",        // e.g. "codescape/itsocks/"  (must contain index.html)
    code: "",          // optional: link to the code on GitHub
  },
  ------------------------------------------------------------------
*/

const sketches = [
  {
    id: "periscope-down",
    title: "Down Periscope",
    year: "2025",
    how: "Click the game first. Y moves forward and B moves backward. Slide down T, F, V to turn left and U, J, N to turn right, like a steering wheel.",
    text: `My first solo programming project: a little game where you steer a submarine past sea mines to reach the right side of the screen. Hit three mines and the sub surfaces and you lose control. It was inspired by the submarine I pass on my way to campus in Malmö.

Made for the solo project in my first-year programming course, where the brief was to reimagine what keyboard input could look like. I turned rows of keys into a steering wheel you swipe across.`,
    folder: "codescape/periscope-down/",
    code: "",
  },
  // EXAMPLE: delete once you have added your own
  {
    id: "example",
    title: "Example sketch",
    year: "2026",
    how: "Click the egg ten times.",
    text: `A tiny HTML, CSS and JavaScript toy to show how the player works.`,
    folder: "codescape/example/",
    code: "",
  },
];
