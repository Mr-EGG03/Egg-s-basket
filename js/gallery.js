// gallery.js: every project with tag filters, and the project window.
// The window opens over the greyed-out gallery. Close it with the X,
// by clicking the grey background, or with Escape.
// A link like gallery.html#t-62 opens that project's window straight away.

const grid = document.getElementById("gallery-grid");
const filters = document.getElementById("filters");
const backdrop = document.getElementById("backdrop");
const win = document.getElementById("window");
let shown = projects; // the projects the current filter shows
let current = null;
let lastFocus = null;

// ---------- filters ----------
const allTags = [...new Set(projects.flatMap((project) => project.tags || []))].sort();

function show(tag) {
  shown = projects.filter((project) => tag === "all" || (project.tags || []).includes(tag));
  grid.innerHTML = "";
  shown.forEach((project) => grid.appendChild(makeCard(project, { onClick: openAfterYolk })));
  filters.querySelectorAll(".btn").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.tag === tag);
  });
}

["all", ...allTags].forEach((tag) => {
  const button = document.createElement("button");
  button.className = "btn pop";
  button.type = "button";
  button.dataset.tag = tag;
  button.textContent = tag === "all" ? "All" : tag;
  button.addEventListener("click", () => show(tag));
  filters.appendChild(button);
});

// ---------- the window ----------
// wait for the yolk animation on the card before the window covers it
function openAfterYolk(project) {
  setTimeout(() => openWindow(project), yolkWait());
}

function fill(project) {
  setText("w-title", project.title);
  const meta = document.getElementById("w-meta");
  meta.innerHTML = "";
  [project.year, project.context, project.role, (project.tools || []).join(", ")]
    .filter(Boolean)
    .forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      meta.appendChild(li);
    });
  const hero = document.getElementById("w-hero");
  hero.src = project.hero || project.cover;
  hero.alt = project.heroAlt || project.coverAlt || "";
  setText("w-brief", project.brief);
  setText("w-process", project.process);
  setText("w-outcome", project.outcome);
  setText("w-learned", project.learned);

  // hide the heading of any part that has no text yet
  ["w-brief", "w-process", "w-outcome", "w-learned"].forEach((id) => {
    const text = document.getElementById(id);
    text.hidden = !text.textContent.trim();
    text.previousElementSibling.hidden = text.hidden;
  });

  const images = document.getElementById("w-images");
  images.innerHTML = "";
  (project.images || [])
    .filter(([src]) => src)
    .forEach(([src, caption, alt, size]) => {
      const figure = document.createElement("figure");
      if (size === "big") figure.className = "big";
      const img = document.createElement("img");
      // the photo's shape decides how much of the row it gets (see gallery.css)
      img.addEventListener("load", () => {
        figure.style.setProperty("--shape", img.naturalWidth / img.naturalHeight);
      });
      img.src = src;
      img.alt = alt || caption || "";
      figure.appendChild(img);
      if (caption) {
        const cap = document.createElement("figcaption");
        cap.textContent = caption;
        figure.appendChild(cap);
      }
      images.appendChild(figure);
    });

  const credits = document.getElementById("w-credits");
  credits.textContent = project.credits || "";
  credits.hidden = !project.credits;

  const sketchLink = document.getElementById("w-sketch");
  sketchLink.hidden = !project.sketch;
  sketchLink.href = "codescape.html#" + project.sketch;
}

function openWindow(project) {
  if (!backdrop.classList.contains("open")) lastFocus = document.activeElement;
  current = project;
  fill(project);
  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
  win.scrollTop = 0;
  history.replaceState(null, "", "#" + project.id);
  document.getElementById("w-close").focus();
}

function closeWindow() {
  backdrop.classList.remove("open");
  document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname);
  if (lastFocus) lastFocus.focus();
}

// previous / next go through the projects the current filter shows
function step(direction) {
  const list = shown.includes(current) ? shown : projects;
  const i = list.indexOf(current);
  openWindow(list[(i + direction + list.length) % list.length]);
}

document.getElementById("w-close").addEventListener("click", closeWindow);
document.getElementById("w-prev").addEventListener("click", () => step(-1));
document.getElementById("w-next").addEventListener("click", () => step(1));
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeWindow();
});
document.addEventListener("keydown", (e) => {
  if (!backdrop.classList.contains("open")) return;
  if (e.key === "Escape") closeWindow();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

show("all");

// open a project straight away if the link names one (gallery.html#id)
const fromLink = projects.find((project) => "#" + project.id === location.hash);
if (fromLink) openWindow(fromLink);
window.addEventListener("hashchange", () => {
  const project = projects.find((p) => "#" + p.id === location.hash);
  if (project) openWindow(project);
});
