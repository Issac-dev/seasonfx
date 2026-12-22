import css from "./style.css?inline";
import motif from "./assets/motif.svg";
import { prefersReducedMotion } from "../../core/utils";

export const all = ["cross", "eggs", "petals", "ribbons", "spring-sparkle"];
export const supportedEffects = all;

// Easter moves each year; a fixed Gregorian date range would hide the theme
// during part of its valid season. Keep it manually selectable year-round.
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

  const icons = { cross: "✝", eggs: "◉", petals: "✿", ribbons: "〰", "spring-sparkle": "✧" };
  const positions = [
    [4, 12], [15, 7], [29, 5], [44, 8], [60, 5], [76, 8], [93, 13],
    [3, 35], [5, 60], [8, 82], [20, 92], [38, 95], [58, 94], [78, 93],
    [94, 82], [97, 57], [95, 36]
  ];
  const count = prefersReducedMotion() ? 5 : positions.length;
  for (let i = 0; i < count; i++) {
    const effect = effects[i % effects.length];
    if (!effect) break;
    const piece = document.createElement("span");
    piece.className = `sfx-piece sfx-piece--${effect}`;
    piece.textContent = icons[effect] || "✧";
    piece.style.setProperty("--x", `${positions[i][0]}%`);
    piece.style.setProperty("--y", `${positions[i][1]}%`);
    piece.style.setProperty("--delay", `${i * -0.8}s`);
    piece.style.setProperty("--size", `${16 + (i % 4) * 7}px`);
    root.appendChild(piece);
  }
  if (prefersReducedMotion()) root.classList.add("sfx-still");
}
