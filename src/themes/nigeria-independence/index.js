import css from "./style.css?inline";
import { prefersReducedMotion } from "../../core/utils";
import motif from "./assets/motif.svg";

export const all = ["ribbons","confetti","rosette","green-pulse","stars"];
export const supportedEffects = all;
export const season = { start: { month: 10, day: 1 }, end: { month: 10, day: 3 } };

const symbols = ["〰","✦","✺","◎","✧"];

function addArt(root) {
  const art = document.createElement("img");
  art.className = "sfx-nigeria-independence__art";
  art.src = motif;
  art.alt = "";
  art.draggable = false;
  art.setAttribute("aria-hidden", "true");
  root.appendChild(art);
}

function addDecorations(root, effects) {
  const layer = document.createElement("div");
  layer.className = "sfx-nigeria-independence__field";
  layer.setAttribute("aria-hidden", "true");

  const reduced = prefersReducedMotion();
  const count = reduced ? 8 : 22;

  for (let index = 0; index < count; index++) {
    const effect = effects[index % effects.length];
    if (!effect) continue;

    const item = document.createElement("span");
    item.className = "sfx-nigeria-independence__piece sfx-nigeria-independence__piece--" + effect;
    item.textContent = symbols[all.indexOf(effect)] || "✦";
    item.style.setProperty("--x", ((index * 43 + 7) % 94 + 2) + "%");
    item.style.setProperty("--y", ((index * 29 + 5) % 84 + 4) + "%");
    item.style.setProperty("--delay", (index * -0.73) + "s");
    item.style.setProperty("--size", (12 + (index % 5) * 7) + "px");
    item.style.setProperty("--drift", ((index % 2 ? 1 : -1) * (12 + index % 4 * 5)) + "px");
    layer.appendChild(item);
  }

  root.appendChild(layer);
}

export function mount({ root, effects = all }) {
  const style = document.createElement("style");
  style.textContent = css;
  root.appendChild(style);

  if (prefersReducedMotion()) root.classList.add("sfx-still");
  addArt(root);
  addDecorations(root, effects.filter((effect) => all.includes(effect)));
}
