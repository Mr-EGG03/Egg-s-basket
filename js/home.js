// home.js: the big logo shrinks into the top-left corner as you scroll,
// then the Home text, featured projects and the live sketch are filled in.

const logo = document.querySelector(".logo");
const BIG = window.innerWidth < 640 ? 2.4 : 4; // how big the logo starts
const start = { x: 0, y: 0 };

// work out how far the logo must move to sit in the middle of the screen
function measure() {
  logo.style.transform = "none";
  const rect = logo.getBoundingClientRect();
  start.x = window.innerWidth / 2 - (rect.width * BIG) / 2 - rect.left;
  start.y = window.innerHeight / 2.4 - (rect.height * BIG) / 2 - rect.top;
  update();
}

function update() {
  // p is 0 at the top of the page and 1 once you've scrolled most of a screen
  const p = Math.min(window.scrollY / (window.innerHeight * 0.6), 1);
  const left = 1 - p;
  const scale = 1 + (BIG - 1) * left;
  logo.style.transform = `translate(${start.x * left}px, ${start.y * left}px) scale(${scale})`;
  document.body.style.setProperty("--p", p);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", measure);
  document.fonts.ready.then(measure); // wait for the font so the size is right
  measure();
}

// text from content/home.js
setText("tagline", home.tagline);
setText("intro", home.intro);
setText("intro-text", home.introText);

// featured projects open their window on the Gallery page
const featured = document.getElementById("featured");
projects
  .filter((project) => project.featured)
  .forEach((project) => featured.appendChild(makeCard(project, { href: "gallery.html#" + project.id })));

// live sketch teaser
const teaser = sketches.find((sketch) => sketch.id === home.teaserSketch);
if (teaser) {
  document.getElementById("teaser-frame").src = teaser.folder;
  document.getElementById("teaser-link").href = "codescape.html#" + teaser.id;
} else {
  document.getElementById("teaser").remove();
  document.getElementById("teaser-link").remove();
}
