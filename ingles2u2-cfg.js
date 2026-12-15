/* Inglés 2º Unit 2 (Clothes): teoría, fichas y portada */
(function(){
const bn=CEVA.banner("ingles2u2");
if(bn){ const h=document.querySelector(".hero"); if(h){ h.innerHTML=`<img src="${bn}" alt="" style="display:block;width:100%">`; h.style.background="none"; } }

const say=w=>`<button class="ex-say" data-say="${w}">🔊 ${w}</button>`;
const card=(w,pic)=>`<div class="w">${pic}${say(w)}</div>`;
const emo=e=>`<span class="em">${e}</span>`;
const ln=(w=130)=>`<span class="ln" style="min-width:${w}px"></span>`;
const pp=h=>`<span class="pic">${h}</span>`;
const fp=o=>`<span class="pic" style="width:110px;height:168px">${figure(o)}</span>`;

const THEORY=[
 {id:"clothes",icon:"👕",title:"Clothes · La ropa",html:`
  <p>Toca cada palabra para escuchar cómo se dice.</p>
  <div class="ex-words">${CLOTHES.map(o=>card(o,svg(o))).join("")}</div>
  <p><b>trousers</b> = pantalones · <b>jacket</b> = chaqueta · <b>shirt</b> = camisa · <b>shorts</b> = pantalones cortos · <b>shoes</b> = zapatos · <b>scarf</b> = bufanda · <b>gloves</b> = guantes · <b>socks</b> = calcetines</p>
  <div class="ex-tip">Con una sola cosa decimos <b>a</b>: a jacket, a shirt, a scarf. Con trousers, shorts, shoes, gloves y socks NO ponemos a (son dos piernas, dos pies, dos manos).</div>`},
 {id:"wearing",icon:"🧍",title:"I’m wearing / I’m not wearing",html:`
  <p><b>I’m wearing</b> = llevo puesto. <b>I’m not wearing</b> = no llevo puesto.</p>
  <div class="ex-ex">${say("I’m wearing trousers.")} → Llevo pantalones.</div>
  <div class="ex-ex">${say("I’m not wearing a shirt.")} → No llevo camisa.</div>
  <div class="ex-ex">${say("I’m wearing a scarf. I’m not wearing gloves.")}</div>
  <p>Para hablar de otra persona: chica → ${say("She’s wearing a dress.")} · chico → ${say("He’s wearing a jacket.")}</p>
  <div class="ex-tip">I’m = I am. She’s = She is. He’s = He is.</div>`},
 {id:"feel",icon:"🥶",title:"How do you feel? · Emociones",html:`
  <div class="ex-words">${Object.entries(FEEL).map(([w,[e]])=>card(w,emo(e))).join("")}</div>
  <p>${say("I’m cold.")} = Tengo frío → me pongo ${say("a scarf")} ${say("gloves")} ${say("a jacket")}</p>
  <p>${say("I’m hot.")} = Tengo calor → me pongo ${say("shorts")}</p>
  <p><b>hungry</b> = con hambre · <b>thirsty</b> = con sed · <b>angry</b> = enfadado/a · <b>happy</b> = contento/a</p>`},
 {id:"scotland",icon:"🏴",title:"Clothes in Scotland · Ropa de Escocia",html:`
  <div class="ex-words">${SCOT.map(o=>card(o,svg(o))).join("")}</div>
  <p><b>kilt</b> = falda escocesa (la llevan chicos y chicas) · <b>blouse</b> = blusa · <b>tie</b> = corbata · <b>waistcoat</b> = chaleco</p>
  <div class="ex-ex">${say("I’m not wearing a blouse. I’m wearing a shirt.")}</div>`},
 {id:"story",icon:"👴",title:"Clever Grandad · El cuento",html:`
  <div class="ex-words">${["dress","skirt","cap","badges"].map(o=>card(o,svg(o,"#6C9BE0"))).join("")}</div>
  <ol><li>El vestido de Martha está viejo. Grandad le cose un <b>dress</b> nuevo.</li>
  <li>Se mancha comiendo → Grandad hace una <b>skirt</b> (falda).</li>
  <li>El perro se lleva la falda → Grandad hace una <b>cap</b> (gorra).</li>
  <li>Llega el invierno y Martha ha crecido: la gorra es <b>small</b> → Grandad hace <b>badges</b> (chapas).</li></ol>
  <div class="ex-ex">${say("Look at Martha. She’s wearing a skirt.")}</div>
  <div class="ex-ex">${say("Thank you, Grandad! You’re clever!")}</div>
  <div class="ex-tip">El cuento enseña a reutilizar la ropa vieja. ¿Qué podrías hacer tú con ropa vieja?</div>`},
 {id:"sound",icon:"🔤",title:"Pronunciation · sh y s",html:`
  <p><b>sh</b> suena como cuando pides silencio: “shhh”. ${say("shirt")} ${say("shorts")} ${say("shoes")}</p>
  <p><b>s</b> suena como una serpiente: “sss”. ${say("socks")} ${say("scarf")}</p>
  <div class="ex-tip">shirt / socks: pon el dedo en los labios para la sh.</div>`}
];

const VOCS=[...CLOTHES,...SCOT,"dress","skirt","cap"].map(o=>[o,pp(svg(o))]);
const scr=w=>{ let s; do{ s=shuffle(w.split("")).join(""); }while(s===w&&w.length>2); return s; };
const SHEETS=[
 {id:"vocab",title:"Vocabulary",instr:"Look and write. Mira el dibujo y escribe la palabra en inglés.",
  make(){ const [w,p]=rnd(VOCS); return {key:w,q:`${p}${ln()}`,a:w}; }},
 {id:"spell",title:"Spelling",instr:"Order the letters. Ordena las letras y escribe la palabra.",
  make(){ const w=rnd([...CLOTHES,...SCOT,"dress","skirt"]); return {key:w,q:`<b style="letter-spacing:3px">${scr(w)}</b> → ${ln()}`,a:w}; }},
 {id:"wearing",title:"I’m wearing / I’m not wearing",instr:"Look and write wearing or not wearing. Mira el dibujo y completa.",
  make(){ const o=outfit(Math.random()<.5), t=rnd(askable(o)), yes=wears(o,t);
    return {key:o.name+t+yes,q:`${fp(o)} <b>${o.name}:</b> I’m ${ln(120)} ${art(t)}.`,a:`I’m ${yes?"wearing":"not wearing"} ${art(t)}.`}; }},
 {id:"article",title:"a o nada",instr:"Write a or – . Escribe a si es una sola cosa; si no, una raya.",
  make(){ const w=rnd(CLOTHES.concat(SCOT)); return {key:w,q:`${pp(svg(w))} I’m wearing ${ln(40)} ${w}.`,a:`I’m wearing ${art(w)}.`}; }},
 {id:"feel",title:"Hot or cold?",instr:"Write hot or cold. ¿Tiene calor o frío?",
  make(){ const t=rnd(["scarf","gloves","jacket","shorts"]); const h=t==="shorts"; return {key:t,q:`${pp(svg(t))} I’m wearing ${art(t)}. I’m ${ln(80)}.`,a:`I’m ${h?"hot":"cold"}.`}; }},
 {id:"sound",title:"sh or s?",instr:"Write sh or s. Completa con sh o s.",
  make(){ const w=rnd(["shirt","shorts","shoes","socks","scarf","skirt"]); const h=w.startsWith("sh")?"sh":"s";
    return {key:w,q:`${pp(svg(w))} ${ln(40)}${w.slice(h.length)}`,a:w}; }},
 {id:"story",title:"Clever Grandad",instr:"Look at Martha. She’s wearing… Escribe qué lleva Martha en cada parte del cuento.",
  make(){ const o=["dress","skirt","cap","badges"], i=Math.floor(Math.random()*4), w=o[i];
    return {key:w,q:`<b>${i+1}.</b> ${pp(svg(w,"#6C9BE0"))} She’s wearing ${ln(120)}.`,a:`She’s wearing ${art(w)}.`}; }}
];

Extras.init({subject:"Inglés",lang:"en-GB",
  theme:{bg:"#FFF3F8",card:"#FFFFFF",ink:"#17324D",line:"#17324D",accent:"#8E4FD1",soft:"#F1E6FF",rad:"16px"},
  theory:THEORY, sheets:SHEETS});
renderMenu();
})();
