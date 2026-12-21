const css = `
.sfx-scene{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.sfx-scene *{box-sizing:border-box;pointer-events:none}
.sfx-scene__layer{position:absolute;inset:0;overflow:hidden}
.sfx-scene--halloween{background:linear-gradient(#101126,#282039 72%,#100f1b)}
.sfx-scene--halloween .moon{position:absolute;right:13%;top:12%;width:clamp(90px,15vw,180px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3c6,#ffb45f 65%,#bd6748);box-shadow:0 0 35px #ffad5d99,0 0 130px #ff8b4055;animation:moon-float 8s ease-in-out infinite}
.sfx-scene--halloween .moon:after{content:"";position:absolute;inset:-2% -30% 10% 32%;border-radius:50%;background:#171528}
.sfx-scene--halloween .bat{position:absolute;top:var(--y);left:-10%;font-size:clamp(22px,3vw,38px);color:#070711;animation:bat-flight var(--speed) linear var(--delay) infinite}
.sfx-scene--halloween .fog{position:absolute;left:-20%;bottom:var(--bottom);width:140%;height:16vh;border-radius:50%;filter:blur(25px);background:linear-gradient(90deg,transparent,#b6a4c344,transparent);animation:fog-drift 18s ease-in-out infinite alternate}
.sfx-scene--halloween .embers i{position:absolute;left:var(--x);bottom:-5%;width:4px;height:4px;border-radius:50%;background:#ffb45e;box-shadow:0 0 13px 3px #ff743e;animation:ember-rise var(--speed) linear var(--delay) infinite}
.sfx-scene--halloween .web{position:absolute;width:170px;height:170px;border-radius:50%;border:1px solid #d8c8df88;background:repeating-conic-gradient(transparent 0 14deg,#d8c8df88 14.5deg 15deg,transparent 15.5deg 45deg);mask:radial-gradient(circle at 0 0,transparent 0 12px,#000 13px)}.sfx-scene--halloween .web--0{left:0;top:0}.sfx-scene--halloween .web--1{right:0;top:0;transform:rotate(90deg)}.sfx-scene--halloween .hills{position:absolute;inset:auto 0 0;height:25%;background:#11101d;clip-path:polygon(0 40%,12% 28%,20% 47%,34% 20%,43% 50%,56% 30%,68% 52%,82% 19%,100% 43%,100% 100%,0 100%)}
.sfx-scene--easter{background:linear-gradient(#d8efff,#fff4df 68%,#c6e2b6)}
.sfx-scene--easter .sun{position:absolute;top:8%;left:50%;width:clamp(140px,22vw,260px);aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle,#fffbe2,#ffd6a4 70%,#f1b9a8);box-shadow:0 0 90px #fff2bd;animation:sunrise 8s ease-in-out infinite}
.sfx-scene--easter .cross{position:absolute;left:50%;top:23%;width:clamp(12px,2vw,22px);height:clamp(90px,15vw,160px);transform:translateX(-50%);background:#fffaf0;border-radius:8px;box-shadow:0 5px 24px #a77d7055}
.sfx-scene--easter .cross:after{content:"";position:absolute;left:-115%;top:28%;width:330%;height:14%;background:#fffaf0;border-radius:8px}
.sfx-scene--easter .basket{position:absolute;bottom:9%;left:50%;width:min(55vw,430px);height:30%;transform:translateX(-50%);border:7px solid #a96d48;border-radius:0 0 45% 45%;background:repeating-linear-gradient(0deg,#bd8258 0 9px,#d9a16c 10px 17px);box-shadow:0 18px 36px #75543a44}
.sfx-scene--easter .egg{position:absolute;bottom:32%;left:var(--x);width:clamp(35px,6vw,68px);height:clamp(50px,8vw,96px);border-radius:50% 50% 45% 45%;background:repeating-linear-gradient(0deg,#f7c0d0 0 10px,#fff0bd 11px 20px,#b6d9c6 21px 30px);box-shadow:inset -8px -5px #a77b5944;animation:egg-bob 3.4s ease-in-out var(--delay) infinite alternate}
.sfx-scene--easter .ribbon{position:absolute;top:-20%;left:12%;height:140%;width:8px;border-radius:50%;background:#efb0c8aa;transform:rotate(24deg);animation:ribbon-wave 7s ease-in-out infinite alternate}.sfx-scene--easter .ribbon:nth-child(2){left:85%;background:#a8cfb5aa;animation-delay:-3s}.sfx-scene--easter .sparkle{position:absolute;left:var(--x);top:var(--y);width:6px;height:6px;border-radius:50%;background:#fff;box-shadow:0 0 16px 4px #fff3bd;animation:star-twinkle 2.5s ease-in-out var(--delay) infinite}.sfx-scene--easter .petal{position:absolute;left:var(--x);bottom:-8%;width:14px;height:22px;border-radius:100% 0 100% 0;background:#f0a9c2;animation:petal-fall var(--speed) linear var(--delay) infinite}
.sfx-scene--nigeria-independence{background:linear-gradient(110deg,#087a42,#0a9b53 50%,#087a42)}
.sfx-scene--nigeria-independence .flag-waves{position:absolute;inset:0;display:flex;filter:drop-shadow(0 10px 20px #003d2366)}
.sfx-scene--nigeria-independence .flag-waves .i{width:33.333%;height:100%;background:#078b49;animation:flag-panel-wave 4s ease-in-out infinite;transform-origin:top}
.sfx-scene--nigeria-independence .flag-waves .i:nth-child(2){background:#fff;animation-delay:-1.2s}
.sfx-scene--nigeria-independence .flag-waves .i:nth-child(3){animation-delay:-2.4s}
.sfx-scene--nigeria-independence .firework,.sfx-scene--usa-independence .firework{position:absolute;left:var(--x);top:var(--y);width:8px;height:8px;border-radius:50%;animation:firework 2.8s ease-out var(--delay) infinite}
.sfx-scene--nigeria-independence .firework i,.sfx-scene--usa-independence .firework i{position:absolute;left:50%;top:50%;width:3px;height:clamp(24px,4vw,46px);border-radius:50%;background:linear-gradient(#fff,#ffd56b,transparent);transform-origin:50% 0;transform:rotate(var(--angle));filter:drop-shadow(0 0 5px #fff)}
.sfx-scene--nigeria-independence .ribbon{position:absolute;top:-25%;left:var(--x);height:150%;width:8px;border-radius:50%;background:#ffffffb8;transform:rotate(var(--tilt));animation:ribbon-wave 6s ease-in-out infinite alternate}
.sfx-scene--nigeria-independence .confetti i,.sfx-scene--usa-independence .confetti i{position:absolute;left:var(--x);top:-5%;width:7px;height:14px;background:#fff;animation:confetti-drop var(--speed) linear var(--delay) infinite}
.sfx-scene--nigeria-independence .confetti i:nth-child(3n){background:#075d35}
.sfx-scene--nigeria-election{background:radial-gradient(ellipse at 50% 40%,#0f8050,#062c20 78%)}
.sfx-scene--nigeria-election .ballot{position:absolute;left:50%;top:13%;width:clamp(105px,16vw,175px);height:clamp(135px,20vw,220px);transform:translateX(-50%);background:linear-gradient(135deg,#fff,#dcebe0);border-radius:8px;box-shadow:0 18px 35px #00180f77;animation:ballot-dip 5s ease-in-out infinite}
.sfx-scene--nigeria-election .ballot:before{content:"";position:absolute;inset:14%;border:2px solid #c6d9cc;background:repeating-linear-gradient(0deg,transparent 0 20px,#c6d9cc 21px 22px)}
.sfx-scene--nigeria-election .ballot:after{content:"";position:absolute;left:34%;top:35%;width:34%;height:19%;border-left:8px solid #13985a;border-bottom:8px solid #13985a;transform:rotate(-45deg);animation:check-draw 5s ease-in-out infinite}
.sfx-scene--nigeria-election .box{position:absolute;left:50%;bottom:12%;width:min(48vw,380px);height:30%;transform:translateX(-50%);background:linear-gradient(110deg,#087a45,#13a45e 50%,#075d37);clip-path:polygon(8% 0,92% 0,100% 100%,0 100%);box-shadow:0 18px 35px #0005}
.sfx-scene--nigeria-election .box:before{content:"";position:absolute;left:30%;top:0;width:40%;height:8px;border-radius:50%;background:#052e1d}
.sfx-scene--nigeria-election .star{position:absolute;width:8px;height:8px;background:#d9ffe8;clip-path:polygon(50% 0,62% 36%,100% 38%,70% 60%,80% 100%,50% 76%,20% 100%,30% 60%,0 38%,38% 36%);animation:star-twinkle 3s ease-in-out infinite alternate}.sfx-scene--nigeria-election .ribbon{position:absolute;top:-25%;left:var(--x);height:150%;width:7px;border-radius:50%;background:#ffffffaa;transform:rotate(var(--tilt));animation:ribbon-wave 7s ease-in-out infinite alternate}.sfx-scene--nigeria-election .confetti{position:absolute;inset:0}.sfx-scene--nigeria-election .confetti i{position:absolute;left:var(--x);top:-5%;width:6px;height:13px;background:#d8ffe8;animation:confetti-drop var(--speed) linear var(--delay) infinite}.sfx-scene--nigeria-election .confetti i:nth-child(2n){background:#16a66a}.sfx-scene--nigeria-election .civic-ring{position:absolute;left:50%;top:48%;width:min(75vmin,720px);aspect-ratio:1;border:1px solid #b7ffd366;border-radius:50%;transform:translate(-50%,-50%);animation:civic-pulse 5s ease-out infinite}
.sfx-scene--usa-independence{background:linear-gradient(#07152f,#18345d 70%,#080f21)}
.sfx-scene--usa-independence .flag{position:absolute;left:50%;top:50%;width:min(42vw,420px);min-width:240px;height:min(24vw,235px);min-height:135px;transform:translate(-50%,-50%) perspective(700px) rotateY(-12deg);overflow:hidden;border-radius:4px;box-shadow:0 22px 50px #0008;animation:flag-wave 5s ease-in-out infinite;background:repeating-linear-gradient(180deg,#c93b50 0 7.69%,#fff 7.69% 15.38%)}
.sfx-scene--usa-independence .canton{position:absolute;z-index:2;left:0;top:0;width:42%;height:54%;background:#183568 radial-gradient(#fff 1.5px,transparent 2px);background-size:18px 14px}
.sfx-scene--usa-independence .streamer{position:absolute;left:var(--x);top:-20%;width:8px;height:90px;border-radius:50%;background:linear-gradient(#e95a68,#fff,#d9b56c);animation:stream-down 8s ease-in-out var(--delay) infinite}
.sfx-scene--usa-independence .confetti i:nth-child(3n){background:#e85d6b}
.sfx-scene--uefa-champions-league{background:radial-gradient(ellipse at 50% 45%,#123e79,#06142e 68%,#030a1a)}
.sfx-scene--uefa-champions-league .ring{position:absolute;left:50%;top:50%;width:min(62vmin,590px);aspect-ratio:1;border:1px solid #8ecaff77;border-radius:50%;transform:translate(-50%,-50%) rotateX(68deg);animation:orbit 17s linear infinite}
.sfx-scene--uefa-champions-league .ring--1{width:min(44vmin,420px);border-style:dashed;animation-duration:12s;animation-direction:reverse}
.sfx-scene--uefa-champions-league .ring--2{width:min(76vmin,720px);opacity:.4;animation-duration:25s}
.sfx-scene--uefa-champions-league .ring i{position:absolute;left:50%;top:-8px;width:15px;height:15px;border-radius:50%;background:#fff;box-shadow:0 0 22px 8px #62baff}
.sfx-scene--uefa-champions-league .comet{position:absolute;left:-20%;top:var(--y);width:160px;height:2px;background:linear-gradient(90deg,transparent,#fff,#8bd0ff,transparent);filter:drop-shadow(0 0 7px #70bfff);transform:rotate(-28deg);animation:comet-flight 7s linear var(--delay) infinite}
.sfx-scene--uefa-champions-league .star{position:absolute;left:var(--x);top:var(--y);width:5px;height:5px;border-radius:50%;background:#e8f7ff;box-shadow:0 0 12px #7ec9ff;animation:star-twinkle 3s ease-in-out var(--delay) infinite}
@keyframes moon-float{50%{transform:translateY(-12px);box-shadow:0 0 60px #ffad5dcc,0 0 150px #ff8b4077}}
@keyframes bat-flight{to{transform:translateX(125vw) translateY(-30px)}}
@keyframes fog-drift{to{transform:translateX(18vw) scaleX(1.15);opacity:.35}}
@keyframes ember-rise{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-115vh) translateX(35px);opacity:0}}
@keyframes sunrise{50%{transform:translate(-50%,-10px);filter:brightness(1.1)}}
@keyframes egg-bob{to{transform:translateY(-12px) rotate(7deg)}}
@keyframes petal-fall{0%{transform:translateY(0) rotate(0);opacity:0}15%{opacity:.9}100%{transform:translateY(-115vh) translateX(55px) rotate(540deg);opacity:0}}
@keyframes flag-wave{50%{transform:translate(-50%,-52%) perspective(700px) rotateY(12deg) skewY(-1deg)}}@keyframes flag-panel-wave{50%{transform:skewY(2deg) scaleY(1.015)}}
@keyframes firework{0%{transform:scale(.1);opacity:0}12%{opacity:1}100%{transform:scale(1);opacity:0}}
@keyframes ribbon-wave{to{transform:translateX(32px) rotate(calc(var(--tilt) + 12deg))}}
@keyframes confetti-drop{to{transform:translateY(115vh) rotate(600deg)}}
@keyframes ballot-dip{50%{transform:translate(-50%,16px) rotate(2deg)}}
@keyframes check-draw{0%,25%{opacity:0;transform:rotate(-45deg) scale(.5)}45%,100%{opacity:1;transform:rotate(-45deg) scale(1)}}
@keyframes civic-pulse{to{transform:translate(-50%,-50%) scale(1.35);opacity:0}}
@keyframes stream-down{to{transform:translateY(130vh) rotate(300deg)}}
@keyframes orbit{to{rotate:360deg}}
@keyframes comet-flight{0%{transform:translate(-10vw,0) rotate(-28deg);opacity:0}12%{opacity:1}100%{transform:translate(130vw,30vh) rotate(-28deg);opacity:0}}
@keyframes star-twinkle{50%{opacity:.2;transform:scale(1.8)}}
.sfx-still .sfx-scene *{animation:none!important}
@media(prefers-reduced-motion:reduce){.sfx-scene *{animation:none!important}}
@media(max-width:600px){.sfx-scene--usa-independence .flag{width:76vw;height:43vw}.sfx-scene--nigeria-independence .ribbon{width:5px}}
`;
const make=(type,root,effects)=>{
 const style=document.createElement("style");style.textContent=css;root.appendChild(style);
 const stage=document.createElement("div");stage.className="sfx-scene sfx-scene--"+type;stage.setAttribute("aria-hidden","true");root.appendChild(stage);
 const add=(cls,parent=stage)=>{const n=document.createElement("div");n.className=cls;parent.appendChild(n);return n};
 const many=(parent,cls,count,setup)=>{for(let i=0;i<count;i++){const n=document.createElement("i");n.className=cls;setup?.(n,i);parent.appendChild(n)}};
 if(type==="halloween"){
  if(effects.includes("moon"))add("moon");if(effects.includes("web")){for(let i=0;i<2;i++)add("web web--"+i)}
  if(effects.includes("mist"))for(let i=0;i<3;i++){const n=add("fog");n.style.setProperty("--bottom",(12+i*18)+"%")}
  if(effects.includes("bats"))for(let i=0;i<6;i++){const n=add("bat");n.textContent="⌁";n.style.setProperty("--y",(15+i*11)+"%");n.style.setProperty("--speed",(14+i*2)+"s");n.style.setProperty("--delay",(-i*2)+"s")}
  if(effects.includes("embers")){const f=add("embers");many(f,"",28,(n,i)=>{n.style.setProperty("--x",(i*37%100)+"%");n.style.setProperty("--speed",(5+i%5)+"s");n.style.setProperty("--delay",(-i*.6)+"s")})}
  add("hills");
 }else if(type==="easter"){
  if(effects.includes("cross")){add("sun");add("cross")}
  if(effects.includes("eggs")){add("basket");for(let i=0;i<5;i++){const n=add("egg");n.style.setProperty("--x",(25+i*10)+"%");n.style.setProperty("--delay",(-i*.5)+"s")}}
  if(effects.includes("ribbons")){for(let i=0;i<2;i++)add("ribbon")}\n  if(effects.includes("spring-sparkle"))many(stage,"sparkle",22,(n,i)=>{n.style.setProperty("--x",(i*31%100)+"%");n.style.setProperty("--y",(i*19%85)+"%");n.style.setProperty("--delay",(-i*.4)+"s")});\n  if(effects.includes("petals"))many(stage,"petal",18,(n,i)=>{n.style.setProperty("--x",(i*17%100)+"%");n.style.setProperty("--speed",(9+i%7)+"s");n.style.setProperty("--delay",(-i*.8)+"s")});
 }else if(type==="nigeria-independence"){
  if(effects.includes("ribbons")){const f=add("flag-waves");for(let i=0;i<3;i++)add("i",f)}
  if(effects.includes("rosette")){const f=add("fireworks");for(let i=0;i<4;i++){const b=add("firework",f);b.style.setProperty("--x",(15+i*23)+"%");b.style.setProperty("--y",(18+(i%2)*22)+"%");b.style.setProperty("--delay",(-i*.7)+"s");many(b,"",12,(n,j)=>n.style.setProperty("--angle",(j*30)+"deg"))}}
  if(effects.includes("confetti")){const f=add("confetti");many(f,"",38,(n,i)=>{n.style.setProperty("--x",(i*29%100)+"%");n.style.setProperty("--speed",(5+i%6)+"s");n.style.setProperty("--delay",(-i*.3)+"s")})}
  if(effects.includes("green-pulse"))for(let i=0;i<3;i++){const r=add("civic-ring");r.style.animationDelay=(-i*1.6)+"s"}
  if(effects.includes("stars"))many(stage,"star",18,(n,i)=>{n.style.left=(i*23%100)+"%";n.style.top=(i*31%85)+"%"});
 }else if(type==="nigeria-election"){
  if(effects.includes("ballot")){add("ballot");add("box")}
  if(effects.includes("pulse"))add("civic-ring");
  if(effects.includes("ribbons"))for(let i=0;i<2;i++){const r=add("ribbon");r.style.setProperty("--x",(10+i*78)+"%");r.style.setProperty("--tilt",(i? "-24deg":"24deg"))}
  if(effects.includes("confetti")){const f=add("confetti");many(f,"",24,(n,i)=>{n.style.setProperty("--x",(i*31%100)+"%");n.style.setProperty("--speed",(6+i%5)+"s");n.style.setProperty("--delay",(-i*.4)+"s")})}
  if(effects.includes("civic-stars"))many(stage,"star",16,(n,i)=>{n.style.left=(i*19%100)+"%";n.style.top=(i*29%85)+"%"});
 }else if(type==="usa-independence"){
  if(effects.includes("stripes")){const f=add("flag");add("canton",f)}
  if(effects.includes("fireworks")){const f=add("confetti");for(let i=0;i<5;i++){const b=add("firework");b.style.setProperty("--x",(12+i*19)+"%");b.style.setProperty("--y",(14+(i%2)*25)+"%");b.style.setProperty("--delay",(-i*.65)+"s");many(b,"",12,(n,j)=>n.style.setProperty("--angle",(j*30)+"deg"))}}
  if(effects.includes("streamers"))many(stage,"streamer",9,(n,i)=>{n.style.setProperty("--x",(i*12)+"%");n.style.setProperty("--delay",(-i*.7)+"s")});
  if(effects.includes("stars")||effects.includes("sparkle")){const f=add("confetti");many(f,"",30,(n,i)=>{n.className="star";n.style.setProperty("--x",(i*29%100)+"%");n.style.setProperty("--y",(i*17%90)+"%");n.style.setProperty("--delay",(-i*.3)+"s")})}
 }else if(type==="uefa-champions-league"){
  if(effects.includes("halo"))add("halo");
  if(effects.includes("orbit"))for(let i=0;i<3;i++){const r=add("ring ring--"+i);add("i",r)}
  if(effects.includes("comet"))for(let i=0;i<3;i++){const c=add("comet");c.style.setProperty("--y",(18+i*27)+"%");c.style.setProperty("--delay",(-i*2)+"s")}
  if(effects.includes("stars")||effects.includes("sparkle"))many(stage,"star",32,(n,i)=>{n.style.setProperty("--x",(i*23%100)+"%");n.style.setProperty("--y",(i*31%90)+"%");n.style.setProperty("--delay",(-i*.4)+"s")});
 }
};
export function mountScene(type,{root,effects}){make(type,root,effects);if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)root.classList.add("sfx-still");}
