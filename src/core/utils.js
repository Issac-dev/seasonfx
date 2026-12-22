
export function createContainer(theme) {
  const container = document.createElement("div");
  container.id = `seasonfx-root-${theme}`;
  container.className = `sfx-${theme}`;
  container.dataset.seasonfxTheme = theme;
  container.setAttribute("aria-hidden", "true");
  Object.assign(container.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: "20",
    isolation: "isolate",
    background: "transparent"
  });
  return container;
}
export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
