// cards.js: builds a project card from one entry in content/projects.js
// Give it a link (href) or a function to run when clicked (onClick).

function makeCard(project, { href, onClick } = {}) {
  const card = document.createElement(href ? "a" : "button");
  card.className = "card pop";
  if (href) card.href = href;
  else card.type = "button";

  const img = document.createElement("img");
  img.src = project.cover;
  img.alt = project.coverAlt || "";
  img.loading = "lazy";
  card.appendChild(img);

  const body = document.createElement("div");
  body.className = "card-body";
  const title = document.createElement("h3");
  title.textContent = project.title;
  body.append(title, makeTags(project.tags));
  card.appendChild(body);

  if (onClick) card.addEventListener("click", () => onClick(project));
  return card;
}

function makeTags(tags) {
  const list = document.createElement("ul");
  list.className = "tags";
  (tags || []).forEach((tag) => {
    const li = document.createElement("li");
    li.textContent = tag;
    list.appendChild(li);
  });
  return list;
}

// small helper: set the text of an element by id
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
