import css from "./style.css?inline";
import { prefersReducedMotion } from "../../core/utils";
export const all=["ballot","ribbons","confetti","civic-stars","pulse"];
export const supportedEffects=all;
const el=(t,c,p,txt)=>{const n=document.createElement(t);n.className=c;if(txt)n.textContent=txt;if(p)p.appendChild(n);return n;};
export function mount({root,effects=all}){
 const st=el("style","",root);st.textContent=css;const stage=el("div","sfx-nigeria-election__stage",root);stage.setAttribute("aria-hidden","true");if(prefersReducedMotion())root.classList.add("sfx-still");
 if(effects.includes("ballot")){const card=el("div","sfx-nigeria-election__ballot",stage);el("div","sfx-nigeria-election__paper",card);el("div","sfx-nigeria-election__check",card);el("div","sfx-nigeria-election__box",stage);el("div","sfx-nigeria-election__slot",stage);}
 if(effects.includes("ribbons")){for(let i=0;i<2;i++)el("i","sfx-nigeria-election__ribbon sfx-nigeria-election__ribbon--"+i,stage);}
 if(effects.includes("confetti")){const c=el("div","sfx-nigeria-election__confetti",stage);for(let i=0;i<32;i++){const p=el("i","sfx-nigeria-election__confetto",c);p.style.setProperty("--x",(i*31%100)+"%");p.style.setProperty("--delay",(-i*.37)+"s");}}
 if(effects.includes("civic-stars")){const s=el("div","sfx-nigeria-election__stars",stage);for(let i=0;i<16;i++){const p=el("i","sfx-nigeria-election__star",s);p.style.setProperty("--x",(i*19%100)+"%");p.style.setProperty("--y",(i*29%75+8)+"%");}}
 if(effects.includes("pulse"))el("div","sfx-nigeria-election__pulse",stage);
}