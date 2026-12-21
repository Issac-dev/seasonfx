import css from "./style.css?inline";
import { prefersReducedMotion } from "../../core/utils";
import motif from "./assets/motif.svg";

// Ramadan follows the Hijri lunar calendar, so it has no fixed Gregorian
// date range. The theme can be enabled manually whenever it is needed.
export const all = [
  "lanterns",
  "crescent",
  "stars",
  "arch",
  "glow"
];

export const supportedEffects = all;

function addLayer(root, className) {
  const layer = document.createElement("div");
  layer.className = className;
  layer.setAttribute("aria-hidden", "true");
  root.appendChild(layer);
  return layer;
}

function mountLanterns(root) {
  const layer = addLayer(root, "sfx-ramadan-lanterns");
  const positions = [
    { x: "14%", y: "7%", scale: "0.78", delay: "-1.2s" },
    { x: "50%", y: "2%", scale: "1", delay: "-2.8s" },
    { x: "86%", y: "8%", scale: "0.7", delay: "-0.4s" }
  ];

  positions.forEach((position, index) => {
    const lantern = document.createElement("span");
    lantern.className = "sfx-ramadan-lantern";
    lantern.style.setProperty("--x", position.x);
    lantern.style.setProperty("--y", position.y);
    lantern.style.setProperty("--scale", position.scale);
    lantern.style.setProperty("--delay", position.delay);
    lantern.dataset.position = String(index + 1);

    const light = document.createElement("span");
    light.className = "sfx-ramadan-lantern__light";
    lantern.appendChild(light);
    layer.appendChild(lantern);
  });
}

function mountCrescent(root) {
  const image = document.createElement("img");
  image.className = "sfx-ramadan-crescent";
  image.src = motif;
  image.alt = "";
  image.draggable = false;
  image.setAttribute("aria-hidden", "true");
  root.appendChild(image);
}

function mountStars(root) {
  const layer = addLayer(root, "sfx-ramadan-stars");
  const symbols = ["✦", "✧", "·", "✦", "⋆"];
  const count = prefersReducedMotion() ? 10 : 24;

  for (let index = 0; index < count; index++) {
    const star = document.createElement("span");
    star.className = "sfx-ramadan-star";
    star.textContent = symbols[index % symbols.length];
    star.style.setProperty("--x", `${(index * 41 + 8) % 96}%`);
    star.style.setProperty("--y", `${(index * 29 + 11) % 88}%`);
    star.style.setProperty("--size", `${8 + (index % 4) * 4}px`);
    star.style.setProperty("--delay", `${(index % 7) * -0.65}s`);
    star.style.setProperty("--duration", `${2.8 + (index % 5) * 0.7}s`);
    layer.appendChild(star);
  }
}

function mountArch(root) {
  const layer = addLayer(root, "sfx-ramadan-arches");

  [0, 1, 2].forEach((index) => {
    const arch = document.createElement("span");
    arch.className = "sfx-ramadan-arch";
    arch.style.setProperty("--arch-index", String(index));
    layer.appendChild(arch);
  });
}

function mountGlow(root) {
  addLayer(root, "sfx-ramadan-glow");
}

export function mount({ root, effects = all }) {
  const style = document.createElement("style");
  style.textContent = css;
  root.appendChild(style);

  const reducedMotion = prefersReducedMotion();
  if (reducedMotion) root.classList.add("sfx-still");

  if (effects.includes("glow")) mountGlow(root);
  if (effects.includes("arch")) mountArch(root);
  if (effects.includes("stars")) mountStars(root);
  if (effects.includes("lanterns")) mountLanterns(root);
  if (effects.includes("crescent")) mountCrescent(root);
}
