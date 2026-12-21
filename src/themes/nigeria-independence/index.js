import css from "./style.css?inline";
import { prefersReducedMotion } from "../../core/utils";
export const all=["ribbons","confetti","rosette","green-pulse","stars"];
export const supportedEffects=all;
export const season={start:{month:10,day:1},end:{month:10,day:3}};
const el=(t,c,p,txt)=>{const n=document.createElement(t);n.className=c;if(txt)n.textContent=txt;if(p)p.appendChild(n);return n;};
export function mount({root,effects=all}){
 const st=el("style","",root);st.textContent=css;const stage=el("div","sfx-nigeria-independence__stage",root);stage.setAttribute("aria-hidden","true");if(prefersReducedMotion())root.classList.add("sfx-still");
 if(effects.includes("rosette")){const sun=el("div","sfx-nigeria-independence__rosette",stage);for(let i=0;i<16;i++)el("i","sfx-nigeria-independence__ray",sun);}
 if(effects.includes("ribbons")){for(let i=0;i<3;i++)el("i","sfx-nigeria-independence__ribbon sfx-nigeria-independence__ribbon--"+i,stage);}
 if(effects.includes("confetti")){const c=el("div","sfx-nigeria-independence__confetti",stage);for(let i=0;i<48;i++){const p=el("i","sfx-nigeria-independence__confetto",c);p.style.setProperty("--x",(i*29%100)+"%");p.style.setProperty("--delay",(-i*.19)+"s");p.style.setProperty("--fall",(65+i%6*30)+"vh");}}
 if(effects.includes("green-pulse")){el("div","sfx-nigeria-independence__pulse",stage);}
 if(effects.includes("stars")){const s=el("div","sfx-nigeria-independence__stars",stage);for(let i=0;i<20;i++){const p=el("i","sfx-nigeria-independence__star",s);p.style.setProperty("--x",(i*23%100)+"%");p.style.setProperty("--y",(i*37%78+5)+"%");p.style.setProperty("--delay",(-i*.5)+"s");}}
}