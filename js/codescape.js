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
  const frame = block.querySelector("iframe");
  frame.title = sketch.title;
  frame.src = sketch.folder;
  block.querySelector("h2").textContent = sketch.title;
  block.querySelector(".year").textContent = sketch.year;
  block.querySelector(".how").textContent = sketch.how;
  block.querySelector(".sketch-text").textContent = sketch.text;

  block.querySelector(".restart").addEventListener("click", () => {
    frame.src = sketch.folder; // reloads the sketch from the start
  });
  // fullscreen shows the player (sketch + exit button) on its own
  const player = block.querySelector(".player");
  block.querySelector(".fullscreen").addEventListener("click", () => {
    if (player.requestFullscreen) player.requestFullscreen();
    else window.open(sketch.folder, "_blank");
  });
  block.querySelector(".exit-full").addEventListener("click", () => document.exitFullscreen());
  const code = block.querySelector(".view-code");
  if (sketch.code) code.href = sketch.code;
  else code.remove();

  list.appendChild(block);
});

// the blocks are built after the page loads, so scroll to #id once they exist
if (location.hash) {
  const target = document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
}
