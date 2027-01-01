const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id),calm=matchMedia("(prefers-reduced-motion:reduce)").matches,NS="http://www.w3.org/2000/svg";
const vars=m=>`--d:${m.c[0]};--m:${m.c[1]};--h:${m.c[2]}`,has=m=>PICS.men.includes(m.id);
let uid=0;const art=m=>{const n="u"+ ++uid;return bug(m).replaceAll("b"+m.id,n)};
const egg=(m,big)=>`<span class="egg${big&&has(m)?" pic":""}">${has(m)?`<img src="img/men/${m.id}${big?"":"-face"}.jpg?v=${PICS.v}" alt="${big?m.name:""}" loading="lazy">`:art(m)}</span>`;
const pick=a=>a[Math.random()*a.length|0];

// the men, one region at a time
const LAND={canopy:["#180d2e","#2c1a5a","#1f1440"],cities:["#1f1440","#27142f","#1b0e22"],country:["#1b0e22","#2a3220","#1a2018"],south:["#1a2018","#4a2450","#33163c"],roads:["#33163c","#5a2024","#2c0f1c"],water:["#2c0f1c","#0d2338","#0a1024"]};
for(const z in ZONES){const s=document.createElement("section"),L=MEN.filter(m=>m.zone===z);s.className="zone";s.id=z;
 s.style.cssText=`--px:${({canopy:14,cities:20,country:90,south:13,roads:90,water:5})[z]}%;--bg:url(img/zone-${z}${innerWidth>999?"-xl.webp":".jpg?v=2"});--a:${LAND[z][0]};--b:${LAND[z][1]};--c:${LAND[z][2]};--n:${L.length>4&&L.length!==5?3:L.length}`;
 s.innerHTML=`<div class="wrap"><h2>${ZONES[z][0]}</h2><p class="lede">${ZONES[z][1]}</p><div class="men">${L.map(m=>`<a class="man" style="${vars(m)}" href="#${m.id}">${egg(m)}<b>${m.name}</b><i>${m.title}</i><span class="say">“${m.quote}”</span></a>`).join("")}</div></div>`;$("#men").append(s)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man});

// his page
const dlg=$("#prof");let home=0;
const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><button data-man="${k}">${by(k).name}</button><br>${v}</li>`).join("")}</ul>`;
const also=m=>{const b=MEN.filter(o=>o.ties[m.id]&&!m.ties[o.id]);return b.length?`<p class="also">Also mixed up with ${b.map(o=>`<button data-man="${o.id}">${o.name}</button>`).join(", ")}.</p>`:""};
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const i=MEN.indexOf(m),nx=MEN[(i+1)%MEN.length],pv=MEN[(i+MEN.length-1)%MEN.length],link=BOT_LINKS[m.id];dlg.style.cssText=vars(m);
 dlg.innerHTML=`<div class="bar"><div><button data-man="${pv.id}" aria-label="Before him: ${pv.name}">←</button><button data-man="${nx.id}" aria-label="Next: ${nx.name}">→</button></div><button class="close">Close</button></div><img class="ban" src="img/banners/${m.id}.${calm?"jpg":"webp"}?v=1" alt="" width="1200" height="400"><div class="prof">${egg(m,1)}<div>
 <h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><p class="who">${m.title}${m.age?", "+m.age:""}. ${IS[m.is]}.</p><blockquote>“${m.quote}”${m.sub?`<small>${m.sub}</small>`:""}</blockquote>
 <p class="hook">${m.hook}</p><p>${m.about}</p>${m.first?`<p class="warn">${m.first}</p>`:""}${link?`<a class="btn" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.name}</a>`:""}
 <h3>${m.place[0]}</h3><p>${m.place[1]}</p>
 <h3>Ten ways in</h3><ol class="ten">${STORIES[m.id].map(s=>`<li>${s}</li>`).join("")}</ol>
 <h3>Tangled up with</h3>${ties(m)}${also(m)}<button class="copy">Copy the link to this page</button></div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.name+" | Soft Season"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{document.title="Soft Season";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();
if(location.hash&&!by(location.hash.slice(1)))document.getElementById(location.hash.slice(1))?.scrollIntoView();

// eggs on the doorstep
{const C=[["#ffc27a","#a3452e"],["#c9a2ff","#4d2a8c"],["#8df0d2","#1c6f78"],["#ff9dbd","#8f2a5e"],["#fff0a0","#a87a1c"]],box=$(".clutch"),out=$(".hatch");let bag=[];
C.forEach(([a,b],i)=>{const e=document.createElement("button");e.className="ov";e.setAttribute("aria-label",EGGS[i]);e.style.cssText=`--e:${a}88;--w:${-i*1.3}s;margin-bottom:${[0,14,-8,16,2][i]}px`;
 const sp=Array.from({length:11},(_,k)=>`<circle cx="${22+(k*37+i*19)%56}" cy="${24+(k*53+i*31)%84}" r="${1.4+(k%4)*.9}" fill="${b}" opacity=".5"/>`).join("");
 e.innerHTML=`<svg viewBox="0 0 100 126"><defs><radialGradient id="o${i}" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#fffdf0"/><stop offset=".42" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient><clipPath id="ob${i}"><path d="M-9 62L14 70 27 58 40 72 53 59 66 71 79 58 109 66V140H-9Z"/></clipPath><clipPath id="ot${i}"><path d="M-9 62L14 70 27 58 40 72 53 59 66 71 79 58 109 66V-10H-9Z"/></clipPath></defs><ellipse class="in" cx="50" cy="66" rx="40" ry="14" fill="#fff8d8"/>${["b","t"].map(q=>`<g class="${q=="t"?"cap":""}"><g clip-path="url(#o${q}${i})"><path d="M50 4C74 4 94 48 94 78a44 44 0 0 1-88 0C6 48 26 4 50 4z" fill="url(#o${i})"/>${sp}<ellipse cx="35" cy="34" rx="8" ry="15" fill="#fff" opacity=".6" transform="rotate(20 35 34)"/></g></g>`).join("")}</svg>`;
 e.onclick=()=>{if(!bag.length)bag=MEN.map(m=>[Math.random(),m]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);const m=bag.pop();box.querySelectorAll(".ov").forEach(x=>x.classList.toggle("open",x===e));
  out.innerHTML=`<p class="q">“${m.quote}”</p><p>It’s ${m.name}. ${m.hook}</p><button class="btn" data-man="${m.id}">Go and see him</button>`;out.classList.remove("in");void out.offsetWidth;out.classList.add("in")};box.append(e)})}

// moods
{const mb=$(".mood"),go=k=>{mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 $(".picks").innerHTML=`<p>${MOODS[k][1]}</p><ul>${MEN.filter(m=>m.moods[0]===k||m.moods.includes(k)&&(k==="adventure"||k==="all"||m.moods.indexOf(k)<2)).map(m=>`<li><button style="${vars(m)}" data-man="${m.id}">${egg(m)}<span><b>${m.name}</b>${m.hook}</span></button></li>`).join("")}</ul>`};
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>go(k);mb.append(b)}go("drama")}

const press=(g,f)=>{g.setAttribute("role","button");g.setAttribute("tabindex","0");g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})},mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
// the map
{const S=$("#mapsvg");mk("defs",{},S).innerHTML=`<radialGradient id="gl"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#ffcf8f" stop-opacity="0"/></radialGradient>`;
const go=m=>{S.querySelectorAll(".pin").forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===m.id));S.querySelector(".tag")?.remove();
 const n=m.place[0],w=n.length*7.4+18,[x,y]=m.xy,cx=Math.max(w/2+4,Math.min(396-w/2,x)),up=y>60?-34:26,t=mk("g",{class:"tag",transform:`translate(${cx} ${y+up})`},S);t.innerHTML=`<rect x="${-w/2}" y="-12" width="${w}" height="22" rx="11"/><text y="4">${n}</text>`;
 $(".place").innerHTML=`${PICS.places.includes(m.id)?`<img src="img/places/${m.id}.jpg" alt="${n}">`:""}<h3>${n}</h3><p>${m.place[1]}</p><button class="names" style="${vars(m)}" data-man="${m.id}">${egg(m)}<span><b>${m.name}</b>${m.title}. Go on, knock.</span></button>`};
MEN.forEach(m=>{const g=mk("g",{class:"pin",transform:`translate(${m.xy})`,"aria-label":m.place[0]},S);g.dataset.id=m.id;g.innerHTML=`<circle r="26" fill="transparent"/><circle class="hl" r="21" fill="url(#gl)"/><path class="o" d="M0-10C5-10 7.500-2 7.500 2.500a7.500 7.500 0 0 1-15 0C-7.500-2-5-10 0-10z" fill="${m.c[1]}"/>`;press(g,()=>go(m))});go(by("ithrel"))}

// the web, with Ithrel in the middle of it
{const S=$("#websvg"),cx=380,cy=530,pos={ithrel:[cx,cy]},rest=MEN.filter(m=>m.id!=="ithrel"),deg=m=>MEN.reduce((n,o)=>n+(o.ties[m.id]?1:0)+(m.ties[o.id]?1:0),0);
const inner=[...rest].sort((a,b)=>deg(b)-deg(a)).slice(0,10),outer=rest.filter(m=>!inner.includes(m));
const ring=(L,rx,ry,off)=>{const o=[];let len=0;for(let i=0;i<=720;i++){const a=i/720*6.28319-1.5708+off,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;if(i)len+=Math.hypot(x-o[i-1][0],y-o[i-1][1]);o.push([x,y,len])}L.forEach((m,i)=>pos[m.id]=o.find(p=>p[2]>=len*i/L.length))};ring(inner,182,262,.12);ring(outer,322,476,0);
const N=22,sp=(i,t)=>{const a=i/N*6.28319;return[cx+Math.cos(a)*372*t,cy+Math.sin(a)*535*t]};let d="";for(let i=0;i<N;i++){const q=sp(i,1);d+=`M${cx} ${cy}L${q}`}for(let r=1;r<13;r++)for(let i=0;i<N;i++){const a=sp(i,r/13+i/N/13),b=sp(i+1,r/13+(i+1)/N/13);d+=`M${a}Q${(a[0]+b[0])/2*.95+cx*.05} ${(a[1]+b[1])/2*.95+cy*.05} ${b}`}mk("path",{d,class:"silk"},S);
const seen=new Set,key=(a,b)=>[a,b].sort().join();for(const m of MEN)for(const k in m.ties){const q=key(m.id,k);if(seen.has(q))continue;seen.add(q);const[x,y]=pos[m.id],[u,v]=pos[k];mk("path",{d:`M${x} ${y}Q${(x+u)/2+(cx-(x+u)/2)*.3} ${(y+v)/2+(cy-(y+v)/2)*.3} ${u} ${v}`,class:"tie","data-k":q},S)}
const nick={hive:"The Hive",wolves:"Wolf Spiders",locusts:"Locusts",mordecai:"Mordecai",anatole:"Anatole",vesper:"Vesper",dash:"Dash",teo:"Teo",cato:"Cato",amaury:"Amaury",olivier:"Olivier",thaddeus:"Thaddeus",tristan:"Tristan",emeric:"Emeric"};
const go=m=>{S.querySelectorAll(".tie").forEach(l=>l.classList.toggle("on",l.dataset.k.split(",").includes(m.id)));S.querySelectorAll(".node").forEach(g=>{g.classList.toggle("on",g.dataset.id===m.id);g.classList.toggle("dim",g.dataset.id!==m.id&&!seen.has(key(m.id,g.dataset.id)))});$(".webtext").innerHTML=`<h3>${m.name}</h3>${ties(m)}${also(m)}`};
MEN.forEach(m=>{const g=mk("g",{class:"node",transform:`translate(${pos[m.id].slice(0,2)})`,"aria-label":m.name},S);g.dataset.id=m.id;const k=m.id==="ithrel"?1.35:1;
 g.innerHTML=`<g transform="scale(${k})"><ellipse rx="33" ry="38" fill="${m.c[0]}" stroke="${m.c[1]}"/>${has(m)?`<image href="img/men/${m.id}-face.jpg?v=${PICS.v}" x="-33" y="-38" width="66" height="83" preserveAspectRatio="xMidYMin slice" style="clip-path:ellipse(32px 37px at 33px 38px)"/>`:art(m).replace("<svg ",'<svg x="-27" y="-31" width="54" height="60" ')}</g><text y="${k>1?74:60}">${nick[m.id]||m.name}</text>`;press(g,()=>go(m))});go(by("ithrel"))}

// secrets, wrapped in silk
SECRETS.forEach((s,i)=>{const b=document.createElement("button");b.className="secret";b.setAttribute("aria-expanded","false");let w="";for(let k=0;k<15;k++){const y=10+k*5.6,r=Math.sin((k+1)/16*3.14)*33;w+=`M${45-r} ${y+(k%3)*3}Q45 ${y+(k%2?12:-7)} ${45+r} ${y+((k+1)%3)*3}`}
 b.innerHTML=`<svg viewBox="0 0 90 100" aria-hidden="true"><path d="M45 14C62 14 72 42 72 58a27 27 0 0 1-54 0C18 42 28 14 45 14z" fill="${["#ff5f7e","#ff8fb8","#ff9a62","#7fb6c8","#f4a23c","#e06aa8"][i]}"/><path d="M36 60q9 12 18 0" stroke="#2a0d2a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="36" cy="48" r="3.4" fill="#2a0d2a"/><circle cx="54" cy="48" r="3.4" fill="#2a0d2a"/><g class="wrapd"><path d="M45 4C68 4 80 38 80 58a35 35 0 0 1-70 0C10 38 22 4 45 4z" fill="#e9dcea"/><path d="${w}" fill="none" stroke="#a78fb4" stroke-width="1.5"/><path d="M45 4V-26" stroke="#e9dcea" stroke-width="1.5"/></g></svg><span><h3>${s.q}</h3><p class="cover">${s.w}. Tap to unwrap it.</p><p class="truth">${s.a}</p></span>`;
 b.onclick=()=>b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true");$(".secrets").append(b)});

// the spider on the string: one day of the Molt for each stretch of the page
{const D=$(".drop"),B=$("button",D),T=$("b",D);B.innerHTML=art(by("ithrel"));let day=0,tm,tick=0,pk=0;
const say=(h,ms=innerWidth<700?1900:2600)=>{T.innerHTML=h;D.classList.add("say");clearTimeout(tm);tm=setTimeout(()=>D.classList.remove("say"),ms)};
const mv=()=>{tick=0;const a=innerHeight*.75,e=document.documentElement.scrollHeight-innerHeight,t=Math.max(0,Math.min(1,(scrollY-a)/(e-a)));D.classList.toggle("on",scrollY>a);if(scrollY<=a){day=0;D.classList.remove("say")}D.style.setProperty("--y",70+t*(innerHeight-170)+"px");
 const n=Math.min(9,1+Math.floor(t*8.99));if(scrollY>a&&n!==day){day=n;say(`<em>Day ${n} of the Molt</em>${DAYS[n-1]}`)}};
addEventListener("scroll",()=>{tick||(tick=requestAnimationFrame(mv))},{passive:true});addEventListener("resize",mv);mv();
B.onclick=()=>{D.classList.remove("boing");void D.offsetWidth;D.classList.add("boing");say(POKES[pk++%POKES.length],3200)}}

// spores and falling dew up top
{const c=$("#spores"),x=c.getContext("2d");let W,H,P=[],on=1,q=Math.min(2,devicePixelRatio||1);
const fit=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W*q;c.height=H*q;P=Array.from({length:Math.min(80,W/11|0)},()=>({x:Math.random()*W,y:Math.random()*H,r:.8+Math.random()*2.4,s:.15+Math.random()*.5,p:Math.random()*7,c:pick(["255,214,160","160,255,224","255,176,210","255,244,224"])}))};
const draw=t=>{x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,H);for(const p of P){p.y-=p.s;p.x+=Math.sin(t/1700+p.p)*.35;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}const a=.25+.6*Math.abs(Math.sin(t/1300+p.p)),g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*5);g.addColorStop(0,`rgba(${p.c},${a})`);g.addColorStop(.25,`rgba(${p.c},${a*.4})`);g.addColorStop(1,`rgba(${p.c},0)`);x.fillStyle=g;x.fillRect(p.x-p.r*5,p.y-p.r*5,p.r*10,p.r*10)}if(on&&!calm)requestAnimationFrame(draw)};
fit();addEventListener("resize",()=>{fit();calm&&draw(900)});new IntersectionObserver(([e])=>{const w=on;on=e.isIntersecting;if(on&&!w&&!calm)requestAnimationFrame(draw)}).observe(c);requestAnimationFrame(draw)}

// at the very bottom, they hatch. All twenty-nine of them.
{const c=$("#babies"),x=c.getContext("2d");let go=0;
const run=()=>{const q=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;c.width=W*q;c.height=H*q;const X=W/2,Y=120,K=MEN.map((m,i)=>({a:i/29*6.283+Math.random()*.3,v:60+Math.random()*120,d:Math.random()*1.4,c:m.c[1],w:Math.random()*7,r:3.4+Math.random()*2}));let t0;
 const f=n=>{t0??=n;const t=calm?1.7:(n-t0)/1000;x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,H);
  const wob=t<1?Math.sin(t*34)*3*(1-t*.3):0;x.save();x.translate(X+wob,Y);x.globalAlpha=t<1?1:Math.max(.35,1-(t-1));let g=x.createRadialGradient(-10,-14,3,0,0,44);g.addColorStop(0,"#fffbe8");g.addColorStop(.5,"#ffc79a");g.addColorStop(1,"#8c3f5a");x.fillStyle=g;x.shadowColor="#ffb781";x.shadowBlur=30;x.beginPath();x.moveTo(0,-42);x.bezierCurveTo(26,-40,40,34,0,38);x.bezierCurveTo(-40,34,-26,-40,0,-42);x.fill();x.restore();
  for(const k of K){const s=t-1-k.d*.35;if(s<0)continue;const D=k.v*Math.min(s,5.5)*(1+s*.25),px=X+Math.cos(k.a+Math.sin(s*3+k.w)*.18)*D*1.5,py=Y+Math.sin(k.a+Math.sin(s*2+k.w)*.18)*D*.8;x.save();x.translate(px,py);x.rotate(k.a+1.57);x.strokeStyle=k.c;x.lineWidth=1;for(let j=0;j<4;j++)for(const z of[-1,1]){const l=Math.sin(s*26+j*1.7+(z>0?3:0))*2;x.beginPath();x.moveTo(0,0);x.lineTo(z*k.r*1.6,-4+j*2.6-3);x.lineTo(z*k.r*2.3,-5+j*3.4+l);x.stroke()}x.fillStyle=k.c;x.beginPath();x.arc(0,1.5,k.r,0,7);x.arc(0,-k.r*.9,k.r*.6,0,7);x.fill();x.fillStyle="#fff";x.fillRect(-1.6,-k.r*1.3,1.2,1.2);x.fillRect(.6,-k.r*1.3,1.2,1.2);x.restore()}
  if(t<8&&!calm)requestAnimationFrame(f);else if(!calm)go=0};requestAnimationFrame(f)};
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!go){go=1;run()}},{threshold:.35}).observe($("footer"))}
