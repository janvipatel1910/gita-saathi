// Gyaan Ghar: the Ramayan section (Tulsidas's Ramcharitmanas).
// Loaded after the main script in index.html, so it can use its helpers
// (T, TF, bil, bilVerses, SCR, svg, sky, hills, app, esc, Sound, addCard, FAM, mainHome …).
//
// How a Kand is written: KANDS[n].scenes is a list of scenes. Each scene has
//   art()  – the picture (SVG), redrawn after every step
//   steps  – what is said, one at a time. w = who speaks (see SPEAKERS).
//            A step with act: waits for the reader to do something (see ACTS).
// Retellings are always labelled "Story". Tulsidas's own lines are shown with RV(…)
// together with the Kand they come from.
(function(){
"use strict";
// Helpers shared by index.html (window.GG). Picked up the first time a Ramayan screen opens.
let T,TF,bil,bilVerses,SCR,svg,sky,hills,esc,Sound,addCard,mainHome,HOME_HELP_,stopVoice,langBar,bindLang,app;
const LG=()=>window.GG.lang(), FAMon=()=>window.GG.fam().on;
function init(){
  if(T) return;
  ({T,TF,bil,bilVerses,SCR,svg,hills,esc,Sound,addCard,mainHome,HOME_HELP_,stopVoice,langBar,bindLang}=window.GG);
  const sky0=window.GG.sky; sky=(a,b,c)=>sky0(a,b)+(c||"");
  app=document.getElementById("app");
}

/* ---------- who speaks ---------- */
const SPEAKERS={
  N:["Story","#1f8a8a"], R:["Ram","#2f5fa8"], S:["Sita","#d9534f"], L:["Lakshman","#b7791f"],
  D:["King Dasharath","#7a4fb0"], V:["Vishwamitra","#7a4fb0"], P:["Parashuram","#b03a2e"], U:["Kaushalya","#7a4fb0"], J:["King Janak","#7a4fb0"], G:["Guru Vasishtha","#7a4fb0"], K:["Kaikeyi","#a0522d"], M:["Manthara","#6b6b80"], T:["Kevat","#1f6f8b"], B:["Bharat","#2f8a6a"], A:["Anasuya","#7a4fb0"], W:["Surpanakha","#8b3a8b"], Y:["Jatayu","#8b5a2b"], H:["Shabari","#2f6f4a"], X:["Ravana","#6b2020"], Hn:["Hanuman","#c8641e"], Su:["Sugriva","#8a6a2a"], Va:["Vali","#6b4a2a"], Jm:["Jambavan","#4a3a30"], Sp:["Sampati","#8b5a2b"], Sr:["Surasa","#2f7a5a"], Lk:["Lankini","#5a3a6a"], Vb:["Vibhishan","#c8641e"], An:["Angad","#2f8a6a"]
};

/* ---------- Kand list ---------- */
const KANDLIST=[
  [1,"Bal Kand","Ram's childhood and Sita's swayamvar"],
  [2,"Ayodhya Kand","Kaikeyi's boons, exile and Bharat's love"],
  [3,"Aranya Kand","Life in the forest, and Sita taken"],
  [4,"Kishkindha Kand","Meeting Hanuman and Sugriva"],
  [5,"Sundar Kand","Hanuman's leap to Lanka"],
  [6,"Lanka Kand","The bridge, the battle and Ravana's end"],
  [7,"Uttar Kand","Return to Ayodhya and Ram Rajya"]
];
const KEY=n=>"gr-kand-"+n;
const kandDone=n=>{try{return localStorage.getItem(KEY(n))==="done";}catch(e){return false;}};
const READY=()=>Object.keys(KANDS).map(Number);
const kandsDone=()=>KANDLIST.filter(k=>kandDone(k[0])).length;
const REF_BAL="Ramcharitmanas · Bal Kand", REF_AYO="Ramcharitmanas · Ayodhya Kand", REF_ARA="Ramcharitmanas · Aranya Kand", REF_KIS="Ramcharitmanas · Kishkindha Kand", REF_SUN="Ramcharitmanas · Sundar Kand", REF_LAN="Ramcharitmanas · Lanka Kand", REF_UTT="Ramcharitmanas · Uttar Kand";

/* ---------- a Tulsidas line ---------- */
// ref: where it comes from · dev: Awadhi text · rom: in English letters · mean: our own simple meaning
const RV=(ref,dev,rom,mean)=>`<span class="verse"><span class="ref">${T(ref)}</span><span class="dev" lang="awa">${SCR(dev)}</span>${LG()==="en"?`<span class="rom">${rom}</span>`:""}<span class="mean" data-k="${encodeURIComponent(mean)}">${T(mean)}</span></span>`;

/* ---------- pictures (original designs) ---------- */
const INK="#1c1c2e", GOLDC="#f4c430";
function face(mood){
  let eyes,mouth,extra="";
  if(mood==="sad"){
    eyes=`<path d="M-32 -298 L-10 -308 M10 -308 L32 -298" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-27 -288 q9 6 18 0 M9 -288 q9 6 18 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    mouth=`<path d="M-15 -262 q15 -12 30 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  } else if(mood==="angry"){
    eyes=`<path d="M-30 -308 l20 8 M10 -300 l20 -8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="-18" cy="-290" r="6" fill="${INK}"/><circle cx="18" cy="-290" r="6" fill="${INK}"/>`;
    mouth=`<path d="M-15 -262 q15 -10 30 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  } else if(mood==="closed"){
    eyes=`<path d="M-27 -290 q9 6 18 0 M9 -290 q9 6 18 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    mouth=`<path d="M-12 -266 q12 8 24 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  } else {
    eyes=`<path d="M-27 -290 q9 -10 18 0 M9 -290 q9 -10 18 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    mouth=`<path d="M-17 -268 q17 16 34 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }
  return `<g>${eyes}</g><g class="mc">${mouth}</g><g class="mo"><ellipse cx="0" cy="-264" rx="15" ry="11" fill="#6a1f2b"/><ellipse cx="0" cy="-259" rx="8" ry="4" fill="#e8788a"/></g>${extra}<circle cx="-32" cy="-274" r="9" fill="#ff8fa3" opacity=".45"/><circle cx="32" cy="-274" r="9" fill="#ff8fa3" opacity=".45"/>`;
}
// One person. o: id (speaker letter), skin, dress, trim, crown ("mukut"|"jata"|"bun"), beard, bow, axe,
// sari (true for women), hairColor, mood, fold (hands joined), glow, still, child
function person(x,y,s,o){
  o=o||{};
  const skin=o.skin||"#c98a5e", dress=o.dress||"#f7c948", trim=o.trim||"#e05a47", hair=o.hairColor||INK;
  const arm=(side)=>{const k=side<0?-1:1;
    if(o.fold) return `<path d="M${40*k} -215 Q${30*k} -175 ${8*k} -185" stroke="${skin}" stroke-width="22" stroke-linecap="round" fill="none"/>`;
    if(o.bless&&k>0) return `<path d="M40 -215 Q85 -240 92 -290" stroke="${skin}" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="92" cy="-300" r="15" fill="${skin}"/>`;
    return `<path d="M${40*k} -215 Q${70*k} -170 ${60*k} -135" stroke="${skin}" stroke-width="22" stroke-linecap="round" fill="none"/>`;};
  const body=o.sari
    ? `<path d="M-58 0 L-44 -150 H44 L58 0Z" fill="${dress}"/><path d="M-58 0 L-54 -22 H54 L58 0Z" fill="${trim}"/><path d="M-44 -150 Q20 -120 44 -40" stroke="${trim}" stroke-width="12" fill="none"/>`
    : `<path d="M-52 0 L-42 -140 H42 L52 0Z" fill="${dress}"/><path d="M-52 0 L-49 -16 H49 L52 0Z" fill="${trim}"/><rect x="-46" y="-150" width="92" height="18" rx="8" fill="${trim}"/>`;
  const torso=o.sari
    ? `<path d="M-40 -140 Q-46 -235 0 -238 Q46 -235 40 -140Z" fill="${dress}"/><path d="M-30 -230 Q0 -200 30 -230" stroke="${trim}" stroke-width="7" fill="none"/>`
    : `<path d="M-42 -140 Q-48 -235 0 -238 Q48 -235 42 -140Z" fill="${skin}"/><path d="M-30 -228 Q0 -192 30 -228" stroke="${GOLDC}" stroke-width="7" fill="none"/>`;
  let head=`<circle cy="-290" r="56" fill="${skin}"/>`;
  const hairBack=o.sari?`<path d="M-62 -280 Q-70 -170 -40 -150 L40 -150 Q70 -170 62 -280Z" fill="${hair}"/>`:"";
  if(o.sari) head=head+`<path d="M-56 -292 Q-58 -356 0 -357 Q58 -356 56 -292 Q40 -335 0 -336 Q-40 -335 -56 -292Z" fill="${hair}"/><circle cy="-322" r="6" fill="#d9534f"/>`;
  else if(o.crown==="mukut") head+=`<path d="M-56 -292 Q-58 -355 0 -356 Q58 -355 56 -292 Q44 -330 0 -332 Q-44 -330 -56 -292Z" fill="${hair}"/><path d="M-40 -336 L-32 -380 L-14 -358 L0 -392 L14 -358 L32 -380 L40 -336Z" fill="${GOLDC}" stroke="#d99a00" stroke-width="3"/><circle cy="-352" r="6" fill="#e05a47"/>`;
  else if(o.crown==="jata"||o.crown==="bun") head+=`<path d="M-56 -292 Q-58 -355 0 -356 Q58 -355 56 -292 Q44 -330 0 -332 Q-44 -330 -56 -292Z" fill="${hair}"/><ellipse cy="-370" rx="30" ry="26" fill="${hair}"/>`;
  else head+=`<path d="M-56 -292 Q-58 -355 0 -356 Q58 -355 56 -292 Q44 -330 0 -332 Q-44 -330 -56 -292Z" fill="${hair}"/>`;
  if(!o.sari) head+=`<path d="M0 -318 v-12" stroke="#e05a47" stroke-width="5" stroke-linecap="round"/>`;
  const beard=o.beard?`<path d="M-48 -280 Q-40 -200 0 -186 Q40 -200 48 -280 Q30 -250 0 -250 Q-30 -250 -48 -280Z" fill="${o.beard}"/>`:"";
  const bow=o.bow?`<path d="M96 -330 Q160 -220 96 -110" fill="none" stroke="#8b4a1c" stroke-width="10" stroke-linecap="round"/><line x1="96" y1="-330" x2="96" y2="-110" stroke="#5a3a20" stroke-width="2"/>`:"";
  const axe=o.axe?`<line x1="80" y1="-60" x2="96" y2="-330" stroke="#6b4423" stroke-width="10" stroke-linecap="round"/><path d="M96 -330 Q150 -330 150 -270 Q120 -290 92 -280Z" fill="#9aa4b1" stroke="#5f6773" stroke-width="3"/>`:"";
  const tail=o.vanar?`<path d="M30 -40 Q140 -20 130 -150 Q125 -210 170 -230" stroke="${skin}" stroke-width="16" fill="none" stroke-linecap="round"/>`:"";
  const ears=o.bear?`<circle cx="-46" cy="-338" r="20" fill="${skin}"/><circle cx="46" cy="-338" r="20" fill="${skin}"/>`:(o.vanar?`<circle cx="-58" cy="-292" r="16" fill="${skin}"/><circle cx="58" cy="-292" r="16" fill="${skin}"/>`:"");
  const muzzle=(o.vanar||o.bear)?`<ellipse cy="-262" rx="34" ry="26" fill="${o.muzzle||"#f2c79a"}" opacity=".9"/>`:"";
  if(o.vanar||o.bear) head=ears+head+muzzle;
  return `<g class="chr${o.id?" chr-"+o.id:""}" data-id="${o.id||""}" transform="translate(${x} ${y}) scale(${s*(o.child?.7:1)})"><g class="${o.still?"":"breathe"}">
   ${o.glow?`<circle cy="-220" r="210" fill="#fff3b0" class="pulse"/>`:""}
   ${tail}${hairBack}${bow}${axe}${body}${torso}${arm(-1)}${arm(1)}${head}${face(o.mood||"happy")}${beard}
  </g></g>`;
}
const RAM=(x,y,s,o)=>person(x,y,s,Object.assign({id:"R",skin:"#3566b0",dress:"#f7c948",trim:"#e05a47",crown:"mukut",bow:true},o||{}));
const LAKSH=(x,y,s,o)=>person(x,y,s,Object.assign({id:"L",skin:"#e2b48a",dress:"#f0a33a",trim:"#2f5fa8",crown:"mukut",bow:true},o||{}));
const SITA=(x,y,s,o)=>person(x,y,s,Object.assign({id:"S",skin:"#f0c9a0",dress:"#e0453a",trim:GOLDC,sari:true},o||{}));
const SAGE=(x,y,s,o)=>person(x,y,s,Object.assign({skin:"#d9a675",dress:"#f08a24",trim:"#c45f12",crown:"jata",hairColor:"#cfcfd6",beard:"#e6e6ec"},o||{}));
const KING=(x,y,s,o)=>person(x,y,s,Object.assign({skin:"#d9a675",dress:"#7a4fb0",trim:GOLDC,crown:"mukut",hairColor:"#9a9aa6",beard:"#d8d8e0"},o||{}));

const palace=()=>`<rect y="420" width="1600" height="480" fill="#f6dcae"/><g fill="#f3c27a">${[150,450,1150,1450].map(x=>`<rect x="${x-40}" y="250" width="80" height="320"/><path d="M${x-60} 260 Q${x} 150 ${x+60} 260Z" fill="#e8a13d"/>`).join("")}</g><path d="M600 420 Q800 180 1000 420Z" fill="#e8a13d"/><rect x="560" y="400" width="480" height="40" fill="#d98a2b"/><rect y="760" width="1600" height="140" fill="#e3b26b"/>`;
const forest=(c1,c2)=>hills(c1||"#7cc576",c2||"#5aa85a")+[120,330,1270,1480].map((x,i)=>`<g transform="translate(${x} ${560-i%2*30})"><rect x="-14" y="-10" width="28" height="160" fill="#7a4e2a"/><circle cy="-60" r="${90+i%2*20}" fill="${i%2?"#3e8e4a":"#4fa35a"}"/></g>`).join("");
const diyaRow=(n)=>{let g="";for(let i=0;i<5;i++){const x=380+i*210,on=i<n;g+=`<g transform="translate(${x} 860) scale(.8)">${on?`<circle cy="-50" r="70" fill="#ffd36b" opacity=".35" class="pulse"/>`:""}<path d="M-50 0 Q0 38 50 0Z" fill="#d9622b"/>${on?`<path class="flick" d="M0 -60 C24 -30 20 0 0 3 C-20 0 -24 -30 0 -60Z" fill="#ffd36b"/>`:`<line x1="0" y1="0" x2="0" y2="-16" stroke="#5a3a20" stroke-width="4"/>`}</g>`;}return g;};
const stone=(freed)=>freed?`<circle cx="1080" cy="560" r="230" fill="#fff3b0" class="pulse"/>`:`<path d="M940 780 Q930 600 1010 520 Q1100 470 1180 540 Q1250 640 1220 780Z" fill="#9aa0a8" stroke="#7d838b" stroke-width="6"/><path d="M1010 600 q40 -20 80 10 M1050 680 q50 -10 90 20" stroke="#7d838b" stroke-width="5" fill="none"/>`;
const shivBow=(broken)=>broken
  ?`<g transform="translate(800 700)"><path d="M-420 0 Q-260 -110 -40 -40" fill="none" stroke="#7a3d12" stroke-width="26" stroke-linecap="round" transform="rotate(14)"/><path d="M420 0 Q260 -110 40 -40" fill="none" stroke="#7a3d12" stroke-width="26" stroke-linecap="round" transform="rotate(-14)"/><circle r="60" fill="#fff3b0" class="pulse"/></g>`
  :`<g transform="translate(800 720)"><path d="M-430 0 Q0 -200 430 0" fill="none" stroke="#7a3d12" stroke-width="28" stroke-linecap="round"/><line x1="-430" y1="0" x2="430" y2="0" stroke="#5a3a20" stroke-width="4"/><rect x="-470" y="0" width="940" height="40" rx="12" fill="#c58a3c"/></g>`;

const tears=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 -282 C-34 -258 -30 -240 -20 -240 C-10 -240 -6 -258 -20 -282Z M20 -282 C6 -258 10 -240 20 -240 C30 -240 34 -258 20 -282Z" fill="#5fb4f0" stroke="#3a8fd0" stroke-width="2"/></g>`;
const doli=()=>`<g transform="translate(1380 760)"><rect x="-130" y="-190" width="260" height="170" rx="18" fill="#e0453a"/><path d="M-150 -190 Q0 -290 150 -190Z" fill="#f4c430"/><rect x="-60" y="-160" width="120" height="110" rx="10" fill="#ffd36b" opacity=".8"/><line x1="-260" y1="-110" x2="260" y2="-110" stroke="#8b4a1c" stroke-width="16" stroke-linecap="round"/></g>`;
const shadow=(gone)=>gone?`<circle cx="1180" cy="420" r="150" fill="#fff3b0" class="pulse"/><circle cx="1180" cy="420" r="60" fill="#fffbe0"/>`
  :`<g transform="translate(1180 560)"><path d="M-230 260 Q-260 -40 -120 -200 Q0 -300 120 -200 Q260 -40 230 260Z" fill="#3b2a4a" opacity=".92"/><path d="M-90 -80 l50 20 M90 -80 l-50 20" stroke="#ff6b4a" stroke-width="14" stroke-linecap="round"/><circle cx="-60" cy="-50" r="16" fill="#ff6b4a"/><circle cx="60" cy="-50" r="16" fill="#ff6b4a"/></g>`;
const river=()=>`<rect y="600" width="1600" height="300" fill="#5fb4e0"/><path d="M0 640 Q200 620 400 640 T800 640 T1200 640 T1600 640" stroke="#a9dcf5" stroke-width="8" fill="none" class="pulse"/><path d="M0 720 Q200 700 400 720 T800 720 T1200 720 T1600 720" stroke="#a9dcf5" stroke-width="6" fill="none"/>`;
const boat=(x)=>`<g transform="translate(${x} 700)"><path d="M-220 0 Q0 90 220 0 L190 -30 H-190Z" fill="#8b5a2b"/><rect x="-6" y="-260" width="12" height="230" fill="#6b4423"/></g>`;
const chain=(broken)=>broken?`<g transform="translate(800 300)" opacity=".9"><circle r="120" fill="#fff3b0" class="pulse"/><path d="M-60 0 q-30 -40 0 -60 M60 0 q30 40 0 60" stroke="#c9a227" stroke-width="16" fill="none" stroke-linecap="round"/></g>`
  :`<g transform="translate(800 300)">${[-120,-40,40,120].map(x=>`<ellipse cx="${x}" rx="50" ry="28" fill="none" stroke="#c9a227" stroke-width="16"/>`).join("")}</g>`;
const throne=(padukas)=>`<g transform="translate(800 780)"><rect x="-170" y="-260" width="340" height="260" rx="24" fill="#d99a00"/><rect x="-130" y="-220" width="260" height="140" rx="16" fill="#e05a47"/><rect x="-200" y="-40" width="400" height="40" rx="10" fill="#b8860b"/>${padukas?`<g transform="translate(0 -60)"><ellipse cx="-40" rx="32" ry="14" fill="#8b4a1c"/><ellipse cx="40" rx="32" ry="14" fill="#8b4a1c"/><circle cx="-40" cy="-10" r="8" fill="#f4c430"/><circle cx="40" cy="-10" r="8" fill="#f4c430"/></g><circle cy="-140" r="190" fill="#fff3b0" opacity=".35" class="pulse"/>`:""}</g>`;
const hut=(x)=>`<g transform="translate(${x} 780)"><path d="M-170 -170 L0 -300 L170 -170Z" fill="#c9a227"/><path d="M-150 -170 H150 V0 H-150Z" fill="#b5835a"/><rect x="-40" y="-110" width="80" height="110" fill="#6b4423"/></g>`;
const deer=(x,y)=>`<g transform="translate(${x} ${y})"><g class="breathe"><ellipse rx="110" ry="55" fill="#f4c430"/><circle cx="-40" cy="-10" r="9" fill="#fff3b0"/><circle cx="20" cy="10" r="9" fill="#fff3b0"/><circle cx="60" cy="-20" r="8" fill="#fff3b0"/><path d="M80 -30 L130 -110 L160 -100 L120 -20Z" fill="#f4c430"/><circle cx="150" cy="-110" r="28" fill="#f4c430"/><path d="M140 -135 l-20 -40 M160 -135 l20 -40" stroke="#b8860b" stroke-width="8" stroke-linecap="round"/><circle cx="158" cy="-114" r="5" fill="${INK}"/>${[-70,-30,40,80].map(lx=>`<rect x="${lx}" y="30" width="14" height="90" rx="6" fill="#e0b020"/>`).join("")}</g></g>`;
const bird=(x,y,s,down)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="${down?"M-40 0 Q-180 40 -240 10":"M-40 -10 Q-160 -160 -260 -120"}" stroke="#7a4e2a" stroke-width="44" stroke-linecap="round" fill="none"/>${down?"":`<path d="M40 -10 Q160 -160 260 -120" stroke="#7a4e2a" stroke-width="44" stroke-linecap="round" fill="none"/>`}<ellipse rx="80" ry="60" fill="#8b5a2b"/><circle cx="70" cy="-60" r="40" fill="#e6e6ec"/><path d="M100 -60 l40 12 l-40 10Z" fill="#f4c430"/><circle cx="80" cy="-68" r="7" fill="${INK}"/>${down?`<path d="M64 -80 q16 -10 32 0" stroke="${INK}" stroke-width="5" fill="none"/>`:""}</g>`;
const chariot=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-200 0 Q0 80 200 0 L170 -60 H-170Z" fill="#c9a227" stroke="#8b6a10" stroke-width="6"/><path d="M-150 -60 Q0 -200 150 -60" fill="#e0453a" opacity=".85"/><circle cx="-210" cy="-10" r="30" fill="#fff3b0" opacity=".6"/><circle cx="210" cy="-10" r="30" fill="#fff3b0" opacity=".6"/></g>`;
const basket=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-90 0 Q0 70 90 0Z" fill="#a0703a"/>${[[-50,-10,"#e0453a"],[-10,-24,"#f4c430"],[30,-12,"#7cc576"],[60,-4,"#ff8fa3"],[-30,-30,"#ffb36b"]].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="22" fill="${c}"/>`).join("")}</g>`;
const HANU=(x,y,s,o)=>{o=Object.assign({id:"Hn",vanar:true,skin:"#d88a3a",dress:"#e05a47",trim:GOLDC,hairColor:"#b8641e",crown:"mukut",muzzle:"#f6d2a8"},o||{});
  // Hanuman ji's gada (mace), held at his side unless his hands are folded
  const gada=(o.fold||o.gada===false)?"":`<g transform="translate(${x} ${y}) scale(${s})"><line x1="-62" y1="-40" x2="-92" y2="-205" stroke="#8b5a2b" stroke-width="13" stroke-linecap="round"/><circle cx="-96" cy="-232" r="38" fill="${GOLDC}" stroke="#b8860b" stroke-width="5"/><path d="M-130 -232 h68 M-96 -266 v68" stroke="#b8860b" stroke-width="4"/><circle cx="-96" cy="-276" r="8" fill="${GOLDC}"/></g>`;
  return gada+person(x,y,s,o);};
const VANAR=(x,y,s,o)=>person(x,y,s,Object.assign({vanar:true,skin:"#a8784a",dress:"#2f8a6a",trim:GOLDC,hairColor:"#7a5030",crown:"mukut"},o||{}));
const BEAR=(x,y,s,o)=>person(x,y,s,Object.assign({id:"Jm",bear:true,skin:"#4a3a30",muzzle:"#a89080",dress:"#7a5030",trim:GOLDC,hairColor:"#2a2018",beard:"#d8d8e0"},o||{}));
const mountain=()=>`<path d="M-100 700 L300 200 L560 520 L820 150 L1200 600 L1450 320 L1700 700Z" fill="#9a8a7a"/><path d="M300 200 L360 280 L250 290Z M820 150 L880 240 L760 240Z" fill="#f0ece6"/><rect y="680" width="1600" height="220" fill="#7a9a5a"/>`;
const sea=()=>`<rect y="560" width="1600" height="340" fill="#3a8ac0"/>${[600,680,760,840].map((y,i)=>`<path d="M0 ${y} Q200 ${y-20} 400 ${y} T800 ${y} T1200 ${y} T1600 ${y}" stroke="#8ccbf0" stroke-width="6" fill="none"${i===0?' class="pulse"':''}/>`).join("")}<path d="M0 820 Q400 760 900 800 Q1300 840 1600 800 V900 H0Z" fill="#e3c48a"/>`;
const rain=()=>Array.from({length:40},(_,i)=>`<line x1="${(i*41)%1600}" y1="${(i*67)%500}" x2="${(i*41)%1600-14}" y2="${(i*67)%500+40}" stroke="#a9c8e8" stroke-width="4" opacity=".8"/>`).join("");
const VIBHI=(x,y,s,o)=>person(x,y,s,Object.assign({id:"Vb",skin:"#9a6a4a",dress:"#f6eedf",trim:"#e08a24",crown:"mukut",hairColor:"#1a1010",beard:"#1a1010"},o||{}));
// Ravana: a king with extra heads on each side
const RAVAN=(x,y,s,o)=>{const k=s*(1);const extra=[-1,1].map(d=>[1,2].map(j=>`<g transform="translate(${d*(40+j*72)} ${j*4})"><circle cy="-290" r="36" fill="#8a5a3a"/><path d="M-30 -330 L-22 -360 L-8 -344 L0 -370 L8 -344 L22 -360 L30 -330Z" fill="${GOLDC}"/></g>`).join("")).join("");
  return `<g transform="translate(${x} ${y}) scale(${k})">${extra}</g>`+person(x,y,s,Object.assign({id:"X",skin:"#8a5a3a",dress:"#6b2020",trim:GOLDC,crown:"mukut",hairColor:"#1a1010",beard:"#1a1010"},o||{}));};
const lankaCity=(fire)=>`<rect y="640" width="1600" height="260" fill="${fire?"#8a5a3a":"#3a3060"}"/><g fill="${fire?"#e8a13d":"#c9a227"}">${[200,420,640,900,1150,1380].map((x,i)=>`<rect x="${x-50}" y="${380+i%3*50}" width="100" height="${280-i%3*50}"/><path d="M${x-70} ${390+i%3*50} Q${x} ${270+i%3*50} ${x+70} ${390+i%3*50}Z" fill="${fire?"#f4c430":"#e0b020"}"/>`).join("")}</g>${fire?[260,640,1150,1380].map((x,i)=>`<g transform="translate(${x} ${420+i%2*40})"><circle r="90" fill="#ff8a3a" opacity=".45" class="pulse"/><path class="flick" d="M0 -110 C50 -50 40 10 0 14 C-40 10 -50 -50 0 -110Z" fill="#ffb36b"/></g>`).join(""):""}`;
const ramHouse=()=>`<rect y="700" width="1600" height="200" fill="#c9b08a"/><g transform="translate(560 800)"><path d="M-260 -300 L0 -460 L260 -300Z" fill="#c45f12"/><rect x="-230" y="-300" width="460" height="300" fill="#f3d9a8"/><rect x="-50" y="-170" width="100" height="170" fill="#8b5a2b"/><g stroke="#2f5fa8" stroke-width="9" fill="none" stroke-linecap="round"><path d="M-170 -260 Q-120 -200 -170 -140"/><line x1="-200" y1="-200" x2="-110" y2="-200"/><path d="M170 -260 Q120 -200 170 -140"/><line x1="200" y1="-200" x2="110" y2="-200"/></g></g>${[230,330,800,900].map(x=>`<g transform="translate(${x} 800)"><rect x="-26" y="-40" width="52" height="40" fill="#c45f12"/><circle cy="-70" r="34" fill="#3e8e4a"/><circle cx="-18" cy="-92" r="20" fill="#4fa35a"/><circle cx="18" cy="-92" r="20" fill="#4fa35a"/></g>`).join("")}`;
const ashokTree=()=>`<g transform="translate(1150 820)"><rect x="-34" y="-420" width="68" height="420" fill="#7a4e2a"/><circle cy="-470" r="230" fill="#3e8e4a"/><circle cx="-150" cy="-400" r="140" fill="#4fa35a"/><circle cx="150" cy="-400" r="140" fill="#4fa35a"/>${[[-120,-520],[60,-560],[170,-430],[-60,-420],[-190,-380],[100,-480]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="18" fill="#e0453a"/>`).join("")}</g>`;
const surasa=(small)=>`<g transform="translate(1100 560)"><path d="M-330 340 Q-260 120 -60 110 Q160 100 300 340Z" fill="#2f7a5a"/><circle r="${small?190:170}" fill="#3e9a6a"/><circle cx="-60" cy="-60" r="18" fill="#fff"/><circle cx="60" cy="-60" r="18" fill="#fff"/><circle cx="-56" cy="-56" r="9" fill="${INK}"/><circle cx="56" cy="-56" r="9" fill="${INK}"/>${small?`<path d="M-50 40 q50 40 100 0" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/>`:`<ellipse cy="60" rx="110" ry="70" fill="#4a1a20"/>`}</g>`;
const bridge=(n)=>{let g="";const per=3;for(let i=0;i<n*per;i++){const x=960+i*40;g+=`<rect x="${x}" y="${630+(i%2)*16}" width="${40}" height="30" rx="10" fill="#9aa0a8" stroke="#7d838b" stroke-width="3"/>`;}return g+`<g transform="translate(1560 560)"><path d="M-60 120 L0 -60 L60 120Z" fill="#6a5a4a"/></g>`;};
const dharmaRath=()=>`<g transform="translate(800 380)" opacity=".95"><circle r="210" fill="#fff3b0" opacity=".45" class="pulse"/>${[-130,130].map(x=>`<g transform="translate(${x} 90)"><circle r="70" fill="none" stroke="${GOLDC}" stroke-width="14"/>${[0,45,90,135].map(a=>`<line x1="-70" y1="0" x2="70" y2="0" stroke="${GOLDC}" stroke-width="6" transform="rotate(${a})"/>`).join("")}</g>`).join("")}<rect x="-180" y="-10" width="360" height="70" rx="16" fill="#e8a13d"/><line x1="0" y1="-10" x2="0" y2="-180" stroke="#8b4a1c" stroke-width="10"/><path d="M0 -180 L120 -150 L0 -120Z" fill="#e05a47"/></g>`;
const OLDW=(x,y,s,o)=>person(x,y,s,Object.assign({sari:true,hairColor:"#cfcfd6"},o||{}));
const EXILE={crown:"jata",dress:"#a0703a",trim:"#6b4423"};
const BOY=(x,y,s,o)=>person(x,y,s,Object.assign({child:true,crown:"mukut",dress:"#f7c948",trim:"#e05a47"},o||{}));

/* ---------- Bal Kand ---------- */
const KANDS={1:{
  title:"Bal Kand · Ram's Birth and Sita's Swayamvar",
  sub:"An interactive Ramayan story",
  langs:["hi","gu"],
  kids:"Ram is born in Ayodhya and grows up learning from his guru. He helps a wise sage, frees a lady who was turned to stone, and marries Sita after gently breaking a huge bow. Then Sita says a teary goodbye to her parents.",
  talk:"Who is someone you love who lives far away? What would you like to tell them today?",
  scenes:[
 { art:()=>svg(sky("#ffd9a8","#fff3dc",`<circle cx="1330" cy="170" r="80" fill="#ffe28a"/>`)+forest("#e8c27a","#d9a95a")+RAM(800,780,.9,{still:true})),
   title:"The Story of Ram", sub:"Tulsidas's Ramcharitmanas · Bal Kand",
   steps:[
    {w:"N",t:"Namaste! About 450 years ago, the poet-saint Tulsidas wrote the story of Shri Ram in Awadhi, the everyday language of his people."},
    {w:"N",t:"He called it the <em>Ramcharitmanas</em>, the \"lake of Ram's deeds\". In homes across India and abroad, families still sing it together."},
    {w:"N",t:"Tulsidas tells it the way Lord Shiva told it to Parvati. Shiva begins with a line many families sing every day:"},
    {w:"N",t:()=>RV(REF_BAL,"मंगल भवन अमंगल हारी। द्रवौ सो दसरथ अजिर बिहारी॥","Mangal bhavan amangal haari, dravau so Dasarath ajir bihaari.","He is the home of all that is good, and he takes away what is bad. May the one who played as a child in King Dasharath's courtyard be kind to us.")},
    {w:"N",t:"Bal Kand is the first part. Tap Next, and let's go to Ayodhya."}
 ]},
 { art:()=>svg(sky("#ffcf8f","#fff1d2",`<circle cx="800" cy="210" r="110" fill="#fff1c1"/>`)+palace()+person(560,780,.85,{id:"U",skin:"#e2b48a",dress:"#2f8a6a",trim:GOLDC,sari:true,fold:true})+(S.cradle?RAM(980,780,.85,{child:true,crown:"mukut",bow:false,glow:true}):RAM(980,780,.85,{glow:true,bless:true,bow:false}))+diyaRow(S.diyas||0)),
   steps:[
    {w:"N",t:"Ayodhya. King Dasharath has three queens: Kaushalya, Kaikeyi and Sumitra. For years they have prayed for a child."},
    {w:"N",t:"On Ram Navami, at noon, Lord Vishnu appears before Queen Kaushalya, glowing, with four arms."},
    {w:"N",t:()=>RV(REF_BAL,"भए प्रगट कृपाला दीनदयाला कौसल्या हित कारी।","Bhaye pragat kripaala deenadayaala, Kausalya hitakaari.","The kind one, who cares for everyone in need, appeared, for the good of Kaushalya.")},
    {w:"U",t:"Lord, this form is too great for me. Please become my little baby, so I can hold you and love you."},
    {w:"N",t:"And he does. The Lord of the whole universe becomes a crying baby in his mother's arms, because that is what love asked for."},
    {act:"tapcount",key:"diyas",n:5,w:"N",q:"Ayodhya is celebrating! Light five diyas for baby Ram.",label:k=>`Light a diya (${k} of 5)`,
     on:()=>{S.cradle=true;return [
      {w:"N",t:"Ram, Lakshman, Bharat and Shatrughna are born, four brothers. The whole city sings."},
      {act:"choice",w:"N",q:"What brings light into <em>your</em> home?",
       opts:[["Family time together","family"],["Prayer or aarti","prayer"],["Good food and laughter","food"],["A call from someone far away","call"]],
       on:k=>[{w:"N",t:{family:"Then that time together is your Ayodhya. Protect it, even when life gets busy.",prayer:"Then keep that diya burning. Even two minutes a day keeps a home feeling like a mandir.",food:"Then that table is your Ayodhya. A shared meal is a small celebration.",call:"Then you know distance can't stop love. Love crossed the whole universe to reach Kaushalya."}[k]}]}]; }}
 ]},
 { art:()=>svg(sky("#ffe9c2","#fff8ea")+palace()+SAGE(300,800,.8,{id:"G",bless:true,dress:"#f6eedf",trim:"#c45f12"})+BOY(640,800,.85,{id:"R",skin:"#3566b0"})+BOY(840,800,.85,{id:"L",skin:"#e2b48a",dress:"#f0a33a",trim:"#2f5fa8"})+BOY(1040,800,.85,{skin:"#3f6fb8",dress:"#2f8a6a",trim:GOLDC})+BOY(1240,800,.85,{skin:"#e2b48a",dress:"#d9534f",trim:GOLDC})),
   steps:[
    {w:"N",t:"The four brothers grow up together, laughing, playing and looking after each other."},
    {w:"N",t:"When they are old enough, they go to live and study at their guru's home. Tulsidas says they learn everything in a very short time."},
    {w:"N",t:"But Tulsidas remembers something even smaller, from every single day:"},
    {w:"N",t:()=>RV(REF_BAL,"प्रातकाल उठि कै रघुनाथा। मातु पिता गुरु नावहिं माथा॥","Praatakaal uthi kai Raghunaatha, maatu pita guru naavahin maatha.","Every morning, as soon as he wakes up, Ram bows his head to his mother, his father and his guru.")},
    {w:"G",t:"Knowledge grows quickly in a humble heart."},
    {w:"N",t:"The Lord of the universe starts each day by showing respect. A small habit, done every day, keeps a family close, even across oceans."},
    {act:"choice",w:"N",q:"Which small morning habit could you start?",
     opts:[["A quick call or message to my parents","call"],["Saying thank you before I start the day","thanks"],["Two minutes of prayer","pray"],["Helping someone at home","help"]],
     on:k=>[{w:"N",t:{call:"Lovely. A two-minute call can start someone's whole day with a smile, especially a parent far away.",thanks:"Lovely. A grateful start makes the whole day feel lighter.",pray:"Lovely. Two quiet minutes are enough to start the day calm, like Ram.",help:"Lovely. Helping at home is a way of bowing to your family too."}[k]}]}
 ]},
 { art:()=>svg(sky("#cfe8f5","#f3f9fc")+palace()+KING(520,780,.85,{id:"D",mood:S.letgo?"happy":"sad"})+SAGE(860,780,.85,{id:"V",bless:true})+RAM(1180,780,.7,{})+LAKSH(1360,780,.66,{})),
   steps:[
    {w:"N",t:"The boys grow up. One day the great sage Vishwamitra arrives at the palace."},
    {w:"V",t:"O King, demons keep spoiling our yagya in the forest. Send Ram and Lakshman with me. They will protect it."},
    {w:"V",t:()=>RV(REF_BAL,"अनुज समेत देहु रघुनाथा। निसिचर बध मैं होब सनाथा॥","Anuj samet dehu Raghunaatha, nisichar badh main hob sanaatha.","Give me Ram, together with his younger brother. Once the demons are destroyed, I will be safe and protected.")},
    {w:"D",t:"Great sage, ask for my kingdom, my wealth, even my life. But don't ask for Ram. He is still so young."},
    {w:"N",t:"Guru Vasishtha gently explains that the boys will be safe, and that this journey will make them who they are meant to be."},
    {act:"choice",w:"N",q:"If you were King Dasharath, what would you do?",
     opts:[["Keep them safe at home","keep"],["Let them go, with blessings","go"]],
     on:k=>{S.letgo=true;return [
      {w:"N",t:k==="go"?"That's what Dasharath chose too, though his heart ached.":"That's how Dasharath felt at first. Every parent does. But in the end he let them go, with blessings."},
      {w:"N",t:"Many families abroad know this feeling: a parent waving goodbye at the airport, or a child moving away to study or work."},
      {w:"N",t:"Love doesn't mean holding on tight. Sometimes love means blessing someone and letting them grow."}];}}
 ]},
 { art:()=>svg(sky(S.tadaka?"#cfe8d0":"#5b4a7a",S.tadaka?"#eef8f1":"#8a76a8")+forest(S.tadaka?"#7cc576":"#4a6b4a",S.tadaka?"#5aa85a":"#3d5a3d")+shadow(S.tadaka)+SAGE(260,800,.75,{})+RAM(560,800,.85,{mood:"happy"})+LAKSH(760,800,.75,{mood:S.tadaka?"happy":"sad"})),
   steps:[
    {w:"N",t:"On the way to the sage's ashram, the forest grows dark and silent. No birds sing here."},
    {w:"V",t:"This is Tadaka's forest. She frightens everyone who passes. Nobody has dared to stand up to her."},
    {w:"N",t:"Suddenly she rushes at them, roaring with anger. Lakshman steps closer to his brother. Ram stays calm."},
    {act:"tap",flag:"tadaka",w:"N",q:"Ram must protect the sage. Help him stand firm.",label:"Ram lifts his bow",
     on:()=>[
      {w:"N",t:()=>RV(REF_BAL,"एकहिं बान प्रान हरि लीन्हा। दीन जानि तेहि निज पद दीन्हा॥","Ekahin baan praan hari leenha, deen jaani tehi nij pad deenha.","With a single arrow he ended her life. Then, seeing how lost she was, he gave her a place in his own divine home.")},
      {w:"N",t:"Look at the second half. Even for someone who attacked him, Ram had no hatred, only kindness."},
      {w:"N",t:"In the ashram, Ram and Lakshman protect the yagya, and the sage teaches them everything he knows."},
      {act:"choice",w:"N",q:"Being brave doesn't mean feeling no fear. What's something you need to face right now?",
       opts:[["A difficult conversation","talk"],["An exam or interview","exam"],["A habit I want to change","habit"],["Something I'm scared of","fear"]],
       on:k=>[{w:"N",t:{talk:"Then go in like Ram: calm, firm and without hatred. Say what's true, kindly.",exam:"Then prepare well, breathe, and step forward. Ram didn't run from the dark forest.",habit:"Then face it one day at a time. Every small win counts.",fear:"Then you don't have to face it all at once. Even naming it, like you just did, is a brave first step."}[k]}]}]}
 ]},
 { art:()=>svg(sky("#bfe3d0","#eef8f1")+forest()+stone(S.freed)+(S.freed?person(1080,800,.85,{skin:"#e2b48a",dress:"#f6eedf",trim:"#2f8a6a",sari:true,fold:true,mood:"happy"}):"")+SAGE(260,800,.75,{})+RAM(560,800,.85,{})+LAKSH(760,800,.75,{})),
   steps:[
    {w:"N",t:"On the way to Janakpur they pass an empty ashram. There is a large stone there, quiet and alone."},
    {w:"V",t:"Ram, this is Ahalya, the wife of the sage Gautam. Long ago, after a terrible wrong, she was cursed to become stone. She has waited a very long time for you."},
    {act:"tap",flag:"freed",w:"N",q:"Ram steps forward. Help him free Ahalya.",label:"Touch the stone with Ram's feet",
     on:()=>[
      {w:"N",t:()=>RV(REF_BAL,"परसत पद पावन सोक नसावन प्रगट भई तपपुंज सही।<br>देखत रघुनायक जन सुख दायक सनमुख होइ कर जोरि रही॥","Parasat pad paavan sok nasaavan pragat bhai tapapunj sahi. Dekhat Raghunaayak jan sukh daayak sanmukh hoi kar jori rahi.","At the touch of his holy feet, which take away sorrow, she appeared, shining with all her years of tapasya. Seeing Ram, who brings joy to all, she stood before him with her hands joined.")},
      {w:"N",t:"Ram doesn't ask her what she did. He doesn't remind her of the past. He just sets her free."},
      {w:"N",t:"Maybe you're carrying something heavy too: a mistake, or guilt that has turned your heart to stone. One chapter is not your whole story."}]}
 ]},
 { art:()=>svg(sky("#ffd9e0","#fff3f5")+`<rect y="560" width="1600" height="340" fill="#9fd08a"/>`+[200,420,1200,1420].map((x,i)=>`<g transform="translate(${x} 600)"><circle r="70" fill="${["#ff8fa3","#f4c430","#ffb36b","#e0453a"][i]}" opacity=".85"/><circle r="26" fill="#fff3b0"/></g>`).join("")+SITA(560,800,.9,{fold:true})+RAM(1000,800,.9,{})),
   steps:[
    {w:"N",t:"In Janakpur, King Janak has set a test: whoever can lift and string Lord Shiva's great bow will marry his daughter, Sita."},
    {w:"N",t:"Early one morning, in the palace garden, Ram goes to pick flowers for his guru. Sita has come to pray to Mother Gauri."},
    {w:"N",t:"Before Ram even sees her, he hears her:"},
    {w:"N",t:()=>RV(REF_BAL,"कंकन किंकिनि नूपुर धुनि सुनि। कहत लषन सन राम हृदय गुनि॥","Kankan kinkini noopur dhuni suni, kahat Lashan san Ram hriday guni.","Hearing the soft music of bangles, waist-bells and anklets, Ram thought deeply in his heart and spoke to Lakshman.")},
    {w:"N",t:"For the first time, they see each other. Neither says a word. Sita quietly prays: <em>Mother, may the one my heart has chosen be mine.</em>"},
    {w:"S",t:"Mother Gauri, you know what is in my heart. Please bless me."},
    {w:"N",t:"The goddess's garland slips down, as if to say: <em>Your wish will come true.</em>"}
 ]},
 { art:()=>svg(sky("#ffe3b0","#fff6e6")+palace()+shivBow(S.broken)+KING(240,800,.7,{mood:S.broken?"happy":"sad"})+SITA(1360,800,.75,{fold:true,mood:S.broken?"happy":"sad"})+RAM(800,560,.62,{glow:!!S.broken})),
   steps:[
    {w:"N",t:"The day of the swayamvar. Kings and princes from everywhere come. One by one they try to lift the bow, and one by one they fail. Some can't even move it."},
    {w:"N",t:"Sita watches from the side. Her heart is racing. What if nobody can do it? What if the one she prayed for fails too?"},
    {w:"N",t:()=>RV(REF_BAL,"मनहीं मन मनाव अकुलानी। होहु प्रसन्न महेस भवानी॥","Manahin man manaav akulaani, hohu prasann Mahes Bhavaani.","Anxious and restless, she prays silently in her heart: Lord Shiva and Mother Bhavani, please be kind to me.")},
    {act:"choice",w:"N",q:"Even Sita felt nervous before a big moment. What helps you when you feel like that?",
     opts:[["Praying, like Sita","pray"],["Talking to someone","talk"],["Slow breaths","breathe"],["Keeping busy","busy"]],
     on:k=>[{w:"N",t:{pray:"Then you're in good company. Sita did the same.",talk:"That's wise. A worry shared is a worry halved.",breathe:"That's wise. Slow breaths tell your body that you're safe.",busy:"That can help. Just remember to rest too."}[k]},
      {w:"N",t:"Feeling nervous doesn't mean something will go wrong. It means it matters to you."}]},
    {w:"N",t:"Then Ram stands up, calm and humble. And Tulsidas says something beautiful about how everyone in that hall saw him:"},
    {w:"N",t:()=>RV(REF_BAL,"जिन्ह कै रही भावना जैसी। प्रभु मूरति तिन्ह देखी तैसी॥","Jinh kai rahi bhaavana jaisi, prabhu moorati tinh dekhi taisi.","Each person saw the Lord in the same way as the feeling in their own heart.")},
    {act:"choice",w:"N",q:"How do you think the proud kings saw Ram?",
     opts:[["As a rival to beat","rival"],["As a friend","friend"],["As just a boy","boy"]],
     on:k=>[{w:"N",t:{rival:"Yes. Their pride made them see a rival. Sita's family saw a beloved son-in-law. The sages saw God himself.",friend:"Some did, but the proud kings saw a rival. Sita's family saw a beloved son-in-law. The sages saw God himself.",boy:"Some did, at first. The proud kings saw a rival. Sita's family saw a beloved son-in-law. The sages saw God himself."}[k]},
      {w:"N",t:"It works the same way for us. How we see other people often shows what's in our own heart."}]},
    {act:"tap",flag:"broken",w:"N",q:"Ram bows to his guru, then lifts the bow as easily as a flower.",label:"Help Ram string the bow",
     on:()=>[{w:"N",t:"The bow breaks with a sound like thunder! Sita places the jaimala around Ram's neck. Flowers rain down from the sky."}]}
 ]},
 { art:()=>{const calm=(S.breaths||0)>=3;return svg(sky(calm?"#cfe8f5":"#f5b08a",calm?"#f3f9fc":"#fde0cf")+palace()+person(1120,800,.9,{id:"P",skin:"#d9a675",dress:"#f08a24",trim:"#c45f12",crown:"jata",axe:true,mood:calm?"happy":"angry",hairColor:"#3a2a1a",beard:"#3a2a1a"})+RAM(520,800,.85,{fold:true,bow:false,mood:"happy"})+LAKSH(300,800,.75,{mood:calm?"happy":"angry"}));},
   steps:[
    {w:"N",t:"Suddenly the hall goes silent. The fierce sage Parashuram storms in, axe in hand. Shiva's bow was precious to him."},
    {w:"P",t:"Who broke Shiva's bow? Step forward, or every king here will face my anger!"},
    {w:"N",t:"Lakshman answers back sharply, and Parashuram gets even angrier. The air feels hot."},
    {act:"breath",w:"N",q:"Before Ram speaks, let's breathe with him. Press and hold while you breathe in, let go to breathe out. Three times.",
     on:()=>[
      {w:"R",t:()=>RV(REF_BAL,"नाथ संभु धनु भंजनि हारा। होइहि कोउ एक दास तुम्हारा॥","Naath Sambhu dhanu bhanjani haara, hoihi kou ek daas tumhaara.","My lord, the one who broke Shiva's bow must surely be one of your own servants.")},
      {w:"N",t:"Ram doesn't argue. He answers with respect and soft words. Slowly, Parashuram's anger melts. He realises who Ram really is, blesses him and leaves in peace."},
      {w:"N",t:"Anger met with anger grows bigger. Anger met with softness has nowhere to go."},
      {act:"write",w:"N",q:"Make your card. When someone is angry with me, what will I do?",ph:"e.g. Take a breath and reply softly",
       ref:REF_BAL,rom:"Naath Sambhu dhanu bhanjani haara",card:v=>TF("When someone is angry with me, like Ram, I will: <strong>{v}</strong>",v),
       on:()=>[]}]}
 ]},
 { art:()=>svg(sky("#ffe3ec","#fff6f8")+palace()+[180,420,700,980,1260,1460].map((x,i)=>`<circle cx="${x}" cy="${150+i%3*70}" r="16" fill="${["#ff8fa3","#f4c430","#ffb36b"][i%3]}"/>`).join("")+KING(260,800,.8,{id:"D"})+SITA(620,800,.85,{})+RAM(900,800,.85,{})+KING(1260,800,.8,{id:"J",dress:"#2f8a6a"})),
   steps:[
    {w:"N",t:"King Dasharath arrives from Ayodhya with a grand wedding procession. Ram and Sita are married in Janakpur, and so are his three brothers. There is music and joy everywhere."},
    {w:"N",t:()=>RV(REF_BAL,"भुवन चारि दस भयेउ उछाहू। जनक सुता रघुबीर बिआहू॥","Bhuvan chaari das bhayeu uchhaahu, Janak suta Raghubeer biaahu.","All fourteen worlds were filled with joy: it was the wedding of Janak's daughter and Ram.")}
 ]},
 { art:()=>svg(sky("#ffd9c2","#fff1e6")+palace()+doli()+KING(260,800,.8,{id:"J",mood:"sad",dress:"#2f8a6a"})+tears(260,800,.8)+SITA(560,800,.8,{mood:"sad"})+tears(560,800,.8)+RAM(820,800,.8,{mood:"happy"})),
   steps:[
    {w:"N",t:"Then comes the bidai, the moment when Sita must leave her parents' home. Her mothers hold her close again and again, and give her loving advice."},
    {w:"N",t:"King Janak is famous for his wisdom. People call him Videh, the one who is above all feelings. But when he sees his daughter leaving…"},
    {w:"N",t:()=>RV(REF_BAL,"सीय बिलोकि धीरता भागी। रहे कहावत परम बिरागी॥<br>लीन्हि राय उर लाइ जानकी। मिटी महामरजाद ग्यान की॥","Siya biloki dheerata bhaagi, rahe kahaavat param biraagi. Leenhi raay ur laai Jaanaki, miti mahaamarajaad gyaan ki.","Seeing Sita, his calm ran away, though he was known as the most detached of all. The king held Janaki to his heart, and even the great walls of his wisdom gave way.")},
    {w:"J",t:"Go happily, my daughter. Wherever you are, this home is always yours."},
    {w:"N",t:"If even wise King Janak cried at a goodbye, then it's okay for us to cry too. The love that hurts at a goodbye is the same love that stays strong across the distance."},
    {act:"choice",w:"N",q:"Who would you like to call or message today?",
     opts:[["My parents","parents"],["My grandparents","grand"],["A brother or sister","sib"],["A friend far away","friend"]],
     on:k=>[{w:"N",t:{parents:"Then call them today, even for two minutes. Somewhere, a parent is waiting to hear your voice.",grand:"Then call them today. Grandparents treasure every call, however short.",sib:"Then send them a message today. Siblings carry our childhood with them.",friend:"Then message them today. Old friendships are like Ayodhya: always there to come home to."}[k]},
      {w:"N",t:"Sita reaches Ayodhya, and the whole city lights diyas to welcome her home."},
      {w:"N",t:"<em>Jai Siya Ram.</em> That is the end of Bal Kand. Next comes Ayodhya Kand, where life is about to change."}]}
 ]}
]},
2:{
  title:"Ayodhya Kand · Exile and Bharat's Love",
  sub:"An interactive Ramayan story",
  langs:["hi","gu"],
  kids:"Ram was about to become king, but instead he had to live in the forest for 14 years. He went calmly, with Sita and Lakshman. A kind boatman helped them across the river, and Ram's brother Bharat loved him so much that he refused to take the throne.",
  talk:"Has a plan in our family ever changed suddenly? What helped us get through it?",
  scenes:[
 { art:()=>svg(sky("#ffd9a8","#fff3dc")+palace()+[200,400,1200,1400].map(x=>`<path d="M${x-60} 300 Q${x} 340 ${x+60} 300" stroke="#e05a47" stroke-width="10" fill="none"/>`).join("")+KING(520,780,.85,{id:"D",mood:S.boons?"sad":"happy"})+person(1080,780,.85,{id:"K",skin:"#e2b48a",dress:"#7a4fb0",trim:GOLDC,sari:true,mood:S.boons?"angry":"happy"})+(S.boons?"":person(1340,800,.7,{id:"M",skin:"#c98a5e",dress:"#8a8a9a",trim:"#5a5a6a",sari:true,hairColor:"#9a9aa6"}))),
   title:"Ayodhya Kand", sub:"Tulsidas's Ramcharitmanas · Ayodhya Kand",
   steps:[
    {w:"N",t:"Ram and Sita have come home to Ayodhya. Years pass happily. King Dasharath is growing old."},
    {w:"D",t:"Tomorrow, Ram will be crowned king of Ayodhya!"},
    {w:"N",t:"The whole city decorates its doors with flowers. Everyone loves Ram. But one person isn't happy: Manthara, the maid of Queen Kaikeyi."},
    {w:"M",t:()=>RV(REF_AYO,"कोउ नृप होउ हमहि का हानी। चेरि छाड़ि अब होब कि रानी॥","Kou nrip hou hamahi ka haani, cheri chhaadi ab hob ki raani.","Whoever becomes king, what do I lose? I'm only a maid. I'll never be a queen.")},
    {w:"N",t:"At first, Manthara pretends she doesn't care. Then, little by little, she fills Kaikeyi's mind with fear."},
    {w:"M",t:"My queen, if Ram becomes king, your son Bharat will be nothing. Ask the king for the two boons he once promised you. Do it now."},
    {w:"N",t:"Kaikeyi loved Ram like her own son. But Manthara's words slowly change her heart."},
    {act:"tap",flag:"boons",w:"N",q:"That night, Kaikeyi asks King Dasharath for her two boons.",label:"Hear the two boons",
     on:()=>[
      {w:"K",t:"First: make my son Bharat the king. Second: send Ram to live in the forest for fourteen years."},
      {w:"N",t:"The king falls to the ground. In one night, the happiest day of Ayodhya becomes the saddest."},
      {act:"choice",w:"N",q:"Has a big plan in your life ever changed suddenly?",
       opts:[["Moving to a new country","move"],["A job, visa or study plan","job"],["A family plan or celebration","family"],["Not yet","notyet"]],
       on:k=>[{w:"N",t:{move:"Then you already know a little of Ram's story: leaving the place you love, for a life you didn't plan.",job:"That can feel like the ground moving under your feet. Watch how Ram handles it.",family:"That hurts, because family plans carry so much love. Watch how Ram handles it.",notyet:"It happens to everyone sooner or later. Ram's way of handling it is worth remembering."}[k]}]}]}
 ]},
 { art:()=>svg(sky("#cfd8e8","#eef2f8")+palace()+KING(560,800,.85,{id:"D",mood:"sad"})+tears(560,800,.85)+person(1040,800,.85,{id:"K",skin:"#e2b48a",dress:"#7a4fb0",trim:GOLDC,sari:true,mood:"angry"})),
   steps:[
    {w:"D",t:"Kaikeyi, ask for anything else. My kingdom, my wealth, my life. Not this."},
    {w:"N",t:"But long ago, King Dasharath had given his word. And in his family, a promise was sacred:"},
    {w:"N",t:()=>RV(REF_AYO,"रघुकुल रीति सदा चलि आई। प्रान जाहु बरु बचनु न जाई॥","Raghukul reeti sada chali aai, praan jaahu baru bachanu na jaai.","This has always been the way of Raghu's family: life may go, but a promise must never be broken.")},
    {w:"N",t:"Keeping your word can cost a lot. But it's the reason people can trust you with their hearts."}
 ]},
 { art:()=>svg(sky(S.free?"#cfe8f5":"#e8dcc8",S.free?"#f3f9fc":"#f8f2e8")+palace()+chain(S.free)+RAM(800,800,.9,{fold:true,bow:false,mood:"happy"})),
   steps:[
    {w:"N",t:"In the morning, Ram is called. He hears everything: no crown, and fourteen years in the forest."},
    {w:"N",t:"Everyone waits for him to be angry or to cry. Instead, Ram smiles."},
    {w:"R",t:"Mother, a son who can keep his father's word is lucky. And my dear Bharat will be king. What could be better?"},
    {act:"tap",flag:"free",w:"N",q:"Tulsidas tells us what was really happening inside Ram's heart.",label:"See inside Ram's heart",
     on:()=>[
      {w:"N",t:()=>RV(REF_AYO,"नव गयंद रघुबीर मनु राजु अलान समान।<br>छूट जानि बन गवनु सुनि उर अनंदु अधिकान॥","Nav gayand Raghubeer manu, raaju alaan samaan. Chhoot jaani ban gavanu suni, ur anandu adhikaan.","Ram's mind was like a young elephant, and being king was like the chain that ties it. When he heard he must go to the forest, he felt set free, and joy grew in his heart.")},
      {w:"N",t:"Ram didn't pretend to be happy. He found what was good in the new path, and chose to see it."},
      {w:"N",t:"When plans fall apart, the new road can still lead somewhere beautiful. Not straight away, perhaps. But it can."}]}
 ]},
 { art:()=>svg(sky("#ffe3b0","#fff6e6")+palace()+person(400,800,.8,{id:"U",skin:"#e2b48a",dress:"#2f8a6a",trim:GOLDC,sari:true,mood:"sad"})+tears(400,800,.8)+SITA(700,800,.85,Object.assign({},{dress:"#f08a24"}))+RAM(950,800,.85,Object.assign({},EXILE))+LAKSH(1200,800,.78,Object.assign({},EXILE))),
   steps:[
    {w:"R",t:"Sita, the forest is full of danger: thorns, storms and wild animals. Stay here in the palace with my mothers."},
    {w:"S",t:"My lord, without you, this palace would be empty for me."},
    {w:"N",t:()=>RV(REF_AYO,"जिअ बिनु देह नदी बिनु बारी। तैसिअ नाथ पुरुष बिनु नारी॥","Jia binu deh nadi binu baari, taisia naath purush binu naari.","Like a body without life, or a river without water, so, my lord, is a wife without her husband.")},
    {w:"N",t:"For Sita, home isn't a building. Home is wherever the people she loves are."},
    {w:"L",t:"And I'm coming too, brother. I will guard you both, day and night."},
    {w:"N",t:"Queen Kaushalya blesses them through her tears. The three of them leave Ayodhya in simple forest clothes, and the whole city follows them, crying."},
    {act:"choice",w:"N",q:"For many families abroad, home is people, not a place. Who makes somewhere feel like home for you?",
     opts:[["My partner or children","family"],["My parents","parents"],["My friends","friends"],["My faith","faith"]],
     on:k=>[{w:"N",t:{family:"Then wherever you are together, that's your Ayodhya, just as it was for Sita.",parents:"Then even a phone call can bring a little of home to you, wherever you are.",friends:"Then the friends you choose are your family too. Lakshman chose Ram, every single day.",faith:"Then you carry home with you everywhere, like Ram carried Ayodhya in his heart."}[k]}]}
 ]},
 { art:()=>svg(sky("#bfe3f5","#eef8fc")+river()+`<path d="M0 560 H860 Q960 600 900 700 Q820 780 0 790Z" fill="#e3c48a"/><path d="M0 560 H860" stroke="#7cc576" stroke-width="18"/>`+boat(S.washed?1050:1250)+person(S.washed?1050:1250,690,.6,{id:"T",skin:"#8a5a3a",dress:"#f6eedf",trim:"#1f6f8b",hairColor:INK,mood:"happy"})+SITA(260,700,.7,{dress:"#f08a24"})+RAM(480,700,.75,Object.assign({},EXILE))+LAKSH(690,700,.68,Object.assign({},EXILE))),
   steps:[
    {w:"N",t:"They reach the banks of the river Ganga. Ram asks the boatman, Kevat, to take them across."},
    {w:"N",t:()=>RV(REF_AYO,"माँगी नाव न केवटु आना। कहै तुम्हार मरमु मैं जाना॥","Maangi naav, na kevatu aana. Kahai tumhaar maramu main jaana.","Ram asked for the boat, but Kevat wouldn't bring it. \"I know your secret!\" he said.")},
    {w:"T",t:"Lord, I've heard that the dust of your feet turned a stone into a woman! My boat is only wood. If it turns into a woman too, how will I feed my family?"},
    {w:"T",t:"So first, let me wash your feet. Then you can get in my boat."},
    {w:"N",t:"Ram, Sita and Lakshman smile at each other. Kevat isn't really worried about his boat. He just wants the chance to wash the Lord's feet."},
    {act:"tap",flag:"washed",w:"N",q:"Ram smiles and agrees.",label:"Help Kevat wash Ram's feet",
     on:()=>[
      {w:"N",t:()=>RV(REF_AYO,"पद पखारि जलु पान करि आपु सहित परिवार।<br>पितर पारु करि प्रभुहिं पुनि मुदित गयेउ लेइ पार॥","Pad pakhaari jalu paan kari, aapu sahit parivaar. Pitar paaru kari prabhuhin puni, mudit gayeu lei paar.","He washed the Lord's feet and drank that water with all his family, carrying his ancestors across to freedom. Then, full of joy, he took the Lord across the river.")},
      {w:"N",t:"On the other side, Sita offers Kevat her ring as payment. He folds his hands and refuses."},
      {w:"T",t:"Lord, we do the same work. I carry people across the Ganga. You carry people across the river of life. When I come to your shore one day, just take me across."},
      {w:"N",t:"Love doesn't have to be serious all the time. Kevat's love was cheeky, simple and completely sincere."}]}
 ]},
 { art:()=>svg(sky("#c8c8d8","#ececf2")+palace()+`<g transform="translate(800 820)"><circle cy="-50" r="70" fill="#ffd36b" opacity=".35" class="pulse"/><path d="M-50 0 Q0 38 50 0Z" fill="#d9622b"/><path class="flick" d="M0 -60 C24 -30 20 0 0 3 C-20 0 -24 -30 0 -60Z" fill="#ffd36b"/></g>`+(S.diya?`<circle cx="800" cy="300" r="140" fill="#fff3b0" opacity=".5" class="pulse"/>`:"")),
   steps:[
    {w:"N",t:"In Ayodhya, King Dasharath cannot bear being apart from Ram. Day and night he calls his son's name."},
    {w:"N",t:()=>RV(REF_AYO,"राम राम कहि राम कहि राम राम कहि राम।<br>तनु परिहरि रघुबर बिरह राउ गए सुरधाम॥","Ram Ram kahi Ram kahi, Ram Ram kahi Ram. Tanu parihari Raghubar birah, raau gae suradhaam.","Saying \"Ram, Ram, Ram\", in the sorrow of being parted from Ram, the king left his body and went to heaven.")},
    {w:"N",t:"His last words were his son's name. Love stays with us until the very end."},
    {act:"tap",flag:"diya",w:"N",q:"Let's take a quiet moment for King Dasharath.",label:"Light a diya in his memory",
     on:()=>[{w:"N",t:"If you're far from someone you love, or missing someone you've lost, be gentle with yourself today. Grief is love that has nowhere to go."}]}
 ]},
 { art:()=>svg(sky("#cfe8d0","#eef8f1")+forest()+RAM(620,800,.85,Object.assign({fold:!S.met},EXILE))+person(980,800,.85,Object.assign({id:"B",skin:"#3f6fb8",dress:"#2f8a6a",trim:GOLDC,crown:"jata",mood:S.met?"happy":"sad"},{}))+(S.met?`<circle cx="800" cy="560" r="220" fill="#fff3b0" opacity=".45" class="pulse"/>`:"")),
   steps:[
    {w:"N",t:"Bharat had been away at his grandfather's home. He comes back to find his father gone, his brother sent away, and the throne waiting for him."},
    {w:"B",t:"I don't want a throne that was taken from Ram. I'm going to the forest to bring my brother home."},
    {w:"N",t:"Bharat walks all the way to Chitrakoot, where Ram, Sita and Lakshman now live. The people of Ayodhya follow him."},
    {act:"choice",w:"N",q:"If you were Bharat, would you take the throne?",
     opts:[["Yes, it was given to me","yes"],["No, it belongs to Ram","no"]],
     on:k=>{S.met=true;return [
      {w:"N",t:k==="no"?"That's exactly how Bharat felt. He never even sat on it.":"Many people would. But Bharat couldn't. To him, the throne was nothing compared with his brother."},
      {w:"N",t:"When the brothers meet, Bharat falls at Ram's feet, and Ram lifts him up and holds him close. Everyone watching weeps."},
      {w:"N",t:()=>RV(REF_AYO,"भरत सरिस को राम सनेही। जगु जप राम राम जप जेही॥","Bharat sarisa ko Ram sanehi, jagu jap Ram, Ram jap jehi.","Who loves Ram as much as Bharat does? The whole world chants Ram's name, and Ram chants Bharat's.")},
      {w:"R",t:"Bharat, I can't break our father's word. Go home and look after Ayodhya. In fourteen years, I will return."}];}}
 ]},
 { art:()=>svg(sky("#ffe9c2","#fff8ea")+palace()+throne(S.padukas)+person(330,800,.8,{id:"B",skin:"#3f6fb8",dress:"#a0703a",trim:"#6b4423",crown:"jata",fold:true,mood:"happy"})),
   steps:[
    {w:"N",t:"Bharat asks Ram for one thing: his padukas, his wooden sandals."},
    {w:"N",t:()=>RV(REF_AYO,"प्रभु करि कृपा पाँवरीं दीन्हीं। सादर भरत सीस धरि लीन्हीं॥","Prabhu kari kripa paanvarin deenhin, saadar Bharat sees dhari leenhin.","With great kindness, the Lord gave his sandals, and Bharat respectfully placed them on his head.")},
    {act:"tap",flag:"padukas",w:"N",q:"Bharat carries the padukas home on his head.",label:"Place the padukas on the throne",
     on:()=>[
      {w:"N",t:"For fourteen years, Bharat rules Ayodhya in Ram's name. He lives outside the city like a hermit, and every decision is made before Ram's padukas."},
      {w:"N",t:"In Ayodhya Kand, everything changed overnight. Ram met it calmly. Sita and Lakshman chose love over comfort. Bharat chose love over power."},
      {act:"write",w:"N",q:"Make your card. When life suddenly changes my plans, what will I do?",ph:"e.g. Breathe, and look for the good in the new path",
       ref:REF_AYO,rom:"Nav gayand Raghubeer manu",card:v=>TF("When life changes my plans, like Ram, I will: <strong>{v}</strong>",v),
       on:()=>[
        {w:"N",t:"<em>Jai Siya Ram.</em> That is the end of Ayodhya Kand. Next comes Aranya Kand: life in the forest."}]}]}
 ]}
]},
3:{
  title:"Aranya Kand · Life in the Forest",
  sub:"An interactive Ramayan story",
  langs:["hi","gu"],
  kids:"In the forest, Ram, Sita and Lakshman meet wise people and make a little home. A golden deer tricks them, and Ravana carries Sita away. A brave old bird called Jatayu tries to save her, and a kind old lady called Shabari welcomes Ram with fruits and love.",
  talk:"Who has stood by our family in a hard time? How could we thank them?",
  scenes:[
 { art:()=>svg(sky("#cfe8d0","#eef8f1")+forest()+hut(1250)+OLDW(560,800,.85,{id:"A",skin:"#d9a675",dress:"#f6eedf",trim:"#c45f12",bless:true})+SITA(860,800,.85,{dress:"#f08a24",fold:true})),
   title:"Aranya Kand", sub:"Tulsidas's Ramcharitmanas · Aranya Kand",
   steps:[
    {w:"N",t:"Ram, Sita and Lakshman walk deeper into the forest. They visit the ashram of the great sage Atri and his wife, Anasuya."},
    {w:"N",t:"Anasuya is known everywhere for her wisdom. She takes Sita's hands and gives her a gift: lessons for hard times."},
    {w:"N",t:()=>RV(REF_ARA,"धीरजु धरम मित्र अरु नारी। आपद काल परिखिअहिं चारी॥","Dheeraju dharam mitra aru naari, aapad kaal parikhiahin chaari.","Patience, goodness, a friend and a wife: these four are truly tested only in hard times.")},
    {w:"A",t:"When life is easy, everyone seems strong and loyal. Trouble shows you what is real."},
    {act:"choice",w:"N",q:"Who or what stood by you in a hard time?",
     opts:[["My family","family"],["A friend","friend"],["My partner","partner"],["My own patience or faith","faith"]],
     on:k=>[{w:"N",t:{family:"Then your family passed Anasuya's test. Maybe tell them so today.",friend:"Then you have a real friend. Anasuya would say: hold on to them.",partner:"Then your partner passed the hardest test there is.",faith:"Then your patience and faith are real. Hard times proved it."}[k]}]}
 ]},
 { art:()=>svg(sky("#e8d8f0","#f8f2fb")+`<rect y="540" width="1600" height="80" fill="#5fb4e0"/>`+forest("#8fd08a","#6cb86c")+hut(1300)+RAM(520,800,.85,Object.assign({mood:S.no?"happy":"happy"},EXILE))+SITA(760,800,.8,{dress:"#f08a24"})+LAKSH(300,800,.75,Object.assign({},EXILE))+person(1010,800,.8,{id:"W",skin:"#d9a675",dress:"#8b3a8b",trim:GOLDC,sari:true,mood:S.no?"angry":"happy"})),
   steps:[
    {w:"N",t:"They make a little home at Panchavati, beside the river Godavari. Lakshman builds a hut of leaves and wood. For a while, life is peaceful."},
    {w:"N",t:"One day, a woman appears. She is Surpanakha, Ravana's sister, in a beautiful disguise. She wants to marry Ram."},
    {w:"N",t:()=>RV(REF_ARA,"सूपनखा रावन कै बहिनी। दुष्ट हृदय दारुन जस अहिनी॥","Soopanakha Raavan kai bahini, dusht hriday daarun jas ahini.","Surpanakha, Ravana's sister, had a cruel heart, as fierce as a snake's.")},
    {w:"R",t:"I am already married. My wife is here with me."},
    {w:"N",t:"Surpanakha won't accept the answer. She turns to Lakshman, then back to Ram, and finally, in a rage, she rushes at Sita."},
    {act:"tap",flag:"no",w:"N",q:"Lakshman steps in to protect Sita.",label:"Lakshman protects Sita",
     on:()=>[
      {w:"N",t:"Lakshman stops her and punishes her, and she runs away screaming to her brothers. When their army attacks, Ram defeats it alone."},
      {w:"N",t:"Then Surpanakha goes to Lanka, to her most powerful brother: Ravana."},
      {w:"N",t:"Ram's \"no\" was clear and kind. Surpanakha's anger came from refusing to accept it. Respecting someone's \"no\" is part of respecting them."}]}
 ]},
 { art:()=>svg(sky("#ffe3b0","#fff6e6")+forest()+hut(1350)+(S.fire?`<circle cx="320" cy="640" r="120" fill="#ffb36b" opacity=".55" class="pulse"/><path class="flick" d="M320 520 C390 600 380 700 320 710 C260 700 250 600 320 520Z" fill="#ffd36b"/>`:"")+SITA(640,800,.85,{dress:"#f08a24",mood:"happy"})+RAM(880,800,.85,Object.assign({},EXILE))+deer(1150,690)),
   steps:[
    {w:"N",t:"Tulsidas tells us something special here, something Lakshman doesn't even know. Ram quietly speaks to Sita:"},
    {w:"R",t:()=>RV(REF_ARA,"सुनहु प्रिया ब्रत रुचिर सुसीला। मैं कछु करबि ललित नरलीला॥<br>तुम्ह पावक महुँ करहु निवासा। जौ लगि करौं निसाचर नासा॥","Sunahu priya brat ruchir suseela, main kachhu karabi lalit naraleela. Tumh paavak mahun karahu nivaasa, jau lagi karaun nisaachar naasa.","Listen, my dear, so good and true: I am going to play a part in a human drama. Stay safe within the sacred fire until I have destroyed the demons.")},
    {act:"tap",flag:"fire",w:"N",q:"Sita agrees.",label:"Sita steps into the sacred fire",
     on:()=>[
      {w:"N",t:"The real Sita rests safely in the fire. Only her shadow-form stays behind, looking and speaking just like her. This is how Tulsidas tells it."},
      {w:"N",t:"Soon after, a golden deer appears near the hut, shining, with silver spots. It's really the demon Marich in disguise, sent by Ravana."},
      {w:"S",t:"How beautiful! Please, my lord, bring it to me."},
      {act:"choice",w:"N",q:"Something shiny can pull anyone off their path. What tempts you most?",
       opts:[["Shopping or new things","shop"],["My phone","phone"],["An offer that looks too good","offer"],["Not much, really","none"]],
       on:k=>[{w:"N",t:{shop:"You're not alone! Before buying, wait a day. If it still feels right tomorrow, it's probably real gold.",phone:"Phones are today's golden deer: lovely to look at, and they lead us far from home. Try putting it away for an hour.",offer:"Wise to watch for. If something looks too good to be true, take your time, and ask someone you trust.",none:"That's a real strength. Keep it!"}[k]},
        {w:"N",t:"Ram chases the deer deep into the forest. When his arrow finally hits it, Marich cries out in Ram's voice: \"Lakshman! Help!\""},
        {w:"N",t:"Sita is frightened and sends Lakshman to help Ram. Now she is alone."}]}]}
 ]},
 { art:()=>svg(sky(S.jatayu?"#c8b8d8":"#ffd9a8",S.jatayu?"#ece4f2":"#fff3dc")+forest()+hut(1350)+(S.jatayu?chariot(850,260)+SITA(850,230,.45,{dress:"#f08a24",mood:"sad"})+bird(420,220,.7,false):person(700,800,.85,{id:"X",skin:"#b98a5e",dress:"#f08a24",trim:"#c45f12",crown:"jata",hairColor:"#2a1a1a",beard:"#2a1a1a",mood:"happy"})+SITA(1000,800,.8,{dress:"#f08a24",fold:true}))),
   steps:[
    {w:"N",t:"A holy man appears at the door, asking for food. Sita kindly comes out to give him alms."},
    {w:"N",t:"But it isn't a holy man. It's Ravana, the ten-headed king of Lanka, in disguise. He seizes Sita and carries her into his flying chariot."},
    {w:"S",t:()=>RV(REF_ARA,"हा जगदैकबीर रघुराया। केहिं अपराध बिसारेहु दाया॥","Haa jagadaikabeer Raghuraaya, kehin aparaadh bisaarehu daaya.","O Ram, the one true hero of the world! For what fault have you forgotten your kindness to me?")},
    {w:"N",t:"High in the sky, an old vulture hears her cry. It's Jatayu, a dear friend of King Dasharath."},
    {w:"N",t:()=>RV(REF_ARA,"गीधराज सुनि आरत बानी। रघुकुल तिलक नारि पहिचानी॥","Geedharaaj suni aarat baani, Raghukul tilak naari pahichaani.","The king of vultures heard her desperate cry, and knew at once: this was the wife of the jewel of Raghu's family.")},
    {act:"tap",flag:"jatayu",w:"N",q:"Jatayu is old and tired. Ravana is the strongest warrior in the world.",label:"Jatayu flies to save Sita",
     on:()=>[
      {w:"Y",t:"Ravana! Let her go! That is my friend's daughter-in-law!"},
      {w:"N",t:"Jatayu fights with all his strength. But Ravana cuts his wings, and the brave old bird falls to the ground. The chariot flies away to Lanka."},
      {w:"N",t:"Jatayu knew he probably couldn't win. He fought anyway. Courage is doing what's right, even when you might lose."}]}
 ]},
 { art:()=>svg(sky("#c8c8d8","#ececf2")+forest("#8fb08a","#6c946c")+hut(1350)+RAM(700,800,.9,Object.assign({mood:"sad"},EXILE))+tears(700,800,.9)+LAKSH(950,800,.78,Object.assign({mood:"sad"},EXILE))+[[250,300],[420,240],[1180,280]].map(([x,y])=>`<path d="M${x-30} ${y} q15 -18 30 0 q15 -18 30 0" stroke="${INK}" stroke-width="5" fill="none"/>`).join("")),
   steps:[
    {w:"N",t:"Ram and Lakshman hurry back. The hut is empty. Sita is gone."},
    {w:"N",t:"And the Lord of the whole universe, who knows everything, wanders through the forest weeping like any husband who has lost his wife. He asks the birds, the deer, even the bees:"},
    {w:"R",t:()=>RV(REF_ARA,"हे खग मृग हे मधुकर श्रेनी। तुम्ह देखी सीता मृगनैनी॥","He khag mrig he madhukar shreni, tumh dekhi Sita mriganaini.","O birds, O deer, O rows of humming bees, have you seen my Sita, with eyes as gentle as a deer's?")},
    {w:"N",t:"Ram doesn't hide his tears. Grief isn't weakness. Even God, in human form, cried for the one he loved."},
    {act:"breath",w:"N",q:"Let's sit quietly with Ram for a moment. Press and hold while you breathe in, let go to breathe out. Three times.",
     on:()=>[{w:"N",t:"If you're missing someone right now, it's okay to cry, like Ram. Tears are love, finding a way out."}]}
 ]},
 { art:()=>svg(sky("#d8e0e8","#f0f4f8")+forest()+bird(980,760,.6,true)+RAM(620,800,.85,Object.assign({mood:"sad",fold:true},EXILE))+LAKSH(360,800,.75,Object.assign({mood:"sad"},EXILE))),
   steps:[
    {w:"N",t:"Further on, they find Jatayu lying on the ground, badly hurt. Ram kneels and gently takes the old bird's head in his lap."},
    {w:"Y",t:"Ram… Ravana took Sita. They flew south. I tried to stop him. I'm sorry."},
    {w:"R",t:"Stay, dear father. Let me heal you."},
    {w:"N",t:"But Jatayu has given everything. With Ram's face before him, he is at peace."},
    {w:"N",t:()=>RV(REF_ARA,"अबिरल भगति माँगि बर गीध गयेउ हरिधाम।<br>तेहि कै क्रिया जथोचित निज कर कीन्ही राम॥","Abiral bhagati maangi bar, geedh gayeu Haridhaam. Tehi kai kriya jathochit, nij kar keenhi Ram.","The vulture asked for one gift, unbroken devotion, and went to the Lord's home. Ram performed his last rites, with full respect, with his own hands.")},
    {w:"N",t:"Ram, the prince of Ayodhya, honoured a bird as his own father. To Ram, family isn't only about blood. It's about love."}
 ]},
 { art:()=>svg(sky("#ffe9c2","#fff8ea")+forest()+`<path d="M0 820 Q800 760 1600 820" stroke="#f4c430" stroke-width="12" fill="none" stroke-dasharray="6 26"/>`+hut(1380)+OLDW(1020,800,.8,{id:"H",skin:"#8a5a3a",dress:"#e8e0d0",trim:"#2f6f4a",fold:!S.fruit,mood:"happy"})+(S.fruit?basket(820,700):"")+RAM(560,800,.85,Object.assign({mood:"happy"},EXILE))+LAKSH(330,800,.75,Object.assign({},EXILE))),
   steps:[
    {w:"N",t:"In another part of the forest lives Shabari, a very old woman from a forest tribe. Long ago, her guru told her: \"One day, Ram will come to you.\""},
    {w:"N",t:"So every single day, for years and years, she has swept the path and picked fresh fruit, just in case today is the day."},
    {w:"N",t:"And today, it is. Ram is at her door. Shabari falls at his feet, crying with joy."},
    {act:"tap",flag:"fruit",w:"N",q:"Shabari brings out her very best fruits.",label:"Help Shabari offer her fruits",
     on:()=>[
      {w:"N",t:()=>RV(REF_ARA,"कंद मूल फल सुरस अति दिए राम कहुँ आनि।<br>प्रेम सहित प्रभु खाए बारंबार बखानि॥","Kand mool phal suras ati, die Ram kahun aani. Prem sahit prabhu khaae, baarambaar bakhaani.","She brought Ram the sweetest roots and fruits. The Lord ate them with love, praising them again and again.")},
      {w:"H",t:"Lord, I'm only a poor, uneducated woman from the forest. How can I be worthy of you?"},
      {w:"R",t:()=>RV(REF_ARA,"कह रघुपति सुनु भामिनि बाता। मानौं एक भगति कर नाता॥","Kah Raghupati sunu bhaamini baata, maanaun ek bhagati kar naata.","Ram said: Listen to me, dear lady. I recognise only one relationship: love and devotion.")},
      {w:"N",t:"Not family, not wealth, not education, not status. Only love. Then Ram teaches Shabari nine simple ways to love God, starting with keeping good company and listening to his stories, just like you're doing now."},
      {act:"write",w:"N",q:"Make your card. Like Shabari, what can I offer with love this week?",ph:"e.g. Cook for a friend who's having a hard time",
       ref:REF_ARA,rom:"Maanaun ek bhagati kar naata",card:v=>TF("Like Shabari, I will offer with love: <strong>{v}</strong>",v),
       on:()=>[
        {w:"N",t:"Shabari tells Ram where to go next: to Pampa lake and Rishyamook mountain, where a monkey king called Sugriva can help him find Sita."},
        {w:"N",t:"<em>Jai Siya Ram.</em> That is the end of Aranya Kand. Next comes Kishkindha Kand, where Ram meets Hanuman."}]}]}
 ]}
]},
4:{
  title:"Kishkindha Kand · Hanuman and True Friends",
  sub:"An interactive Ramayan story",
  langs:["hi","gu"],
  kids:"Ram meets Hanuman, who loves him from the very first moment. Ram becomes friends with Sugriva, the monkey king, and the monkeys go to search for Sita. At the edge of the ocean, wise old Jambavan reminds Hanuman how strong he really is.",
  talk:"Who is a true friend to our family? How do they show it?",
  scenes:[
 { art:()=>svg(sky("#cfe4f5","#f0f7fc")+mountain()+RAM(560,820,.8,Object.assign({},EXILE))+LAKSH(330,820,.72,Object.assign({},EXILE))+(S.knew?HANU(900,820,.8,{fold:true}):person(900,820,.8,{id:"Hn",skin:"#d9a675",dress:"#f6eedf",trim:"#c45f12",crown:"jata",hairColor:"#3a2a1a"}))+VANAR(1300,640,.5,{id:"Su",mood:S.knew?"happy":"sad"})),
   title:"Kishkindha Kand", sub:"Tulsidas's Ramcharitmanas · Kishkindha Kand",
   steps:[
    {w:"N",t:"Ram and Lakshman reach Rishyamook mountain. Up on the rocks hides Sugriva, a monkey king who has lost everything."},
    {w:"Su",t:"Who are those two warriors with bows? Has my brother Vali sent them to kill me? Hanuman, go and find out."},
    {w:"N",t:"Hanuman, Sugriva's wisest friend, goes down disguised as a holy man."},
    {w:"Hn",t:"Who are you, so radiant, wandering in this wild forest?"},
    {w:"R",t:"We are the sons of King Dasharath of Ayodhya. I am Ram, and this is my brother Lakshman. My wife Sita has been taken, and we are searching for her."},
    {act:"tap",flag:"knew",w:"N",q:"The moment Hanuman hears Ram's name, his heart knows.",label:"Hanuman shows his true form",
     on:()=>[
      {w:"N",t:()=>RV(REF_KIS,"प्रभु पहिचानि परेउ कपि चरना। सो सुख उमा नहिं बरना॥","Prabhu pahichaani pareu kapi charana, so sukh Uma nahin barana.","Recognising his Lord, Hanuman fell at his feet. That joy, Uma, cannot be described.")},
      {w:"N",t:"Lord Shiva, telling this story to Parvati, can't find words for Hanuman's joy. It's the joy of finally finding the one you've been waiting for all your life."},
      {w:"N",t:"Hanuman lifts Ram and Lakshman onto his shoulders and carries them up the mountain to meet Sugriva."}]}
 ]},
 { art:()=>svg(sky("#ffe3b0","#fff6e6")+mountain()+`<g transform="translate(800 790)"><circle cy="-50" r="80" fill="#ffd36b" opacity=".4" class="pulse"/><path class="flick" d="M0 -120 C50 -60 40 0 0 6 C-40 0 -50 -60 0 -120Z" fill="#ffb36b"/></g>`+RAM(560,820,.8,Object.assign({mood:"happy"},EXILE))+VANAR(1040,820,.8,{id:"Su",mood:S.friend?"happy":"sad"})+HANU(1300,820,.7,{})),
   steps:[
    {w:"N",t:"Sugriva tells his story. His elder brother Vali threw him out of the kingdom, took his wife, and now wants him dead."},
    {w:"N",t:"Ram listens. He knows exactly how it feels to lose a home and a wife."},
    {w:"N",t:"With the sacred fire as their witness, Ram and Sugriva promise to be friends for life. Then Ram explains what a true friend is:"},
    {w:"R",t:()=>RV(REF_KIS,"जे न मित्र दुख होहिं दुखारी। तिन्हहि बिलोकत पातक भारी॥","Je na mitra dukh hohin dukhaari, tinhahi bilokat paatak bhaari.","Those who don't feel sad when their friend is suffering: even to look at them is a great wrong.")},
    {w:"R",t:()=>RV(REF_KIS,"निज दुख गिरि सम रज करि जाना। मित्र क दुख रज मेरु समाना॥","Nij dukh giri sam raj kari jaana, mitra ka dukh raj Meru samaana.","Think of your own sorrow, even if it's as big as a mountain, as small as dust. And think of a friend's sorrow, even if it's as small as dust, as big as Mount Meru.")},
    {act:"choice",w:"N",q:"A friend is going through a hard time. What would you do?",
     opts:[["Call them","call"],["Visit or send food","visit"],["Just listen","listen"],["I'm not sure","unsure"]],
     on:k=>{S.friend=true;return [{w:"N",t:{call:"That's Ram's kind of friendship. Your voice might be the best part of their day.",visit:"That's Ram's kind of friendship. Showing up says more than words.",listen:"That's often the most precious gift. Most people just want to be heard.",unsure:"That's honest. Even a short message saying \"I'm thinking of you\" makes their sorrow feel a little smaller."}[k]}];}}
 ]},
 { art:()=>svg(sky(S.vali?"#d8d0e0":"#ffe3b0",S.vali?"#f0ecf4":"#fff6e6")+forest()+`<g transform="translate(330 800)"><rect x="-26" y="-260" width="52" height="260" fill="#7a4e2a"/><circle cy="-320" r="150" fill="#3e8e4a"/></g>`+RAM(330,820,.7,Object.assign({mood:S.vali?"sad":"happy"},EXILE))+VANAR(820,820,.85,{id:"Va",dress:"#b03a2e",mood:S.vali?"sad":"angry"})+VANAR(1150,820,.8,{id:"Su",mood:S.vali?"sad":"angry"})),
   steps:[
    {w:"N",t:"Sugriva challenges Vali to a fight. Ram watches from behind a tree. Vali is far stronger, and the two brothers look so alike that, at first, Ram can't tell them apart."},
    {w:"N",t:"Ram puts a garland of flowers around Sugriva's neck, so he will know him. Sugriva fights again."},
    {act:"tap",flag:"vali",w:"N",q:"Ram has promised to help his friend.",label:"Ram's arrow flies",
     on:()=>[
      {w:"N",t:"Vali falls. As he lies on the ground, he looks at Ram and asks a hard question:"},
      {w:"Va",t:()=>RV(REF_KIS,"धर्म हेतु अवतरेहु गोसाई। मारेहु मोहि ब्याध की नाई॥","Dharam hetu avatarehu gosaai, maarehu mohi byaadh ki naai.","Lord, you came to earth to protect dharma. So why did you kill me like a hunter, from hiding?")},
      {w:"R",t:"Vali, you threw out your own brother and took his wife. You knew it was wrong, and still you did it."},
      {w:"N",t:"Vali's anger fades. He asks Ram to look after his young son, Angad, and he leaves this world with his eyes fixed on Ram."},
      {act:"choice",w:"N",q:"People have discussed Vali's question for hundreds of years. What do you think?",
       opts:[["Ram was right: Vali had done a great wrong","right"],["It still feels unfair","unfair"],["I'm not sure","unsure"]],
       on:k=>[{w:"N",t:{right:"Many people agree. Tulsidas shows Vali himself accepting Ram's answer in the end.",unfair:"You're not alone. Many thoughtful people have felt the same, and the Ramayan doesn't hide the question.",unsure:"That's an honest answer. Some questions are meant to be thought about, not settled quickly."}[k]},
        {w:"N",t:"The Ramayan doesn't hide hard questions. Thinking about them carefully is part of dharma too."}]}]}
 ]},
 { art:()=>svg(sky("#a8b8c8","#d8e0e8")+mountain()+rain()+RAM(520,820,.8,Object.assign({},EXILE))+LAKSH(780,820,.75,Object.assign({mood:S.remind?"happy":"angry"},EXILE))+VANAR(1180,820,.8,{id:"Su",dress:"#7a4fb0",mood:S.remind?"sad":"happy"})+HANU(1400,820,.65,{})),
   steps:[
    {w:"N",t:"Sugriva becomes king of Kishkindha. But the rainy season has begun, and the search for Sita must wait. Ram and Lakshman shelter in a cave on Prabarshan mountain."},
    {w:"N",t:"Watching the storms, Ram finds lessons in everything. Looking at the lightning, he says:"},
    {w:"R",t:()=>RV(REF_KIS,"दामिनि दमक रह न घन माहीं। खल कै प्रीति जथा थिर नाहीं॥","Daamini damak rah na ghan maahin, khal kai preeti jatha thir naahin.","The lightning's flash never stays in the clouds, just as the friendship of a wicked person never lasts.")},
    {w:"N",t:"The rains end. But Sugriva, enjoying his new palace, has forgotten his promise. Lakshman is furious."},
    {act:"tap",flag:"remind",w:"N",q:"Hanuman knows what to do.",label:"Hanuman reminds Sugriva",
     on:()=>[
      {w:"Hn",t:"My king, Ram kept his promise to you. Now it's time to keep yours."},
      {w:"N",t:"Sugriva is ashamed. He falls at Ram's feet and calls every monkey and bear in the land to begin the search."},
      {w:"N",t:"Comfort can make anyone forget a promise. A good friend, like Hanuman, gently reminds us."},
      {act:"choice",w:"N",q:"Is there a promise you've been putting off?",
       opts:[["Calling or visiting someone","call"],["Helping a friend","help"],["A promise to myself","self"],["No, I'm all caught up","none"]],
       on:k=>[{w:"N",t:{call:"Then let today be the day, like Sugriva. Even a short call keeps a promise alive.",help:"Then send them one message today to set a time. Small steps keep promises.",self:"Promises to yourself count too. Start with one small step today.",none:"Wonderful. Keep it that way!"}[k]}]}]}
 ]},
 { art:()=>svg(sky("#ffe9c2","#fff8ea")+mountain()+RAM(620,820,.85,Object.assign({bless:S.ring},EXILE))+HANU(900,820,.8,{fold:true,mood:"happy"})+(S.ring?`<circle cx="760" cy="520" r="30" fill="none" stroke="${GOLDC}" stroke-width="10"/><circle cx="760" cy="520" r="70" fill="#fff3b0" opacity=".5" class="pulse"/>`:"")+[1100,1220,1340,1460].map((x,i)=>VANAR(x,830,.5,{crown:"",dress:["#2f8a6a","#e05a47","#7a4fb0","#f08a24"][i]})).join("")),
   steps:[
    {w:"N",t:"Thousands of monkeys and bears gather. Sugriva sends them out in all four directions: east, west, north and south. They have one month to find Sita."},
    {w:"N",t:"Hanuman goes south with Prince Angad and wise old Jambavan, king of the bears. Last of all, Hanuman bows to Ram."},
    {act:"tap",flag:"ring",w:"N",q:"Ram knows Hanuman is the one who will find her.",label:"Ram gives Hanuman his ring",
     on:()=>[
      {w:"N",t:()=>RV(REF_KIS,"परसा सीस सरोरुह पानी। करमुद्रिका दीन्हि जन जानी॥","Parasa sees saroruh paani, karamudrika deenhi jan jaani.","With his lotus-soft hand, Ram touched Hanuman's head and, knowing him as his own devoted one, gave him his ring.")},
      {w:"R",t:"Show this ring to Sita, so she knows you come from me. Tell her I am coming."}]}
 ]},
 { art:()=>svg(sky("#bfe3f5","#eef8fc")+sea()+(S.big?`<circle cx="760" cy="420" r="320" fill="#fff3b0" opacity=".35" class="pulse"/>`+HANU(760,830,1.5,{mood:"happy"}):HANU(760,830,.75,{mood:"sad"}))+BEAR(400,830,.8,{bless:true})+VANAR(1150,830,.6,{id:"An",crown:"mukut",dress:"#2f8a6a",mood:S.big?"happy":"sad"})+VANAR(1380,830,.55,{crown:"",dress:"#e05a47",mood:S.big?"happy":"sad"})),
   steps:[
    {w:"N",t:"The month is almost over. The southern search party has looked everywhere, and found nothing. Now they sit by the endless ocean, tired and hopeless."},
    {w:"N",t:"Then an old vulture appears: Sampati, Jatayu's elder brother. From high above, his eyes can see very far."},
    {w:"Sp",t:"I can see her. Sita is in Lanka, in Ravana's garden, a hundred yojans across this ocean."},
    {w:"N",t:"A hundred yojans! One by one, the monkeys say how far they could jump. Nobody can go that far. Angad might reach Lanka, but he's not sure he could come back."},
    {w:"N",t:"All this time, Hanuman sits quietly. He doesn't seem to know how strong he really is."},
    {w:"Jm",t:"Hanuman, why are you so quiet? You are the son of the wind god. You were born for this."},
    {w:"Jm",t:()=>RV(REF_KIS,"कवन सो काज कठिन जग माहीं। जो नहिं होइ तात तुम्ह पाहीं॥","Kavan so kaaj kathin jag maahin, jo nahin hoi taat tumh paahin.","What task in this world is so hard, my dear, that you cannot do it?")},
    {act:"tap",flag:"big",w:"N",q:"Hanuman remembers who he really is.",label:"Hanuman remembers his strength",
     on:()=>[
      {w:"N",t:"Hanuman grows and grows, as tall as a mountain, shining like gold. He roars with joy: \"Jai Shri Ram!\""},
      {w:"N",t:"Sometimes we forget how strong we are, until someone who loves us reminds us. And sometimes we can be the Jambavan for someone else."},
      {act:"write",w:"N",q:"Make your card. Like Hanuman, what can I do that I've been doubting?",ph:"e.g. Apply for the job I've been scared of",
       ref:REF_KIS,rom:"Kavan so kaaj kathin jag maahin",card:v=>TF("Like Hanuman, I can do this: <strong>{v}</strong>",v),
       on:()=>[
        {w:"N",t:"<em>Jai Siya Ram.</em> That is the end of Kishkindha Kand. Next comes Sundar Kand: Hanuman's great leap to Lanka."}]}]}
 ]}
]},
5:{
  title:"Sundar Kand · Hanuman's Great Leap",
  sub:"An interactive Ramayan story",
  langs:["hi","gu"],
  kids:"Hanuman leaps across the ocean to Lanka. He finds Sita, gives her Ram's ring and brings her message back. Then Ravana's own brother, Vibhishan, comes to Ram for shelter, and Ram welcomes him.",
  talk:"Hanuman always said, \"It was Ram's strength, not mine.\" Who has helped our family do things we couldn't do alone?",
  scenes:[
 { art:()=>svg(sky("#bfe3f5","#eef8fc")+sea()+surasa(S.small)+(S.small?`<circle cx="1100" cy="470" r="40" fill="#fff3b0" class="pulse"/>`+HANU(1100,500,.1,{still:true}):HANU(420,520,.55,{mood:"happy"}))),
   title:"Sundar Kand", sub:"Tulsidas's Ramcharitmanas · Sundar Kand",
   steps:[
    {w:"N",t:"Hanuman climbs a mountain by the sea. He remembers Ram, roars \"Jai Shri Ram!\" and leaps."},
    {w:"N",t:()=>RV(REF_SUN,"जिमि अमोघ रघुपति कर बाना। एही भाँति चला हनुमाना॥","Jimi amogh Raghupati kar baana, ehi bhaanti chala Hanumaana.","Just as Ram's arrow never misses, that is how Hanuman flew.")},
    {w:"N",t:"Halfway across, a huge serpent-mother called Surasa rises from the sea. The gods have sent her to test him."},
    {w:"Sr",t:"The gods have given you to me as my food today!"},
    {w:"Hn",t:()=>RV(REF_SUN,"राम काजु करि फिरि मैं आवौं। सीता कै सुधि प्रभुहि सुनावौं॥","Ram kaaju kari phiri main aavaun, Sita kai sudhi prabhuhi sunaavaun.","Let me finish Ram's work and come back. Let me take news of Sita to my Lord first.")},
    {w:"N",t:"Surasa won't listen. She opens her mouth wide. Hanuman makes himself bigger, so she opens her mouth even wider. Bigger and wider, again and again."},
    {act:"choice",w:"N",q:"How should Hanuman get past?",
     opts:[["Grow even bigger","big"],["Fight her","fight"],["Do something clever","clever"]],
     on:k=>[{w:"N",t:{big:"That's what Hanuman has been doing, and it isn't working. Let's see what he does next.",fight:"Hanuman could, but Surasa isn't really an enemy. Let's see what he does instead.",clever:"That's exactly what Hanuman does."}[k]},
      {act:"tap",flag:"small",w:"N",q:"Surasa opens her mouth a hundred yojans wide…",label:"Hanuman becomes tiny",
       on:()=>[
        {w:"N",t:()=>RV(REF_SUN,"सत जोजन तेहिं आनन कीन्हा। अति लघु रूप पवनसुत लीन्हा॥","Sat jojan tehin aanan keenha, ati laghu roop pavanasut leenha.","She opened her mouth a hundred yojans wide. Then the son of the wind took a very tiny form.")},
        {w:"N",t:"Quick as a flash, he flies into her mouth and out again, and bows to her."},
        {w:"Sr",t:"I was sent to test your strength and your wisdom. You have both. Go and do Ram's work."},
        {w:"N",t:"Hanuman didn't win by being the biggest. He won by being wise and humble. Sometimes making yourself small is the strongest thing you can do."}]}]}
 ]},
 { art:()=>svg(sky("#1e2450","#3a3f78")+lankaCity(false)+person(1050,830,.85,{id:"Lk",sari:true,skin:"#7a5a8a",dress:"#8a4a9a",trim:"#c9a227",hairColor:"#1a1010",mood:S.lk?"happy":"angry",fold:S.lk})+HANU(560,830,S.lk?.55:.3,{mood:"happy"})),
   steps:[
    {w:"N",t:"Hanuman lands on a mountain near Lanka. The city is made of gold, with high walls and guards everywhere."},
    {w:"N",t:"He takes a form as small as a mosquito and, remembering Ram, slips in at night. But Lankini, the guard of the city, catches him."},
    {w:"Lk",t:"Where do you think you're going? Every thief in Lanka is my food!"},
    {act:"tap",flag:"lk",w:"N",q:"Hanuman has no time to waste.",label:"Hanuman gives her one blow",
     on:()=>[
      {w:"N",t:"Lankini falls, then slowly gets up and folds her hands. Long ago, Lord Brahma told her that when a monkey knocked her down, the end of Ravana's rakshasas would be near."},
      {w:"Lk",t:()=>RV(REF_SUN,"प्रबिसि नगर कीजे सब काजा। हृदयँ राखि कोसलपुर राजा॥","Prabisi nagar keeje sab kaaja, hridayan raakhi Kosalapur raaja.","Enter the city and do all your work, keeping the King of Kosal, Shri Ram, in your heart.")},
      {w:"N",t:"Even the one who stood in his way ended up blessing him. Good work, done with Ram in our heart, can turn obstacles into blessings."}]}
 ]},
 { art:()=>svg(sky(S.meet?"#ffd9a8":"#2a3060",S.meet?"#fff3dc":"#4a4f88")+ramHouse()+VIBHI(1000,830,.8,{fold:true,mood:"happy"})+(S.meet?HANU(620,830,.7,{mood:"happy"}):"")),
   steps:[
    {w:"N",t:"Hanuman searches palace after palace. He even sees Ravana asleep, but there is no Sita."},
    {w:"N",t:"Then he sees something surprising in this city of rakshasas: a house marked with Ram's bow and arrows, with tulsi plants growing outside."},
    {w:"N",t:()=>RV(REF_SUN,"रामायुध अंकित गृह सोभा बरनि न जाइ।","Raamaayudh ankit grih sobha barani na jaai.","A house marked with Ram's weapons: its beauty cannot be described.")},
    {w:"N",t:"At dawn, a rakshasa wakes up there, saying \"Ram, Ram\". This is Vibhishan, Ravana's younger brother."},
    {act:"tap",flag:"meet",w:"N",q:"Hanuman takes the form of a brahmin.",label:"Hanuman goes to meet him",
     on:()=>[
      {w:"Vb",t:"I live here like a tongue between the teeth, always careful. I know Ram's name, but I've never seen him."},
      {w:"Vb",t:()=>RV(REF_SUN,"तात कबहुँ मोहि जानि अनाथा। करिहहिं कृपा भानुकुल नाथा॥","Taat kabahun mohi jaani anaatha, karihahin kripa bhaanukul naatha.","My friend, will the Lord of the Sun dynasty ever see how alone I am, and be kind to me?")},
      {w:"Hn",t:"Ram loves everyone who loves him, Vibhishan. Look at me: just a monkey, and still he holds me close."},
      {w:"N",t:"Vibhishan tells Hanuman where Sita is: in the Ashok garden."},
      {act:"choice",w:"N",q:"Have you ever felt like the only one who thinks differently in a group?",
       opts:[["Yes, at school or work","yes"],["Sometimes, in the family","family"],["Not really","no"]],
       on:k=>[{w:"N",t:{yes:"Vibhishan felt that every day. Holding on to what is right, quietly and kindly, takes great courage.",family:"That can be the hardest place to feel it. Vibhishan stayed gentle and kept his faith, and in time his way became clear.",no:"Then you're lucky. If a friend ever feels that way, you can be their Hanuman."}[k]}]}]}
 ]},
 { art:()=>svg(sky("#cfe8d0","#eef8ee")+forest("#7cc576","#5aa85a")+ashokTree()+SITA(760,830,.8,{dress:"#f6eedf",trim:"#c9a227",mood:S.ring?"happy":"sad",fold:!S.ring})+(S.ring?`<circle cx="900" cy="640" r="70" fill="#fff3b0" opacity=".6" class="pulse"/><circle cx="900" cy="640" r="26" fill="none" stroke="${GOLDC}" stroke-width="9"/>`:"")+HANU(1180,380,.32,{mood:"happy"})),
   steps:[
    {w:"N",t:"In the Ashok garden, Sita sits under a tree, thin and sad, repeating Ram's name. Rakshasi guards are all around her."},
    {w:"N",t:"Hanuman hides in the branches. Ravana comes and tries to frighten Sita into marrying him. She won't even look at him. She holds a blade of grass between them and speaks to the grass, not to him."},
    {w:"N",t:"Ravana gives her one month and leaves in anger. Then a kind old rakshasi named Trijata tells the others about a dream: a monkey had set Lanka on fire. \"Be kind to Sita,\" she says."},
    {w:"S",t:"Ashok tree, your name means \"without sorrow\". Please make your name true, and take my sorrow away."},
    {act:"tap",flag:"ring",w:"N",q:"Hanuman knows this is the moment.",label:"Hanuman drops Ram's ring",
     on:()=>[
      {w:"N",t:()=>RV(REF_SUN,"तब देखी मुद्रिका मनोहर। राम नाम अंकित अति सुंदर॥","Tab dekhi mudrika manohar, Ram naam ankit ati sundar.","Then she saw the lovely ring, beautifully engraved with Ram's name.")},
      {w:"N",t:"Sita can't believe it. Hanuman climbs down, folds his hands and tells her everything: how Ram misses her, and how he will come for her soon."}]}
 ]},
 { art:()=>svg(sky("#ffe9c2","#fff8ea")+forest("#7cc576","#5aa85a")+ashokTree()+SITA(620,830,.8,{dress:"#f6eedf",trim:"#c9a227",bless:S.big})+(S.big?`<circle cx="1050" cy="560" r="260" fill="#fff3b0" opacity=".4" class="pulse"/>`+HANU(1050,830,1.05,{mood:"happy"}):HANU(1000,830,.5,{fold:true,mood:"happy"}))),
   steps:[
    {w:"S",t:"My child, the rakshasas are so huge and so strong. How will monkeys and bears ever beat them?"},
    {act:"tap",flag:"big",w:"N",q:"Hanuman wants to give her courage.",label:"Hanuman shows his true size",
     on:()=>[
      {w:"N",t:"For a moment, Hanuman becomes as big as a golden mountain. Then he becomes small again."},
      {w:"N",t:"Sita's heart fills with hope, and she blesses him:"},
      {w:"S",t:()=>RV(REF_SUN,"अजर अमर गुननिधि सुत होहू। करहुँ बहुत रघुनायक छोहू॥","Ajar amar gunanidhi sut hohu, karahun bahut Raghunaayak chhohu.","My child, may you never grow old and never die. May you be full of every good quality, and may Ram always love you dearly.")},
      {w:"N",t:"Many people believe this is why Hanuman is still with us today, wherever Ram's name is sung."},
      {act:"choice",w:"N",q:"Who would you like to bless today?",
       opts:[["My children","kids"],["My parents","parents"],["A friend","friend"],["Someone far away","far"]],
       on:k=>[{w:"N",t:{kids:"Then bless them tonight, out loud. Children remember the blessings they hear.",parents:"Then call them, or touch their feet next time you see them. Blessings flow both ways.",friend:"Send them a message today. A blessing is just love put into words.",far:"Distance can't stop a blessing. Sita blessed Hanuman from a prison garden."}[k]}]}]}
 ]},
 { art:()=>svg(sky(S.fire?"#ffb36b":"#d8c8e0",S.fire?"#ffe0b0":"#f0eaf4")+(S.fire?lankaCity(true)+HANU(800,420,.6,{mood:"happy"}):palace()+RAVAN(1100,820,.85,{mood:"angry"})+HANU(520,820,.75,{mood:"happy"}))),
   steps:[
    {w:"N",t:"Before leaving, Hanuman wants to see how strong Ravana's army is. He eats fruit in the garden and fights off the guards who attack him. At last, Ravana's son Indrajit ties him up and brings him to court."},
    {w:"Hn",t:()=>RV(REF_SUN,"मोहि न कछु बाँधे कर लाजा। कीन्ह चहौं निज प्रभु कर काजा॥","Mohi na kachhu baandhe kar laaja, keenh chahaun nij prabhu kar kaaja.","I'm not ashamed of being tied up. I only want to do my Lord's work.")},
    {w:"Hn",t:"Ravana, give Sita back to Ram. He forgives anyone who turns to him."},
    {w:"Hn",t:()=>RV(REF_SUN,"राम बिमुख संपति प्रभुताई। जाइ रही पाई बिनु पाई॥","Ram bimukh sampati prabhutaai, jaai rahi paai binu paai.","Wealth and power that turn away from Ram slip away. Having them is like never having had them at all.")},
    {w:"X",t:"How dare a monkey teach me! Set his tail on fire!"},
    {act:"tap",flag:"fire",w:"N",q:"The guards wrap Hanuman's tail in cloth and oil, and light it.",label:"Hanuman leaps with his burning tail",
     on:()=>[
      {w:"N",t:"The fire doesn't hurt Hanuman. He jumps from roof to roof, and golden Lanka begins to burn. Only Vibhishan's house is left untouched."},
      {w:"N",t:"Then he cools his tail in the sea and goes back to Sita. She gives him her hair jewel, the chudamani, to take to Ram."}]}
 ]},
 { art:()=>svg(sky("#ffe3b0","#fff6e6")+mountain()+RAM(620,830,.85,Object.assign({bless:true},EXILE))+HANU(900,830,.75,{fold:true,mood:"happy"})+[1150,1300,1450].map((x,i)=>VANAR(x,840,.5,{crown:"",dress:["#2f8a6a","#e05a47","#7a4fb0"][i]})).join("")),
   steps:[
    {w:"N",t:"Hanuman flies back. The monkeys dance with joy. He gives Ram the chudamani and Sita's message."},
    {w:"R",t:()=>RV(REF_SUN,"सुनु कपि तोहि समान उपकारी। नहिं कोउ सुर नर मुनि तनुधारी॥","Sunu kapi tohi samaan upakaari, nahin kou sur nar muni tanudhaari.","Listen, Hanuman: no god, human or sage has ever done as much good for me as you.")},
    {w:"N",t:"Ram can't think how to repay him. He holds Hanuman to his heart. And Hanuman says:"},
    {w:"Hn",t:()=>RV(REF_SUN,"सो सब तव प्रताप रघुराई। नाथ न कछु मोरि प्रभुताई॥","So sab tav prataap Raghuraai, naath na kachhu mori prabhutaai.","All of that was your power, Lord. None of it was my own greatness.")},
    {act:"choice",w:"N",q:"When someone praises you for something you did, what do you usually say?",
     opts:[["Thank you, I worked hard","worked"],["It was nothing","nothing"],["I had a lot of help","help"]],
     on:k=>[{w:"N",t:{worked:"That's honest, and hard work deserves to be seen. Hanuman adds one more thing: he remembers who made it possible.",nothing:"Hanuman didn't say it was nothing. He said it was Ram's strength. Humility isn't hiding your work; it's remembering who helped.",help:"That's Hanuman's way. Remembering who helped us keeps our hearts soft."}[k]}]}
 ]},
 { art:()=>svg(sky("#bfe3f5","#eef8fc")+sea()+RAM(560,820,.85,Object.assign({bless:S.welcome},EXILE))+VANAR(300,820,.7,{id:"Su"})+VIBHI(S.welcome?820:1150,820,.8,{fold:true,mood:S.welcome?"happy":"sad"})+(S.welcome?`<circle cx="690" cy="560" r="230" fill="#fff3b0" opacity=".35" class="pulse"/>`:"")),
   steps:[
    {w:"N",t:"In Lanka, Vibhishan begs Ravana to return Sita. Ravana kicks him out of the court. So Vibhishan crosses the sea to come to Ram."},
    {w:"Su",t:"Lord, he's Ravana's brother! He might be a spy."},
    {w:"R",t:()=>RV(REF_SUN,"कोटि बिप्र बध लागहिं जाहू। आए सरन तजौं नहिं ताहू॥","Koti bipra badh laagahin jaahu, aae saran tajaun nahin taahu.","Even if someone has done the worst wrongs imaginable, if they come to me for shelter, I will not turn them away.")},
    {act:"tap",flag:"welcome",w:"N",q:"Vibhishan waits, hands folded.",label:"Ram welcomes Vibhishan",
     on:()=>[
      {w:"N",t:"Ram hugs Vibhishan and calls him \"King of Lanka\", before the battle has even begun."},
      {w:"N",t:"Then Ram prays to the ocean for three days to let his army cross. When the ocean doesn't answer, Ram lifts his bow. The ocean god appears at once and tells him about Nal and Neel, two monkeys who can build a bridge."},
      {act:"write",w:"N",q:"Make your card. Like Ram, who could I welcome with an open heart?",ph:"e.g. My new neighbour, or someone I argued with",
       ref:REF_SUN,rom:"Aae saran tajaun nahin taahu",card:v=>TF("Like Ram, I will welcome: <strong>{v}</strong>",v),
       on:()=>[
        {w:"N",t:"<em>Jai Siya Ram.</em> That is the end of Sundar Kand. Next comes Lanka Kand: the bridge, and the battle for Sita."}]}]}
 ]}
]},
6:{
  title:"Lanka Kand · The Chariot of Dharma",
  sub:"An interactive Ramayan story",
  langs:["hi","gu"],
  kids:"Ram's army builds a bridge across the sea. Angad stands so firm that nobody can move his foot. Hanuman carries a whole mountain to save Lakshman. Ram wins with courage, patience and truth, and Sita comes home.",
  talk:"Ram said courage, patience, truth and good character are the wheels of a chariot that never loses. Which of these is strongest in our family?",
  scenes:[
 { art:()=>svg(sky("#bfe3f5","#eef8fc")+sea()+bridge(S.stones||0)+RAM(330,830,.75,Object.assign({},EXILE))+BEAR(560,840,.6,{bless:true})+VANAR(780,840,.5,{crown:"",dress:"#2f8a6a"})+VANAR(900,840,.5,{crown:"",dress:"#e05a47"})+(S.linga?`<g transform="translate(150 840)"><circle cy="-80" r="110" fill="#fff3b0" opacity=".5" class="pulse"/><rect x="-60" y="-20" width="120" height="20" rx="6" fill="#8a8a96"/><path d="M-30 -20 V-110 Q0 -150 30 -110 V-20Z" fill="#6a6a76"/><path d="M-22 -95 h44 M-22 -80 h44 M-22 -65 h44" stroke="#f5f5f5" stroke-width="5"/></g>`:"")),
   title:"Lanka Kand", sub:"Tulsidas's Ramcharitmanas · Lanka Kand",
   steps:[
    {w:"N",t:"Ram's army reaches the shore. Nal and Neel begin to build a bridge across the ocean, and every monkey and bear helps."},
    {w:"Jm",t:()=>RV(REF_LAN,"राम चरन पंकज उर धरहू। कौतुक एक भालु कपि करहू॥","Ram charan pankaj ur dharahu, kautuk ek bhaalu kapi karahu.","Bears and monkeys, hold Ram's lotus feet in your hearts, and let's do something amazing together.")},
    {act:"tapcount",key:"stones",n:5,w:"N",q:"Help build the bridge! Carry five stones to Nal and Neel.",label:k=>`Carry a stone (${k} of 5)`,
     on:()=>[
      {w:"N",t:()=>RV(REF_LAN,"श्री रघुबीर प्रताप ते सिंधु तरे पाषान।","Shri Raghubeer prataap te sindhu tare paashaan.","By Shri Ram's power, even stones floated on the ocean.")},
      {act:"choice",w:"N",q:"Big tasks feel easier when…",
       opts:[["Everyone helps a little","all"],["Someone leads the way","lead"],["We believe it can be done","believe"]],
       on:k=>{S.linga=true;return [{w:"N",t:{all:"Exactly. No single monkey built that bridge. Every stone mattered.",lead:"True. Nal and Neel led, and Jambavan cheered everyone on.",believe:"Yes. The stones floated because of faith in Ram."}[k]},
        {w:"N",t:"Before crossing, Ram sets up a Shiva lingam on the shore and worships it. Today this place is called Rameshwaram."},
        {w:"R",t:()=>RV(REF_LAN,"लिंग थापि बिधिवत करि पूजा। सिव समान प्रिय मोहि न दूजा॥","Ling thaapi bidhivat kari pooja, Siv samaan priya mohi na dooja.","Ram set up the lingam and worshipped it properly. Then he said: no one is as dear to me as Shiva.")},
        {w:"N",t:"Ram loves Shiva, and Shiva loves Ram. Those who truly love God never look down on another way of worshipping."}];}}]}
 ]},
 { art:()=>svg(sky("#e0d4e8","#f4eef8")+palace()+RAVAN(1150,820,.8,{mood:S.push>=3?"sad":"angry"})+VANAR(560,820,.8,{id:"An",crown:"mukut",dress:"#2f8a6a",mood:"happy"})+(S.push?`<circle cx="560" cy="815" r="${50+S.push*12}" fill="#fff3b0" opacity=".55" class="pulse"/>`:"")),
   steps:[
    {w:"N",t:"Ram wants to avoid war if he can. He sends young Angad, Vali's son, to Ravana's court with one last message of peace."},
    {w:"An",t:"Ravana, return Sita to Ram and ask for his forgiveness. He is kind. He will spare you and your family."},
    {w:"X",t:"A monkey dares to advise me? My warriors will throw you out!"},
    {w:"An",t:()=>RV(REF_LAN,"जौं मम चरन सकसि सठ टारी। फिरहिं राम सीता मैं हारी॥","Jaun mam charan sakasi sath taari, phirahin Ram Sita main haari.","Foolish one, if you can move my foot even a little, Ram will turn back, and I'll have lost Sita for him.")},
    {act:"tapcount",key:"push",n:3,w:"N",q:"Ravana's mightiest warriors try to move Angad's foot. Try it yourself!",label:k=>`Push the foot (${k} of 3)`,
     on:()=>[
      {w:"N",t:"Not even a little! The great warriors give up, embarrassed. Then Ravana himself gets up to grab Angad's foot."},
      {w:"An",t:"Why hold my feet? If you want to be saved, go and hold Ram's feet."},
      {w:"N",t:"Angad wasn't steady because of his muscles. He was steady because he stood for something true."},
      {act:"choice",w:"N",q:"When is it hardest for you to stand firm?",
       opts:[["When people laugh at me","laugh"],["When I'm tired","tired"],["When someone I respect disagrees","respect"]],
       on:k=>[{w:"N",t:{laugh:"Angad stood alone in a court full of mocking rakshasas. Remembering why you're standing keeps your feet steady.",tired:"Then rest first. Standing firm doesn't mean never resting. Even Angad went back to Ram after his task.",respect:"That's the hardest. Listen carefully, then stay true to what you know is right."}[k]}]}]}
 ]},
 { art:()=>svg(sky(S.herb?"#ffd9a8":"#1e2450",S.herb?"#fff3dc":"#3a3f78")+forest("#4a6a4a","#3a5a3a")+`<g transform="translate(1000 800) rotate(-90)">${LAKSH(0,0,.75,{mood:S.herb?"happy":"closed",still:true})}</g>`+RAM(620,830,.8,Object.assign({mood:S.herb?"happy":"sad"},EXILE))+(S.herb?"":tears(620,830,.8))+(S.herb?`<g transform="translate(1300 360)"><path d="M-150 80 L-40 -90 L30 0 L90 -60 L170 80Z" fill="#7a9a5a"/>${[[-60,30],[20,40],[90,20]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="14" fill="#fff3b0" class="pulse"/>`).join("")}</g>`+HANU(1300,640,.5,{mood:"happy"}):"")),
   steps:[
    {w:"N",t:"The battle begins. One night, Ravana's son Meghnad strikes Lakshman with a powerful weapon called Shakti. Lakshman falls, and doesn't wake up."},
    {w:"N",t:"Ram holds his brother in his lap. The great hero, who never cried for himself, cries as any brother would."},
    {w:"R",t:()=>RV(REF_LAN,"सुत बित नारि भवन परिवारा। होहिं जाहिं जग बारहिं बारा॥","Sut bit naari bhavan parivaara, hohin jaahin jag baarahin baara.","Children, wealth, a wife, a home, a family: in this world they come and go, again and again.")},
    {w:"R",t:"But a brother like you can never be found again. Wake up, Lakshman."},
    {w:"N",t:"The healer Sushen says only one herb can save him: sanjeevani, which grows on a faraway mountain. And it must arrive before sunrise."},
    {act:"tap",flag:"herb",w:"N",q:"Who can fly that far, that fast?",label:"Hanuman flies for the herb",
     on:()=>[
      {w:"N",t:()=>RV(REF_LAN,"देखा सैल न औषध चीन्हा। सहसा कपि उपारि गिरि लीन्हा॥","Dekha sail na aushadh cheenha, sahasa kapi upaari giri leenha.","He found the mountain, but couldn't tell which herb it was. So, all at once, Hanuman pulled up the whole mountain.")},
      {w:"N",t:"He flies back with the whole mountain before dawn. Sushen gives Lakshman the herb, and Lakshman sits up as if waking from sleep. Ram hugs Hanuman again and again."},
      {act:"choice",w:"N",q:"When someone you love is unwell, what helps you most?",
       opts:[["Praying","pray"],["Doing something practical","do"],["Being with them","be"],["Talking to someone","talk"]],
       on:k=>[{w:"N",t:{pray:"Ram wept, and still asked for help. Prayer and help go together.",do:"That's Hanuman's way! Sometimes love looks like a long journey in the night.",be:"Ram never left Lakshman's side. Being there is a kind of medicine too.",talk:"That's wise. Even Ram didn't carry his grief alone; Hanuman, Jambavan and Sushen were all with him."}[k]}]}]}
 ]},
 { art:()=>svg(sky("#ffd9a8","#fff3dc")+hills("#c9b08a","#b09a70")+chariot(1250,600)+RAVAN(1250,560,.45,{mood:"angry",still:true})+RAM(560,830,.85,Object.assign({},EXILE))+VIBHI(300,830,.75,{mood:S.rath?"happy":"sad",fold:true})+(S.rath?dharmaRath():"")),
   steps:[
    {w:"N",t:"The last battle is near. Ravana arrives in a huge chariot. Ram stands on bare feet, with no chariot and no armour."},
    {w:"Vb",t:"Lord, you have no chariot, no armour, not even shoes. How will you beat him?"},
    {w:"R",t:"Friend, the chariot that wins is a different kind of chariot."},
    {w:"R",t:()=>RV(REF_LAN,"सौरज धीरज तेहि रथ चाका। सत्य सील दृढ़ ध्वजा पताका॥","Sauraj dheeraj tehi rath chaaka, satya seel dridh dhvaja pataaka.","Courage and patience are the wheels of that chariot. Truth and good character are its strong flag and banner.")},
    {w:"R",t:"Whoever rides this chariot of dharma can never be defeated."},
    {act:"choice",w:"N",q:"Which wheel does your chariot need most right now?",
     opts:[["Courage","courage"],["Patience","patience"],["Truth","truth"],["Good character","seel"]],
     on:k=>{S.rath=true;return [{w:"N",t:{courage:"Then take one brave step this week, however small. Courage grows when you use it.",patience:"Then slow down one thing today. Patience is a wheel that turns quietly.",truth:"Then say one true thing you've been avoiding, kindly. Truth keeps the chariot straight.",seel:"Then be gentle in what you do today, even when others aren't. That's the flag people see."}[k]}];}}
 ]},
 { art:()=>svg(sky(S.light?"#fff3c4":"#e8c8a8",S.light?"#fffbe8":"#f8e8d8")+hills("#c9b08a","#b09a70")+RAM(560,830,.9,Object.assign({glow:S.light},EXILE))+(S.light?`<circle cx="1100" cy="400" r="60" fill="#fffbe0" class="pulse"/><path d="M1060 420 Q820 300 620 520" stroke="#fff3b0" stroke-width="18" fill="none" stroke-linecap="round" opacity=".8"/>`+VIBHI(1150,830,.75,{fold:true,mood:"sad"}):VIBHI(1000,830,.75,{fold:true})+LAKSH(300,830,.75,Object.assign({},EXILE)))),
   steps:[
    {w:"N",t:"The battle between Ram and Ravana is long and fierce. Each time Ram's arrows strike Ravana's heads, they grow back."},
    {w:"N",t:"At last, Vibhishan tells Ram Ravana's secret, and Ram's arrows end the battle. Ravana falls."},
    {act:"tap",flag:"light",w:"N",q:"And then something surprising happens.",label:"Watch what happens",
     on:()=>[
      {w:"N",t:()=>RV(REF_LAN,"तासु तेज समान प्रभु आनन। हरषे देखि संभु चतुरानन॥","Taasu tej samaan prabhu aanan, harashe dekhi Sambhu chaturaanan.","His light went into the Lord's face. Seeing this, Shiva and Brahma were filled with joy.")},
      {w:"N",t:"Even Ravana's soul is taken in by Ram. Ram fought against what Ravana did, not against Ravana himself."},
      {w:"R",t:()=>RV(REF_LAN,"कृपादृष्टि प्रभु ताहि बिलोका। करहु क्रिया परिहरि सब सोका॥","Kripaadrishti prabhu taahi biloka, karahu kriya parihari sab soka.","The Lord looked at Vibhishan with kindness and said: set your sorrow aside, and perform his last rites.")},
      {w:"N",t:"Ram makes sure his enemy is given a respectful farewell. Then Vibhishan is crowned King of Lanka."},
      {act:"choice",w:"N",q:"Can we stand against what someone did, without hating them?",
       opts:[["Yes","yes"],["It's very hard","hard"],["I'm not sure","unsure"]],
       on:k=>[{w:"N",t:{yes:"That's what Ram showed. Hate keeps the battle going inside us long after it ends outside.",hard:"It is. Ram makes it look easy, but it's something we practise all our lives.",unsure:"That's honest. It's a big question. Ram's answer was to stop the wrong, then let go of the anger."}[k]}]}]}
 ]},
 { art:()=>svg(sky(S.out?"#ffe9c2":"#ffd0a0",S.out?"#fff8ea":"#ffeedd")+hills("#7cc576","#5aa85a")+`<g transform="translate(1050 830)"><circle cy="-200" r="${S.out?260:200}" fill="#ffb36b" opacity=".4" class="pulse"/><path class="flick" d="M0 -360 C140 -200 110 -20 0 0 C-110 -20 -140 -200 0 -360Z" fill="#ffd36b" opacity=".85"/></g>`+(S.out?SITA(1050,830,.8,{mood:"happy",glow:true}):"")+RAM(560,830,.85,Object.assign({mood:S.out?"happy":"sad"},EXILE))+LAKSH(330,830,.72,Object.assign({},EXILE))+HANU(1400,830,.6,{fold:true})),
   steps:[
    {w:"N",t:"Hanuman takes the news to Sita. At last, she will see Ram again."},
    {w:"N",t:"Remember: before Ravana came, Ram had asked the real Sita to stay safe inside Agni, the fire god. Only her reflection was taken to Lanka. Now the real Sita must return."},
    {w:"N",t:()=>RV(REF_LAN,"श्रीखंड सम पावक प्रबेस कियो सुमिरि प्रभु मैथिली।","Shreekhand sam paavak prabes kiyo sumiri prabhu Maithili.","Remembering her Lord, Sita stepped into the fire, and it felt as cool as sandalwood.")},
    {act:"tap",flag:"out",w:"N",q:"The fire glows brighter and brighter.",label:"Agni brings Sita back to Ram",
     on:()=>[
      {w:"N",t:"Agni himself steps out of the flames, holding the real Sita's hand, and gives her back to Ram. Everyone bows. The gods shower flowers."},
      {w:"N",t:"Vibhishan brings the flying chariot, Pushpak. Ram, Sita, Lakshman, Hanuman and their friends set off for home, to Ayodhya, where Bharat has waited fourteen years."},
      {act:"write",w:"N",q:"Make your card. Which wheel of Ram's chariot will carry me through my own battle?",ph:"e.g. Patience while I look for a job",
       ref:REF_LAN,rom:"Sauraj dheeraj tehi rath chaaka",card:v=>TF("My chariot of dharma runs on: <strong>{v}</strong>",v),
       on:()=>[
        {w:"N",t:"<em>Jai Siya Ram.</em> That is the end of Lanka Kand. Next comes Uttar Kand: coming home, and Ram Rajya."}]}]}
 ]}
]},
7:{
  title:"Uttar Kand · Coming Home",
  sub:"An interactive Ramayan story",
  langs:["hi","gu"],
  kids:"Bharat has waited fourteen years. Ram comes home to Ayodhya, and the whole city lights up. Ram becomes king, and his kingdom, Ram Rajya, is a place where everyone is kind to each other.",
  talk:"What is one thing we could do together this week to make our home feel a little more like Ram Rajya?",
  scenes:[
 { art:()=>svg(sky(S.news?"#ffe9c2":"#c8d0e0",S.news?"#fff8ea":"#eef0f6")+hills("#a8c890","#8ab070")+hut(1350)+`<g transform="translate(-100 362) scale(.6)">${throne(true)}</g>`+person(780,830,.85,{id:"B",skin:"#3f6fb8",dress:"#a0703a",trim:"#6b4423",crown:"jata",fold:true,mood:S.news?"happy":"sad"})+(S.news?HANU(1080,830,.7,{mood:"happy"}):tears(780,830,.85))),
   title:"Uttar Kand", sub:"Tulsidas's Ramcharitmanas · Uttar Kand",
   steps:[
    {w:"N",t:"For fourteen years, Bharat has lived like a hermit in the village of Nandigram, outside Ayodhya. Ram's padukas sit on the throne, and Bharat rules only in Ram's name."},
    {w:"N",t:"Now only one day of the fourteen years is left, and there is still no news of Ram."},
    {w:"N",t:()=>RV(REF_UTT,"रहेउ एक दिन अवधि अधारा। समुझत मन दुख भयउ अपारा॥","Raheu ek din avadhi adhaara, samujhat man dukh bhayau apaara.","Only one day was left of the promised time. Thinking of this, Bharat's heart filled with endless sorrow.")},
    {w:"B",t:"Has Ram forgotten me? Did I do something wrong? If he doesn't come tomorrow, how will I live?"},
    {act:"tap",flag:"news",w:"N",q:"Just then, someone appears, like a boat for a person drowning in sorrow.",label:"Hanuman brings the news",
     on:()=>[
      {w:"Hn",t:"Bharat, the one you're longing for, Ram, is safe and well. He's on his way with Sita and Lakshman. He'll be here very soon."},
      {w:"N",t:"Bharat can hardly breathe for joy. He hugs Hanuman again and again, and asks him to tell the whole story."},
      {act:"choice",w:"N",q:"Who waits for <em>you</em> to come home?",
       opts:[["My parents","parents"],["My children","kids"],["My partner","partner"],["Friends or family far away","far"]],
       on:k=>[{w:"N",t:{parents:"Then when you can, call them before you visit, like Hanuman. Waiting is easier when you know someone is coming.",kids:"Then the moment you walk in matters more than you think. To them, you are the Ram coming home.",partner:"Then make the homecoming count tonight, even if it's just a normal day.",far:"Distance makes the waiting long. A message today could be their Hanuman."}[k]}]}]}
 ]},
 { art:()=>svg(sky("#2a3060","#4a4f88")+palace()+diyaRow(S.diyas||0)+RAM(620,760,.75,{mood:"happy"})+SITA(820,760,.7,{mood:"happy"})+OLDW(380,760,.7,{id:"U",skin:"#d9a675",dress:"#f6eedf",trim:"#7a4fb0",bless:true})+person(1080,760,.72,{id:"B",skin:"#3f6fb8",dress:"#2f8a6a",trim:GOLDC,crown:"jata",mood:"happy"})+(S.many?[220,1300,1460].map((x,i)=>RAM(x,760,.5,{mood:"happy",still:true})).join(""):"")),
   steps:[
    {w:"N",t:"Pushpak lands. The whole of Ayodhya has come out: mothers, brothers, guru, friends, children. The city is decorated from end to end."},
    {act:"tapcount",key:"diyas",n:5,w:"N",q:"Many families remember this homecoming at Diwali. Light five diyas to welcome Ram home!",label:k=>`Light a diya (${k} of 5)`,
     on:()=>[
      {w:"N",t:"Everyone wants to hug Ram first. Thousands of people, all longing for him at once."},
      {act:"tap",flag:"many",w:"N",q:"What will Ram do?",label:"See what Ram does",
       on:()=>[
        {w:"N",t:()=>RV(REF_UTT,"अमित रूप प्रगटे तेहि काला। जथाजोग मिले सबहि कृपाला॥","Amit roop pragate tehi kaala, jathaajog mile sabahi kripaala.","At that moment, the kind Lord appeared in countless forms, and met every single person in just the way they needed.")},
        {w:"N",t:"Every person felt that Ram had come to them first. That is how God's love works: no one has to wait in a queue."},
        {act:"choice",w:"N",q:"If you came home after fourteen years, who would you hug first?",
         opts:[["My mother or father","parent"],["My brother or sister","sibling"],["My grandparents","grand"],["Everyone at once!","all"]],
         on:k=>[{w:"N",t:{parent:"Then think of Kaushalya, holding Ram after fourteen years. Maybe give that hug a little early, today.",sibling:"Then think of Bharat. Some brothers and sisters wait for us more than we know.",grand:"Grandparents keep the light on for us for years. They'd love to hear from you.",all:"Ram's answer exactly! Love that has room for everyone."}[k]}]}]}]}
 ]},
 { art:()=>svg(sky("#ffe9c2","#fff8ea")+palace()+`<g transform="translate(800 790)"><circle cy="-260" r="320" fill="#fff3b0" opacity="${S.tilak?".5":".2"}" class="pulse"/><rect x="-300" y="-270" width="600" height="270" rx="26" fill="#d99a00"/><rect x="-260" y="-230" width="520" height="150" rx="18" fill="#e05a47"/></g>`+RAM(700,760,.75,{mood:"happy",bow:false,glow:S.tilak})+SITA(900,760,.7,{mood:"happy"})+HANU(800,880,.42,{fold:true,still:true})+SAGE(330,820,.75,{id:"G",bless:S.tilak,dress:"#f6eedf",trim:"#c45f12"})+LAKSH(1270,820,.65,{fold:true})),
   steps:[
    {w:"N",t:"Guru Vasishtha calls for the coronation. Ram, dressed as a king again, sits on the throne with Sita beside him."},
    {act:"tap",flag:"tilak",w:"N",q:"The whole kingdom holds its breath.",label:"Guru Vasishtha gives the royal tilak",
     on:()=>[
      {w:"N",t:()=>RV(REF_UTT,"राम राज बैठें त्रैलोका। हरषित भए गए सब सोका॥","Ram raaj baithen trailoka, harashit bhae gae sab soka.","When Ram sat on the royal throne, all three worlds were filled with joy, and every sorrow went away.")},
      {w:"N",t:"After the celebrations, Ram gives gifts to all his friends, the monkeys and the bears, and sends them home with love. Only Hanuman asks to stay, to serve Ram for ever."},
      {w:"Hn",t:"Lord, I don't need gifts. Just let me stay close to your feet."}]}
 ]},
 { art:()=>svg(sky("#cfe8f5","#f0f8fc")+hills("#7cc576","#5aa85a")+palace()+[[200,"#f7c948","#e05a47"],[420,"#2f8a6a",GOLDC],[1180,"#7a4fb0",GOLDC],[1400,"#f08a24","#2f5fa8"]].map(([x,d,t],i)=>person(x,840,.55,{dress:d,trim:t,sari:i%2===1,mood:"happy",child:i===2})).join("")+(S.rr?`<circle cx="800" cy="500" r="300" fill="#fff3b0" opacity=".35" class="pulse"/>`:"")+RAM(700,840,.6,{mood:"happy",bow:false})+SITA(880,840,.58,{mood:"happy"})),
   steps:[
    {w:"N",t:"Ram rules Ayodhya for many years. People still call a good and fair way of life \"Ram Rajya\". Tulsidas describes it like this:"},
    {w:"N",t:()=>RV(REF_UTT,"दैहिक दैविक भौतिक तापा। राम राज नहिं काहुहि ब्यापा॥","Daihik daivik bhautik taapa, Ram raaj nahin kaahuhi byaapa.","In Ram Rajya, no one suffered pain of the body, troubles from nature, or harm from others.")},
    {w:"N",t:()=>RV(REF_UTT,"सब नर करहिं परस्पर प्रीती।","Sab nar karahin paraspar preeti.","Everyone loved one another.")},
    {w:"N",t:"It wasn't a perfect kingdom because of gold or armies. It was perfect because people cared for each other."},
    {act:"choice",w:"N",q:"What would make our home a little more like Ram Rajya?",
     opts:[["More patience with each other","patience"],["Eating together","eat"],["Fewer screens, more talking","talk"],["Sharing the chores","help"]],
     on:k=>{S.rr=true;return [{w:"N",t:{patience:"Then let's start small: one deep breath before answering someone today.",eat:"Then pick one meal this week where everyone sits together. That table can be your Ayodhya.",talk:"Then try one screen-free hour this week, just to talk. You may be surprised what you hear.",help:"Then let everyone take one job this week, even the little ones. In Ram Rajya, everyone did their part."}[k]}];}}
 ]},
 { art:()=>svg(sky("#ffe3b0","#fff6e6")+palace()+RAM(800,820,.85,{mood:"happy",bow:false,bless:true})+[[260,"#f7c948"],[440,"#2f8a6a"],[1160,"#7a4fb0"],[1340,"#f08a24"]].map(([x,d],i)=>person(x,840,.55,{dress:d,trim:GOLDC,sari:i%2===0,fold:true,mood:"happy"})).join("")),
   steps:[
    {w:"N",t:"One day, Ram calls together his gurus, the brahmins and all the people of Ayodhya. As king, he has something to teach them."},
    {w:"R",t:()=>RV(REF_UTT,"बड़ें भाग मानुष तनु पावा। सुर दुर्लभ सब ग्रंथन्हि गावा॥","Baden bhaag maanush tanu paava, sur durlabh sab granthanhi gaava.","It's a great fortune to be born human. All the holy books say that even the gods find it hard to get.")},
    {w:"R",t:"So don't waste this life. Use it to do good."},
    {w:"R",t:()=>RV(REF_UTT,"पर हित सरिस धर्म नहिं भाई। पर पीड़ा सम नहिं अधमाई॥","Par hit saris dharm nahin bhaai, par peeda sam nahin adhamaai.","My brothers, there is no dharma as great as doing good for others, and no wrong as low as causing others pain.")},
    {w:"N",t:"That's the whole Ramayan in one line. Everything Ram did, he did for others."},
    {act:"write",w:"N",q:"Make your card. One way I'll do good for someone else this week:",ph:"e.g. Cook for my neighbour who's unwell",
     ref:REF_UTT,rom:"Par hit saris dharm nahin bhaai",card:v=>TF("Par hit saris dharm nahin bhaai. This week I will: <strong>{v}</strong>",v)}
 ]},
 { art:()=>svg(sky("#ffe9c2","#fff8ea")+`<circle cx="800" cy="430" r="330" fill="#fff3b0" opacity=".45" class="pulse"/>`+hills("#7cc576","#5aa85a")+RAM(700,820,.85,{mood:"happy",bow:false,bless:true})+SITA(900,820,.8,{mood:"happy"})+LAKSH(450,830,.68,{fold:true})+person(1150,830,.68,{id:"B",skin:"#3f6fb8",dress:"#2f8a6a",trim:GOLDC,crown:"mukut",fold:true,mood:"happy"})+HANU(800,880,.42,{fold:true,still:true})+(S.end?diyaRow(5):"")),
   steps:[
    {w:"N",t:"Tulsidas says this story was first told by Lord Shiva to Parvati, and by the wise crow Kakbhushundi to Garuda. Now it has been told to you."},
    {w:"N",t:"Tulsidas ends his Ramayan here, in joy, with Ram and Sita together in Ayodhya. (Other Ramayans, like Valmiki's, go on to tell more.)"},
    {w:"N",t:"We began the Ramayan with Tulsidas's prayer. Let's end with it too:"},
    {w:"N",t:()=>RV(REF_BAL,"मंगल भवन अमंगल हारी। द्रवौ सो दसरथ अजिर बिहारी॥","Mangal bhavan amangal haari, dravau so Dasarath ajir bihaari.","He is the home of all that is good, and he takes away what is bad. May the one who played as a child in King Dasharath's courtyard be kind to us.")},
    {act:"tap",flag:"end",w:"N",q:"You've walked with Ram through all seven Kands.",label:"Jai Siya Ram!",
     on:()=>[
      {w:"N",t:"<em>Jai Siya Ram!</em> You've completed the whole Ramcharitmanas, from Ram's birth to Ram Rajya. Keep the cards you made: they are your own little Ramayan."},
      {w:"N",t:"Whenever life feels hard, you can come back to any Kand, or ask Shri Ram a question in the Ram Shalaka grid."}]}
 ]}
]}};

/* ---------- screens ---------- */
let S={};
function kandList(){
  init(); stopVoice();
  const ready=READY();
  app.innerHTML=`<i data-root="ramayan" hidden></i><div class="controls"><button class="ghost" id="toHome" type="button">${T("‹ Home")}</button><span class="spacer"></span>${langBar()}</div>
   <h1>${T("The Ramayan Story")}</h1><p class="lead">${T("Tulsidas's Ramcharitmanas, Kand by Kand. Each one is a story where you make choices and keep a card at the end.")}</p>
   <div class="chlist">${KANDLIST.map(([n,name,about])=>{const ok=ready.includes(n),d=kandDone(n);
     return `<button class="ch${ok?" open":""}${d?" done":""}" type="button" data-k="${n}"${ok?"":" disabled aria-disabled=\"true\""}><span class="n">${n}</span><span class="t"><b>${T(about)}</b><i>${T(name)}</i></span><span class="s">${T(!ok?"Coming soon":d?"Play again":"Play")}</span></button>`;}).join("")}</div>
   <button type="button" id="goAsk" class="askram">🙏 ${T("Ask Shri Ram")} <small>${T("Ram Shalaka Prashnavali")}</small></button>
   <p class="tiny">${T("Stories are retold in simple words. Tulsidas's own lines are always shown with the Kand they come from.")}</p>
   ${HOME_HELP_()}`;
  document.getElementById("toHome").onclick=()=>mainHome();
  bindLang(kandList);
  document.getElementById("goAsk").onclick=()=>shalaka();
  app.querySelectorAll(".ch[data-k]").forEach(b=>{if(!b.disabled) b.onclick=()=>kandStory(+b.dataset.k);});
  window.scrollTo(0,0);
}

function kandStory(N,startAt){
  init(); stopVoice();
  const K=KANDS[N]; if(!K) return kandList();
  S={};
  app.innerHTML=`<div class="controls"><button class="ghost" id="toKands" type="button">${T("‹ Kands")}</button><span class="spacer"></span>${langBar()}</div>
  <header class="shead"><h2>${T(K.title)}</h2><div class="dots" id="dots" aria-hidden="true"></div></header>
  ${FAMon()&&K.kids?`<div class="kids"><b>${T("For children")}</b><p>${bil(K.kids)}</p></div>`:""}
  ${LG()!=="en"&&!(K.langs||[]).includes(LG())?`<p class="note-lang">${T("This Kand hasn't been translated yet, so it's shown in English for now.")}</p>`:""}
  <div class="stage story" id="stage" role="img" aria-label="${T("Story picture")}"></div>
  <div class="box story" aria-live="polite"><span class="who N" id="who">${T("Story")}</span><p class="say" id="say"></p><div class="act" id="act"></div></div>
  <div class="controls"><button class="ghost" id="back" type="button">${T("‹ Back")}</button><button id="next" type="button">${T("Next ›")}</button><span class="spacer"></span><label class="tts" for="tts"><input type="checkbox" id="tts"> ${T("Read aloud")}</label></div>
  <div id="cardHost"></div><p class="hint">${T("Tap the picture or press Next to move on. Some scenes ask you to do something first.")}</p>`;
  const $=id=>document.getElementById(id);
  const stage=$("stage"),who=$("who"),say=$("say"),act=$("act"),nextB=$("next"),backB=$("back"),dots=$("dots"),tts=$("tts"),cardHost=$("cardHost");
  const synth=("speechSynthesis" in window)?window.speechSynthesis:null;
  const scenes=K.scenes; let sc=0,queue=[],pos=-1,waiting=false,speaking="";
  $("toKands").onclick=()=>{if(synth)try{synth.cancel();}catch(e){} kandList();};
  scenes.forEach(()=>dots.appendChild(document.createElement("span")));

  function draw(){
    const s=scenes[sc];
    stage.innerHTML=s.art()+(s.title?`<div class="titlecard"><div class="t">${T(s.title)}</div><div class="s">${T(s.sub||K.sub)}</div></div>`:"");
    [...dots.children].forEach((d,i)=>{d.className=i<sc?"done":i===sc?"on":"";});
    mark();
  }
  function mark(){stage.querySelectorAll(".chr").forEach(c=>c.classList.toggle("spk",!!speaking&&c.dataset.id===speaking));}
  function speak(html){
    if(!synth) return; try{synth.cancel();}catch(e){}
    if(!tts.checked) return;
    const t=String(html).replace(/<[^>]+>/g," ");
    try{const u=new SpeechSynthesisUtterance(t);u.rate=.95;u.lang=LG()==="gu"?"gu-IN":LG()==="hi"?"hi-IN":"en-IN";
      const want=LG()==="gu"?/gu-IN/i:LG()==="hi"?/hi-IN/i:/en-IN|en-GB/i;const v=synth.getVoices().find(v=>want.test(v.lang));if(v)u.voice=v;synth.speak(u);}catch(e){}
  }
  let talkTimer=0;
  function show(step){
    const raw=typeof step.t==="function"?step.t():(step.t||step.q);
    const sp=SPEAKERS[step.w]||SPEAKERS.N;
    who.textContent=T(sp[0]); who.className="who"+(step.w==="N"?" N":""); who.style.background=step.w==="N"?"":sp[1];
    say.innerHTML=bil(raw); bilVerses(say); say.classList.remove("in"); void say.offsetWidth; say.classList.add("in");
    speaking=step.w!=="N"?step.w:""; mark();
    clearTimeout(talkTimer); stage.classList.toggle("talking",!!speaking);
    const plain=say.textContent||""; talkTimer=setTimeout(()=>stage.classList.remove("talking"),Math.min(6000,Math.max(1200,plain.length*55)));
    speak(say.innerHTML);
  }
  function startScene(i){
    sc=i; queue=scenes[i].steps.slice(); pos=-1; waiting=false; act.innerHTML="";
    draw(); stage.classList.remove("enter"); void stage.offsetWidth; stage.classList.add("enter");
    advance();
  }
  function advance(){
    if(waiting) return;
    if(pos>=queue.length-1){ if(sc<scenes.length-1) startScene(sc+1); else finish(); return; }
    pos++; const st=queue[pos]; act.innerHTML="";
    show(st);
    if(st.act){ waiting=true; nextB.disabled=true; ACTS[st.act](st); }
    else if(sc===scenes.length-1&&pos===queue.length-1) finish();
    else nextB.disabled=false;
    backB.disabled=(sc===0&&pos===0);
  }
  function done(st,arg){
    act.innerHTML=""; waiting=false; nextB.disabled=false; Sound.chime();
    const extra=st.on?st.on(arg):[];
    queue.splice(pos+1,0,...extra);
    draw(); advance();
  }
  function finish(){
    nextB.disabled=true; act.innerHTML="";
    try{localStorage.setItem(KEY(N),"done");}catch(e){} if(window.__ggChanged) window.__ggChanged();
    btn("Play again","",()=>kandStory(N));
    btn("Back to Kands","ghost",()=>kandList());
    if(FAMon()&&K.talk&&!document.getElementById("talkCard")) cardHost.insertAdjacentHTML("beforeend",`<div class="talk" id="talkCard"><b>${T("Talk about it together")}</b><p>${bil(K.talk)}</p></div>`);
  }
  function btn(label,cls,fn){const b=document.createElement("button");b.type="button";b.className=cls||"opt";b.innerHTML=T(label);b.onclick=fn;act.appendChild(b);return b;}

  const ACTS={
    choice(st){ st.opts.forEach(([label,key])=>btn(label,"opt",()=>done(st,key))); },
    tap(st){ btn(st.label,"",function(){this.remove();S[st.flag]=true;draw();setTimeout(()=>done(st),1100);}); },
    tapcount(st){ S[st.key]=0; const b=btn(st.label(0),"",()=>{S[st.key]++;draw();if(S[st.key]>=st.n){b.remove();setTimeout(()=>done(st),900);}else b.innerHTML=T(st.label(S[st.key]));}); },
    breath(st){
      S.breaths=0;
      const b=document.createElement("button"); b.type="button"; b.className="hold"; b.innerHTML="<i></i><span>"+T("Hold and breathe in")+"</span>"; act.appendChild(b);
      const fill=b.querySelector("i"), lab=b.querySelector("span"); let t0=0,raf=0,full=false;
      const tick=()=>{const p=Math.min(1,(performance.now()-t0)/3000); fill.style.width=(p*100)+"%"; if(p>=1){full=true;lab.textContent=T("Now let go, breathe out");return;} raf=requestAnimationFrame(tick);};
      const down=e=>{e.preventDefault(); full=false; t0=performance.now(); lab.textContent=T("Breathing in…"); raf=requestAnimationFrame(tick);};
      const up=()=>{if(!t0) return; t0=0; cancelAnimationFrame(raf); fill.style.width="0";
        if(full){ S.breaths++; draw(); if(S.breaths>=3){ setTimeout(()=>done(st),700); return;} lab.textContent=T(`Good. Again (${S.breaths} of 3)`); }
        else lab.textContent=T(S.breaths?`Hold a little longer (${S.breaths} of 3)`:"Hold a little longer"); full=false; };
      b.addEventListener("pointerdown",down); b.addEventListener("pointerup",up); b.addEventListener("pointerleave",up); b.addEventListener("pointercancel",up);
      b.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat)down(e);}); b.addEventListener("keyup",e=>{if(e.key===" "||e.key==="Enter")up();});
    },
    write(st){
      const wrap=document.createElement("div"); wrap.className="field";
      wrap.innerHTML=`<input id="wIn" type="text" maxlength="90" placeholder="${esc(T(st.ph))}" aria-label="${T("Your answer")}"><button type="button" id="wGo">${T("Make my card")}</button>`;
      act.appendChild(wrap);
      const go=()=>{const v=$("wIn").value.trim(); if(!v){$("wIn").focus();return;}
        const html=st.card(esc(v)); Sound.card(); addCard({kand:N,ref:st.ref,html});
        cardHost.innerHTML=`<div class="blessing">${LG()==="en"?`<div class="v">${st.rom}</div>`:""}<div class="m">${html}</div><div class="f">${T(st.ref)}</div><div><button type="button" id="copyCard" class="opt">${T("Copy my card")}</button></div></div>`;
        $("copyCard").onclick=function(){const b=this;const txt=cardHost.querySelector(".m").innerText+"\n"+cardHost.querySelector(".f").innerText;
          try{navigator.clipboard.writeText(txt).then(()=>b.textContent=T("Copied"),()=>b.textContent=T("Select the text above to copy"));}catch(e){b.textContent=T("Select the text above to copy");}};
        done(st);};
      $("wGo").onclick=go; $("wIn").addEventListener("keydown",e=>{if(e.key==="Enter"){e.stopPropagation();go();}});
      setTimeout(()=>{try{$("wIn").focus({preventScroll:true});}catch(e){}},50);
    }
  };

  nextB.onclick=advance;
  backB.onclick=()=>{ if(pos<=0&&sc>0) startScene(sc-1); else startScene(sc); };
  stage.addEventListener("click",()=>{ if(!waiting) advance(); });
  if(window.__sk)document.removeEventListener("keydown",window.__sk);
  window.__sk=e=>{if(!document.getElementById("next"))return; if(e.target.tagName==="INPUT"||e.target.tagName==="BUTTON") return; if(e.key==="ArrowRight"||e.key===" "){e.preventDefault(); if(!waiting) advance();}};
  document.addEventListener("keydown",window.__sk);
  tts.onchange=()=>{ if(tts.checked) speak(say.innerHTML); else if(synth) try{synth.cancel();}catch(e){} };
  window.scrollTo(0,0);
  bindLang(()=>{if(synth)try{synth.cancel();}catch(e){} kandStory(N,sc);});
  startScene(Math.min(startAt||0,scenes.length-1));
}


/* ---------- Shri Ram Shalaka Prashnavali ("Ask Shri Ram") ----------
   The 15 x 15 grid printed at the start of the Gita Press Ramcharitmanas. Reading every 9th square
   from any square spells one of 9 chaupais. Grid checked: all 9 readings spell their chaupai exactly
   (two independent open-source copies agree; the cleaner one is used). */
const SHALAKA=["सु", "प्र", "उ", "बि", "हो", "मु", "ग", "ब", "सु", "नु", "बि", "घ", "धि", "इ", "द", "र", "रु", "फ", "सि", "सि", "रहिं", "बस", "हि", "मं", "ल", "न", "ल", "य", "न", "अं", "सुज", "सो", "ग", "सु", "कु", "म", "स", "ग", "त", "न", "इ", "ल", "धा", "बे", "नो", "त्य", "र", "न", "कु", "जो", "म", "रि", "र", "र", "अ", "की", "हो", "सं", "रा", "य", "पु", "सु", "थ", "सी", "जे", "इ", "ग", "म", "सं", "क", "रे", "हो", "स", "स", "नि", "त", "र", "त", "र", "स", "हुँ", "ह", "ब", "ब", "प", "चि", "स", "हिं", "स", "तु", "म", "का", "ा", "र", "र", "म", "मि", "मी", "म्हा", "ा", "जा", "हू", "हीं", "ा", "ा", "ता", "रा", "रे", "री", "हृ", "का", "फ", "खा", "जू", "ई", "र", "रा", "पू", "द", "ल", "नि", "को", "जो", "गो", "न", "मु", "जि", "यँ", "ने", "मनि", "क", "ज", "प", "स", "ल", "हि", "रा", "मि", "स", "रि", "ग", "द", "न्मु", "ख", "म", "खि", "जि", "म", "त", "जं", "सिं", "ख", "नु", "न", "को", "मि", "निज", "र्क", "ग", "धु", "ध", "सु", "का", "स", "र", "गु", "ब", "म", "अ", "रि", "नि", "म", "ल", "ा", "न", "ढ़", "ती", "न", "क", "भ", "ना", "पु", "व", "अ", "ा", "र", "ल", "ा", "ए", "तु", "र", "न", "नु", "वै", "थ", "सि", "हुँ", "सु", "म्ह", "रा", "र", "स", "स", "र", "त", "न", "ख", "ा", "ज", "ा", "र", "ा", "ा", "ला", "धी", "ा", "री", "ा", "हू", "हीं", "खा", "जू", "ई", "रा", "रे"];
const ANSWERS=[
 {kand:"Bal Kand",tone:"yes",dev:"सुनु सिय सत्य असीस हमारी। पूजिहि मन कामना तुम्हारी॥",rom:"Sunu Siya satya asees hamaari, poojihi man kaamana tumhaari.",
  mean:"Listen, Sita: my blessing is true. The wish of your heart will be fulfilled.",
  who:"Mother Gauri's blessing to Sita in the flower garden.",
  ans:"A favourable answer. Traditionally, this means your wish will be fulfilled. Go ahead with faith."},
 {kand:"Sundar Kand",tone:"yes",dev:"प्रबिसि नगर कीजे सब काजा। हृदयँ राखि कोसलपुर राजा॥",rom:"Prabisi nagar keeje sab kaaja, hridayan raakhi Kosalapur raaja.",
  mean:"Enter the city and do all your work, keeping the King of Kosal, Shri Ram, in your heart.",
  who:"Lankini's blessing to Hanuman as he enters Lanka.",
  ans:"A favourable answer. Traditionally, this means: begin your work, remembering Shri Ram, and it will go well."},
 {kand:"Bal Kand",tone:"no",dev:"उघरहिं अंत न होइ निबाहू। कालनेमि जिमि रावन राहू॥",rom:"Ugharahin ant na hoi nibaahu, Kaalanemi jimi Raavan Raahu.",
  mean:"In the end, deception is always uncovered and cannot last, like Kalanemi, Ravana and Rahu.",
  who:"Tulsidas, on how falsehood never lasts.",
  ans:"Not a favourable answer for now. Traditionally, this means the work may not succeed. Pause, think again, and make sure everything about it is honest."},
 {kand:"Bal Kand",tone:"care",dev:"बिधि बस सुजन कुसंगत परहीं। फनि मनि सम निज गुन अनुसरहीं॥",rom:"Bidhi bas sujan kusangat parahin, phani mani sam nij gun anusarahin.",
  mean:"By fate, good people sometimes fall into bad company. But like the jewel on a cobra's head, they keep their own goodness.",
  who:"Tulsidas, on good people in difficult company.",
  ans:"A call for care. Traditionally, this means: watch the people and influences around this matter. Stay true to yourself, and the outcome is uncertain."},
 {kand:"Bal Kand",tone:"wait",dev:"होइहि सोइ जो राम रचि राखा। को करि तर्क बढ़ावै साखा॥",rom:"Hoihi soi jo Ram rachi raakha, ko kari tark badhaavai saakha.",
  mean:"Whatever Ram has planned will happen. Why keep growing the branches of argument?",
  who:"Lord Shiva's words, when Sati doubted Ram.",
  ans:"An uncertain answer. Traditionally, this means: do your best, then leave the result in God's hands, and stop going round in circles about it."},
 {kand:"Bal Kand",tone:"yes",dev:"मुद मंगलमय संत समाजू। जो जग जंगम तीरथराजू॥",rom:"Mud mangalamay sant samaaju, jo jag jangam teerath-raaju.",
  mean:"The company of good and holy people is full of joy and blessings. It is like the king of pilgrimages, moving through the world.",
  who:"Tulsidas, praising the company of saints.",
  ans:"A favourable answer. Traditionally, this means the work will succeed. Good company and good advice will help you."},
 {kand:"Sundar Kand",tone:"yes",dev:"गरल सुधा रिपु करहिं मिताई। गोपद सिंधु अनल सितलाई॥",rom:"Garal sudha ripu karahin mitaai, gopad sindhu anal sitalaai.",
  mean:"For the one Shri Ram looks on with grace, poison becomes nectar, enemies become friends, the ocean becomes as small as a cow's hoofprint, and fire turns cool.",
  who:"Lankini's words to Hanuman as he enters Lanka.",
  ans:"A very favourable answer. Traditionally, this means even the obstacles will become easy. Go ahead with Shri Ram in your heart."},
 {kand:"Lanka Kand",tone:"no",dev:"बरुन कुबेर सुरेस समीरा। रन सन्मुख धरि काहुँ न धीरा॥",rom:"Barun Kuber Sures sameera, ran sanmukh dhari kaahun na dheera.",
  mean:"Varun, Kuber, Indra and the wind god: none of them could stand firm when facing him in battle.",
  who:"A line about a warrior whom even the gods could not face.",
  ans:"Not a favourable answer for now. Traditionally, this means success is doubtful at the moment. It may be wiser to wait, or to find another way."},
 {kand:"Bal Kand",tone:"yes",dev:"सुफल मनोरथ होहुँ तुम्हारे। रामु लखनु सुनि भए सुखारे॥",rom:"Suphal manorath hohun tumhaare, Raamu Lakhanu suni bhae sukhaare.",
  mean:"\"May all your wishes bear fruit.\" Hearing this blessing, Ram and Lakshman were filled with joy.",
  who:"The sage Vishwamitra's blessing.",
  ans:"A very favourable answer. Traditionally, this means your wish will be fulfilled."}
];
const TONE={yes:["Favourable","#2f8a6a"],no:["Not now","#b03a2e"],care:["Be careful","#b7791f"],wait:["Leave it to God","#7a4fb0"]};

function shalaka(){
  init(); stopVoice();
  app.innerHTML=`<div class="controls"><button class="ghost" id="toKands" type="button">${T("‹ Ramayan")}</button><span class="spacer"></span>${langBar()}</div>
   <h1>${T("Ask Shri Ram")}</h1>
   <p class="lead">${T("The Shri Ram Shalaka Prashnavali, from the Ramcharitmanas. For generations, families have used this grid to ask Shri Ram for guidance.")}</p>
   <ol class="shsteps"><li>${T("Sit quietly and remember Shri Ram.")}</li><li>${T("Think of one clear question. You can type it below if you like. It isn't saved anywhere.")}</li><li>${T("Close your eyes, say \"Jai Shri Ram\", and touch any square.")}</li></ol>
   <div class="field"><input id="shQ" type="text" maxlength="120" placeholder="${esc(T("My question (optional)"))}" aria-label="${T("My question (optional)")}"></div>
   <div class="shgrid" id="shGrid" role="grid" aria-label="${T("Ram Shalaka grid")}">${SHALAKA.map((c,i)=>`<button type="button" class="shc" data-i="${i}" aria-label="${T("Square")} ${i+1}">${SCR(c)}</button>`).join("")}</div>
   <div id="shOut" aria-live="polite"></div>
   <p class="tiny">${T("This is a devotional tradition for reflection and comfort. For decisions about health, money or the law, please also take proper advice. Tradition says to ask one question a day, with a calm heart.")}</p>
   ${HOME_HELP_()}`;
  bindLang(shalaka);
  document.getElementById("toKands").onclick=()=>kandList();
  const cells=[...app.querySelectorAll(".shc")], out=document.getElementById("shOut");
  let busy=false;
  cells.forEach(b=>b.onclick=()=>{
    if(busy) return;
    const q=document.getElementById("shQ").value||"";
    if(window.GG.CRISIS&&window.GG.CRISIS.test(q)){
      out.innerHTML=`<div class="help crisis"><strong>${T("It sounds like you are going through something very painful. You don't have to face this alone.")}</strong><br>${T("Please talk to someone now. In the UK, call Samaritans free on <strong>116 123</strong>, any time. In India, call Tele-MANAS on <strong>14416</strong>. If you are in danger, call 999 (UK) or 112 (India).")}</div>`;
      out.scrollIntoView({behavior:"smooth",block:"center"}); return;
    }
    busy=true; cells.forEach(c=>c.classList.remove("hit","start")); out.innerHTML="";
    const start=+b.dataset.i, r=start%9, A=ANSWERS[r];
    const path=[]; for(let k=0;k<25;k++) path.push((start+9*k)%225);
    b.classList.add("start"); Sound.chime();
    path.forEach((idx,k)=>setTimeout(()=>{cells[idx].classList.add("hit"); if(k===24){busy=false; show(A,q);}},120*k));
  });
  function show(A,q){
    const tone=TONE[A.tone];
    out.innerHTML=`<div class="answer shans">
      ${q?`<blockquote class="said"><span>${T("Your question:")}</span> ${esc(q)}</blockquote>`:""}
      <p class="tiny ramtag">${T("Shri Ram's answer")}</p>
      <span class="verse"><span class="ref">${T("Ramcharitmanas · "+A.kand)}</span><span class="dev" lang="awa">${SCR(A.dev)}</span>${LG()==="en"?`<span class="rom">${A.rom}</span>`:""}<span class="mean">${T(A.mean)}</span></span>
      <p class="tiny">${T(A.who)}</p>
      <p><span class="shtone" style="background:${tone[1]}">${T(tone[0])}</span></p>
      <p>${T(A.ans)}</p>
      <div class="act"><button type="button" id="shSave" class="opt">${T("Save to my diary")}</button><button type="button" id="shAgain" class="ghost">${T("Clear the grid")}</button></div>
    </div>`;
    bilVerses(out);
    document.getElementById("shSave").onclick=function(){addCard({ref:"Ramcharitmanas · "+A.kand,html:`${A.dev}<br><strong>${T(A.ans)}</strong>`});Sound.card();this.textContent=T("Saved");this.disabled=true;};
    document.getElementById("shAgain").onclick=()=>{cells.forEach(c=>c.classList.remove("hit","start"));out.innerHTML="";window.scrollTo({top:0,behavior:"smooth"});};
    out.scrollIntoView({behavior:"smooth",block:"start"});
  }
  window.scrollTo(0,0);
}

/* ---------- used by the home page ---------- */
window.Ramayan={
  open:kandList,
  play:(n,at)=>kandStory(n,at),
  ask:()=>shalaka(),
  next:()=>READY().find(n=>!kandDone(n))||null,
  done:kandsDone,
  total:KANDLIST.length,
  ready:()=>READY().length
};
})();
