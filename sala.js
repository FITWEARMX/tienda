/* FITWEARMX · sala viva de fondo. Foco del logo que falla y se compone, ropa con aire y cámara lenta. */
(function(){
 const cel=matchMedia('(max-width:759px)').matches,k=cel?'m':'d',quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const s=document.createElement('div');s.className='sala';s.setAttribute('aria-hidden','true');
 s.innerHTML='<div class="n"><canvas></canvas></div><div class="b"></div>';document.body.prepend(s);
 const n=s.querySelector('.n'),cv=n.firstChild;
 n.style.backgroundImage='url(sala/'+k+'-on.webp?v=5)';
 const v=document.createElement('div');v.className='salaV';v.setAttribute('aria-hidden','true');document.getElementById('hero').after(v);
 let ver=false;new IntersectionObserver(e=>{ver=e[e.length-1].isIntersecting;s.classList.toggle('ver',ver);},{rootMargin:'-45% 0px -22% 0px'}).observe(v);
 // foco descompuesto: [segundos, luz]. Falla, se queda normal, vuelve a fallar, normal.
 const G=[[0,1],[3.2,1],[3.26,.25],[3.36,.8],[3.62,.7],[3.68,.08],[3.98,.05],[4.04,.75],[4.12,.3],[4.42,.35],[4.48,.95],[4.95,.9],[5.0,.45],[5.1,1],[9.4,1],[9.46,.15],[9.6,.1],[9.68,.85],[9.98,.8],[10.04,.3],[10.4,.05],[10.75,.04],[10.82,.9],[10.95,.6],[11.1,1],[15.5,1]];
 const FIN=15.5,luz=t=>{t%=FIN;let i=1;while(G[i][0]<t)i++;const a=G[i-1],b=G[i],f=(t-a[0])/(b[0]-a[0]);let q=a[1]+(b[1]-a[1])*f;if(q>.95)q=.93+.07*Math.sin(t*1.7);return q;};
 if(quieto) return;
 const g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});let P,U={},listo=0,W,H;
 const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}';
 const FS=`precision highp float;uniform sampler2D A,B;uniform vec2 R,I;uniform float t,k;uniform vec4 Y;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 void main(){vec2 u=gl_FragCoord.xy/R;u.y=1.-u.y;float ra=R.x/R.y,ri=I.x/I.y;vec2 z=ra<ri?vec2(ra/ri,1.):vec2(1.,ri/ra);u=(u-.5)*z+.5;
  float cz=.955+.018*sin(t*.23);vec2 c=vec2(.012*sin(t*.31),.006*sin(t*.19));u=(u-vec2(.5,.45))*cz+vec2(.5,.45)+c;
  float cerca=smoothstep(Y.x-.02,Y.x+.03,u.y);u.x+=c.x*.55*cerca;
  float y=clamp((u.y-Y.y)/(Y.z-Y.y),0.,1.2);float a=smoothstep(0.,1.,y)*(1.-smoothstep(1.,1.16,y));float an=smoothstep(Y.w-.02,Y.w+.02,u.x)*(1.-smoothstep(.98-Y.w,1.02-Y.w,u.x));
  float br=sin(t*.9-u.x*7.)*.6+sin(t*1.7+u.x*13.)*.28+sin(t*.37)*.5;u.x+=a*an*br*.0052*(I.y/2340.)*(1080./I.x);
  vec3 of=pow(texture2D(A,u).rgb,vec3(2.2)),on=pow(texture2D(B,u).rgb,vec3(2.2));
  vec3 o=of+(on-of)*k;
  vec2 q=vec2(u.x*6.,u.y*9.);q+=vec2(sin(q.y*1.3+t*.21),sin(q.x*1.1-t*.17))*.9;q+=vec2(sin(q.y*2.1-t*.13),cos(q.x*1.9+t*.19))*.45;float hu=.5+.25*sin(q.x*1.7+t*.11)+.25*sin(q.y*1.5-t*.23);float e1=(u.x-.5)*(I.x/I.y)*3.4,e2=(u.y-Y.x+.17)*4.6;float ce=exp(-e1*e1-e2*e2);
  o+=vec3(.16,.075,.36)*hu*hu*ce*(.002+.016*k);
  o=pow(o,vec3(1./2.2));o+=(h(gl_FragCoord.xy+fract(t)*61.)-.5)*.016;gl_FragColor=vec4(o,1);}`;
 const tex=(u,i)=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>{const x=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,x);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,m);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.LINEAR);for(const q of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,q,g.CLAMP_TO_EDGE);ok(m)};m.onerror=no;m.src=u;});
 const mide=()=>{const d=Math.min(devicePixelRatio||1,cel?2.4:1.5);W=Math.round(s.clientWidth*d);H=Math.round(s.clientHeight*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;g.viewport(0,0,W,H);}};
 const prep=async()=>{if(!g)return;P=g.createProgram();for(const[t,c]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const x=g.createShader(t);g.shaderSource(x,c);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(P,x);}g.linkProgram(P);g.useProgram(P);
  const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  for(const q of['A','B','R','I','t','k','Y'])U[q]=g.getUniformLocation(P,q);const m=await tex('sala/'+k+'-off.webp?v=5',0);await tex('sala/'+k+'-on.webp?v=5',1);g.uniform1i(U.A,0);g.uniform1i(U.B,1);g.uniform2f(U.I,m.width,m.height);
  // orilla de la repisa, tubo, bastilla y lado donde empieza la ropa (en partes de la imagen)
  g.uniform4f(U.Y,...(cel?[.52,.572,.735,-.1]:[.47,.53,.735,.235]));mide();listo=1;cv.style.opacity=1;};
 const T0=performance.now();let ult=0,baja=0;addEventListener('scroll',()=>{baja=performance.now();},{passive:true});window.FWSala={t:null};
 const paso=ms=>{requestAnimationFrame(paso);if(document.hidden||FWSala.t===null&&(ms-ult<(ver?31:64)||!ver&&ms-baja<220||tapada()))return;ult=ms;const t=FWSala.t===null?(ms-T0)/1000:FWSala.t,q=luz(t);
  if(listo){g.uniform2f(U.R,W,H);g.uniform1f(U.t,t);g.uniform1f(U.k,q);g.drawArrays(g.TRIANGLES,0,3);}};
 // con una prenda, el menú o la bolsa abiertos la sala descansa; al bajar por la lista también, para que se mueva suave
 const pv=document.getElementById('pv'),tapada=()=>pv&&!pv.hidden;
 addEventListener('resize',()=>listo&&mide());requestAnimationFrame(paso);
 // la sala nítida se prepara cuando la página ya cargó, para no estorbar a las prendas
 const ya=()=>prep().catch(e=>{console.warn('sala',e);});if(document.readyState==='complete')setTimeout(ya,300);else addEventListener('load',()=>setTimeout(ya,300));
})();
