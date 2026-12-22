import css from "./style.css?inline";
import { prefersReducedMotion } from "../../core/utils";
import motif from "./assets/motif.svg";

export const all = [
  "lanterns",
  "crescent",
  "stars",
  "arch",
  "glow"
];
export const supportedEffects = all;
export const season = {
  start: { month: 2, day: 1 },
  end: { month: 4, day: 30 }
};

export function mount({ root, effects = all }) {
  const style = document.createElement("style");
  style.textContent = css;
  root.appendChild(style);
  const art = document.createElement("img");
  art.className = "sfx-art";
  art.src = motif;
  art.alt = "";
  art.draggable = false;
  root.appendChild(art);

  const count = prefersReducedMotion() ? 4 : 18;
  for (let index = 0; index < count; index++) {
    const effect = effects[index % effects.length];
    if (!effect) break;
    const piece = document.createElement("span");
    piece.className = `sfx-piece sfx-piece--${effect}`;
    piece.textContent = ["✦", "☾", "✧", "⌒", "·"][index % 5];
    piece.style.setProperty("--x", `${index % 2 ? 92 + (index % 4) : 2 + (index % 4)}%`);
    piece.style.setProperty("--y", `${(index * 17 + 5) % 78}%`);
    piece.style.setProperty("--delay", `${index * -1.35}s`);
    piece.style.setProperty("--size", `${12 + (index % 4) * 8}px`);
    root.appendChild(piece);
  }
  if (prefersReducedMotion()) root.classList.add("sfx-still");
}

