/* Huey, shared across andresramirez.design. One file, every Huey. */
(()=>{
/* ---- Huey's expressions and how each one moves ----
   DRAWINGS: each eye is 12 wide by 14 tall, made of # marks. eye(first row, ...rows); rows left out are empty.
   FACES: name: [left eye, right eye]. ACTS: how he gets into the face (enter) and what he does while he holds it (loop).
   A frame is {e:[left,right], x, y, t}: drawings, cells moved across, cells moved down, time in ms. */
const eye=(y,...r)=>Array.from({length:14},(_,i)=>r[i-y]||"............"),rep=(x,n)=>Array(n).fill(x),flip=e=>e.map(r=>[...r].reverse().join(""));
const disc=w=>Array.from({length:14},(_,y)=>Array.from({length:12},(_,x)=>Math.hypot(x-5.5,y-6.5)<=w/2+.12?"#":".").join(""));
const oval=eye(0,"....####....",...rep("...######...",12),"....####....");
const arch=eye(3,"....####....","..########..",".####..####.",".###....###.","###......###","###......###","##........##");
const line=eye(9,".##########.",".##########.");
const shut=eye(7,"..########..","..########..");
const droop=eye(5,".......###..",".....######.","...########.",".##########.",".##########.",".##########.","..########..","...######...");
const chev=eye(2,".###........","..####......","....####....","......####..","........###.","......####..","....####....","..####......",".###........");
const star=eye(0,".....##.....",".....##.....","....####....","....####....","...######...",".##########.","############","############",".##########.","...######...","....####....","....####....",".....##.....",".....##.....");
const heart=eye(2,".###....###.","#####..#####",...rep("############",3),".##########.","..########..","...######...","....####....",".....##.....");
const slit=eye(7,"############","..########..","..########..","...######...");
const brow=eye(2,"..........##",".......#####","....########",".###########","############","############",".##########.",".##########.","..########..","...######...");
/* The magnifying glass: a round lens with his eye behind it. peer(across, down) moves the eye inside the glass */
const lens=["...####.....",".##....##...",".#......#...","#........#..","#........#..","#........#..","#........#..",".#......#...",".##....##...","...#######..","........###.",".........###","..........##"];
const glass=eye(0,...lens),peer=(a,b)=>glass.map((row,y)=>[...row].map((c,x)=>x>=3+a&&x<=6+a&&y>=3+b&&y<=6+b&&!((x===3+a||x===6+a)&&(y===3+b||y===6+b))?"#":c).join(""));
/* The other eye squints and stays put while the glass moves. hush is the squint pulled tighter */
const squeeze=eye(5,".#######....",".#######....","..#####....."),hush=eye(6,".#######....",".#######....");
const pin=(q,x,y)=>Array.from({length:14},(_,r)=>Array.from({length:12},(_,c)=>(q[r+y]||"")[c+x]||".").join(""));
const wide=disc(12);
const FACES={calm:[oval,oval],happy:[arch,arch],wink:[oval,arch],star:[star,star],heart:[heart,heart],wow:[wide,wide],ask:[squeeze,peer(0,0)],think:[oval,oval],doubt:[slit,brow],drain:[droop,flip(droop)],sleep:[line,line],squint:[chev,flip(chev)],rgb:[oval,oval]};
/* Helpers: keep only some rows of a drawing, or move it up and down */
const rows=(q,a,b)=>q.map((r,i)=>i>=a&&i<=b?r:"............"),both=(p,a,b)=>[rows(p[0],a,b),rows(p[1],a,b)];
const lift=(q,n)=>Array.from({length:14},(_,i)=>q[i+n]||"............");
/* Faces change behind a blink. The old one closes, the new one opens. */
const close=p=>[{e:both(p,2,12),t:34},{e:both(p,4,10),t:34},{e:[shut,shut],t:62}];
const open=p=>[{e:both(p,5,10),t:36},{e:both(p,3,12),t:40},{e:p,t:0}];
/* High energy: he charges up row by row, then sparks run around the points and burst outward */
const plus=(q,cells)=>q.map((row,y)=>[...row].map((c,x)=>cells.some(k=>k[0]===x&&k[1]===y)?"#":c).join(""));
const SPOT=[[[9,2],[10,2],[9,1]],[[10,10],[10,11],[9,11]],[[2,11],[1,11],[2,12]],[[1,3],[2,3],[1,2]]];
const spark=(a,b)=>[plus(star,a<0?[]:SPOT[a]),plus(star,b<0?[]:SPOT[b])];
const FAR=[[[0,0],[11,0],[0,13],[11,13]],[[2,2],[9,2],[2,11],[9,11]]];
/* Draws the glass the way a hand would: around the rim, then down the handle */
const inkOrder=glass.flatMap((row,y)=>[...row].map((c,x)=>c==="#"?[x+y>16||y>9?1e3+x+y:(Math.atan2(y-4.5,x-4.5)+Math.PI*2.25)%(Math.PI*2),x,y]:0).filter(Boolean)).sort((p,q)=>p[0]-q[0]);
const none12=eye(0),write=n=>plus(none12,inkOrder.slice(0,Math.ceil(inkOrder.length*n)).map(k=>[k[1],k[2]]));
const FC=FACES,O2=FC.calm;
/* How many pixels deep each part of the heart sits: 1 at the edge, higher toward the middle */
const DEPTH=(()=>{let q=heart.map(r=>[...r].map(c=>c==="#"?1:0));const out=q.map(r=>r.slice()),at=(y,x)=>q[y]&&q[y][x]||0;for(let k=2;k<9;k++){const n=q.map((r,y)=>r.map((c,x)=>c&&at(y-1,x)&&at(y+1,x)&&at(y,x-1)&&at(y,x+1)?1:0));n.forEach((r,y)=>r.forEach((c,x)=>{c&&(out[y][x]=k)}));q=n}return out})(),CORE=Math.max(...DEPTH.flat());
/* g is how far the light reaches: CORE-1 lights a small heart in the middle, 1 lights the whole heart. The rest stays dim */
const pulse=(a,b,t)=>Array.from({length:Math.abs(a-b)+1},(_,i)=>({e:FC.heart,g:a+(b>a?i:-i),t}));
const G=(x,y,a,b,t,q=squeeze)=>({e:[pin(q,x,y),peer(a,b)],x,y,t});
/* Walks the glass from one spot to another, one cell at a time, with his eye leading the way */
const walk=(x,y,x2,y2,t=62)=>{const out=[],n=Math.max(Math.abs(x2-x),Math.abs(y2-y)),a=Math.sign(x2-x),b=Math.sign(y2-y);for(let i=1;i<=n;i++)out.push(G(Math.round(x+(x2-x)*i/n),Math.round(y+(y2-y)*i/n),a,b,t));return out};
const ACTS={
 calm:p=>({enter:[...close(p),...open(O2)]}),
 /* Cheeks push the eyes up from below, then a little laugh */
 happy:p=>({enter:[...(p===O2?[]:[...close(p),...open(O2)]),{e:both(O2,0,10),t:40},{e:both(O2,1,7),t:45},{e:FC.happy,y:-1,t:110},{e:FC.happy,y:0,t:120},{y:-1,t:90},{y:0,t:110},{y:-1,t:80},{y:0,t:0}],loop:[{y:0,t:2400},{y:-1,t:90},{y:0,t:110},{y:-1,t:80}]}),
 /* One quick eye. The other narrows a touch, his head tips, and he is back to calm. */
 wink:p=>({tip:-4,enter:[...(p===O2?[]:[...close(p),...open(O2)]),{e:[oval,rows(oval,2,13)],t:36},{e:[rows(oval,1,13),rows(oval,4,12)],t:36},{e:[rows(oval,1,12),shut],t:48},{e:[rows(oval,1,12),arch],t:330},{e:[rows(oval,1,13),shut],t:44},{e:[oval,rows(oval,4,11)],t:42},{e:[oval,rows(oval,2,12)],t:46},{e:O2,t:260}],once:1}),
 star:p=>({enter:[...close(p),...[12,10,8,6,4,2].map(n=>({e:both([star,star],n,13),t:46})),{e:[star,star],y:0,t:60},{e:[plus(star,FAR[1]),plus(star,FAR[1])],y:-1,t:55},{e:[plus(star,FAR[0]),plus(star,FAR[0])],y:-1,t:55},{e:[star,star],y:0,t:0}],
  loop:[{e:spark(-1,-1),t:260},...[0,1,2,3,0,1,2,3].map(k=>({e:spark(k,(k+2)%4),t:62})),{e:spark(-1,-1),t:420},{e:[plus(star,FAR[1]),plus(star,FAR[1])],y:-1,t:60},{e:[plus(star,FAR[0]),plus(star,FAR[0])],t:60},{e:[star,star],y:0,t:520}]}),
 /* A heartbeat made of light: it spreads from the middle to the edge, twice, then sinks back and rests */
 heart:p=>({enter:[...close(p),{e:both(FC.heart,5,8),g:CORE+1,t:40},{e:both(FC.heart,3,10),g:CORE+1,t:44},{e:FC.heart,g:CORE+1,t:120}],loop:[...pulse(CORE-1,1,46),{g:1,t:80},...pulse(2,CORE-1,46),...pulse(CORE-2,1,44),{g:1,t:170},...pulse(2,CORE-1,95),{g:CORE-1,t:480}]}),
 /* Shrink to dots, hold, burst wide */
 wow:p=>({hop:1,enter:[{e:[disc(6),disc(6)],t:50},{e:[disc(2),disc(2)],t:260},{e:[disc(7),disc(7)],y:-1,t:45},{e:[disc(10),disc(10)],y:-2,t:45},{e:FC.wow,y:-2,t:140},{y:-1,t:70},{y:0,t:0}]}),
 /* Spots something, checks the other side, pulls out his glass and looks it over */
 ask:p=>({tip:5,tipMs:5200,enter:[...(p===O2?[]:[...close(p),...open(O2)]),{e:O2,x:1,y:0,t:34},{x:2,t:34},{x:3,t:300},{x:2,t:30},{x:1,t:30},{x:0,t:30},{x:-1,t:30},{x:-2,t:240},{x:-1,t:34},{x:0,t:120},{e:[rows(oval,2,12),rows(oval,3,11)],t:36},{e:[rows(oval,4,10),rows(oval,5,8)],t:36},{e:[squeeze,none12],t:50},...[.12,.25,.38,.5,.62,.75,.88].map(n=>({e:[squeeze,write(n)],t:38})),{e:[squeeze,glass],t:90},G(0,0,0,0,0)],
  loop:[G(0,0,0,0,360),...walk(0,0,-4,-1),G(-4,-1,-1,0,170),G(-4,-1,-1,0,520,hush),...walk(-4,-1,-3,3),G(-3,3,0,1,480),...walk(-3,3,1,2),G(1,2,1,1,170),G(1,2,1,1,460,hush),...walk(1,2,1,-2),G(1,-2,1,-1,420),...walk(1,-2,0,0),G(0,0,0,0,300),{e:[hush,glass],t:80},G(0,0,0,0,700)]}),
 /* Looks up, checks one corner, then the other */
 think:p=>({enter:[...(p===O2?[]:[...close(p),...open(O2)]),{e:O2,x:1,y:-1,t:40},{x:2,y:-2,t:0}],loop:[{x:2,y:-2,t:760},{x:1,t:34},{x:0,t:34},{x:-1,t:34},{x:-2,t:680},{x:-1,t:34},{x:0,t:34},{x:1,t:34}]}),
 /* One eye narrows slowly while the other brow climbs */
 doubt:p=>({tip:2,enter:[...(p===O2?[]:[...close(p),...open(O2)]),{e:[rows(oval,3,13),oval],t:90},{e:[rows(oval,6,12),oval],t:90},{e:[slit,rows(brow,3,11)],t:90},{e:[slit,brow],t:380},{e:[slit,lift(brow,1)],t:0}],loop:[{e:[slit,lift(brow,1)],t:900},{e:FC.doubt,t:700}]}),
 drain:p=>({enter:[...(p===O2?[]:close(p)),{e:both(O2,2,13),t:110},{e:both(O2,5,13),t:120},{e:FC.drain,y:0,t:240},{y:1,t:0}],loop:[{y:1,t:1100},{y:0,t:800}]}),
 /* Heavy lids, one last try to stay up, then out */
 sleep:p=>({enter:[...(p===O2?[]:close(p)),{e:both(O2,4,13),t:130},{e:both(O2,7,13),t:170},{e:both(O2,4,13),t:120},{e:both(O2,8,12),t:130},{e:FC.sleep,y:0,t:0}],loop:[{y:0,t:1100},{y:1,t:1100}]}),
 squint:p=>({enter:[...close(p),{e:FC.squint,x:1,t:45},{x:-1,t:45},{x:1,t:45},{x:0,t:0}],loop:[{x:0,t:1900},{x:1,t:45},{x:-1,t:45},{x:1,t:45}]}),
 /* The three lights switch on one at a time */
 rgb:p=>({enter:[...close(p).map(q=>({...q,n:0})),{e:both(O2,5,10),n:0,t:36},{e:O2,n:0,t:160},{n:1,t:170},{n:2,t:170},{n:3,t:0}]})
};
const BLINKS=["calm","rgb","think","wow"],LOOKS=["calm","rgb","wow"];

/* ---- The shared Huey ----
   <huey-face size="150" skin="rainbow" mood="calm"></huey-face>
   size   how wide he is in px (or leave it out and size him with CSS width)
   skin   rainbow (Colour Pickers cards) | lava (contact) | ember (Work) | blue (standard)
   mood   his resting face: any name in FACES. Calm unless there is a reason
   face   "high" lifts the screen, for when a ledge hides his lower half
   hover  a mood he shows while the link or card around him is hovered
   look   "follow" follows the cursor, "down" also glances down when the cursor rests
   off    starts with the screen off. Call power(true) to switch him on
   From code: el.feel("happy", 1500), el.power(true), el.power(false)
   Under 80px he uses the TINY drawings, which have fewer and bigger pixels. */
const TINY={calm:[".###.",".###.",".###.",".###.",".###.",".###."],happy:[".....",".###.","##.##","#...#",".....","....."],heart:[".....",".#.#.","#####","#####",".###.","..#.."],star:["..#..","..#..","#####","#####","..#..","..#.."],sleep:[".....",".....",".....",".....","#####","....."],wow:[".###.","#####","#####","#####","#####",".###."]};
const BIG={W:29,H:18,LX:1,RX:16,TOP:2,ew:12,eh:14,padX:2.5,padY:2.5},SMALL={W:13,H:8,LX:1,RX:7,TOP:1,ew:5,eh:6,padX:2,padY:1.6};
const LIDS=[[3,12,45],[5,10,45],[7,8,110],[6,9,45],[4,11,45],[2,13,45],[0,13,0]],LIGHTS=["#ff6b6b","#5cf09a","#a8c5ff"];
const still=matchMedia("(prefers-reduced-motion: reduce)"),wait=ms=>new Promise(k=>setTimeout(k,ms));
let cursor=null;matchMedia("(hover:hover)").matches&&addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(cursor=[e.clientX,e.clientY,Date.now()])},{passive:true});
const RAIN="#ff5f6d,#ffc371,#f9f871,#4ade80,#38bdf8,#818cf8,#e879f9,#ff5f6d";
const CSS=`:host{display:block;position:relative;width:150px;aspect-ratio:1;border-radius:24%;box-shadow:0 18px 40px rgba(11,18,48,.35);flex:none}
.b{position:absolute;inset:0;border-radius:inherit;overflow:hidden;isolation:isolate}.k{position:absolute;inset:-40%}
.rainbow{background:conic-gradient(from 0deg,${RAIN});animation:sp 14s linear infinite}
.blue{inset:0;background:linear-gradient(to right,rgba(255,255,255,.35),transparent 60%),hsl(222,95%,55%)}
.lava{inset:-20%;background:radial-gradient(60% 70% at 20% 30%,#5B6CF0,transparent 70%),radial-gradient(55% 65% at 80% 70%,#ED6624,transparent 70%),radial-gradient(50% 60% at 60% 20%,#1A86C7,transparent 70%),radial-gradient(45% 55% at 30% 85%,#FF9A5C,transparent 70%),#1E3AA8;background-size:180% 180%;animation:lv 7s ease-in-out infinite alternate}
.ember{background:radial-gradient(30% 34% at 28% 30%,#FFC9A8,rgba(255,201,168,0)),radial-gradient(34% 40% at 72% 68%,#C93A12,rgba(201,58,18,0)),radial-gradient(36% 36% at 64% 26%,#FFB070,rgba(255,176,112,0)),radial-gradient(40% 44% at 30% 78%,#FF7846,rgba(255,120,70,0)),#ED6624;background-size:150% 150%,140% 140%,160% 160%,150% 150%,100% 100%;animation:em 6s ease-in-out infinite alternate}
.s{position:absolute;inset:0;background:radial-gradient(120% 90% at 30% 15%,rgba(255,255,255,.35),transparent 55%),linear-gradient(180deg,transparent 55%,rgba(11,18,48,.25))}
.p{position:absolute;left:50%;top:47%;width:0;height:0}:host([face=high]) .p{top:35%}
.c,.r{position:absolute;left:0;top:0;transform:translate(-50%,-50%);max-width:none}.c{filter:drop-shadow(0 0 calc(var(--u)*1) rgba(170,200,255,.55))}
.r{width:calc(var(--u)*var(--w));height:calc(var(--u)*var(--h));border-radius:calc(var(--u)*4.8);background:#070B1C;box-shadow:inset 0 0 0 max(1px,calc(var(--u)*.35)) rgba(255,255,255,.2);opacity:0}
.r::before{content:"";position:absolute;inset:calc(var(--u)*var(--py)) calc(var(--u)*var(--px));background:linear-gradient(#070B1C 20%,transparent 0) 0 calc(var(--u)*-.1)/var(--u) var(--u),linear-gradient(90deg,#070B1C 20%,transparent 0) calc(var(--u)*-.1) 0/var(--u) var(--u),rgba(143,176,255,.13)}
.r::after{content:"";position:absolute;inset:2px;border-radius:inherit;background:linear-gradient(125deg,rgba(255,255,255,.13),transparent 32%)}
:host([data-tiny]) .r{border-radius:calc(var(--u)*2.6)}
@keyframes sp{to{transform:rotate(360deg)}}@keyframes lv{to{background-position:80% 60%}}@keyframes em{0%{background-position:0% 0%,100% 100%,80% 0%,0% 100%,0 0}50%{background-position:60% 40%,30% 60%,20% 70%,70% 30%,0 0}100%{background-position:100% 100%,0% 0%,0% 40%,100% 0%,0 0}}
@media(prefers-reduced-motion:reduce){.k{animation:none}}`;
class Huey extends HTMLElement{
 static observedAttributes=["size","skin","mood"];
 constructor(){super();const s=this.attachShadow({mode:"open"});s.innerHTML=`<style>${CSS}</style><div class="b"><div class="k"></div><div class="s"></div><div class="p"><div class="r"></div><canvas class="c"></canvas></div></div>`;
  const q=n=>s.querySelector(n);this.sk=q(".k");this.pz=q(".p");this.sc=q(".r");this.cv=q(".c");this.g=this.cv.getContext("2d");
  this.pose=FACES.calm;this.now_="calm";this.run=0;this.x=this.y=0;this.lamps=3;this.reach=null;this.lid=null;this.raw=()=>false;this.on=false;this.want=false;this.busy=false;this.acting=false;this.vis=true;this.hold=null;this.hov=false;this.grid=BIG;this.fit(150)}
 connectedCallback(){this.setAttribute("aria-hidden",this.getAttribute("aria-hidden")??"true");this.dress();
  this.ro=new ResizeObserver(()=>this.fit(this.offsetWidth));this.ro.observe(this);
  this.io=new IntersectionObserver(e=>{this.vis=e[e.length-1].isIntersecting});this.io.observe(this);
  const zone=this.closest("a,.work-card,[data-huey-hover]");if(zone&&this.hasAttribute("hover")){this.zone=zone;this.en=()=>{this.hov=true;this.sync()};this.le=()=>{this.hov=false;this.sync()};zone.addEventListener("pointerenter",this.en);zone.addEventListener("pointerleave",this.le);zone.addEventListener("focus",this.fo=()=>{zone.matches(":focus-visible")&&this.en()});zone.addEventListener("blur",this.le)}
  this.t1=setInterval(()=>this.sync(),120);this.t2=setInterval(()=>this.gaze(),42);this.alive=true;this.blinks();this.hasAttribute("off")||this.power(true)}
 disconnectedCallback(){this.alive=false;this.run++;clearInterval(this.t1);clearInterval(this.t2);this.ro.disconnect();this.io.disconnect();if(this.zone){this.zone.removeEventListener("pointerenter",this.en);this.zone.removeEventListener("pointerleave",this.le);this.zone.removeEventListener("focus",this.fo);this.zone.removeEventListener("blur",this.le)}}
 attributeChangedCallback(){this.isConnected&&this.dress()}
 dress(){const z=this.getAttribute("size");z&&(this.style.width=z+"px");const k=this.getAttribute("skin");this.sk.className="k "+(["rainbow","lava","ember","blue"].includes(k)?k:"blue")}
 fit(w){if(!w)return;const tiny=w<80,G=tiny?SMALL:BIG;this.grid=G;this.toggleAttribute("data-tiny",tiny);const cw=G.W+2*G.padX,ch=G.H+2*G.padY,u=w*.708/cw;this.u=u;this.n=G.W*G.H;this.v=new Uint8Array(this.n);
  const s=this.pz.style;s.setProperty("--u",u+"px");s.setProperty("--w",cw);s.setProperty("--h",ch);s.setProperty("--px",G.padX);s.setProperty("--py",G.padY);
  const D=Math.max(2,devicePixelRatio||1);this.cv.width=Math.round(G.W*u*D);this.cv.height=Math.round(G.H*u*D);this.cv.style.width=G.W*u+"px";this.cv.style.height=G.H*u+"px";this.g.setTransform(D,0,0,D,0,0);this.paint()}
 paint(){const G=this.grid,g=this.g,u=this.u,tiny=G===SMALL,e=tiny?(q=>[q,q])(TINY[this.now_]||TINY.calm):this.pose,L=this.lid,thin=L&&L[1]-L[0]<2,hit=(q,x,y)=>y>=0&&y<G.eh&&x>=0&&x<G.ew&&q[y][x]==="#";
  g.clearRect(0,0,G.W*u,G.H*u);const c=u*.8,o=(u-c)/2,X=tiny?Math.sign(this.x):this.x,Y=tiny?Math.sign(this.y):this.y;
  for(let y=0;y<G.H;y++)for(let x=0;x<G.W;x++){const ex=x-X,ey=y-G.TOP-Y,h=q=>hit(e[0],q-G.LX,ey)||hit(e[1],q-G.RX,ey);let on;
   if(this.raw)on=this.raw(x,y,G);else on=(!L||ey>=L[0]&&ey<=L[1])&&(h(ex)||thin&&e[0]===oval&&(h(ex-1)||h(ex+1)));if(!on)continue;
   const col=ex-(ex>=G.RX?G.RX:G.LX);g.globalAlpha=this.reach!=null&&!tiny&&((DEPTH[ey]||[])[col]||0)<this.reach?.3:1;g.fillStyle="#fff";if(this.now_==="rgb"&&!this.raw&&!tiny){const n=Math.floor((col-3)/2);n>=0&&n<this.lamps&&(g.fillStyle=LIGHTS[n])}
   g.beginPath();g.roundRect?g.roundRect(x*u+o,y*u+o,c,c,.14*u):g.rect(x*u+o,y*u+o,c,c);g.fill()}g.globalAlpha=1}
 async rest(ms){await wait(ms);while(!this.vis&&this.alive)await wait(300)}
 feel(m,ms=2e3){this.hold=[m,Date.now()+ms];this.sync()}
 mood(){if(this.hold){if(Date.now()<this.hold[1])return this.hold[0];this.hold=null}if(this.hov)return this.getAttribute("hover")||"happy";const m=this.getAttribute("mood");return FACES[m]?m:"calm"}
 sync(){if(this.busy)return;if(this.want!==this.on)return void this.turn();if(!this.on)return;const m=this.mood();m!==this.now_&&!(this.done===m)&&this.act(m);m!==this.done&&(this.done=null)}
 async play(list,id){for(const q of list){if(id!==this.run||this.busy||!this.alive)return false;q.e&&(this.pose=q.e);q.x!=null&&(this.x=q.x);q.y!=null&&(this.y=q.y);q.n!=null&&(this.lamps=q.n);this.reach=q.g??null;this.paint();q.t&&await this.rest(q.t)}return id===this.run&&!this.busy}
 async act(m){const id=++this.run,was=this.now_==="ask"?FACES.ask:this.pose,q=ACTS[m](was);this.lid=null;this.lamps=3;this.reach=null;this.x=this.y=0;
  if(still.matches){this.now_=m;this.pose=m==="wink"?FACES.calm:FACES[m];this.paint();return}
  if(this.grid===SMALL){this.acting=true;for(const[a,b]of[[1,4],[2,3]]){this.lid=[a,b];this.paint();await wait(45)}if(id!==this.run)return;this.now_=m;for(const l of[[1,4],null]){this.lid=l;this.paint();await wait(45)}this.pose=FACES[m];this.acting=false;return}
  this.now_=m;if(m==="calm"&&was===FACES.calm){this.paint();return}this.acting=true;
  q.tip&&this.animate([{rotate:"0deg"},{rotate:q.tip+"deg",offset:q.tipMs?.14:.3},{rotate:q.tip+"deg",offset:q.tipMs?.86:.6},{rotate:"0deg"}],{duration:q.once?900:q.tipMs||1500,easing:"ease-in-out"});
  q.hop&&this.animate([{translate:"0 0"},{translate:"0 0",offset:.42},{translate:"0 -5%",offset:.6},{translate:"0 0"}],{duration:760,easing:"ease-out"});
  const ok=await this.play(q.enter,id);if(id===this.run)this.acting=false;if(!ok)return;if(q.once){this.done=m;this.hold=null;this.now_="calm";return}while(q.loop&&await this.play(q.loop,id));}
 look(){if(!["calm","rgb","wow"].includes(this.now_))return null;const l=this.getAttribute("look");
  if(l&&cursor&&Date.now()-cursor[2]<3e3){const r=this.getBoundingClientRect(),k=Math.max(60,r.width*.55);return[Math.max(-3,Math.min(3,Math.round((cursor[0]-r.left-r.width/2)/k))),Math.max(-1,Math.min(2,Math.round((cursor[1]-r.top-r.height/2)/k)))]}
  const now=Date.now();if(now>(this.nx||0)){const back=this.tx||this.ty;this.tx=this.ty=0;if(!back){if(l==="down"&&Math.random()<.7)this.ty=2;else this.tx=[-3,-2,2,3][Math.floor(4*Math.random())]}this.nx=now+(back?2600+3200*Math.random():700+500*Math.random())}return[this.tx||0,this.ty||0]}
 gaze(){if(!this.vis||this.busy||this.acting||this.lid||!this.on||still.matches)return;const q=this.look();if(!q)return;const a=Math.sign(q[0]-this.x),b=Math.sign(q[1]-this.y);if(a||b){this.x+=a;this.y+=b;this.paint()}}
 async blinks(){while(this.alive){await this.rest(2400+2600*Math.random());if(still.matches||this.busy||this.acting||!this.on||!BLINKS.includes(this.now_))continue;const id=this.run,L=this.grid===SMALL?[[1,4,45],[2,3,110],[1,4,45],[0,5,0]]:LIDS;
  for(const q of L){if(this.busy||this.acting||id!==this.run)break;this.lid=q[0]===0?null:q;this.paint();await wait(q[2])}if(!this.busy&&!this.acting){this.lid=null;this.paint()}}}
 panel(w,h){const G=this.grid,cw=G.W+2*G.padX,ch=G.H+2*G.padY;this.sc.style.clipPath=w?`inset(${Math.max(0,(ch-h*ch)/2*this.u)}px ${Math.max(0,(cw-w*cw)/2*this.u)}px round ${Math.min(4.8,h*ch/2.4)*this.u}px)`:""}
 power(on){this.want=!!on;this.isConnected&&this.sync();return this}
 async turn(){const on=this.want;this.busy=true;this.run++;this.acting=false;this.x=this.y=0;this.reach=null;const line=f=>(x,y,G)=>{const m=G.H/2;return y>=m-1&&y<m+(G===SMALL?0:1)&&Math.abs(x-(G.W-1)/2)<=f*(G.W-1)/2},show=f=>{this.raw=f;this.paint()},none=()=>false,H=.19;
  if(still.matches){this.sc.style.opacity=on?1:0;this.raw=on?null:none;this.now_=on?this.mood():"calm";this.pose=FACES[this.now_]}
  else if(on){while(!this.vis&&this.alive)await wait(200);this.panel(.18,H);this.sc.style.opacity=1;for(const f of[.1,.25,.45,.75,1]){show(line(f));this.panel(f===1?1:f*.86+.1,H);await wait(38)}await wait(70);for(const h of[.35,.56,.78,1]){this.panel(1,h);await wait(42)}this.panel(0);await wait(30);this.now_="calm";this.pose=FACES.calm;this.raw=null;for(const q of this.grid===SMALL?[[2,3,80],[1,4,45]]:LIDS.slice(2,6)){this.lid=q;this.paint();await wait(q[2])}}
  else{for(const q of this.grid===SMALL?[[1,4,40]]:LIDS.slice(0,2)){this.lid=q;this.paint();await wait(q[2])}show(line(1));for(const h of[.78,.56,.35,H]){this.panel(1,h);await wait(38)}for(const f of[.75,.45,.25,.1]){show(line(f));this.panel(f*.86+.1,H);await wait(32)}await wait(40);show(none);this.sc.style.opacity=0;this.panel(0);this.now_="calm";this.pose=FACES.calm}
  this.lid=null;this.on=on;this.busy=false;this.paint()}
}
customElements.get("huey-face")||customElements.define("huey-face",Huey);
})();
