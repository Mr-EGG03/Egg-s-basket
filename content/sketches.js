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

  SEVERAL SKETCHES AS ONE TOPIC: leave out folder and code, keep how empty,
  and list the sketches under parts. They are stacked top to bottom.
    parts: [
      { title: "", how: "", folder: "codescape/<id>/<part>/", code: "" },
      { title: "", how: "", folder: "codescape/<id>/<part>/", code: "" },
    ],
  ------------------------------------------------------------------
*/

const sketches = [
  {
    id: "cube-in-hand",
    title: "Cube in hand manipulation",
    year: "2026",
    how: "Needs a webcam: click Start camera and allow it. Make a C shape with your hand, as if holding the cube, to grab and turn it; open your hand to let go. Draw on the faces with the mouse, double-click a face to clear it.",
    text: `The Rubik's-inspired cube stands for the orthographic view cube found in the corner of many CAD programs, and hand tracking gives you the chance to reach out and grab it.

In the same course as Blind Nuance, which focused on exploring digital interactions, we had an assignment on hand tracking as a medium, with meta manipulation as the goal. This project taught me a lot about how we manipulate even digital tools to suit our needs, and how that can affect how useful a tool is.

It also highlighted how little gesture-based input there is in today's technology, and some of the challenges that come with it. This example becomes less meta because you have to get your hand into frame, which disrupts the theoretical main task: drawing a design in CAD software.`,
    folder: "codescape/cube-in-hand/",
    code: "",
  },
  {
    id: "blind-nuance",
    title: "Blind Nuance",
    year: "2026",
    how: "Click the sketch first. Top (Iteration 3, Movement): hold B to pull the blinds closed, let go and they slowly open, tap B to freeze them. Bottom (Iteration 5, Exposure): hold I to close the iris, let go and it opens, tap I to lock it. Fullscreen puts them side by side.",
    text: `Our first assignment of the new term was to explore the nuance that can be found in a single key on the keyboard. These are two results from our iterative exploration. Our real-world starting point was the roller blinds in our classroom, which we then abstracted.

The top sketch imitates closing the blinds and the effect it has on the room, while slowly becoming more abstract. Working in the abstract is very challenging for me, but still fascinating.

The bottom sketch came near the end of the exploration and almost came back round to the real world, with the visual language of a camera iris. It also folds in the idea that the environment changes over time, so your nuanced desire might too: the background colour changes every 10 seconds, leaving you to decide whether to match it or stay distinctly different.`,
    folder: "codescape/blind-nuance/",
    code: "",
  },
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
