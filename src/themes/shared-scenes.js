const css = `
.sfx-scene{position:absolute;inset:0;overflow:hidden;pointer-events:none;background:transparent}
.sfx-scene *{box-sizing:border-box;pointer-events:none}
.sfx-scene--halloween .moon{position:absolute;right:3%;top:3%;width:clamp(48px,7vw,86px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3c6,#ffb45f 65%,#bd6748);box-shadow:0 0 18px #ffad5d77;animation:moon-float 8s ease-in-out infinite}
.sfx-scene--halloween .moon:after{content:"";position:absolute;inset:-2% -30% 10% 32%;border-radius:50%;background:#fff}
.sfx-scene--halloween .bat{position:absolute;top:var(--y);left:-5%;font-size:22px;color:#292238;animation:bat-flight var(--speed) linear var(--delay) infinite}
.sfx-scene--halloween .embers i{position:absolute;left:var(--x);bottom:0;width:3px;height:3px;border-radius:50%;background:#ffb45e;box-shadow:0 0 8px 2px #ff743e;animation:ember-rise var(--speed) linear var(--delay) infinite}
.sfx-scene--halloween .web{position:absolute;width:95px;height:95px;border-radius:50%;border:1px solid #8f7d9988;background:repeating-conic-gradient(transparent 0 14deg,#8f7d9988 14.5deg 15deg,transparent 15.5deg 45deg);mask:radial-gradient(circle at 0 0,transparent 0 8px,#000 9px)}
.sfx-scene--halloween .web--0{left:0;top:0}.sfx-scene--halloween .web--1{right:0;top:0;transform:rotate(90deg)}
.sfx-scene--easter .cross{position:absolute;right:5%;bottom:4%;width:9px;height:54px;border-radius:5px;background:#d5b58b;opacity:.8}
.sfx-scene--easter .cross:after{content:"";position:absolute;left:-12px;top:15px;width:33px;height:7px;border-radius:5px;background:#d5b58b}
.sfx-scene--easter .basket{position:absolute;bottom:0;left:2%;width:105px;height:48px;border:4px solid #a96d48;border-radius:0 0 45% 45%;background:repeating-linear-gradient(0deg,#bd8258 0 5px,#d9a16c 6px 10px)}
.sfx-scene--easter .egg{position:absolute;bottom:var(--bottom);left:var(--x);width:22px;height:31px;border-radius:50% 50% 45% 45%;background:repeating-linear-gradient(0deg,#f7c0d0 0 6px,#fff0bd 7px 12px,#b6d9c6 13px 18px);animation:egg-bob 3.4s ease-in-out var(--delay) infinite alternate}
.sfx-scene--easter .ribbon{position:absolute;top:0;left:var(--x);height:76px;width:5px;border-radius:50%;background:#efb0c8aa;transform:rotate(24deg);animation:ribbon-wave 7s ease-in-out infinite alternate}
.sfx-scene--easter .sparkle{position:absolute;left:var(--x);top:var(--y);width:4px;height:4px;border-radius:50%;background:#f2d78e;box-shadow:0 0 8px 2px #fff3bd;animation:star-twinkle 2.5s ease-in-out var(--delay) infinite}
.sfx-scene--easter .petal{position:absolute;left:var(--x);top:-12px;width:8px;height:12px;border-radius:100% 0 100% 0;background:#e9a4bf;animation:petal-fall var(--speed) linear var(--delay) infinite}
.sfx-scene--nigeria-independence .flag-waves{position:absolute;top:0;left:0;display:flex;width:94px;height:56px;opacity:.88;filter:drop-shadow(0 3px 5px #003d2333);transform-origin:top left;transform:rotate(-5deg)}
.sfx-scene--nigeria-independence .flag-waves .i{width:33.333%;height:100%;background:#078b49;animation:flag-panel-wave 4s ease-in-out infinite;transform-origin:top}
.sfx-scene--nigeria-independence .flag-waves .i:nth-child(2){background:#fff;animation-delay:-1.2s}
.sfx-scene--nigeria-independence .flag-waves .i:nth-child(3){animation-delay:-2.4s}
.sfx-scene--nigeria-independence .firework,.sfx-scene--usa-independence .firework{position:absolute;left:var(--x);top:var(--y);width:5px;height:5px;border-radius:50%;animation:firework 2.8s ease-out var(--delay) infinite}
.sfx-scene--nigeria-independence .firework i,.sfx-scene--usa-independence .firework i{position:absolute;left:50%;top:50%;width:2px;height:clamp(12px,2vw,24px);border-radius:50%;background:linear-gradient(#fff,#ffd56b,transparent);transform-origin:50% 0;transform:rotate(var(--angle));filter:drop-shadow(0 0 3px #fff)}
.sfx-scene--nigeria-independence .confetti i,.sfx-scene--usa-independence .confetti i{position:absolute;left:var(--x);top:-5%;width:4px;height:8px;background:#fff;animation:confetti-drop var(--speed) linear var(--delay) infinite}
.sfx-scene--nigeria-independence .confetti i:nth-child(3n){background:#075d35}
.sfx-scene--nigeria-election .ballot{position:absolute;right:3%;bottom:3%;width:48px;height:62px;background:linear-gradient(135deg,#fff,#dcebe0);border:1px solid #c6d9cc;border-radius:4px;box-shadow:0 5px 12px #00180f22;animation:ballot-dip 5s ease-in-out infinite}
.sfx-scene--nigeria-election .ballot:before{content:"";position:absolute;inset:8px;border:1px solid #c6d9cc;background:repeating-linear-gradient(0deg,transparent 0 9px,#c6d9cc 10px 11px)}
.sfx-scene--nigeria-election .ballot:after{content:"";position:absolute;left:15px;top:20px;width:15px;height:9px;border-left:3px solid #13985a;border-bottom:3px solid #13985a;transform:rotate(-45deg)}
.sfx-scene--nigeria-election .ribbon{position:absolute;top:0;left:var(--x);height:70px;width:5px;border-radius:50%;background:#13985a88;transform:rotate(var(--tilt));animation:ribbon-wave 7s ease-in-out infinite alternate}
.sfx-scene--nigeria-election .confetti i{position:absolute;left:var(--x);top:-5%;width:4px;height:8px;background:#d8ffe8;animation:confetti-drop var(--speed) linear var(--delay) infinite}
.sfx-scene--nigeria-election .confetti i:nth-child(2n){background:#16a66a}
.sfx-scene--nigeria-election .star,.sfx-scene--uefa-champions-league .star{position:absolute;width:5px;height:5px;background:#e4f4ff;clip-path:polygon(50% 0,62% 36%,100% 38%,70% 60%,80% 100%,50% 76%,20% 100%,30% 60%,0 38%,38% 36%);animation:star-twinkle 3s ease-in-out infinite alternate}
.sfx-scene--usa-independence .flag{position:absolute;right:2%;bottom:2%;width:88px;height:50px;overflow:hidden;border-radius:2px;box-shadow:0 4px 12px #0002;animation:flag-wave 5s ease-in-out infinite;background:repeating-linear-gradient(180deg,#c93b50 0 7.69%,#fff 7.69% 15.38%)}
.sfx-scene--usa-independence .canton{position:absolute;z-index:2;left:0;top:0;width:42%;height:54%;background:#183568 radial-gradient(#fff 1px,transparent 1.5px);background-size:10px 8px}
.sfx-scene--usa-independence .streamer{position:absolute;left:var(--x);top:0;width:4px;height:52px;border-radius:50%;background:linear-gradient(#e95a68,#fff,#d9b56c);animation:stream-down 8s ease-in-out var(--delay) infinite}
.sfx-scene--uefa-champions-league .ring{position:absolute;right:2%;bottom:1%;width:82px;aspect-ratio:1;border:1px solid #5a9ed477;border-radius:50%;transform:rotateX(68deg);animation:orbit 17s linear infinite}
.sfx-scene--uefa-champions-league .ring--1{width:60px;border-style:dashed;animation-duration:12s;animation-direction:reverse}
.sfx-scene--uefa-champions-league .ring--2{width:105px;opacity:.4;animation-duration:25s}
.sfx-scene--uefa-champions-league .ring i{position:absolute;left:50%;top:-4px;width:7px;height:7px;border-radius:50%;background:#fff;box-shadow:0 0 9px 3px #62baff}
.sfx-scene--uefa-champions-league .comet{position:absolute;left:-20%;top:var(--y);width:70px;height:1px;background:linear-gradient(90deg,transparent,#fff,#8bd0ff,transparent);filter:drop-shadow(0 0 4px #70bfff);transform:rotate(-28deg);animation:comet-flight 10s linear var(--delay) infinite}
@keyframes moon-float{50%{transform:translateY(-5px)}}
@keyframes bat-flight{to{transform:translateX(115vw) translateY(-8px)}}
@keyframes ember-rise{0%{transform:translateY(0);opacity:0}15%{opacity:.8}100%{transform:translateY(-25vh) translateX(15px);opacity:0}}
@keyframes egg-bob{to{transform:translateY(-5px) rotate(7deg)}}
@keyframes petal-fall{to{transform:translateY(105vh) translateX(25px) rotate(360deg);opacity:0}}
@keyframes flag-wave{50%{transform:rotate(-2deg) skewY(-2deg)}}
@keyframes flag-panel-wave{50%{transform:skewY(2deg) scaleY(1.015)}}
@keyframes firework{0%{transform:scale(.1);opacity:0}12%{opacity:1}100%{transform:scale(1);opacity:0}}
@keyframes ribbon-wave{to{transform:translateX(8px) rotate(calc(var(--tilt) + 8deg))}}
@keyframes confetti-drop{to{transform:translateY(45vh) rotate(360deg);opacity:0}}
@keyframes ballot-dip{50%{transform:translateY(-5px) rotate(2deg)}}
@keyframes stream-down{to{transform:translateY(60vh) rotate(180deg)}}
@keyframes orbit{to{rotate:360deg}}
@keyframes comet-flight{0%{transform:translate(-10vw,0) rotate(-28deg);opacity:0}12%{opacity:1}100%{transform:translate(130vw,20vh) rotate(-28deg);opacity:0}}
@keyframes star-twinkle{50%{opacity:.25;transform:scale(1.4)}}
.sfx-still .sfx-scene *{animation:none!important}
@media(prefers-reduced-motion:reduce){.sfx-scene *{animation:none!important}}
`;
const make=(type,root,effects)=>{
 const style=document.createElement("style");style.textContent=css;root.appendChild(style);
 const stage=document.createElement("div");stage.className="sfx-scene sfx-scene--"+type;stage.setAttribute("aria-hidden","true");root.appendChild(stage);
 const add=(cls,parent=stage)=>{const n=document.createElement("div");n.className=cls;parent.appendChild(n);return n};
 const many=(parent,cls,count,setup)=>{for(let i=0;i<count;i++){const n=document.createElement("i");n.className=cls;setup?.(n,i);parent.appendChild(n)}};
 if(type==="halloween"){
  if(effects.includes("moon"))add("moon");
  if(effects.includes("web"))for(let i=0;i<2;i++)add("web web--"+i);
  if(effects.includes("bats"))for(let i=0;i<3;i++){const n=add("bat");n.textContent="✦";n.style.setProperty("--y",(3+i*5)+"%");n.style.setProperty("--speed",(22+i*4)+"s");n.style.setProperty("--delay",(-i*5)+"s")}
  if(effects.includes("embers")){const f=add("embers");many(f,"",12,(n,i)=>{n.style.setProperty("--x",(i*37%100)+"%");n.style.setProperty("--speed",(7+i%5)+"s");n.style.setProperty("--delay",(-i*.6)+"s")})}
 }else if(type==="easter"){
  if(effects.includes("cross"))add("cross");
  if(effects.includes("eggs")){add("basket");for(let i=0;i<3;i++){const n=add("egg");n.style.setProperty("--x",(5+i*8)+"%");n.style.setProperty("--bottom",(i*4)+"px");n.style.setProperty("--delay",(-i*.5)+"s")}}
  if(effects.includes("ribbons"))for(let i=0;i<2;i++){const n=add("ribbon");n.style.setProperty("--x",(4+i*90)+"%")}
  if(effects.includes("spring-sparkle"))many(stage,"sparkle",10,(n,i)=>{n.style.setProperty("--x",(i%2?92:3)+"%");n.style.setProperty("--y",(i*17%75)+"%");n.style.setProperty("--delay",(-i*.4)+"s")});
  if(effects.includes("petals"))many(stage,"petal",8,(n,i)=>{n.style.setProperty("--x",(i%2?94:2)+"%");n.style.setProperty("--speed",(14+i%5)+"s");n.style.setProperty("--delay",(-i*1.1)+"s")});
 }else if(type==="nigeria-independence"){
  if(effects.includes("ribbons")){const f=add("flag-waves");for(let i=0;i<3;i++)add("i",f)}
  if(effects.includes("rosette")){for(let i=0;i<2;i++){const b=add("firework");b.style.setProperty("--x",(i?92:8)+"%");b.style.setProperty("--y",(i?10:15)+"%");b.style.setProperty("--delay",(-i*1.3)+"s");many(b,"",10,(n,j)=>n.style.setProperty("--angle",(j*36)+"deg"))}}
  if(effects.includes("confetti")){const f=add("confetti");many(f,"",18,(n,i)=>{n.style.setProperty("--x",(i*29%100)+"%");n.style.setProperty("--speed",(9+i%5)+"s");n.style.setProperty("--delay",(-i*.5)+"s")})}
  if(effects.includes("green-pulse")){for(let i=0;i<2;i++){const n=add("civic-ring");n.style.cssText="position:absolute;left:"+(i?96:4)+"%;top:"+(i?95:5)+"%;width:30px;height:30px;border:1px solid #078b4966;border-radius:50%;animation:firework 3s infinite"}}
  if(effects.includes("stars"))many(stage,"star",8,(n,i)=>{n.style.left=(i%2?95:4)+"%";n.style.top=(i*13%80)+"%"});
 }else if(type==="nigeria-election"){
  if(effects.includes("ballot"))add("ballot");
  if(effects.includes("pulse")){const n=add("ribbon");n.style.cssText="left:0;top:0;width:2px;height:100vh;background:linear-gradient(transparent,#13985a55,transparent)"}
  if(effects.includes("ribbons"))for(let i=0;i<2;i++){const n=add("ribbon");n.style.setProperty("--x",(i?96:4)+"%");n.style.setProperty("--tilt",(i?"-12deg":"12deg"))}
  if(effects.includes("confetti")){const f=add("confetti");many(f,"",12,(n,i)=>{n.style.setProperty("--x",(i*31%100)+"%");n.style.setProperty("--speed",(10+i%5)+"s");n.style.setProperty("--delay",(-i*.7)+"s")})}
  if(effects.includes("civic-stars"))many(stage,"star",8,(n,i)=>{n.style.left=(i%2?96:3)+"%";n.style.top=(i*13%80)+"%"});
 }else if(type==="usa-independence"){
  if(effects.includes("stripes")){const f=add("flag");add("canton",f)}
  if(effects.includes("fireworks"))for(let i=0;i<3;i++){const b=add("firework");b.style.setProperty("--x",(i===1?94:i===0?6:50)+"%");b.style.setProperty("--y",(i===1?8:12)+"%");b.style.setProperty("--delay",(-i*.9)+"s");many(b,"",10,(n,j)=>n.style.setProperty("--angle",(j*36)+"deg"))}
  if(effects.includes("streamers"))many(stage,"streamer",6,(n,i)=>{n.style.setProperty("--x",(i%2?96:2)+"%");n.style.setProperty("--delay",(-i*.9)+"s")});
  if(effects.includes("stars")||effects.includes("sparkle"))many(stage,"star",10,(n,i)=>{n.style.left=(i%2?96:3)+"%";n.style.top=(i*9%80)+"%"});
 }else if(type==="uefa-champions-league"){
  if(effects.includes("halo")||effects.includes("orbit"))for(let i=0;i<3;i++){const r=add("ring ring--"+i);add("i",r)}
  if(effects.includes("comet"))for(let i=0;i<2;i++){const c=add("comet");c.style.setProperty("--y",(i?12:22)+"%");c.style.setProperty("--delay",(-i*4)+"s")}
  if(effects.includes("stars")||effects.includes("sparkle"))many(stage,"star",12,(n,i)=>{n.style.setProperty("--x",(i%2?96:3)+"%");n.style.setProperty("--y",(i*13%85)+"%");n.style.setProperty("--delay",(-i*.4)+"s")});
 }
};
export function mountScene(type,{root,effects}){make(type,root,effects);if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)root.classList.add("sfx-still");}
