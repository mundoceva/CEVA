/* Lengua 4º Temas 3 y 4: teoría, fichas y portada */
(function(){
const bn=CEVA.banner("lengua34");
if(bn){ const b=document.getElementById("ceBanner"); if(b) b.innerHTML=`<img src="${bn}" alt="" style="display:block;width:100%;border:3px solid var(--line);border-radius:24px;margin-bottom:14px">`; }

const ln=(w=150)=>`<span class="ln" style="min-width:${w}px"></span>`;

const THEORY=[
 {id:"alfa",icon:"🔤",title:"Orden alfabético",html:`
  <p>Ordenar alfabéticamente es poner las palabras en el mismo orden que las letras del <b>abecedario</b>.</p>
  <div class="ex-ex">a b c d e f g h i j k l m n <b>ñ</b> o p q r s t u v w x y z</div>
  <ul><li>Miro la <b>primera letra</b> de cada palabra.</li><li>Si dos empiezan igual, miro la <b>segunda</b>, y si también es igual, la <b>tercera</b>…</li></ul>
  <div class="ex-ex">África → América → matemáticas → miércoles → pirámides → sábado</div>
  <div class="ex-tip">Truco: las tildes no cuentan. “África” se ordena como si fuera “Africa”.</div>`},
 {id:"sust",icon:"🐌",title:"Sustantivos y adjetivos",html:`
  <h3>Sustantivo</h3><p>Sirve para <b>nombrar</b> personas, animales, cosas, lugares o sentimientos.</p>
  <div class="ex-ex">muñeco · lobo · avión · Cuba · peral</div>
  <h3>Adjetivo</h3><p>Dice <b>cómo es</b> el sustantivo. Lo acompaña.</p>
  <div class="ex-ex">caracol <b>baboso</b>, <b>gris</b>, <b>lento</b> · niño <b>honrado</b> · examen <b>difícil</b></div>
  <div class="ex-tip">Truco: si puedes ponerle “el” o “la” delante, suele ser sustantivo. Si responde a “¿cómo es?”, es adjetivo.</div>`},
 {id:"campo",icon:"🗺️",title:"Campo semántico",html:`
  <p>Un <b>campo semántico</b> es un grupo de palabras que tratan del <b>mismo tema</b>.</p>
  <div class="ex-ex"><b>El aeropuerto:</b> avión, pista de despegue, azafata, piloto, maleta, pasaporte.</div>
  <div class="ex-ex"><b>El colegio:</b> pizarra, tiza, pupitre, profesora, recreo, mochila.</div>
  <div class="ex-tip">Truco: imagina que estás en ese sitio. ¿Qué cosas ves? ¿Qué personas hay? ¿Qué se hace allí?</div>`},
 {id:"art",icon:"⚓",title:"El artículo",html:`
  <p>El <b>artículo</b> es una palabra pequeña que va <b>delante del sustantivo</b>. Tiene su mismo género y número.</p>
  <h3>Determinados</h3><p>Hablan de algo <b>conocido</b>: <b>el, la, los, las</b>.</p>
  <div class="ex-ex"><b>La</b> portada del libro era dorada. <b>Las</b> aventuras eran mágicas.</div>
  <h3>Indeterminados</h3><p>Hablan de algo <b>no conocido</b> o que se nombra por primera vez: <b>un, una, unos, unas</b>.</p>
  <div class="ex-ex">Clara encontró <b>un</b> libro. Había <b>unos</b> cuentos.</div>
  <div class="ex-tip">Truco: “un” suena a “uno cualquiera”; “el” suena a “ese en concreto”.</div>`},
 {id:"tonica",icon:"🗼",title:"La sílaba tónica",html:`
  <p>La <b>sílaba tónica</b> es la que suena <b>más fuerte</b> en una palabra. Las demás son átonas.</p>
  <div class="ex-ex">brú-ju-la · bo-lí-gra-fo · ma-ra-tón · man-za-na · so-fá · ca-lor · di-bu-jar</div>
  <ul><li><b>Aguda</b>: tónica en la <b>última</b> → ma-ra-<b>TÓN</b>, ca-<b>LOR</b>.</li>
  <li><b>Llana</b>: en la <b>penúltima</b> → man-<b>ZA</b>-na, es-<b>TU</b>-che.</li>
  <li><b>Esdrújula</b>: en la <b>antepenúltima</b> → <b>BRÚ</b>-ju-la, <b>SÁ</b>-ba-do.</li></ul>
  <p>Palabras como América, África, pirámides, miércoles, matemáticas y sábado tienen algo en común: <b>todas son esdrújulas</b> y por eso llevan tilde.</p>
  <div class="ex-tip">Truco: di la palabra como si llamaras a alguien de lejos (“¡bo-LÍÍÍ-grafo!”). La sílaba que se alarga es la tónica.</div>`},
 {id:"poli",icon:"🎭",title:"Palabras polisémicas",html:`
  <p>Son palabras que se escriben igual pero tienen <b>varios significados</b>.</p>
  <ul><li><b>Banco</b>: asiento del parque · lugar donde se guarda el dinero · grupo de peces.</li>
  <li><b>Llave</b>: para abrir la puerta · grifo del agua · herramienta.</li>
  <li><b>Sierra</b>: herramienta para cortar madera · grupo de montañas.</li>
  <li><b>Hoja</b>: de un árbol · de papel · de un cuchillo.</li></ul>
  <div class="ex-tip">Truco: para saber qué significa, lee la oración entera.</div>`},
 {id:"colec",icon:"🐦",title:"Individuales y colectivos",html:`
  <h3>Individual</h3><p>Nombra <b>un solo</b> ser u objeto: árbol, estrella, perro, libro, lobo.</p>
  <h3>Colectivo</h3><p>En <b>singular</b> nombra un <b>grupo</b>: bosque, constelación, jauría, biblioteca, manada.</p>
  <div class="ex-ex">árbol → bosque · estrella → constelación · perro → jauría · libro → biblioteca · lobo → manada · abeja → enjambre · oveja → rebaño · pez → banco · músico → orquesta · pájaro → bandada · isla → archipiélago · soldado → ejército</div>
  <div class="ex-tip">Cuidado: “perros” no es colectivo, es un plural. “Jauría” sí lo es.</div>`},
 {id:"illo",icon:"🔨",title:"Palabras con -illo e -illa",html:`
  <p>Las palabras que terminan en <b>-illo</b> e <b>-illa</b> se escriben con <b>ll</b>.</p>
  <div class="ex-ex">martillo · cuchillo · castillo · cepillo · bocadillo · amarillo</div>
  <div class="ex-ex">bombilla · ardilla · rodilla · semilla · zapatilla · tortilla</div>
  <div class="ex-ex">Cambié una <b>bombilla</b>. Mi hermano es muy <b>pillo</b>.</div>
  <div class="ex-tip">Truco: nunca “martiyo” ni “silya”: al final, siempre ll.</div>`},
 {id:"gj",icon:"🦒",title:"GE, GI, JE, JI",html:`
  <p>Delante de <b>e</b> y de <b>i</b>, la <b>g</b> y la <b>j</b> suenan igual. Por eso hay que fijarse.</p>
  <h3>Con g</h3><ul><li>Las que empiezan por <b>geo-</b>: geografía.</li><li>Los verbos en <b>-ger</b> y <b>-gir</b>: coger, recoger, proteger.</li><li>Muchas con <b>gen</b>: gente, general, imagen.</li></ul>
  <div class="ex-ex">gente · gelatina · genial · gemelo · gigante · girasol · gimnasia · magia · colegio · página</div>
  <h3>Con j</h3><ul><li>Las que terminan en <b>-aje</b>: viaje, garaje, traje.</li><li>Las que terminan en <b>-jero</b> y <b>-jera</b>: granjero, extranjero.</li></ul>
  <div class="ex-ex">jefe · jersey · ejercicio · jeroglífico · jirafa · jinete · jilguero · tijeras · perejil · lejía</div>
  <div class="ex-tip">Ojo: jeroglífico se escribe con j.</div>`}
];

const SHEETS=[
 {id:"alfa",title:"Orden alfabético",instr:"Ordena alfabéticamente estas palabras.",
  make(){ const w=shuffle(ALPHA).slice(0,5); return {key:w.join(),q:`${w.join(", ")}<br>${ln(320)}`,a:[...w].sort((a,b)=>a.localeCompare(b,"es",{sensitivity:"base"})).join(" → ")}; }},
 {id:"desc",title:"Adjetivos para describir",instr:"Escribe tres adjetivos para decir cómo es…",
  make(){ const [t,ex]=rnd([["un caracol","baboso, lento, gris"],["un león","fuerte, peludo, valiente"],["una jirafa","alta, amarilla, tranquila"],["tu mejor amigo o amiga","simpático, divertido, generoso"],["un castillo","grande, antiguo, misterioso"],["el mar","azul, salado, profundo"],["un dragón","enorme, terrorífico, verde"],["tu mochila","pesada, nueva, roja"]]);
    return {key:t,q:`<b>${t}</b>: ${ln(280)}`,a:`${t}: por ejemplo, ${ex}`}; }},
 {id:"sust",title:"Sustantivo o adjetivo",instr:"Escribe S si es un sustantivo o A si es un adjetivo.",
  make(){ const [w,t]=rnd(SUST); return {key:w,q:`<b>${w}</b> ${ln(50)}`,a:`${w}: ${t==="S"?"S (sustantivo)":"A (adjetivo)"}`}; }},
 {id:"campo",title:"Campo semántico",instr:"Escribe cinco palabras del campo semántico de…",
  make(){ const f=rnd(FIELDS); return {key:f,q:`<b>${f}</b>: ${ln(380)}`,a:`${f}: por ejemplo, ${pick(CAMPOS[f],5).join(", ")}`}; }},
 {id:"art",title:"Artículos",instr:"Completa con el artículo que se pide (determinado o indeterminado).",
  make(){ const [s,g,n]=rnd(ART), k=Math.random()<.5?"det":"ind", st=s.startsWith("{}"), a=ARTS[k][g+n];
    return {key:s,q:`${s.replace("{}",ln(50))} <i>(${k==="det"?"determinado":"indeterminado"})</i>`,a:s.replace("{}",`<b>${st?cap(a):a}</b>`)}; }},
 {id:"tonica",title:"La sílaba tónica",instr:"Separa en sílabas y rodea la sílaba tónica.",
  make(){ const x=rnd(TON), w=x.s.join(""); return {key:w,q:`<b>${w}</b>: ${ln(180)}`,a:x.s.map((y,i)=>i===x.t?`<b>(${y})</b>`:y).join("-")}; }},
 {id:"poli",title:"Palabras polisémicas",instr:"Escribe dos significados diferentes para cada palabra.",
  make(){ const p=rnd(POLI); return {key:p.w,q:`<b>${cap(p.w)}</b>: ${ln(380)}`,a:`${cap(p.w)}: ${p.m.join(" / ")}`}; }},
 {id:"colec",title:"Individuales y colectivos",instr:"Escribe el sustantivo individual o el colectivo que falta.",
  make(){ const r=rnd(COL), c=Math.random()<.5; return {key:r[0],q:c?`Individual: <b>${r[0]}</b> → colectivo: ${ln(120)}`:`Colectivo: <b>${r[2]}</b> → individual: ${ln(120)}`,a:`${r[0]} → ${r[2]}`}; }},
 {id:"illo",title:"-illo e -illa",instr:"Escribe una oración con cada palabra.",
  make(){ const [w]=rnd(ILLO); return {key:w,q:`<b>${w}</b>: ${ln(380)}`,a:`${w}: respuesta libre (fíjate en que se escribe con ll).`}; }},
 {id:"gj",title:"GE, GI, JE, JI",instr:"Completa con g o j.",
  make(){ const x=rnd(GJ); return {key:x.w,q:`<b style="letter-spacing:.06em">${x.w.slice(0,x.i)}__${x.w.slice(x.i+1)}</b>`,a:x.w}; }}
];

Extras.init({subject:"Lengua",lang:"es-ES",
  theme:{bg:"#E6F7FB",card:"#FFFDF5",ink:"#13324A",line:"#13324A",accent:"#0E8FA8",soft:"#FFF3D6",rad:"16px"},
  theory:THEORY, sheets:SHEETS});
renderMenu();
})();
