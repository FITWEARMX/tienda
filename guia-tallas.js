/* FITWEARMX · guía de tallas (28-dic). Todas las medidas salen de las páginas oficiales de cada marca (consultadas el 28-dic-2026).
   Regla: si no hay tabla oficial para ese corte, NO se inventa: se manda a WhatsApp con la prenda ya escrita.
   Breathe Divinity: medidas/breathe.json (nombre de la prenda → imagen oficial). */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const REGLA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15.5 15.5 3 21 8.5 8.5 21z"/><path d="M7 11.5l2 2M10 8.5l2.5 2.5M13 5.5l2 2"/></svg>';
/* YoungLA hombre, parte de arriba: estatura (cm) x peso (kg) */
const YLA_KG=[59,64,68,73,77,80,83,85,88,93,97,104,113,999];
const YLA={155:'S,S,,,,,,,,,,,,',157:'S,S,S,,,,,,,,,,,',160:'S,S,S,,,,,,,,,,,',163:'S,S,S,,,,,,,,,,,',165:'S,S,S,M,M|L,L,L,L|XL,XL,XL,2XL,2XL,2XL,2XL',168:'S,S,S,M,M|L,M|L,L,L|XL,XL,XL,XL,2XL,2XL,2XL',170:'S,S,S|M,M,M,M|L,L,L,L|XL,XL,XL,2XL,2XL,2XL',173:'S,S,S|M,M,M,M|L,L,L,L|XL,XL,XL,2XL,2XL,2XL',175:'S,S|M,S|M,M,M,M|L,L,L,L|XL,XL,XL,2XL,2XL,2XL',178:'S,S|M,S|M,M,M,M|L,L,L,L|XL,L|XL,XL,XL|2XL,2XL,2XL',180:',S|M,S|M,M,M|L,M|L,L,L,L|XL,L|XL,XL,XL|2XL,2XL,2XL',183:',M|L,M|L,M,M|L,M|L,L,L,L|XL,L|XL,XL,XL|2XL,2XL,2XL',185:',,M|L,M|L,M|L,L,L,L,L|XL,L|XL,XL,XL|2XL,2XL,2XL',188:',,M|L,M|L,L,L,L,L|XL,L|XL,XL,XL|2XL,XL|2XL,2XL,2XL',191:',,,L,L,L,L,L|XL,L|XL,XL,XL|2XL,2XL,2XL,2XL',193:',,,L,L,L,L|XL,L|XL,XL,XL,XL|2XL,2XL,2XL,2XL',196:',,,,L,L|XL,L|XL,L|XL,XL,XL|2XL,XL|2XL,2XL,2XL,2XL'};
/* t: columnas · f: filas (cm) · cuerpo: true = medidas de la persona (se puede calcular), false = medidas de la prenda extendida */
const CUERPO={
  ylaPants:{t:['Cintura'],f:[['S','71'],['M','81'],['L','86'],['XL','91'],['2XL','97']]},
  ylaMujer:{t:['Busto','Cintura','Cadera'],f:[['XS','79-81','64-66','86-89'],['S','86-89','71-74','94-97'],['M','94','79','102'],['L','102','86','109'],['XL','109','94','117']]},
  gsHTop:{t:['Pecho','Cintura'],f:[['XS','94','75'],['S','99','80'],['M','104','85'],['L','109','90'],['XL','114','95'],['2XL','119','100'],['3XL','124','105']]},
  gsHPants:{t:['Cintura'],f:[['XS','75'],['S','80'],['M','85'],['L','90'],['XL','95'],['2XL','100'],['3XL','105']]},
  gsMTop:{t:['Pecho','Cintura'],f:[['XXS','80','61'],['XS','85','66'],['S','90','71'],['M','95','76'],['L','100','81'],['XL','105','86'],['2XL','110','91']]},
  gsMPants:{t:['Cintura','Cadera'],f:[['XXS','61','90'],['XS','66','95'],['S','71','100'],['M','76','105'],['L','81','110'],['XL','86','115'],['2XL','91','120']]},
  dfHTop:{t:['Pecho','Cintura','Cadera'],f:[['S','102','84','101'],['M','109','91','107'],['L','117','98','114'],['XL','125','107','120'],['2XL','134','116','127'],['3XL','140','122','134']]},
  dfHPants:{t:['Cintura','Cadera'],f:[['S','84','101'],['M','91','107'],['L','98','114'],['XL','107','120'],['2XL','116','127'],['3XL','122','134']]},
  dfMTop:{t:['Busto'],f:[['XS','86'],['S','91'],['M','97'],['L','102'],['XL','107']]},
  dfMPants:{t:['Cintura','Cadera'],f:[['XXS','57','81'],['XS','64','89'],['S','70','97'],['M','76','104'],['L','84','110'],['XL','93','118']]}
};
const PRENDA={
  civAC:{t:['Largo','Ancho de pecho','Manga'],f:[['S','73.5','56','15'],['M','75','58.5','16.5'],['L','76','61','18'],['XL','77.5','63.5','19'],['2XL','78.5','66','20.5'],['3XL','80','68.5','21.5']]},
  civ199:{t:['Largo','Ancho de pecho','Manga'],f:[['S','70.5','59','15'],['M','73','61.5','16.5'],['L','76','63.5','18'],['XL','78.5','66','19'],['2XL','81.5','68.5','20.5'],['3XL','84','71','21.5']]},
  darcTee:{t:['Largo','Ancho de pecho','Hombro'],f:[['S','73.5','56','57'],['M','75','58.5','58.5'],['L','76','61','59.5'],['XL','77.5','63.5','61'],['2XL','78.5','66','62'],['3XL','80','68.5','63.5']]},
  darcPierce:{t:['Largo','Ancho de pecho'],f:[['XS','63.5','57'],['S','66','59.5'],['M','68.5','62'],['L','71','65'],['XL','73.5','67.5'],['2XL','76','70'],['3XL','78.5','72.5']]},
  darcLondon:{t:['Largo','Ancho de pecho'],f:[['S','59.5','66'],['M','62','68.5'],['L','65','71'],['XL','67.5','73.5'],['2XL','70','76']]},
  darcEverson:{t:['Ancho','Largo'],f:[['S','32','19'],['M','34.5','21.5'],['L','37','24']]},
  darcMesh:{t:['Cintura','Entrepierna'],f:[['S','66','12.5'],['M','71','12.5'],['L','76','12.5'],['XL','81.5','12.5'],['2XL','86.5','12.5']]}
};
const CI=[[/pump cover/i,'pump-covers'],[/long.?sleeve/i,'long-sleeves'],[/lightweight tee/i,'lightweight-tee'],[/zip/i,'zip-hoodies'],[/cut.?off/i,'cutoffs'],[/beater/i,'beaters'],[/sweat ?shorts/i,'shorts'],[/hoodie/i,'heavyweight-hoodie'],[/sweat ?pants/i,'heavyweight-sweatpants']];
const limpio=n=>String(n||'').replace(/\[.*?\]/g,'').toLowerCase().replace(/™|womens|women's/g,'').replace(/[^a-z0-9]/g,'');
let BD=null, cur=null, col=null, med={};
try{ med=JSON.parse(localStorage.getItem('fw_medidas')||'{}')||{}; }catch(e){}

const ABAJO=/pants|joggers?|sweats\b|sweatpants|jeans|cargos?|leggings?|flares?|capris?|shorts?\b|bikers?|trousers/i;
function guiaDe(p,c){
  const F=window.FW, m=F.marcaDe(p), n=String(p.nombre||'').replace(/["“”]/g,''), cat=F.catDe(p), mujer=F.lineaDe(p)==='mujer';
  const ts=Object.keys((c||{}).tallas||{}).concat((c||{}).agotadas||[]);
  if(ts.length&&ts.every(t=>/^\d{2}$/.test(t))) return {tipo:'pulgadas'};
  if(/tenis|shoe|sneaker/i.test(cat+' '+n)||ts.some(t=>/^\d+M\//.test(t)||/ \d\/\d/.test(t))) return {tipo:'wa'};
  const abajo=/pants|shorts|leggings/i.test(cat)||(!/playeras|hoodies|chamarras|compresi|bras/i.test(cat)&&ABAJO.test(n)), entero=/bodysuit|catsuit|unitard|jumpsuit|romper|\bset\b/i.test(n)||(m==='DFYNE'&&/one piece/i.test(n));
  if(m==='YoungLA') return mujer?{tipo:'cuerpo',k:'ylaMujer',usa:entero?null:abajo?[1,2]:[0]}:abajo?{tipo:'cuerpo',k:'ylaPants',nota:'YoungLA publica esta tabla para sus joggers. En shorts y jeans úsala como referencia.'}:{tipo:'yla'};
  if(m==='Gymshark') return entero?{tipo:'cuerpo',k:mujer?'gsMPants':'gsHTop'}:{tipo:'cuerpo',k:(mujer?'gsM':'gsH')+(abajo?'Pants':'Top')};
  if(m==='DFYNE') return {tipo:'cuerpo',k:(mujer?'dfM':'dfH')+(abajo||entero?'Pants':'Top')};
  if(m==='Breathe Divinity') return {tipo:'bd'};
  if(m==='Civil Regime'&&/american classic/i.test(n)&&/tee/i.test(n)) return {tipo:'prenda',k:'civAC'};
  if(m==='Civil Regime'&&/199x/i.test(n)&&/tee/i.test(n)&&!/twofer/i.test(n)) return {tipo:'prenda',k:'civ199'};
  if(m==='Darc Sport'&&!mujer&&/premium oversized tee/i.test(n)) return {tipo:'prenda',k:'darcTee'};
  if(m==='Darc Sport'&&/pierce hoodie/i.test(n)&&!/zip|crop/i.test(n)) return {tipo:'prenda',k:'darcPierce'};
  if(m==='Darc Sport'&&/london crewneck/i.test(n)&&!/sleeve|crop/i.test(n)) return {tipo:'prenda',k:'darcLondon'};
  if(m==='Darc Sport'&&/everson seamless sports bra/i.test(n)) return {tipo:'prenda',k:'darcEverson'};
  if(m==='Darc Sport'&&!mujer&&/mesh shorts/i.test(n)) return {tipo:'prenda',k:'darcMesh'};
  if(m==='Controlled Insanity'){ const x=!/cropped/i.test(n)&&CI.find(r=>r[0].test(n)); if(x) return {tipo:'img',src:'medidas/ci-'+x[1]+'.webp'}; }
  return {tipo:'wa'};
}
const alto=v=>parseFloat(String(v).split('-').pop());
function tablaHTML(T,on){ return '<table class="gt-t"><thead><tr><th>Talla</th>'+T.t.map(x=>'<th>'+x+' (cm)</th>').join('')+'</tr></thead><tbody>'+
  T.f.map(r=>'<tr'+(on===r[0]?' class="on"':'')+'>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>'; }
function campo(id,txt,ph){ return '<label>'+txt+'<input class="in" type="number" inputmode="decimal" data-gt="'+id+'" placeholder="'+ph+'" value="'+(+med[id]||'')+'"></label>'; }
const CAMPO={Pecho:['pecho','100'],Busto:['pecho','90'],Cintura:['cintura','80'],Cadera:['cadera','100']};

/* recomendación */
function porEstatura(){
  const h=+med.estatura, k=+med.peso; if(!(h>=120&&h<=230&&k>=35&&k<=250)) return null;
  const hs=Object.keys(YLA).map(Number), hh=hs.reduce((a,b)=>Math.abs(b-h)<Math.abs(a-h)?b:a), i=YLA_KG.findIndex(x=>k<=x), v=YLA[hh].split(',')[i];
  return v?v.split('|'):[];
}
function porCuerpo(T,usa){
  let j=-1, puso=false;
  for(const i of usa){ const v=+med[(CAMPO[T.t[i]]||[])[0]]; if(!v) continue; puso=true;
    const x=T.f.findIndex(r=>v<=alto(r[i+1])+1); if(x<0) return []; j=Math.max(j,x); }
  return puso?[T.f[j][0]]:null;
}
const igual=t=>String(t).toUpperCase().replace('XXL','2XL').replace(/^2XS$/,'XXS');
function resultado(r){
  if(!r) return '';
  if(!r.length) return '<div class="gt-r"><b>Mejor te ayudamos</b><span>Tus medidas no vienen en la tabla de la marca. Escríbenos y te decimos.</span>'+botonWa()+'</div>';
  const dos=r.length>1, bot=r.map(t=>{ const b=[...document.querySelectorAll('#pvSizes [data-talla]')].find(x=>igual(x.dataset.talla)===igual(t));
    return b&&!b.disabled?'<button class="btn" data-gt-pon="'+b.dataset.talla+'">Elegir talla '+t+'</button>':'<span>La '+t+' no está disponible en este color.</span>'; }).join('');
  return '<div class="gt-r"><b>'+(dos?'Entre '+r[0]+' y '+r[1]:'Tu talla: '+r[0])+'</b><span>'+(dos?r[0]+' si te gusta pegada. '+r[1]+' si te gusta más suelta.':'Según la tabla oficial de la marca.')+'</span>'+bot+'</div>';
}
function botonWa(){ const F=window.FW; return '<a class="btn wa full" target="_blank" rel="noopener" href="'+F.esc(F.wa('Hola FITWEARMX, ¿qué talla me queda en '+F.marcaDe(cur)+' '+cur.nombre+(col&&col.nombre?' ('+col.nombre+')':'')+'? Mido ___ cm y peso ___ kg.'))+'">Preguntar mi talla por WhatsApp</a>'; }
const AVISO='<p style="margin-top:14px;color:var(--muted)">Medidas publicadas por la marca. Cada modelo puede quedar un poco distinto.</p>';

let G=null;
function calcular(){ const c=$('#gtRes'); if(!c||!G) return; let r=null;
  if(G.tipo==='yla') r=porEstatura();
  if(G.tipo==='cuerpo'){ const T=CUERPO[G.k]; r=porCuerpo(T,G.usa||T.t.map((_,i)=>i)); const t=$('#gtTab'); if(t) t.innerHTML=tablaHTML(T,r&&r[0]); }
  c.innerHTML=resultado(r); }
async function pintar(){
  const F=window.FW, b=$('#gtBody'), g=G; $('#gtTit').textContent='Guía de tallas'; b.scrollTop=0;
  const cab='<p style="color:var(--muted)">'+F.esc(F.marcaDe(cur)+' · '+cur.nombre)+'</p>';
  if(g.tipo==='yla') b.innerHTML=cab+'<h3>Encuentra tu talla</h3><div class="gt-in">'+campo('estatura','Estatura (cm)','175')+campo('peso','Peso (kg)','78')+'</div><div id="gtRes" aria-live="polite"></div><h3>Cómo se calcula</h3><p>Usamos la tabla oficial de YoungLA para hombre, por estatura y peso.</p>'+AVISO+botonWa();
  else if(g.tipo==='cuerpo'){ const T=CUERPO[g.k], usa=g.usa||T.t.map((_,i)=>i);
    b.innerHTML=cab+'<h3>Encuentra tu talla</h3><div class="gt-in">'+usa.map(i=>campo(CAMPO[T.t[i]][0],T.t[i]+' (cm)',CAMPO[T.t[i]][1])).join('')+'</div><div id="gtRes" aria-live="polite"></div><h3>Medidas de tu cuerpo</h3><div id="gtTab">'+tablaHTML(T)+'</div>'+(g.nota?'<p style="margin-top:12px">'+g.nota+'</p>':'')+
      '<h3>Cómo medirte</h3><p>Usa una cinta sin apretar. Pecho: la parte más ancha. Cintura: la parte más angosta. Cadera: la parte más ancha.</p>'+AVISO+botonWa(); }
  else if(g.tipo==='prenda') b.innerHTML=cab+'<h3>Medidas de la prenda</h3>'+tablaHTML(PRENDA[g.k])+'<h3>Cómo compararla</h3><p>Extiende una prenda tuya que te quede bien y mídela plana. Elige la talla más parecida.</p>'+AVISO+botonWa();
  else if(g.tipo==='img') b.innerHTML=cab+'<img class="gt-img" src="'+g.src+'" alt="Tabla de medidas oficial"><p style="margin-top:12px">Son medidas de la prenda, no de tu cuerpo. Compárala con una tuya que te quede bien.</p>'+botonWa();
  else if(g.tipo==='bd'){
    b.innerHTML=cab+'<p>Cargando medidas…</p>'; const p0=cur;
    if(!BD) try{ BD=(await (await fetch('medidas/breathe.json')).json()).nombres; }catch(e){}
    if(cur!==p0||G!==g) return; const k=(BD||{})[limpio(cur.nombre)];
    b.innerHTML=k?cab+'<img class="gt-img" src="medidas/'+k+'.webp" alt="Tabla de medidas oficial de '+F.esc(cur.nombre)+'"><p style="margin-top:12px">Tabla oficial de esta prenda. En blanco, pulgadas. En rojo, centímetros.</p><h3>Cómo compararla</h3><p>Son medidas de la prenda extendida. Mide una tuya que te quede bien y elige la más parecida. “Laid flat” quiere decir extendida, y “unstretched”, sin estirar.</p>'+botonWa():sinTabla(cab);
  }
  else if(g.tipo==='pulgadas') b.innerHTML=cab+'<h3>Talla por cintura</h3><p>El número de la talla es la cintura en pulgadas.</p>'+tablaHTML({t:['Cintura'],f:[28,30,32,34,36,38,40].map(x=>[x,Math.round(x*2.54)])})+AVISO+botonWa();
  else b.innerHTML=sinTabla(cab);
  calcular();
}
function sinTabla(cab){ return cab+'<h3>Te ayudamos con tu talla</h3><p>Todavía no tenemos la tabla de medidas de este modelo. Mándanos tu estatura y tu peso y te decimos cuál te queda.</p>'+botonWa(); }

function poner(p,c){ // la llama la ficha de la prenda cada vez que se pinta
  cur=p; col=c; const l=$('#pvTallaLbl'); if(!l||!window.FW) return;
  let b=$('#gtBtn'); if(!b){ const caja=document.createElement('div'); caja.className='gt-l'; l.before(caja); caja.append(l);
    b=document.createElement('button'); b.type='button'; b.id='gtBtn'; b.className='gt-b'; b.innerHTML=REGLA+'Guía de tallas'; caja.append(b);
    b.addEventListener('click',()=>{ G=guiaDe(cur,col); window.FW.abrir('ovTallas'); pintar(); }); }
  b.hidden=window.FW.esUnica(p,c);
}
document.addEventListener('input',e=>{ const k=e.target.dataset&&e.target.dataset.gt; if(!k) return; med[k]=+e.target.value||0; try{ localStorage.setItem('fw_medidas',JSON.stringify(med)); }catch(_){} calcular(); });
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-gt-pon]'); if(!b) return;
  const t=[...document.querySelectorAll('#pvSizes [data-talla]')].find(x=>x.dataset.talla===b.dataset.gtPon); window.FW.cerrar('ovTallas'); if(t) t.click(); });
window.FWT={poner,guiaDe,porEstatura,_med:med};
})();
