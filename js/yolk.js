// yolk.js: starts the yolk animation (css/yolk.css) on every button, tab and card.
// Links to another page wait a moment so you can see it before the page changes.

const YOLK_WAIT = 350; // milliseconds before the next page or window opens
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// no animation means nothing to wait for
function yolkWait() {
  return lessMotion.matches ? 0 : YOLK_WAIT;
}

function startYolk(el, e) {
  const rect = el.getBoundingClientRect();
  // a key press has no mouse position (detail is 0), so start in the middle
  const x = e.detail ? e.clientX - rect.left : rect.width / 2;
  const y = e.detail ? e.clientY - rect.top : rect.height / 2;
  el.style.setProperty("--x", x + "px");
  el.style.setProperty("--y", y + "px");
  el.style.setProperty("--reach", Math.hypot(rect.width, rect.height) + "px");
  el.classList.remove("yolk");
  void el.offsetWidth; // lets the animation start again on a quick second click
  el.classList.add("yolk");
}

// true for a normal click on a link that opens another page in this tab
function leavesPage(link, e) {
  if (!link.href || link.target === "_blank" || link.hasAttribute("download")) return false;
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return false;
  const url = new URL(link.href);
  const samePage = url.pathname === location.pathname && url.hash;
  return url.protocol === location.protocol && !samePage;
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("a.pop, button.pop, nav a");
  if (!el || lessMotion.matches) return;
  startYolk(el, e);
  if (leavesPage(el, e)) {
    e.preventDefault();
    setTimeout(() => (location.href = el.href), YOLK_WAIT);
  }
});

document.addEventListener("animationend", (e) => {
  if (e.animationName === "yolk") e.target.classList.remove("yolk");
});
