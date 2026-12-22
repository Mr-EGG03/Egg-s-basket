// about.js: fills the About page from content/about.js and content/projects.js

const portrait = document.getElementById("portrait");
portrait.src = about.portrait;
portrait.alt = about.portraitAlt || "";
setText("bio", about.bio);
document.getElementById("cv").href = about.cv;

// skills & tools: one box per group
const skills = document.getElementById("skills");
about.skills.forEach((skill) => {
  const box = document.createElement("div");
  box.className = "skill-box pop";
  const title = document.createElement("h3");
  title.textContent = skill.group;
  const list = document.createElement("ul");
  skill.items.filter(Boolean).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  box.append(title, list);
  skills.appendChild(box);
});

// contact links (empty links are skipped)
const contact = document.getElementById("contact-list");
about.contact
  .filter((item) => item.link)
  .forEach((item) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "btn pop";
    a.href = item.link;
    a.textContent = item.label;
    li.appendChild(a);
    contact.appendChild(li);
  });

// the text and photo collage to the right of the before & after slider
setText("story-title", hobbyStory.title);
setText("story-text", hobbyStory.text);
const collage = document.getElementById("collage");
const photos = hobbyStory.images.filter(([src]) => src);
collage.dataset.count = photos.length;
photos.forEach(([src, alt]) => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt || "";
  collage.appendChild(img);
});
if (!photos.length) collage.textContent = "Photo collage goes here";

// hobby highlights open their window on the Gallery page
const hobbyGrid = document.getElementById("hobby-grid");
projects
  .filter((project) => project.hobby)
  .forEach((project) => hobbyGrid.appendChild(makeCard(project, { href: "gallery.html#" + project.id })));
