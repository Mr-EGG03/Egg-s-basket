// codescape.js: one player per sketch in content/sketches.js,
// with "Jump to" buttons at the top. codescape.html#id jumps to that sketch.

const jump = document.getElementById("jump");
const list = document.getElementById("sketches");
const template = document.getElementById("sketch-template");

sketches.forEach((sketch) => {
  // jump-to button
  const button = document.createElement("a");
  button.className = "btn pop";
  button.href = "#" + sketch.id;
  button.textContent = sketch.title;
  jump.appendChild(button);

  // the sketch block, copied from the <template> in codescape.html
  const block = template.content.firstElementChild.cloneNode(true);
  block.id = sketch.id;
  block.querySelector("h2").textContent = sketch.title;
  block.querySelector(".year").textContent = sketch.year;
  block.querySelector(".how").textContent = sketch.how || "";
  block.querySelector(".sketch-text").textContent = sketch.text;

  // one player, or several stacked players when the sketch has  parts
  const playerColumn = block.firstElementChild;
  if (sketch.parts) {
    const stack = document.createElement("div");
    stack.className = "players";
    sketch.parts.forEach((part) => {
      const column = playerColumn.cloneNode(true);
      const label = document.createElement("h3");
      label.className = "part-title";
      label.textContent = part.title;
      const how = document.createElement("p");
      how.className = "how";
      how.textContent = part.how;
      column.prepend(label, how);
      setUpPlayer(column, part, sketch);
      stack.appendChild(column);
    });
    playerColumn.replaceWith(stack);
  } else {
    setUpPlayer(playerColumn, sketch, sketch);
  }

  list.appendChild(block);
});

// the blocks are built after the page loads, so scroll to #id once they exist
if (location.hash) {
  const target = document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
}

// wires up one player: its iframe, Restart, Fullscreen and View code
function setUpPlayer(column, part, sketch) {
  const frame = column.querySelector("iframe");
  frame.title = part === sketch ? sketch.title : `${sketch.title}: ${part.title}`;
  frame.src = part.folder;
  column.querySelector(".restart").addEventListener("click", () => {
    frame.src = part.folder; // reloads the sketch from the start
  });
  // fullscreen shows the player (sketch + exit button) on its own
  const player = column.querySelector(".player");
  column.querySelector(".fullscreen").addEventListener("click", () => {
    if (player.requestFullscreen) player.requestFullscreen();
    else window.open(part.folder, "_blank");
  });
  column.querySelector(".exit-full").addEventListener("click", () => document.exitFullscreen());
  const code = column.querySelector(".view-code");
  if (part.code) code.href = part.code;
  else code.remove();
}
