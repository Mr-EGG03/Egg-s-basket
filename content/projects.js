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
    hobby: false,
    sketch: "example",
  },
  {
    id: "t-62",
    title: "T-62 in Afghanistan, 1980s",
    year: "",
    context: "Personal (Tamiya 1/35 kit)",
    role: "Solo",
    tools: [],
    tags: ["hobby", "making"],
    cover: "images/projects/t-62/cover.webp",
    coverAlt: "Finished T-62 tank model with a crew member in the turret, in front of sandy scenery",
    hero: "images/projects/t-62/cover.webp",
    heroAlt: "Finished T-62 tank model with a crew member in the turret, in front of sandy scenery",
    brief: `This is one of my first ever finished models I did myself: a Tamiya Soviet T-62 tank in 1/35.`,
    process: `I researched Soviet vehicles in 1980s Afghanistan to set a believable colour scheme and wear pattern, then worked through assembly, base coat, washes and dust weathering in stages.`,
    outcome: `Finished.`,
    images: [
      ["images/projects/t-62/01.webp", "Finished, seen from the front", "T-62 tank model in worn dark green paint with sandy scenery behind it"],
      ["images/projects/t-62/02.webp", "Finished, seen from the side", "Side view of the T-62 model with weathered wheels and a crew member in the turret"],
      ["images/projects/t-62/03.webp", "Early shading over grey primer", "Front of the T-62 with mottled white shading on the turret and front plate"],
      ["images/projects/t-62/04.webp", "Base coat with the markings on", "Dark green T-62 with a red star and the number 155 on the turret"],
      ["images/projects/t-62/05.webp", "The kit partly assembled", "T-62 hull, turret and gun parts laid out on a green cutting mat"],
    ],
    learned: ``,
    featured: false,
    hobby: true,
    sketch: "",
  },
  {
    id: "ork-kommandos",
    title: "Ork Kommandos (Kill Team)",
    year: "",
    context: "Personal (Warhammer 40K, painted as a team)",
    role: "Solo",
    tools: [],
    tags: ["hobby", "making"],
    cover: "images/projects/ork-kommandos/cover.webp",
    coverAlt: "Painted ork miniature in a dark hood carrying a large red and metal gun",
    hero: "images/projects/ork-kommandos/cover.webp",
    heroAlt: "Painted ork miniature in a dark hood carrying a large red and metal gun",
    brief: `A Kill Team bought in a starter set alongside the Krieg, which turned out to be more fun than expected.`,
    process: `Painting a whole team at once meant planning a repeatable sequence (prime, base, shade, highlight) that kept every model consistent while still giving each one its own personality. The work-in-progress shots show the same step across the team.`,
    outcome: `In progress.`,
    images: [
      ["images/projects/ork-kommandos/01.webp", "One of the Kommandos close up", "Ork miniature in a dark hood with a large gun on its shoulder"],
      ["images/projects/ork-kommandos/02.webp", "Part of the team around some scenery", "Ork miniatures at different stages of painting around grey scenery"],
      ["images/projects/ork-kommandos/03.webp", "Flamethrower Kommando", "Ork miniature in a red backpack holding a flamethrower with a painted flame"],
      ["images/projects/ork-kommandos/04.webp", "Camouflage cloak and a yellow gun", "Crouching ork miniature under a camouflage cloak, aiming a yellow gun"],
      ["images/projects/ork-kommandos/05.webp", "Yellow and black checks", "Ork miniature carrying a gun painted with yellow and black checks"],
      ["images/projects/ork-kommandos/06.webp", "The team together", "Group of painted ork miniatures on a cutting mat"],
    ],
    learned: ``,
    featured: false,
    hobby: true,
    sketch: "",
  },
  {
    id: "krieg",
    title: "Death Korps of Krieg (Kill Team)",
    year: "",
    context: "Personal (Warhammer 40K)",
    role: "Solo",
    tools: [],
    tags: ["hobby", "making"],
    cover: "images/projects/krieg/cover.webp",
    coverAlt: "Krieg soldier miniatures in greatcoats and gas masks on muddy bases",
    hero: "images/projects/krieg/cover.webp",
    heroAlt: "Krieg soldier miniatures in greatcoats and gas masks on muddy bases",
    brief: `These got me into Warhammer 40,000 as a setting. As a historical modeller they appealed straight away, so I went all out on the basing and bought a second box for the options.`,
    process: `WWI trench references drove the muted palette and the mud-heavy bases. A second box of parts let me customise poses and equipment, which also taught me how scope affects delivery.`,
    outcome: `In progress.`,
    images: [
      ["images/projects/krieg/01.webp", "Muddy bases across the team", "Krieg soldier miniatures in greatcoats and gas masks on muddy bases"],
      ["images/projects/krieg/02.webp", "Sergeant and troops", "Krieg soldier in a blue coat standing in front of two others"],
      ["images/projects/krieg/03.webp", "Barbed wire on the bases", "Two Krieg soldiers stepping through barbed wire, one with a red fuel tank"],
      ["images/projects/krieg/04.webp", "Sniper and spotter", "Two Krieg soldiers on cracked mud bases, one with a scoped rifle and one with binoculars"],
      ["images/projects/krieg/05.webp", "Trench wall with a painted sign", "Krieg soldier in a blue coat beside a small wooden trench wall with a sign"],
    ],
    learned: ``,
    featured: false,
    hobby: true,
    sketch: "",
  },
  {
    id: "hurricane",
    title: "Hawker Hurricane cutaway",
    year: "2019",
    context: "Personal (Airfix 1/48 kit, circa 1980, with scratch-built subframe)",
    role: "Solo",
    tools: [],
    tags: ["hobby", "making"],
    cover: "images/projects/hurricane/cover.webp",
    coverAlt: "Close-up of the open Hurricane fuselage with a green seat, red fuel tank and metal frame",
    hero: "images/projects/hurricane/03.webp",
    heroAlt: "Hawker Hurricane model with its side cut open to show the frame inside",
    brief: `The Hurricane was the backbone of the RAF during WWII and is an icon of the air. It was built just as full metal aircraft came to be, so the idea for this build was to put the frame and canvas construction of the aircraft on display. This mostly came from the idea to add detail and make something special of an Airfix kit that was older than I am.`,
    process: `I cut it open and built the internal structure from reference photos: wooden slats to shape the fabric skin and a fuel tank from a real tin can. The result works like an explanatory prototype more than a display piece.`,
    outcome: ``,
    images: [
      ["images/projects/hurricane/01.webp", "The closed side", "Hawker Hurricane model in green and brown camouflage on a round stand"],
      ["images/projects/hurricane/02.webp", "Cockpit and fuel tank", "Close-up of the open fuselage with a green seat, red fuel tank and metal frame"],
      ["images/projects/hurricane/03.webp", "The cutaway side", "Hurricane model with its side cut open to show the frame inside"],
      ["images/projects/hurricane/05.webp", "Building the subframe", "Unpainted fuselage half with thin rods forming the frame inside"],
      ["images/projects/hurricane/06.webp", "Engine and cockpit before painting", "Unpainted Hurricane nose with the engine, seat and propeller in place"],
      ["images/projects/hurricane/08.webp", "The frame after its green coat", "Close-up of the fuselage frame painted green"],
      ["images/projects/hurricane/ref-brooklands.webp", "Reference: Hurricanes at Brooklands. Photo: BAE Systems, via This Day in Aviation", "Black and white photo of rows of Hurricane fuselage frames in a factory, with the slats that shape the canvas showing"],
      ["images/projects/hurricane/ref-brockworth.webp", "Reference: Hurricane production at Gloster's Brockworth factory. Photo via Key.Aero", "Black and white photo of a long factory hall with lines of Hurricane fuselage frames"],
      ["images/projects/hurricane/ref-assembly-1942.webp", "Reference: women assembling Hurricanes, 1942. Photo: IWM, via Wikimedia Commons", "Black and white photo of four women working on the frame of a Hurricane in a factory"],
    ],
    learned: ``,
    featured: false,
    hobby: true,
    sketch: "",
  },
  {
    id: "churchill",
    title: "Churchill Mk VIII",
    year: "",
    context: "Personal (1/35 kit)",
    role: "Solo",
    tools: [],
    tags: ["hobby", "making"],
    cover: "images/projects/churchill/cover.webp",
    coverAlt: "Finished green Churchill tank model with weathered tracks on a round stand",
    hero: "images/projects/churchill/cover.webp",
    heroAlt: "Finished green Churchill tank model with weathered tracks on a round stand",
    brief: `A standard Churchill Mk VIII built as it would appear fighting in Europe in WWII.`,
    process: `I used putty to give the cast parts a rough finish that separates them from the smooth rolled plates. “Sweet Sue” was hand-lettered from photos of a museum vehicle I saw in person.`,
    outcome: `Finished.`,
    images: [
      ["images/projects/churchill/01.webp", "Early in the build", "Unpainted Churchill tank with a cream turret on top of its parts and instructions"],
      ["images/projects/churchill/02.webp", "Rear deck and turret", "Churchill model from behind, with rough texture on the turret"],
      ["images/projects/churchill/03.webp", "Finished, seen from the front", "Front of the green Churchill model with muddy tracks"],
      ["images/projects/churchill/04.webp", "Finished, seen from the side", "Side view of the green Churchill model on a round stand"],
      ["images/projects/churchill/05.webp", "Hand-lettering \"Sweet Sue\"", "The name Sweet Sue painted in white on the side of the tank"],
    ],
    learned: ``,
    featured: false,
    hobby: true,
    sketch: "",
  },
  {
    id: "hernkyn-yaegirs",
    title: "Hernkyn Yaegirs (Kill Team)",
    year: "",
    context: "Personal (Warhammer 40K)",
    role: "Solo",
    tools: [],
    tags: ["hobby", "making"],
    cover: "images/projects/hernkyn-yaegirs/cover.webp",
    coverAlt: "Two painted Hernkyn Yaegir miniatures in brown coats with orange beards",
    hero: "images/projects/hernkyn-yaegirs/cover.webp",
    heroAlt: "Two painted Hernkyn Yaegir miniatures in brown coats with orange beards",
    brief: `A Leagues of Votann team I used as an exercise in painting to a reference: matching what's on the box.`,
    process: `After matching the box art I pushed further by painting light glowing from each chest lamp. The base crystals were carved from leftover sprue, reusing waste material instead of buying parts.`,
    outcome: ``,
    images: [
      ["images/projects/hernkyn-yaegirs/01.webp", "Built and ready to paint", "Ten unpainted grey miniatures on a cutting mat"],
      ["images/projects/hernkyn-yaegirs/02.webp", "The team in colour", "Group of painted Hernkyn Yaegirs in brown coats"],
      ["images/projects/hernkyn-yaegirs/03.webp", "Before paint, close up", "Unpainted grey miniatures on bases with rough texture"],
      ["images/projects/hernkyn-yaegirs/04.webp", "Team member with a large fist", "Hernkyn Yaegir miniature with an oversized mechanical fist, others behind"],
      ["images/projects/hernkyn-yaegirs/05.webp", "Two of the team", "Two Hernkyn Yaegirs in brown coats with orange beards, one holding a large knife"],
      ["images/projects/hernkyn-yaegirs/06.webp", "Blade drawn", "Hernkyn Yaegir miniature in a long coat holding a blade"],
    ],
    learned: ``,
    featured: false,
    hobby: true,
    sketch: "",
  },
  {
    id: "tiger",
    title: "Tiger I (early)",
    year: "",
    context: "Personal (Tamiya kit with LED)",
    role: "Solo",
    tools: [],
    tags: ["hobby", "making"],
    cover: "images/projects/tiger/cover.webp",
    coverAlt: "Tiger tank model in yellow, green and brown camouflage with a commander in the turret",
    hero: "images/projects/tiger/cover.webp",
    heroAlt: "Tiger tank model in yellow, green and brown camouflage with a commander in the turret",
    brief: `My uncle and I reckon there's a set of kits every modeller has to build once, and the Tiger is one of them. This early Tamiya Tiger was an ambitious step up after the T-62.`,
    process: `I fitted an orange LED in the muzzle with the end goal of a diorama showing the gun firing through smoke. The photos track the build so far.`,
    outcome: `In progress: diorama still to come.`,
    images: [
      ["images/projects/tiger/01.webp", "Hull and turret in bare plastic", "Unpainted grey Tiger hull and turret on a cutting mat"],
      ["images/projects/tiger/02.webp", "Front of the hull", "Unpainted Tiger hull from the front, with spare track links fitted"],
      ["images/projects/tiger/03.webp", "Primed, with the commander test fitted", "Dark grey Tiger with a pale gun barrel and a commander figure in the turret"],
      ["images/projects/tiger/04.webp", "Camouflage painted", "Tiger without its wheels, painted in yellow, green and brown camouflage"],
      ["images/projects/tiger/05.webp", "Orange LED in the muzzle", "Tiger from the front with its gun turned and orange showing in the muzzle"],
      ["images/projects/tiger/06.webp", "Side view with tracks on", "Side of the camouflaged Tiger with wheels, tracks and a black cross"],
      ["images/projects/tiger/07.webp", "Hull texture in progress", "Side of the grey Tiger hull with pale textured areas, in front of the kit box"],
      ["images/projects/tiger/08.webp", "Camouflage from the side", "Side view of the camouflaged Tiger before its wheels were fitted"],
      ["images/projects/tiger/09.webp", "From above the gun", "Camouflaged Tiger from above with white rings on its gun barrel"],
      ["images/projects/tiger/10.webp", "With the commander in place", "Weathered Tiger with a commander in the turret and wires for the LED"],
    ],
    learned: ``,
    featured: false,
    hobby: true,
    sketch: "",
  },
];
