/*
  about.js: the text on the About page and the hobby section.
  Change the text between the quotes. Leave a list empty [] to hide it.
*/

const about = {
  portrait: "images/projects/example/cover.svg", // e.g. "images/me.webp"
  portraitAlt: "Portrait of Ethan", // describe the photo
  bio: `Write a few lines about what you design, how you work,
and what you're looking for next.`,
  cv: "cv/CV.pdf", // replace the file, keep the name

  // Skills & tools: one box per group
  skills: [
    { group: "Design", items: ["", ""] },
    { group: "Prototyping", items: ["", ""] },
    { group: "Code", items: ["HTML", "CSS", "JavaScript"] },
    { group: "Making", items: ["", ""] },
  ],

  contact: [
    { label: "Email", link: "mailto:geldeneg@gmail.com" },
    { label: "LinkedIn", link: "https://www.linkedin.com/in/ethan-geldenhuys-aaa3a425a/" },
    { label: "Instagram", link: "" }, // add your project Instagram
  ],
};

// Before & after slider in the hobby section: two photos from the same angle
const beforeAfter = {
  title: "Before & after",
  text: "Drag the line to compare the first shading with the finished model.",
  before: "images/hobby/before.webp",
  beforeAlt: "Before: Space Marine miniature with a raised chainsword, in plain grey undercoat and first shading", // describe each photo
  after: "images/hobby/after.webp",
  afterAlt: "After: The same Space Marine finished in blue-grey armour with a red and yellow shoulder, weathered legs and a gravel base",
};

// The space to the right of the slider: a block of text with a photo collage under it
const hobbyStory = {
  title: "Your heading here",
  text: `Your text goes here.`, // between the `backticks` you can write several lines
  images: [
    // [image path, alt text], best with 3 to 6 photos
    ["images/hobby/collage-finished.webp", "The finished Space Marine with a raised chainsword, red pistol and red and yellow shoulder pad"],
    ["images/hobby/collage-shoulder.webp", "Space Marine on a paint palette, with a black wolf's head painted on a white shoulder pad"],
    ["images/hobby/collage-battlefield.webp", "The Space Marine behind a barricade on a red battlefield"],
  ],
};
