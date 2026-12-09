/* Science 4º · Unit 2 Relief and landforms: teoría (con audio) y fichas */
(function(){
const bn=CEVA.banner("ciencias4u2");
if(bn){ const h=document.querySelector(".hero"); if(h){ h.innerHTML=`<img src="${bn}" alt="" style="display:block;width:100%">`; h.style.background="none"; } }

const say=w=>`<button class="ex-say" data-say="${w}">🔊 ${w}</button>`;
const P=e=>DRAW[e]?`<span class="pic" style="width:64px;height:64px;display:inline-block">${svg(e)}</span>`:`<span class="em">${e}</span>`;
const card=(w,e)=>`<div class="w">${P(e)}${say(w)}</div>`;
const ln=(w=130)=>`<span class="ln" style="min-width:${w}px"></span>`;
const pp=e=>DRAW[e]?`<span class="pic" style="width:56px;height:56px;display:inline-block;vertical-align:middle">${svg(e)}</span>`:`<span class="em">${e}</span>`;
const keyTable=`<table style="border-collapse:collapse;margin:6px 0">${KEYB.map(b=>`<tr><td style="padding:3px 8px">${sw(b)}</td><td style="padding:3px 8px;font-weight:800">${bandTxt(b)}</td><td style="padding:3px 8px">${b.n}</td></tr>`).join("")}</table>`;

const THEORY=[
 {id:"relief",icon:"🗺️",title:"Relief maps · Mapas de relieve",html:`
  <p>${say("A relief map uses different colours to show high and low land.")}</p>
  <p>Un <b>mapa de relieve</b> usa colores para enseñar dónde la tierra es alta y dónde es baja.</p>
  <ul>
   <li>🟩 <b>Low land is green.</b> La tierra baja es verde.</li>
   <li>🟫 <b>Very high land is usually brown.</b> La tierra muy alta suele ser marrón.</li>
   <li>〰️ <b>Rivers are blue lines.</b> Los ríos son líneas azules.</li>
   <li>🟦 <b>The ocean is blue.</b> El océano es azul.</li>
  </ul>
  <h3>The key · La leyenda</h3>
  <p>${say("The key shows the height of the land for each colour.")}</p>
  ${keyTable}
  <div class="ex-tip">La altura se mide en <b>metres above sea level</b>: metros por encima del nivel del mar. El mar está a 0 m.</div>`},
 {id:"read",icon:"🔢",title:"Read the key · Cómo se lee",html:`
  <p>Leemos la leyenda así: <b>between</b> + número + <b>and</b> + número + <b>metres above sea level</b>.</p>
  ${KEYB.map(b=>`<div class="ex-ex">${sw(b)} <b>${bandTxt(b)}</b> = ${say(bandWords(b))}</div>`).join("")}
  <h3>Números grandes</h3>
  <p>${say("one hundred")} 100 · ${say("two hundred")} 200 · ${say("five hundred")} 500 · ${say("one thousand")} 1000 · ${say("two thousand")} 2000</p>
  <div class="ex-tip">Ojo: <b>hundred</b> y <b>thousand</b> no llevan “s”: five hundred, two thousand.</div>`},
 {id:"contour",icon:"🧭",title:"Contour lines · Curvas de nivel",html:`
  <p>${say("Some maps use contour lines.")} ${say("The contour lines show how high the land is.")}</p>
  <p>${say("Maps that use contour lines are called topographic maps.")} (mapas topográficos)</p>
  <div style="max-width:360px">${contourSVG([{r:4,t:Math.PI*1.3,l:"A"},{r:2,t:Math.PI*.6,l:"B"},{r:0,t:Math.PI*1.05,l:"C"}])}</div>
  <ul>
   <li>Las curvas de nivel son <b>círculos</b> (más o menos redondos).</li>
   <li>${say("The area between two contour lines is a similar height.")}</li>
   <li>${say("The smallest circle is the highest.")} El círculo más pequeño es la cima.</li>
  </ul>
  <div class="ex-ex">${say("A is four hundred metres above sea level.")}<br>B = 200 m · C = 0 m (la orilla del mar)</div>
  <div class="ex-tip">Truco: líneas muy <b>juntas</b> = cuesta empinada (<b>steep</b>). Líneas <b>separadas</b> = cuesta suave (<b>gentle</b>).</div>`},
 {id:"shapes",icon:"🏔️",title:"From the map to the landform",html:`
  <p>Si miras desde arriba una montaña, ves círculos. Cada grupo de círculos es <b>una cima</b>.</p>
  ${[1,2,3].map(n=>`<div class="ex-ex" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="width:180px;display:inline-block">${peaksSVG(n,false)}</span> ➜ <span style="width:110px;display:inline-block">${profileSVG(n)}</span> ${say(NPK[n])}</div>`).join("")}`},
 {id:"land1",icon:"⛰️",title:"Landforms (1) · Paisajes de tierra",html:`
  <p>${say("Landforms")} son las formas que tiene la superficie de la Tierra.</p>
  ${["plain","plateau","mountain","hill","valley","canyon"].map(t=>`<div class="ex-ex" style="display:flex;gap:10px;align-items:center">${P(t)}<span>${say(t)} (${LAND_F[t][0]})<br><i>${LAND_F[t][1][0].toUpperCase()+LAND_F[t][1].slice(1)}.</i></span></div>`).join("")}
  <div class="ex-tip">Plain y plateau son llanas. La <b>plain</b> es baja; el <b>plateau</b> es alto. El hill es más bajo y redondito que la mountain.</div>`},
 {id:"land2",icon:"🏝️",title:"Landforms (2) · Tierra y agua",html:`
  ${["island","peninsula","isthmus","delta"].map(t=>`<div class="ex-ex" style="display:flex;gap:10px;align-items:center">${P(t)}<span>${say(t)} (${LAND_F[t][0]})<br><i>${LAND_F[t][1][0].toUpperCase()+LAND_F[t][1].slice(1)}.</i></span></div>`).join("")}
  <div class="ex-tip">Island = agua <b>por todos lados</b>. Peninsula = agua <b>casi</b> por todos lados (está unida a tierra por un lado).</div>`},
 {id:"spain",icon:"🇪🇸",title:"Spain · Ejemplos en España",html:`
  <ul>${SPAIN.map(([q,a,e])=>`<li><b>${q.replace("…"," "+a)}</b> ${e}</li>`).join("")}</ul>
  <p>El pico más alto de España es el <b>Teide</b> (Tenerife): ${say("three thousand seven hundred and fifteen metres")} 3715 m. En el mapa de relieve sería <b>brown</b>.</p>
  <div class="ex-tip">At home: busca en Internet un mapa de relieve de tu provincia. ¿Qué colores ves? ¿Hay mucha tierra verde o marrón?</div>`}
];

const scr=w=>{ let s; do{ s=shuffle(w.split("")).join(""); }while(s===w&&w.length>2); return s; };
const SHEETS=[
 {id:"name",title:"Name the landform",instr:"Write the name of the landform. Escribe el nombre del paisaje.",
  make(){ const t=rnd(LANDS); return {key:t,q:`${pp(t)} ${ln()}`,a:t}; }},
 {id:"def",title:"What is it?",instr:"Read and write the landform. Lee y escribe qué es.",
  make(){ const t=rnd(LANDS); return {key:t,q:`${LAND_F[t][1][0].toUpperCase()+LAND_F[t][1].slice(1)}: ${ln()}`,a:t}; }},
 {id:"words",title:"Read the key",instr:"Write the heights in words. Escribe la altura con letras.",
  make(){ const [a,b]=rnd(RANGES); return {key:a+"-"+b,q:`<b>${a} – ${b} m</b> = ${ln(320)}`,a:rangeWords(a,b)}; }},
 {id:"order",title:"Put the words in order",instr:"Put the words in the correct order. Ordena las palabras.",
  make(){ const [a,b]=rnd(RANGES), w=rangeWords(a,b); return {key:"o"+a+b,q:`<b>${a} – ${b} m</b>: ${shuffle(w.split(" ")).join(" / ")}<br>${ln(320)}`,a:w}; }},
 {id:"colour",title:"Relief map colours",instr:"Write the colour of the key. Escribe el color.",
  make(){ const b=rnd(KEYB); return {key:b.n,q:`${bandTxt(b)}: ${ln(110)}`,a:b.n}; }},
 {id:"contour",title:"Contour lines",instr:"How high is the land at points A, B and C? ¿A qué altura están?",
  make(){ const pts=randPts(3); return {key:pts.map(p=>p.r+""+p.t).join(),q:`<span style="display:inline-block;width:240px;vertical-align:middle">${contourSVG(pts)}</span><br>A: ${ln(60)} m · B: ${ln(60)} m · C: ${ln(60)} m`,a:pts.map(p=>`${p.l} = ${HEIGHTS[p.r]} m`).join(" · ")}; }},
 {id:"tf",title:"True or false?",instr:"Write true or false. Correct the false sentences. Corrige las falsas.",
  make(){ const [s,v,fix]=rnd(TF); return {key:s,q:`${s} ${ln(70)}`,a:v?"true":`false → ${fix}`}; }},
 {id:"spell",title:"Spelling",instr:"Order the letters. Ordena las letras y escribe la palabra.",
  make(){ const w=rnd([...SPELL,"mountain","peninsula","isthmus","contour","relief"]); return {key:w,q:`<b style="letter-spacing:3px">${scr(w)}</b> → ${ln()}`,a:w}; }}
];

Extras.init({subject:"Science · Unit 2 Relief and landforms",lang:"en-GB",
  theme:{bg:"#EEF7E6",card:"#FFFFFF",ink:"#1F3320",line:"#1F3320",accent:"#B85C1E",soft:"#DCEFCB",rad:"16px"},
  theory:THEORY, sheets:SHEETS});
renderMenu();
})();
