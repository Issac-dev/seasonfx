import css from "./style.css?inline";
import { prefersReducedMotion } from "../../core/utils";

export const all = ["moon","bats","embers","web","mist"];
export const supportedEffects = all;
export const season = { start: { month: 10, day: 1 }, end: { month: 10, day: 31 } };

const el = (tag, className, parent, text) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  if (parent) parent.appendChild(node);
  return node;
};

export function mount({ root, effects = all }) {
  const style = el("style", "", root); style.textContent = css;
  const stage = el("div", "sfx-halloween__stage", root);
  stage.setAttribute("aria-hidden", "true");
  if (prefersReducedMotion()) root.classList.add("sfx-still");
  if (effects.includes("moon")) {
    const moon = el("div", "sfx-halloween__moon", stage);
    el("span", "sfx-halloween__moon-cut", moon);
  }
  if (effects.includes("mist")) {
    for (let i=0;i<3;i++) { const fog=el("div","sfx-halloween__fog sfx-halloween__fog--"+i,stage); }
  }
  if (effects.includes("web")) {
    for (let i=0;i<4;i++) el("div","sfx-halloween__web sfx-halloween__web--"+i,stage);
  }
  if (effects.includes("bats")) {
    const flock=el("div","sfx-halloween__flock",stage);
    ["⌁","⌁","⌁","⌁","⌁","⌁"].forEach((v,i)=>{const bat=el("span","sfx-halloween__bat",flock,v);bat.style.setProperty("--i",i);});
  }
  if (effects.includes("embers")) {
    const field=el("div","sfx-halloween__embers",stage);
    for(let i=0;i<34;i++){const ember=el("i","sfx-halloween__ember",field);ember.style.setProperty("--x",((i*37)%100)+"%");ember.style.setProperty("--delay",(-i*.41)+"s");ember.style.setProperty("--rise",(70+i%7*28)+"px");}
  }
  const skyline=el("div","sfx-halloween__skyline",stage);
  for(let i=0;i<9;i++) el("i","sfx-halloween__spire",skyline);
}