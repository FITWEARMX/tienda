/* FITWEARMX · deslizar fotos con el dedo en cada prenda de la lista (28-dic).
   Primero las fotos del color que se ve; luego la primera foto de los demás colores. Las fotos extra se bajan hasta que el dedo toca la prenda. */
(function(){
'use strict';
const MAX=8, listo=new WeakSet();
function fotosDe(card,k){
  const p=window.FW&&FW.P().find(x=>x.id===card.dataset.id); if(!p) return [];
  const cs=(p.colores||[]).filter(c=>c.fotos&&c.fotos.length), c0=cs.find(c=>c.k===(k||card.dataset.color))||cs[0]; if(!c0) return [];
  const ch=window.FW.chica, l=c0.fotos.map(f=>({f:ch(f),k:c0.k}));
  if(!card.dataset.fijo) cs.forEach(c=>{ if(c!==c0&&!c.agotado) l.push({f:ch(c.fotos[0]),k:c.k}); }); // en Ofertas el precio es de un solo color: no se mezclan
  return l.filter((x,i)=>l.findIndex(y=>y.f===x.f)===i).slice(0,MAX);
}
function armar(card,k){
  const ph=card.querySelector('.ph'); if(!ph) return; const l=fotosDe(card,k); let s=ph.querySelector('.ds');
  if(l.length<2&&!s) return;
  if(!s){ const im=ph.querySelector('img'); if(!im) return; s=document.createElement('div'); s.className='ds'; ph.insertBefore(s,im); s.append(im);
    const d=document.createElement('div'); d.className='ds-p'; ph.append(d);
    s.addEventListener('scroll',()=>marcar(card,s),{passive:true});
    s.addEventListener('touchstart',()=>cargar(s),{passive:true}); s.addEventListener('pointerdown',()=>cargar(s),{passive:true}); }
  const im=s.firstElementChild; while(s.children.length>1) s.lastElementChild.remove();
  if(l[0]&&im.getAttribute('src')!==l[0].f) im.src=l[0].f;
  l.slice(1).forEach(x=>{ const i=document.createElement('img'); i.dataset.f=x.f; i.alt=im.alt; i.decoding='async'; s.append(i); });
  s._l=l; s.scrollLeft=0; ph.querySelector('.ds-p').innerHTML=l.length>1?l.map((_,i)=>'<i'+(i?'':' class="on"')+'></i>').join(''):'';
}
function cargar(s){ s.querySelectorAll('img[data-f]').forEach(i=>{ i.src=i.dataset.f; i.removeAttribute('data-f'); }); }
function marcar(card,s){
  cargar(s); const n=Math.round(s.scrollLeft/(s.clientWidth||1)), x=s._l&&s._l[n]; if(!x||s._n===n) return; s._n=n;
  card.querySelectorAll('.ds-p i').forEach((d,j)=>d.classList.toggle('on',j===n));
  if(!card.dataset.fijo){ card.dataset.color=x.k; card.querySelectorAll('.sw-i').forEach(b=>b.classList.toggle('on',b.dataset.swk===x.k)); } // al abrirla sale el color que estabas viendo
}
const ver=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; ver.unobserve(e.target); if(e.target.dataset.color) e.target.dataset.fijo='1'; armar(e.target); }),{rootMargin:'300px'});
function buscar(){ document.querySelectorAll('#grid .card,#qRes .card').forEach(c=>{ if(!listo.has(c)){ listo.add(c); ver.observe(c); } }); }
function nuevas(ms){ ms.forEach(m=>m.addedNodes.forEach(c=>{ if(c.classList&&c.classList.contains('card')&&!listo.has(c)){ listo.add(c); ver.observe(c); } })); }
['grid','qRes'].forEach(id=>{ const g=document.getElementById(id); if(g) new MutationObserver(id==='grid'?nuevas:buscar).observe(g,{childList:true,subtree:id==='qRes'}); });
buscar();
document.addEventListener('mouseover',e=>{ const b=e.target.closest&&e.target.closest('.sw-i'), c=b&&b.closest('.card'); if(c&&c.querySelector('.ds')&&c.dataset.color!==b.dataset.swk){ c.dataset.color=b.dataset.swk; armar(c,b.dataset.swk); } });
})();
