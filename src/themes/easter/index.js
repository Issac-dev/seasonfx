import css from "./style.css?inline";
import motif from "./assets/motif.svg";
import { prefersReducedMotion } from "../../core/utils";
export const all = ["cross", "eggs", "petals", "ribbons", "spring-sparkle"];
export const supportedEffects = all;
export const season = { start: { month: 3, day: 15 }, end: { month: 4, day: 30 } };
export function mount({ root, effects = all }) {
  const style = document.createElement("style"); style.textContent = css; root.appendChild(style);
  const art = document.createElement("img"); art.className = "sfx-art"; art.src = motif; art.alt = ""; art.draggable = false; root.appendChild(art);
  const icons = { cross: "✝", eggs: "◉", petals: "✿", ribbons: "〰", "spring-sparkle": "✧" };
  const count = prefersReducedMotion() ? 4 : 15;
  for (let i = 0; i < count; i++) {
    const effect = effects[i % effects.length]; if (!effect) break;
    const piece = document.createElement("span");
    piece.className = `sfx-piece sfx-piece--${effect}`; piece.textContent = icons[effect];
    piece.style.setProperty("--x", `${(i * 37 + 7) % 96}%`); piece.style.setProperty("--y", `${(i * 23 + 12) % 82}%`);
    piece.style.setProperty("--delay", `${i * -1.1}s`); piece.style.setProperty("--size", `${14 + (i % 4) * 8}px`); root.appendChild(piece);
  }
  if (prefersReducedMotion()) root.classList.add("sfx-still");
}
