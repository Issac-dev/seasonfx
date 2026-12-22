import css from "./style.css?inline";
import { prefersReducedMotion } from "../../core/utils";
import motif from "./assets/motif.svg";

export const all = ["lanterns", "crescent", "stars", "arch", "glow"];
export const supportedEffects = all;

// Ramadan follows the Hijri calendar. Do not gate it with fixed Gregorian dates.
// It remains available whenever a site owner selects it.

const perimeterPositions = [
  [5, 18], [12, 8], [22, 6], [34, 5], [46, 7], [58, 5], [70, 7], [82, 6], [94, 16],
  [3, 38], [5, 62], [8, 82], [18, 91], [31, 94], [45, 92], [59, 94], [73, 92], [87, 91],
  [96, 38], [94, 62], [91, 82]
];

export function mount({ root, effects = all }) {
  const active = new Set(effects.length ? effects : all);
  root.classList.add("sfx-ramadan");

  const style = document.createElement("style");
  style.textContent = css;
  root.appendChild(style);

  const art = document.createElement("img");
  art.className = "sfx-art";
  art.src = motif;
  art.alt = "";
  art.draggable = false;
  art.dataset.effects = [...active].join(" ");
  root.appendChild(art);

  if (active.has("stars") || active.has("glow")) {
    const count = prefersReducedMotion() ? 8 : 21;
    for (let index = 0; index < count; index++) {
      const [x, y] = perimeterPositions[index];
      const star = document.createElement("span");
      star.className = "sfx-ramadan-star";
      star.textContent = index % 4 === 0 ? "✦" : "✧";
      star.style.setProperty("--x", `${x}%`);
      star.style.setProperty("--y", `${y}%`);
      star.style.setProperty("--delay", `${index * -0.37}s`);
      star.style.setProperty("--size", `${10 + (index % 4) * 5}px`);
      root.appendChild(star);
    }
  }

  if (prefersReducedMotion()) root.classList.add("sfx-still");
}
