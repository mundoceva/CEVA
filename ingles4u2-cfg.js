/* Inglés · Unit 2 My day: teoría (con audio) y fichas */
(function(){
const bn=CEVA.banner("ingles4u2");
if(bn){ const h=document.querySelector(".hero"); if(h){ h.innerHTML=`<img src="${bn}" alt="" style="display:block;width:100%">`; h.style.background="none"; } }

const say=w=>`<button class="ex-say" data-say="${w.replace(/’/g,"'")}">🔊 ${w}</button>`;
const card=(w,pic)=>`<div class="w">${pic}${say(w)}</div>`;
const emo=e=>`<span class="em">${e}</span>`;
const ln=(w=130)=>`<span class="ln" style="min-width:${w}px"></span>`;
const clk=(h,m)=>`<span style="display:inline-block;width:70px;vertical-align:middle">${clock(h,m,true).replace('class="clock sm"','style="width:70px;height:70px"')}</span>`;

const THEORY=[
 {id:"routine",icon:"🥣",title:"My day · Mi rutina",html:`
  <p>Toca cada actividad para escuchar cómo se dice.</p>
  <div class="ex-words">${ROUTINE.map(p=>card(p,emo(RT[p][0]))).join("")}</div>
  <p>${ROUTINE.map(w=>`<b>${w}</b> = ${RT[w][1]}`).join(" · ")}</p>
  <div class="ex-tip">Pronunciation: el sonido corto <b>/ʌ/</b> de ${say("lunch")} — también en ${say("brush")}, ${say("up")}, ${say("Mum")}, ${say("Sunday")}.</div>`},
 {id:"first",icon:"1️⃣",title:"First, then, after that",html:`
  <p>Para contar tu día <b>en orden</b>:</p>
  <ul>
   <li>${say("First")} = primero</li>
   <li>${say("Then")} = luego / después</li>
   <li>${say("After that")} = después de eso</li>
  </ul>
  <div class="ex-ex">${say("First, I get up.")} ${say("Then, I put on my clothes.")} ${say("After that, I have breakfast.")}</div>
  <div class="ex-tip">Canción <i>Day by day</i>: ${say("I go back home, watch TV, and then I do my homework before I go to bed.")} <b>before</b> = antes de.</div>`},
 {id:"clock",icon:"🕒",title:"What time is it? · La hora",html:`
  <ul>
   <li>${clk(8,0)} 8:00 = ${say("eight o’clock")} → en punto</li>
   <li>${clk(8,15)} 8:15 = ${say("quarter past eight")} → y cuarto</li>
   <li>${clk(8,30)} 8:30 = ${say("half past eight")} → y media</li>
   <li>${clk(8,45)} 8:45 = ${say("quarter to nine")} → menos cuarto</li>
  </ul>
  <div class="ex-tip">¡Ojo! Con <b>quarter to</b> decimos la hora <b>siguiente</b>: 8:45 = quarter to <b>nine</b>. La aguja <b>larga</b> marca los minutos y la <b>corta</b> la hora.</div>`},
 {id:"whattime",icon:"⏰",title:"What time do you…?",html:`
  <p>Pregunta: ${say("What time do you get up?")} = ¿A qué hora te levantas?</p>
  <p>Respuesta: I + actividad + <b>at</b> + hora.</p>
  <div class="ex-ex">${say("I get up at seven o’clock.")}</div>
  <div class="ex-ex">${say("I go to school at quarter past eight.")}</div>
  <div class="ex-ex">${say("I have lunch at half past one.")}</div>
  <div class="ex-ex">${say("I go to bed at quarter to ten.")}</div>
  <div class="ex-tip">Delante de la hora siempre va <b>at</b>: at seven o’clock.</div>`},
 {id:"chores",icon:"🧹",title:"Help at home · Tareas",html:`
  <p>Palabras del cuento <i>Back in time for breakfast</i>.</p>
  <div class="ex-words">${CHORES.map(w=>card(w,emo(CH[w][0]))).join("")}</div>
  <p>${CHORES.map(w=>`<b>${w}</b> = ${CH[w][1]}`).join(" · ")}</p>
  <p>Repaso: ${say("alarm clock")} ⏰ despertador · ${say("cape")} 🧣 capa · ${say("llama")} 🦙 llama · ${say("tablet")} 📱 tableta</p>`},
 {id:"when",icon:"🌙",title:"When do you…? · Do you…?",html:`
  <p>Pregunta: ${say("When do you tidy up?")} → ${say("I tidy up in the afternoon.")}</p>
  <ul>
   <li><b>in</b>: ${say("in the morning")} 🌅 · ${say("in the afternoon")} ☀️ · ${say("in the evening")} 🌇</li>
   <li><b>at</b>: ${say("at night")} 🌙 · ${say("at the weekend")} 🎉</li>
   <li><b>on</b> + día: ${say("on Saturday")} 📅</li>
  </ul>
  <p>Preguntas de sí o no con <b>Do you…?</b></p>
  <div class="ex-ex">${say("Do you go online at the weekend?")} → ${say("No, I don’t.")}</div>
  <div class="ex-ex">${say("Do you cook dinner in the evening?")} → ${say("Yes, I do.")}</div>
  <div class="ex-tip">Contesta con <b>do / don’t</b>, nunca “Yes, I am”.</div>`},
 {id:"feel",icon:"😊",title:"Feelings · Sentimientos",html:`
  <p>¿Cómo se siente Sofia en el cuento?</p>
  <div class="ex-words">${Object.entries(FEEL).map(([w,[e]])=>card(w,emo(e))).join("")}</div>
  <p>${Object.entries(FEEL).map(([w,[,es]])=>`<b>${w}</b> = ${es}`).join(" · ")}</p>
  <div class="ex-ex">${say("She’s tired.")} · ${say("I’m happy.")}</div>`}
];

const scr=w=>{ let s; do{ s=shuffle(w.split("")).join(""); }while(s===w&&w.length>2); return s; };
const SHEETS=[
 {id:"vocab",title:"My day",instr:"Look and write the activity. Mira el dibujo y escribe la actividad en inglés.",
  make(){ const p=rnd(ACTS); return {key:p,q:`${emo(ALL[p][0])} I ${ln(180)}`,a:`I ${p}`}; }},
 {id:"spell",title:"Spelling",instr:"Order the letters. Ordena las letras y escribe la palabra.",
  make(){ const w=rnd(SPELL); return {key:w,q:`${emo(SP_E[w])} <b style="letter-spacing:3px">${scr(w)}</b> → ${ln()}`,a:w}; }},
 {id:"clock",title:"What time is it?",instr:"Look at the clock and write the time. Escribe la hora en inglés.",
  make(){ const h=1+Math.floor(Math.random()*12), m=rnd([0,15,30,45]); return {key:""+h+m,q:`${clk(h,m)} It’s ${ln(200)}`,a:`It’s ${tw(h,m)}.`}; }},
 {id:"whattime",title:"What time do you…?",instr:"Look and write the sentence with at. Escribe la frase.",
  make(){ const act=rnd(WT), [h,m]=rnd(AT[act]); return {key:act+h+m,q:`${emo(ALL[act][0])} <b>${dg(h,m)}</b> → I ${act} at ${ln(170)}`,a:`I ${act} at ${tw(h,m)}.`}; }},
 {id:"order",title:"First, then, after that",instr:"Look at the pictures 1, 2, 3 and write First, Then or After that.",
  make(){ const ti=pick([...TIERS.keys()],3).sort((a,b)=>a-b), acts=ti.map(i=>rnd(TIERS[i]));
    return {key:acts.join(),q:acts.map((a,i)=>`<b>${i+1}</b> ${emo(ALL[a][0])} ${ln(80)}, I ${a}.`).join("<br>"),a:SEQ.map((s,i)=>`${s}, I ${acts[i]}.`).join(" ")}; }},
 {id:"when",title:"In, at, on",instr:"Complete with in, at or on. Completa.",
  make(){ const act=rnd(WHEN_ACTS), [p,w]=rnd(PREP); return {key:act+p+w,q:`${emo(ALL[act][0])} I ${act} ${ln(60)} ${w}.`,a:`${p} ${w}`}; }},
 {id:"doyou",title:"Do you…?",instr:"Look at ✔ / ✘ and answer: Yes, I do. / No, I don’t.",
  make(){ const act=rnd(WHEN_ACTS), [p,w]=rnd(PREP), yes=Math.random()<.5;
    return {key:act+p+w+yes,q:`Do you ${act} ${p} ${w}? <b style="color:${yes?"#2E9E5B":"#C62839"}">${yes?"✔":"✘"}</b> ${ln(140)}`,a:yes?"Yes, I do.":"No, I don’t."}; }}
];

Extras.init({subject:"Inglés · Unit 2 My day",lang:"en-GB",
  theme:{bg:"#FFF8EE",card:"#FFFFFF",ink:"#2D2A4A",line:"#2D2A4A",accent:"#C8550A",soft:"#FFF1DC",rad:"16px"},
  theory:THEORY, sheets:SHEETS});
renderMenu();
})();
