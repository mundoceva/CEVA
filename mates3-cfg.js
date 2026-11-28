/* Mates 4º · Tema 3 Multiplica y figuras: teoría y fichas */
(function(){
const ln=(w=110)=>`<span class="ln" style="min-width:${w}px"></span>`;
const fig=(svg,w=150,h=105)=>`<span style="display:inline-block;width:${w}px;height:${h}px;vertical-align:middle">${svg}</span>`;
/* operación en vertical como en el cuaderno */
function vert(a,b){
  const u=b%10, d=Math.floor(b/10), W=6, line="─".repeat(W);
  const rows=[String(a).padStart(W),("×"+String(b).padStart(W-1)),line,String(a*u).padStart(W),(String(a*d)+" ").padStart(W),line,String(a*b).padStart(W)];
  return `<div class="ex-ex" style="display:inline-block;font-family:'Press Start 2P',monospace;font-size:.85rem;line-height:1.9;white-space:pre">${rows.join("\n")}</div>`;
}

const THEORY=[
 {id:"ceros",icon:"0️⃣",title:"Multiplicar por 10, 100, 1.000… y por 20, 300…",html:`
  <h3>Por 10, 100 y 1.000</h3>
  <p>Se añaden al final tantos ceros como tenga: <b>uno</b> por 10, <b>dos</b> por 100, <b>tres</b> por 1.000.</p>
  <div class="ex-ex">123 × 100 = <b>12.300</b> · 45 × 1.000 = <b>45.000</b> · 360 × 10 = <b>3.600</b></div>
  <h3>Por 20, 300, 40…</h3>
  <p>Multiplica <b>sin los ceros</b> y luego <b>pon los ceros al final</b>.</p>
  <div class="ex-ex">78 × 200 → 78 × 2 = 156 → <b>15.600</b><br>142 × 40 → 142 × 4 = 568 → <b>5.680</b><br>234 × 500 → 234 × 5 = 1.170 → <b>117.000</b></div>
  <div class="ex-tip">¡Ojo! Multiplica <b>todas</b> las cifras: 721 × 300 → 721 × 3 = 2.163 → <b>216.300</b> (no 216.000).</div>`},
 {id:"vertical",icon:"✖️",title:"Multiplicar por dos cifras",html:`
  <ol><li>Coloca los números bien alineados: unidades debajo de unidades.</li>
  <li>Multiplica por las <b>unidades</b> de abajo.</li>
  <li>Multiplica por las <b>decenas</b> de abajo: esa fila empieza <b>un hueco a la izquierda</b>.</li>
  <li><b>Suma</b> las dos filas.</li></ol>
  <p>${vert(516,78)} &nbsp; ${vert(422,55)}</p>
  <div class="ex-tip">Lo que te llevas, apúntalo pequeñito arriba y súmalo después de multiplicar. En el mapa tienes “Cómo se multiplica” paso a paso.</div>`},
 {id:"redondeo",icon:"⛰️",title:"Redondear: la montaña",html:`
  <p>Para redondear miras <b>la cifra de la derecha</b> del lugar al que redondeas:</p>
  <ul><li>A la <b>decena</b> → miras las unidades.</li><li>A la <b>centena</b> → miras las decenas.</li><li>A la <b>unidad de millar</b> → miras las centenas.</li></ul>
  <p><b>La montaña:</b> el 1, 2, 3 y 4 no llegan a la cima y se quedan. Desde el <b>5</b> pasan la cima y <b>suben</b>.</p>
  <div class="ex-ex"><b>8.640</b> → decena 8.640 · centena <b>8.600</b> · millar 9.000<br>
   <b>2.862</b> → decena 2.860 · centena 2.900 · millar 3.000<br>
   <b>9.085</b> → decena 9.090 · centena 9.100 · millar 9.000<br>
   <b>2.384</b> → decena 2.380 · centena 2.400 · millar 2.000</div>
  <div class="ex-tip">8.640 a la centena: miras el 4 de las decenas → se queda → <b>8.600</b>.</div>`},
 {id:"estimar",icon:"🎯",title:"Estimar un producto",html:`
  <p>Estimar es calcular <b>más o menos</b> cuánto va a dar, redondeando los números.</p>
  <div class="ex-ex">47 × 36 se parece a 50 × 40 = <b>2.000</b> → el resultado de verdad (1.692) está cerca.</div>
  <div class="ex-ex">516 × 78 se parece a 500 × 80 = <b>40.000</b> → el resultado de verdad es 40.248.</div>
  <div class="ex-tip">Sirve para comprobar: si te sale 4.024 o 402.480, ¡algo has hecho mal!</div>`},
 {id:"angulos",icon:"📐",title:"Tipos de ángulos",html:`
  <p>${fig(angleSVG(50),140,80)} ${fig(angleSVG(90),140,80)} ${fig(angleSVG(130),140,80)}</p>
  <ul><li><b>Agudo</b>: mide menos de 90°.</li><li><b>Recto</b>: mide justo 90°, como la esquina de un folio. Se marca con un cuadradito.</li><li><b>Obtuso</b>: mide más de 90°.</li></ul>`},
 {id:"triangulos",icon:"🔺",title:"Triángulos: 3 lados y 3 ángulos",html:`
  <h3>Por sus lados</h3>
  <p>${fig(triSidesSVG({c:6,a:6,b:6},"ticks"))} <b>Equilátero</b>: 3 lados iguales.</p>
  <p>${fig(triSidesSVG({c:4,a:7,b:7},"ticks"))} <b>Isósceles</b>: 2 lados iguales y 1 desigual.</p>
  <p>${fig(triSidesSVG({c:9,a:5,b:7},"ticks"))} <b>Escaleno</b>: 3 lados desiguales.</p>
  <div class="ex-tip">Las rayitas iguales marcan los lados que miden lo mismo.</div>
  <h3>Por sus ángulos</h3>
  <p>${fig(triAngSVG([90,35,55],true))} <b>Rectángulo</b>: 1 ángulo recto.</p>
  <p>${fig(triAngSVG([60,70,50],true))} <b>Acutángulo</b>: 3 ángulos agudos.</p>
  <p>${fig(triAngSVG([125,30,25],true))} <b>Obtusángulo</b>: 1 ángulo obtuso.</p>`},
 {id:"cuadri",icon:"🔷",title:"Cuadriláteros: 4 lados y 4 ángulos",html:`
  <h3>Paralelogramos (lados paralelos dos a dos)</h3>
  <p>${fig(quadSVG("Cuadrado"))} <b>Cuadrado</b>: 4 lados iguales y 4 ángulos iguales.</p>
  <p>${fig(quadSVG("Rectángulo"))} <b>Rectángulo</b>: lados iguales dos a dos y 4 ángulos rectos.</p>
  <p>${fig(quadSVG("Rombo"))} <b>Rombo</b>: 4 lados iguales y ángulos iguales dos a dos.</p>
  <p>${fig(quadSVG("Romboide"))} <b>Romboide</b>: lados iguales dos a dos y ángulos iguales dos a dos.</p>
  <h3>No paralelogramos</h3>
  <p>${fig(quadSVG("Trapecio"))} <b>Trapecio</b>: solo tiene dos lados paralelos.</p>
  <p>${fig(quadSVG("Trapezoide"))} <b>Trapezoide</b>: no tiene lados paralelos.</p>`}
];

const SHEETS=[
 {id:"ceros",title:"Multiplicar por la unidad seguida de ceros",instr:"Calcula.",
  make(){ const q=GEN.ceros(); return {key:q.key,q:`${q.lhs} ${ln()}`,a:`${q.lhs} ${grp(q.steps[0].ans)}`}; }},
 {id:"vert",title:"Multiplicar por dos cifras",instr:"Coloca en vertical y calcula.",
  make(){ const a=R(102,989), b=notTen(12,98); return {key:a+"x"+b,q:`${a} × ${b}<div style="height:120px"></div>`,a:`${a} × ${b} = ${grp(a*b)}`}; }},
 {id:"prob",title:"Problemas",instr:"Resuelve. Escribe la operación y el resultado.",
  make(){ const q=GEN.prob(); return {key:q.pre,q:`${q.pre.replace(/<[^>]+>/g,"")}<div style="height:90px"></div>Solución: ${ln(160)}`,a:grp(q.steps[0].ans)}; }},
 {id:"red",title:"Redondear",instr:"Redondea cada número a la decena, a la centena y a la unidad de millar.",
  make(){ const n=R(1000,9989); return {key:n,q:`<b>${grp(n)}</b> → decena ${ln(70)} centena ${ln(70)} millar ${ln(70)}`,a:`${grp(n)} → ${grp(r10(n))} · ${grp(r100(n))} · ${grp(Math.round(n/1000)*1000)}`}; }},
 {id:"est",title:"Estimar",instr:"Redondea los números y estima el resultado.",
  make(){ const a=Math.random()<.6?notTen(112,989):notTen(12,98), b=notTen(12,98), ra=a>=100?r100(a):r10(a), rb=r10(b);
    return {key:a+"x"+b,q:`${a} × ${b} → ${ln(50)} × ${ln(40)} = ${ln(80)}`,a:`${grp(ra)} × ${rb} = ${grp(ra*rb)}`}; }},
 {id:"tri",title:"Clasificar triángulos",instr:"Escribe cómo es cada triángulo por sus lados o por sus ángulos.",
  make(){ if(Math.random()<.5){ const t=rnd(T_SIDES); return {key:"s"+Math.random(),q:`${fig(triSidesSVG(sidesFor(t),Math.random()<.5?"ticks":"cm",INK_PRINT),130,92)} Por sus lados: ${ln(130)}`,a:t}; }
    const t=rnd(T_ANG); return {key:"a"+Math.random(),q:`${fig(triAngSVG(anglesFor(t),true,INK_PRINT),130,92)} Por sus ángulos: ${ln(130)}`,a:t}; }},
 {id:"quad",title:"Clasificar cuadriláteros",instr:"Escribe el nombre y si es paralelogramo (sí o no).",
  make(){ const t=rnd(Q_NAMES); return {key:t+Math.random(),q:`${fig(quadSVG(t,INK_PRINT),130,92)} Nombre: ${ln(110)} ¿Paralelogramo? ${ln(40)}`,a:`${t} · ${PARA[t]?"sí":"no"}`}; }},
 {id:"une",title:"Definiciones",instr:"Escribe el nombre de la figura.",
  make(){ if(Math.random()<.5){ const t=rnd(Q_NAMES); return {key:t,q:`${QDEF[t]} ${ln(130)}`,a:t}; }
    const t=rnd([...T_SIDES,...T_ANG]); return {key:t,q:`Triángulo con ${TINFO[t]}: ${ln(130)}`,a:t}; }}
];

Extras.init({subject:"Mates · Tema 3 · Multiplica y figuras",lang:"es-ES",
  theme:{bg:"#1E0806",card:"#33120C",ink:"#FFF1E6",line:"#E0521B",accent:"#C2280F",soft:"#4A1A12",rad:"4px"},
  theory:THEORY, sheets:SHEETS});
renderMenu();
})();
