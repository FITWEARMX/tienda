/* FITWEARMX · vitrina de la portada (28-dic): accesos directos a cada marca y panel de Entrega inmediata.
   Usa el puente window.FW que pone index.html. Fotos: marcas/<marca>.webp en blanco y negro. */
(function(){
'use strict';
const FOTOS=['youngla','gymshark','breathe-divinity','darc-sport','civil-regime','dfyne','controlled-insanity'];
const FLECHA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
let firma='';

function tarjeta(m,ps){
  const F=window.FW, o=F.infoMarca(m), h=ps.filter(p=>F.lineaDe(p)!=='mujer').length, w=ps.filter(p=>F.lineaDe(p)!=='hombre').length;
  const foto=FOTOS.includes(o.k)?'marcas/'+o.k+'.webp':F.foto1(ps[0]);
  const botones=h&&w?'<button data-vm="'+F.esc(m)+'" data-vl="hombre">Hombre</button><button data-vm="'+F.esc(m)+'" data-vl="mujer">Mujer</button>'
    :'<button data-vm="'+F.esc(m)+'" data-vl="">Ver colección</button>';
  return '<article class="vm vm-'+F.esc(o.k)+'"><img class="vm-f" src="'+F.esc(foto)+'" alt="" loading="lazy">'+
    '<button class="vm-t" data-vm="'+F.esc(m)+'" data-vl="" aria-label="Ver todo '+F.esc(m)+'"></button>'+
    '<div class="vm-i">'+(o.logo?'<img class="vm-l'+(o.alta?' alta':'')+'" src="'+F.esc(o.logo)+'" alt="'+F.esc(m)+'">':'<b class="vm-n">'+F.esc(m)+'</b>')+
    '<p>'+ps.length+(ps.length===1?' prenda':' prendas')+'</p><div class="vm-b">'+botones+'</div></div></article>';
}
function pieza(p){
  const F=window.FW, ts=F.ordenaT([...F.tallasConStock(p)]);
  return '<button class="ve-p" data-ve="'+F.esc(p.id)+'"><span class="ve-f"><img src="'+F.esc(F.chica(F.foto1(p)))+'" alt="'+F.esc(p.nombre)+'" loading="lazy"></span>'+
    '<b>'+F.esc(p.nombre)+'</b><span class="ve-d"><i>'+F.money(p.precio)+'</i><small>'+F.esc(ts.join(' · '))+'</small></span></button>';
}
function pintar(){
  const F=window.FW, caja=document.getElementById('vitrina'); if(!F||!caja) return;
  const e=F.estado(), P=F.P(), inicio=!e.marca&&!e.col&&!e.cat&&!e.talla&&!e.disp&&!e.vista&&P.length>0;
  caja.hidden=!inicio; if(!inicio) return;
  const vivos=P.filter(p=>!F.todoAgotado(p)), g={}; vivos.forEach(p=>{ const m=F.marcaDe(p); (g[m]=g[m]||[]).push(p); });
  const ms=F.ordenMarcas(Object.keys(g)), ei=P.filter(p=>p.estado==='disponible'&&F.tallasConStock(p).size);
  const f=ms.map(m=>m+g[m].length).join()+'|'+ei.map(p=>p.id+p.precio).join()+F.money(1000);
  if(f===firma) return; firma=f; // no se vuelve a pintar si nada cambió (así no parpadea ni regresa el carrusel)
  caja.innerHTML='<div class="v-h"><h2>Marcas</h2><div class="v-fl"><button data-mv="-1" aria-label="Anterior">'+FLECHA+'</button><button data-mv="1" aria-label="Siguiente">'+FLECHA+'</button></div></div>'+
    '<div class="v-c" id="vCar">'+ms.map(m=>tarjeta(m,g[m])).join('')+'</div>'+
    (ei.length?'<section class="ve"><div class="ve-h"><div><h2>Entrega inmediata</h2><p>Ya está en Monterrey. Sin esperar importación.</p></div><button class="ve-v" data-vei>Ver '+(ei.length===1?'la prenda':'las '+ei.length)+FLECHA+'</button></div>'+
    '<div class="ve-c">'+ei.slice(0,12).map(pieza).join('')+'</div></section>':'');
}
document.addEventListener('click',e=>{
  const F=window.FW, t=e.target; if(!F||!t.closest) return;
  const m=t.closest('[data-vm]'); if(m) return F.ir({marca:m.dataset.vm,linea:m.dataset.vl});
  if(t.closest('[data-vei]')) return F.ir({disp:true});
  const p=t.closest('[data-ve]'); if(p) return F.abrirProducto(p.dataset.ve);
  const v=t.closest('[data-mv]'); if(v){ const c=document.getElementById('vCar'), a=c&&c.querySelector('.vm'); if(a) c.scrollBy({left:(a.offsetWidth+12)*v.dataset.mv,behavior:'smooth'}); }
});
window.FWV={pintar};
})();
