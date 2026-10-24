const yearNode = document.querySelector("[data-year]");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const header = document.querySelector("[data-header]");
const setHeaderState = () => {
  if (!header) {
    return;
  }
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

// Load the external viewer only when a reader expands the presentation.
document.querySelectorAll("[data-presentation-preview]").forEach((preview) => {
  preview.addEventListener("toggle", () => {
    const frame = preview.querySelector("iframe[data-src]");
    if (preview.open && frame) {
      frame.src = frame.dataset.src;
      frame.removeAttribute("data-src");
    }
  });
});
