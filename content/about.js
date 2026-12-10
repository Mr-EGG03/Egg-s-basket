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
  before: "images/projects/example/before.svg",
  beforeAlt: "Before: the model with its first shading", // describe each photo
  after: "images/projects/example/after.svg",
  afterAlt: "After: the finished model",
};
