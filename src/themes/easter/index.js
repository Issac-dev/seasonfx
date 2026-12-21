import css from "./style.css?inline";
import { prefersReducedMotion } from "../../core/utils";
export const all=["cross","eggs","petals","ribbons","spring-sparkle"];
export const supportedEffects=all;
const el=(tag,cls,parent,text)=>{const n=document.createElement(tag);n.className=cls;if(text)n.textContent=text;if(parent)parent.appendChild(n);return n;};
export function mount({root,effects=all}){
 const style=el("style","",root);style.textContent=css;
 const stage=el("div","sfx-easter__stage",root);stage.setAttribute("aria-hidden","true");
 if(prefersReducedMotion())root.classList.add("sfx-still");
 if(effects.includes("cross")){const sunrise=el("div","sfx-easter__sunrise",stage);el("span","sfx-easter__cross-v",sunrise);el("span","sfx-easter__cross-h",sunrise);}
 if(effects.includes("eggs")){const basket=el("div","sfx-easter__basket",stage);for(let i=0;i<5;i++){const egg=el("i","sfx-easter__egg",basket);egg.style.setProperty("--i",i);}}
 if(effects.includes("petals")){const garden=el("div","sfx-easter__garden",stage);for(let i=0;i<18;i++){const p=el("i","sfx-easter__petal",garden);p.style.setProperty("--x",(i*17%100)+"%");p.style.setProperty("--delay",(-i*.7)+"s");}}
 if(effects.includes("ribbons")){for(let i=0;i<3;i++){const r=el("i","sfx-easter__ribbon sfx-easter__ribbon--"+i,stage);}}
 if(effects.includes("spring-sparkle")){const field=el("div","sfx-easter__sparkles",stage);for(let i=0;i<22;i++){const s=el("i","sfx-easter__spark",field);s.style.setProperty("--x",(i*31%100)+"%");s.style.setProperty("--y",(i*19%80+8)+"%");s.style.setProperty("--delay",(-i*.4)+"s");}}
}