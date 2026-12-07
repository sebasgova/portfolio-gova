(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;if(reduce)document.body.classList.add('built');setTimeout(function(){document.body.classList.add('built')},9000);
var FLOAT_ICONS=false;/* true = además de los del escritorio del monitor, iconos flotando fuera de él */
function cl(x,a,b){return Math.max(a,Math.min(b,x))}
function sm(a,b,x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)}
function pad(n){return(n<10?'0':'')+n}
/* ===== EDITA AQUÍ: contenido de cada caso (vacío = "Por completar") ===== */
var CLIPS=[['Bluetunnel','assets/video/Bluetunnel.mp4'],['Jakematte','assets/video/Jake.mp4'],['Willyrex Minecraft','assets/video/Willy.mp4'],['Ceci','assets/video/Guille2.mp4']];
var CASES={
 'Bluetunnel':{reto:'',bruto:'',decisiones:'',propio:'',terceros:'',transformacion:'',audit:null},
 'Jakematte':{reto:'',bruto:'',decisiones:'',propio:'',terceros:'',transformacion:'',audit:null},
 'Willyrex Minecraft':{reto:'',bruto:'',decisiones:'',propio:'',terceros:'',transformacion:'',audit:null},
 'Ceci':{reto:'',bruto:'',decisiones:'',propio:'',terceros:'',transformacion:'',audit:null}
 /* audit: [plantilla, modificado, propio] en %, p. ej. [10,25,65] */
};
/* ===== caso + ficha de autoría ===== */
var dlg=$('#dlg'),dv=$('#dv');
function dl(el,rows){el.innerHTML='';rows.forEach(function(r){var t=document.createElement('dt'),d=document.createElement('dd');t.textContent=r[0];d.textContent=r[1]||'Por completar';if(!r[1])d.className='todo';el.appendChild(t);el.appendChild(d)})}
function openCase(i){var n=CLIPS[i][0],k=CASES[n]||{};$('#dt').textContent=n;
 dl($('#d1'),[['Reto',k.reto],['Material en bruto',k.bruto],['Decisiones',k.decisiones]]);
 dl($('#d2'),[['Creación propia',k.propio],['De terceros',k.terceros],['Transformación',k.transformacion]]);
 var a=$('#aud'),ok=k.audit&&k.audit.length===3;a.className='audit'+(ok?'':' todo');a.innerHTML='<i></i><i></i><i></i>';
 dv.src=CLIPS[i][1];dlg.showModal();dv.play().catch(function(){});
 if(ok)requestAnimationFrame(function(){$$('i',a).forEach(function(e,j){e.style.flex=k.audit[j]})})}
function closeD(){dv.pause();dlg.close()}$('#dx').addEventListener('click',closeD);dlg.addEventListener('click',function(e){if(e.target===dlg)closeD()});
/* ===== proceso y formulario ===== */
var D=['Me cuentas el video, el estilo y la fecha. Aquí empieza el criterio: entender qué quieres que sienta quien lo vea.','Armo la primera versión: primero la emoción, luego la historia y después el ritmo.','Ajustamos con tus comentarios. Cada cambio se discute por lo que aporta al video, no por moda.','Recibes el video listo para subir, con el color final y, si lo pides, la ficha de qué fue propio y qué de terceros.'];
var sc=$('#scrub'),cp=$$('#lanes .clip'),pd=$('#pdesc');pd.textContent=D[0];
sc.addEventListener('input',function(){var i=Math.min(3,Math.floor(+sc.value));cp.forEach(function(c,j){c.classList.toggle('on',j===i)});pd.textContent=D[i]});
$('#form').addEventListener('submit',function(e){e.preventDefault();var n=$('#n').value.trim(),m=$('#e').value.trim(),t=$('#m').value.trim(),v=/^\S+@\S+\.\S+$/.test(m);
 $('#en').textContent=n?'':'Escribe tu nombre.';$('#ee').textContent=v?'':'Escribe un correo válido.';$('#em').textContent=t?'':'Cuéntame qué necesitas.';
 if(n&&v&&t)location.href='mailto:sebasgova04@gmail.com?subject='+encodeURIComponent($('#t').value+' — '+n)+'&body='+encodeURIComponent(t+'\n\n'+n+' · '+m)});
/* ===== recorrido: progreso, overlays, HUD, navegación ===== */
var rclks=$$('.rclk'),sTs=$$('.sceneT'),bd=document.body,J=$('#journey'),ovs=$$('.ov'),play=$('#play'),P=0,PR=0,mx=0,my=0,active=0;
var W7=.58,E11=.74;/* umbrales de scroll: Windows 7 al entrar a la cinta, Windows 11 después */
var SC=[[0,'Apertura'],[.1,'Selección'],[.47,'Entrando'],[.6,'Cinta'],[.93,'Entrega']];
function span(){return Math.max(1,J.offsetHeight-innerHeight)}
function overlays(){ovs.forEach(function(o){var a=+o.dataset.a,b=+o.dataset.b,v=sm(a,a+.025,PR)*(1-sm(b-.025,b,PR));o.style.opacity=v;o.style.visibility=v>.01?'visible':'hidden';o.style.transform='translateY('+((1-v)*24)+'px)'})}
function hud(){play.style.transform='scaleX('+cl(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight),0,1)+')';
 var n='Apertura';SC.forEach(function(x){if(PR>=x[0])n=x[1]});n=PR>1?'Proceso':n;sTs.forEach(function(e){e.textContent=n});
 /* épocas de Windows ligadas al avance: XP (home, carrusel y entrada al monitor) -> 7 (dentro del VHS) -> 11 (final) */
 var os=PR>E11?'e11':PR>W7?'w7':'xp';bd.classList.toggle('in',PR>.5);bd.classList.toggle('xp',os==='xp');bd.classList.toggle('w7',os==='w7');bd.classList.toggle('e11',os==='e11')}
/* reloj de la bandeja (hora real, no timecode) */
function tick(){var t=new Date().toLocaleTimeString('es-CO',{hour:'numeric',minute:'2-digit'});rclks.forEach(function(c){c.textContent=t})}tick();setInterval(tick,15000);
function goto(p){scrollTo({top:p*span(),behavior:reduce?'auto':'smooth'})}
$$('[data-go]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();goto(+a.dataset.go)})});
var smn=$('#sm');function smc(){smn.hidden=true}
$$('.st').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();smn.hidden=!smn.hidden})});
smn.addEventListener('click',function(e){if(e.target.closest('a'))smc()});addEventListener('click',function(e){if(!e.target.closest('#sm'))smc()});addEventListener('keydown',function(e){if(e.key==='Escape')smc()});
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function setCap(i){if(i===active&&$('#ct').textContent===CLIPS[i][0])return;active=i;$('#ct').textContent=CLIPS[i][0];$('#cn').textContent=pad(i+1)+' / 04'}
/* ===== ESCENA 3D ===== */
try{
 if(!window.THREE)throw 0;var T=THREE;
 var R=new T.WebGLRenderer({canvas:$('#gl'),antialias:false,powerPreference:'high-performance'});
 R.setPixelRatio(1);R.setClearColor(0x07060b);
 var S=new T.Scene(),C=new T.PerspectiveCamera(38,1,.08,120);S.fog=new T.FogExp2(0x07060b,.026);
 /* entorno de estudio para reflejos */
 var E=new T.Scene();E.background=new T.Color(0x05060a);
 function panel(w,h,x,y,z,c,k){var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)}
 panel(12,2,0,6,3,0xffffff,7);panel(2,10,-7,0,2,0xffffff,4);panel(2,9,7,0,-2,0xff6b66,6);panel(12,3,0,-6,1,0xffd6d6,3);panel(9,9,0,0,-8,0xffffff,1.4);
 S.environment=new T.PMREMGenerator(R).fromScene(E,.02).texture;
 function lin(h){return new T.Color(h).convertSRGBToLinear()}
 function std(c,r,m,ei){return new T.MeshStandardMaterial({color:lin(c),roughness:r,metalness:m||0,envMapIntensity:ei==null?.3:ei})}
 /* videos -> texturas */
 var FILE_VID=location.protocol==='file:'&&window.GOVA_VIDEO_B64;
 function vsrc(c){if(!FILE_VID)return c[1];var k=c[1].split('/').pop().replace(/\.mp4$/,''),d=window.GOVA_VIDEO_B64[k];if(!d)return c[1];var b=atob(d),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([u],{type:'video/mp4'}))}
 var vids=CLIPS.map(function(c){var v=document.createElement('video');v.src=vsrc(c);v.muted=true;v.loop=true;v.playsInline=true;v.preload='auto';v.setAttribute('playsinline','');return v});
 var texs=vids.map(function(v){var t=new T.VideoTexture(v);t.encoding=T.sRGBEncoding;t.minFilter=T.LinearFilter;t.generateMipmaps=false;return t});
 function vmat(i){return new T.MeshBasicMaterial({map:texs[i]})}
 /* suelo y brillo bajo la PC */
 var fl=new T.Mesh(new T.PlaneGeometry(220,220),std(0x0d0b12,.85,0,.15));fl.rotation.x=-Math.PI/2;fl.position.z=-50;S.add(fl);
 var gc=document.createElement('canvas');gc.width=gc.height=256;var gx=gc.getContext('2d'),gg=gx.createRadialGradient(128,128,0,128,128,128);gg.addColorStop(0,'rgba(190,120,255,.26)');gg.addColorStop(1,'rgba(190,120,255,0)');gx.fillStyle=gg;gx.fillRect(0,0,256,256);
 var glow=new T.Mesh(new T.PlaneGeometry(18,18),new T.MeshBasicMaterial({map:new T.CanvasTexture(gc),transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));glow.rotation.x=-Math.PI/2;glow.position.set(0,.02,1);S.add(glow);
 /* ---- PC retro ---- */
 var pc=new T.Group();pc.rotation.y=-.5;S.add(pc);
 var beige=std(0xb9ad9d,.6,0,.3),dark=std(0x17171b,.5,0,.2);
 function bx(w,h,d,m,x,y,z,rx){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;pc.add(o);return o}
 bx(3.3,.36,1.8,beige,0,.18,.45);bx(1.7,.34,1.1,beige,0,.52,-.1);
 var kg=new T.BoxGeometry(.17,.08,.17),keys=new T.InstancedMesh(kg,dark,70),mm=new T.Object3D(),q=0;
 for(var r=0;r<5;r++)for(var c=0;c<14;c++){mm.position.set(-1.35+c*.2+(c>10?.1:0),.42+r*.012,.05+r*.2);mm.rotation.x=-.1;mm.updateMatrix();keys.setMatrixAt(q++,mm.matrix)}
 keys.position.set(0,.02,.55);pc.add(keys);
 var fg=new T.CylinderGeometry(1.6,.95,1.35,4,1);fg.rotateY(Math.PI/4);fg.rotateX(Math.PI/2);fg.scale(1,.82,1);
 var body=new T.Mesh(fg,beige);body.position.set(0,1.62,-.3);pc.add(body);
 bx(2.55,2.0,.14,beige,0,1.62,.4);bx(2.05,1.58,.05,dark,0,1.62,.48);
 var sc2=document.createElement('canvas');sc2.width=640;sc2.height=480;var sx2=sc2.getContext('2d'),stx=new T.CanvasTexture(sc2),ICV=null,ldr=0;stx.encoding=T.sRGBEncoding;
 /* marca GOVA dibujada con su contorno real (sin imágenes: evita texturas «contaminadas» al abrir desde file://) */
 function mark(x,cx,cy,w){var L=window.GOVA_LOGO;if(!L||!L.G)return;var k=w/(window.GOVA_LOGO_W||480);x.fillStyle='#d41f1f';['G','O','V','A'].forEach(function(n){var q=L[n];x.beginPath();for(var j=0;j<q.length;j+=2){var px=cx+q[j]*k,py=cy-q[j+1]*k;if(j)x.lineTo(px,py);else x.moveTo(px,py)}x.closePath();x.fill()})}
 function cld(x,cx,cy,s){[[0,0,1],[.9,.15,.8],[-.9,.2,.7],[.2,-.5,.8]].forEach(function(o){x.beginPath();x.arc(cx+o[0]*s,cy+o[1]*s,o[2]*s,0,6.3);x.fill()})}
 /* escritorio estilo Windows XP dentro del monitor: fondo, iconos de los programas y barra de tareas */
 function drawScr(t){var x=sx2;x.setTransform(2,0,0,2,0,0);x.shadowBlur=0;
  var g=x.createLinearGradient(0,0,0,180);g.addColorStop(0,'#2a66d2');g.addColorStop(.65,'#78b4ec');g.addColorStop(1,'#c4e2f8');x.fillStyle=g;x.fillRect(0,0,320,240);
  x.fillStyle='rgba(255,255,255,.9)';cld(x,((t*2+60)%380)-30,52,13);cld(x,((t*1.3+220)%380)-30,34,10);cld(x,((t*1.7+140)%380)-30,92,9);
  var h=x.createLinearGradient(0,140,0,240);h.addColorStop(0,'#74c93f');h.addColorStop(.5,'#3f9b22');h.addColorStop(1,'#256c14');x.fillStyle=h;x.beginPath();x.moveTo(0,196);x.bezierCurveTo(70,146,210,134,320,172);x.lineTo(320,240);x.lineTo(0,240);x.closePath();x.fill();
  x.textAlign='center';x.font='10px Tahoma,Verdana,sans-serif';x.shadowColor='rgba(0,0,30,.85)';x.shadowBlur=3;
  var SL=[[0,0],[0,1],[0,2],[1,1],[1,2]];
  function lab(t,cx,y){var w=t.split(' ');if(w.length>1){x.fillText(w[0],cx,y+45);x.fillText(w.slice(1).join(' '),cx,y+55)}else x.fillText(t,cx,y+46)}
  if(ICV)ICV.forEach(function(c,i){var cx=30+SL[i][0]*56,y=8+SL[i][1]*60;x.drawImage(c,cx-17,y,34,34);x.fillStyle='#fff';lab(ICD[i][3],cx,y)});
  mark(x,86,25,30);x.fillStyle='#fff';x.fillText('GOVA',86,54);
  x.shadowBlur=0;
  var b=x.createLinearGradient(0,220,0,240);b.addColorStop(0,'#3f86ec');b.addColorStop(.15,'#245edb');b.addColorStop(1,'#1a46ad');x.fillStyle=b;x.fillRect(0,220,320,20);
  var s=x.createLinearGradient(0,220,0,240);s.addColorStop(0,'#5fba57');s.addColorStop(1,'#2b7f26');x.fillStyle=s;x.beginPath();x.moveTo(0,220);x.lineTo(46,220);x.quadraticCurveTo(58,222,56,230);x.quadraticCurveTo(54,240,46,240);x.lineTo(0,240);x.closePath();x.fill();
  [['#f1511b',6,224],['#80cc28',11,223],['#00adef',6,231],['#fbbc09',11,230]].forEach(function(q){x.fillStyle=q[0];x.fillRect(q[1],q[2],4.5,4.5)});
  x.fillStyle='#fff';x.textAlign='left';x.font='italic bold 12px Trebuchet MS,Tahoma,sans-serif';x.fillText('inicio',18,234);
  x.fillStyle='#1290e6';x.fillRect(272,220,48,20);x.fillStyle='#fff';x.font='10px Tahoma,sans-serif';x.fillText('1:03',284,233);
  stx.needsUpdate=true}
 drawScr(0);var scr=new T.Mesh(new T.PlaneGeometry(1.86,1.4),new T.MeshBasicMaterial({map:stx}));scr.position.set(0,1.62,.58);pc.add(scr);
 var sl=new T.PointLight(0xffd9a8,1.3,12);sl.position.set(0,1.6,2.2);pc.add(sl);
 var pl=new T.PointLight(0x8a5cf0,1.3,22);pl.position.set(-5,3,-2);S.add(pl);S.add(new T.AmbientLight(0x30243a,.55));
 /* ---- carrusel de videos que salen de la pantalla ---- */
 var ring=CLIPS.map(function(c,i){var g=new T.Group(),m=vmat(i),p=new T.Mesh(new T.PlaneGeometry(2.6,1.46),m),f=new T.Mesh(new T.PlaneGeometry(2.74,1.6),new T.MeshBasicMaterial({color:0xe03a3a}));f.position.z=-.01;g.add(f,p);g.visible=false;S.add(g);return{g:g,m:m,f:f,p:p}});
 var scrW=new T.Vector3(),CEN=new T.Vector3(0,3.0,3.6),RAD=2.6;
 /* ---- extras inmersivos ---- */
 var beam=new T.Mesh(new T.CylinderGeometry(1.6,.3,7,28,1,true),new T.MeshBasicMaterial({color:0x9a7bff,transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,side:2,fog:false}));beam.rotation.x=Math.PI/2;beam.position.set(0,1.62,4.1);pc.add(beam);
 function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
 /* DaVinci Resolve: pétalos de color en anillo sobre fondo oscuro */
 function drawDv(x){var cols=['#ef4136','#f7a823','#59b947','#2d9be6','#a95bd6'];cols.forEach(function(c,i){var a=-Math.PI/2+i*Math.PI*2/5;x.fillStyle=c;x.globalAlpha=.94;x.beginPath();x.arc(80+Math.cos(a)*26,82+Math.sin(a)*26,23,0,6.3);x.fill()});x.globalAlpha=1;x.fillStyle='#1b1c20';x.beginPath();x.arc(80,82,11,0,6.3);x.fill()}
 /* Blender: anillo naranja con brazos, lente azul */
 function drawBl(x){x.lineCap='round';x.strokeStyle='#f5792a';x.fillStyle='#f5792a';x.lineWidth=15;x.beginPath();x.moveTo(60,70);x.lineTo(22,94);x.stroke();x.beginPath();x.moveTo(58,122);x.lineTo(34,122);x.stroke();
  x.lineWidth=19;x.beginPath();x.arc(98,88,42,0,6.3);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(98,88,31,0,6.3);x.fill();x.fillStyle='#265787';x.beginPath();x.arc(98,88,28,0,6.3);x.fill();x.fillStyle='#5aa8ee';x.beginPath();x.arc(98,88,20,0,6.3);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(98,88,10,0,6.3);x.fill()}
 function iconCv(t,bg,fg,flat){var c=document.createElement('canvas');c.width=c.height=160;var x=c.getContext('2d');x.shadowColor=flat?'rgba(0,0,0,.4)':'rgba(255,120,110,.6)';x.shadowBlur=flat?10:22;
  if(bg==='bl'){drawBl(x);return c}
  if(bg==='dv'){x.fillStyle='#1b1c20';rr(x,18,18,124,124,30);x.fill();x.shadowBlur=0;drawDv(x);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;rr(x,18,18,124,124,30);x.stroke();return c}
  x.fillStyle=bg;
  rr(x,18,18,124,124,30);x.fill();x.shadowBlur=0;x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=2;x.stroke();x.fillStyle=fg;x.font='800 62px "Inter Tight",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,80,84);return c}
 function icon(t,bg,fg){var c=iconCv(t,bg,fg);
  var tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;return tx}
 var scrL=new T.Vector3(0,1.62,.7),IB=[[-1.95,2.35,1.2],[-1.25,3.15,1.6],[1.25,3.2,1.4],[2.0,2.2,1.3],[0,3.7,1.0]];
 var ICD=[['Pr','#00005b','#9999ff','Premiere'],['Ae','#00005b','#d291ff','After Effects'],['Dv','dv','#ffffff','DaVinci Resolve'],['Fg','#1e1e1e','#f24e1e','Figma'],['Bl','bl','#ffffff','Blender']];
 function mkIc(){ICV=ICD.map(function(d){return iconCv(d[0],d[1],d[2],true)})}
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mkIc);else mkIc();
 var icons=(FLOAT_ICONS?ICD:[]).map(function(d){var sp=new T.Sprite(new T.SpriteMaterial({map:icon(d[0],d[1],d[2]),transparent:true,fog:false,depthWrite:false}));pc.add(sp);return sp});
 function tsp(txt,sz,x,y,z){var c=document.createElement('canvas');c.width=512;c.height=128;var g=c.getContext('2d');g.font='400 80px VT323,monospace';g.fillStyle='#fff';g.shadowColor='#ff5d58';g.shadowBlur=18;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,66);
  var tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;var s2=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,opacity:.45,fog:false,depthWrite:false}));s2.scale.set(sz*4,sz,1);s2.position.set(x,y,z);s2.userData.y=y;S.add(s2);return s2}
 var tsps=[['REC ●',-5.6,3.8,2],['00:00:12:04',5.8,2.0,3],['EMOCIÓN',-6.2,.9,5],['RITMO',6.4,4.3,1],['HISTORIA',-4.2,5.2,-1],['AUTORÍA',4.6,.8,6],['PLAY ▶',3.4,5,-1]].map(function(a){return tsp(a[0],.75,a[1],a[2],a[3])});
 /* ---- cassette VHS ---- */
 var cas=new T.Group();cas.position.set(0,2.4,-18);S.add(cas);
 cas.add(new T.Mesh(new T.BoxGeometry(4.4,2.5,.72),std(0x15151a,.35,.2,.6)));
 var lc=document.createElement('canvas');lc.width=640;lc.height=240;var lx=lc.getContext('2d');lx.fillStyle='#ece6d8';lx.fillRect(0,0,640,240);lx.fillStyle='#e03a3a';lx.fillRect(0,0,640,70);lx.fillStyle='#fff';lx.font='bold 46px sans-serif';lx.fillText('GOVA',24,52);lx.fillStyle='#111';lx.font='bold 54px sans-serif';lx.fillText('DETRÁS DEL CORTE',24,150);lx.font='30px monospace';lx.fillText('VHS · SP · T-120 · REC',24,210);
 var lt=new T.CanvasTexture(lc);lt.encoding=T.sRGBEncoding;var lab=new T.Mesh(new T.PlaneGeometry(3.5,1.31),new T.MeshBasicMaterial({map:lt}));lab.position.set(0,.55,.37);cas.add(lab);
 var win=new T.Mesh(new T.PlaneGeometry(2.6,.62),new T.MeshBasicMaterial({color:0x050508}));win.position.set(0,-.55,.37);cas.add(win);
 var reels=[-.95,.95].map(function(x){var g=new T.Group(),ring=new T.Mesh(new T.TorusGeometry(.26,.07,8,28),new T.MeshBasicMaterial({color:0xb8b5ae}));g.add(ring);for(var k=0;k<3;k++){var t=new T.Mesh(new T.BoxGeometry(.08,.3,.04),new T.MeshBasicMaterial({color:0xb8b5ae}));t.rotation.z=k*Math.PI/3;g.add(t)}g.position.set(x,-.55,.4);cas.add(g);return g});
 var cl1=new T.PointLight(0xffffff,2.4,16);cl1.position.set(0,4,-13);S.add(cl1);var cl2=new T.PointLight(0xff4a44,2.6,16);cl2.position.set(4,1,-14);S.add(cl2);
 /* ---- cinta: cinta magnética con cuadros de video ---- */
 var ribbon,curve=new T.CatmullRomCurve3([[0,1.2,-17.6],[-1.2,.8,-15],[-3.2,1.2,-15.4],[-4.6,2,-18.5],[-3,3,-23],[1.5,2.6,-27],[4,1.8,-33],[1,1.6,-39],[-3,2.4,-45],[0,2.4,-52]].map(function(a){return new T.Vector3(a[0],a[1],a[2])}),false,'catmullrom',.5);
 (function(){var N=500,pos=[],idx=[],up=new T.Vector3(0,1,0);for(var i=0;i<=N;i++){var u=i/N,p=curve.getPointAt(u),t=curve.getTangentAt(u),s=new T.Vector3().crossVectors(t,up).normalize(),n=new T.Vector3().crossVectors(s,t),a=u*Math.PI*5,w=.2,sx=s.clone().multiplyScalar(Math.cos(a)).addScaledVector(n,Math.sin(a));
  pos.push(p.x+sx.x*w,p.y+sx.y*w,p.z+sx.z*w,p.x-sx.x*w,p.y-sx.y*w,p.z-sx.z*w);if(i<N){var k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  ribbon=new T.Mesh(g,new T.MeshStandardMaterial({color:lin(0x3a231d),metalness:.7,roughness:.3,side:2,emissive:0x4a0d0d,envMapIntensity:.8,transparent:true}));S.add(ribbon)})();
 var FU=[.08,.2,.34,.48,.62,.76,.88],frames=FU.map(function(u,i){var g=new T.Group(),p=curve.getPointAt(u),t=curve.getTangentAt(u),pl2=new T.Mesh(new T.PlaneGeometry(2.5,1.4),vmat(i%4)),fr=new T.Mesh(new T.PlaneGeometry(2.66,1.56),new T.MeshBasicMaterial({color:0x120c0d}));fr.position.z=-.01;g.add(fr,pl2);g.position.copy(p);g.rotation.y=Math.atan2(-t.x,-t.z)*.35;S.add(g);return g});
 /* ---- logo GOVA en cristal (final): contorno real de assets/img/logo-gova.png (js/logo-data.js), extruido ---- */
 var LOGO_W=7.4,LOGO_H=LOGO_W*439/480,LOGO_Y=3.95,/* base del logo ≈ 0.55 sobre el suelo (antes se hundía y se cortaba) */LOGO_Z=-62,LG=window.GOVA_LOGO||{},LSC=LOGO_W/(window.GOVA_LOGO_W||480);
 var gm=new T.MeshPhysicalMaterial({color:lin(0xc90f0f),roughness:.2,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.2,emissive:0x2c0404});
 var logo=new T.Group();logo.position.set(0,LOGO_Y,LOGO_Z);S.add(logo);
 var pcs=(LG.G?['G','O','V','A']:[]).map(function(n,i){var pt=LG[n],sh=new T.Shape();
  for(var j=0;j<pt.length;j+=2){if(j)sh.lineTo(pt[j],pt[j+1]);else sh.moveTo(pt[j],pt[j+1])}sh.closePath();
  var geo=new T.ExtrudeGeometry(sh,{depth:64,bevelEnabled:true,bevelThickness:9,bevelSize:6,bevelOffset:-6,bevelSegments:4,curveSegments:1});geo.translate(0,0,-32);
  var m=new T.Mesh(geo,gm);m.scale.setScalar(LSC);logo.add(m);var a=i*1.9+.5;return{m:m,s:[Math.cos(a)*14,Math.sin(a)*9,-6-i*3]}});
 var gl1=new T.PointLight(0xffffff,2.2,34);gl1.position.set(0,7.3,-50);S.add(gl1);var gl2=new T.PointLight(0xff4a44,2,34);gl2.position.set(-7,1.3,-52);S.add(gl2);
 /* ---- polvo ---- */
 var dp=[],dn=900;for(var d=0;d<dn;d++)dp.push((Math.random()-.5)*34,Math.random()*9,-70+Math.random()*80);
 var dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(dp,3));
 S.add(new T.Points(dg,new T.PointsMaterial({size:.05,color:0xffd9c9,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false})));
 /* ---- post: VHS + CRT ---- */
 var W=1,H=1,rt=new(R.capabilities.isWebGL2?T.WebGLMultisampleRenderTarget:T.WebGLRenderTarget)(2,2,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat});
 var pm=new T.ShaderMaterial({uniforms:{t:{value:rt.texture},time:{value:0},g:{value:0},k:{value:.45},res:{value:new T.Vector2(1,1)}},depthTest:false,
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform sampler2D t;uniform float time,g,k;uniform vec2 res;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
  'void main(){vec2 c=vUv*2.-1.;c*=1.+dot(c,c)*(.012+.03*k);vec2 uv=c*.5+.5;if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.){gl_FragColor=vec4(0.,0.,0.,1.);return;}'+
  'float y=uv.y;float band=smoothstep(.07,0.,abs(y-fract(1.-time*.07)));float jit=h(vec2(floor(y*90.),floor(time*10.)))-.5;'+
  'float wob=k*(sin(y*30.+time*3.)*.0007+jit*(.0012+.006*g)+band*(.008+.02*g)*sin(y*80.+time*20.));float off=k*(.0009+.004*g+band*.003);vec2 p=vec2(uv.x+wob,uv.y);'+
  'vec3 col=vec3(texture2D(t,p+vec2(off,0.)).r,texture2D(t,p).g,texture2D(t,p-vec2(off,0.)).b);vec3 bl=vec3(0.);'+
  'for(int i=0;i<8;i++){float a=float(i)*.785398;vec2 d=vec2(cos(a),sin(a))/res;bl+=texture2D(t,p+d*8.).rgb+texture2D(t,p+d*20.).rgb;}'+
  'bl/=16.;col+=max(bl-.55,0.)*.55;col*=1.-k*.07*(.5-.5*sin(uv.y*res.y*3.14159));col+=(h(uv*res+time)-.5)*(.045+.03*g)*k;'+
  'col=mix(col,vec3(dot(col,vec3(.299,.587,.114))),.1)*vec3(1.04,1.,.97);col*=smoothstep(1.3,.4,length(c));col=1.-exp(-col*1.3);col=pow(max(col,0.),vec3(1./2.2));gl_FragColor=vec4(col,1.);}'});
 var VK=.45;/* intensidad del efecto VHS: 0 = apagado, .45 = suave, 1 = intenso */
 var qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);qs.add(new T.Mesh(new T.PlaneGeometry(2,2),pm));
 /* ---- trayectoria de cámara ---- */
 var K,KC,KL,KP=[0,.1,.46],V3=function(a){return new T.Vector3(a[0],a[1],a[2])},KC2,KL2,FP=new T.Vector3(),FLk=new T.Vector3(),nW=new T.Vector3(),D0=3.4,EXD=1.4;
 function buildKeys(){var por=C.aspect<.9,x0=por?-.2:-1.7;K=[[[1.6,1.55,8.4],[x0,por?1.9:1.25,0]],[[.4,2.2,11.6],[0,2.5,2.4]],[[0,2.3,11],[0,2.5,2.8]]];
  KC=new T.CatmullRomCurve3(K.map(function(k){return V3(k[0])}),false,'catmullrom',.5);KL=new T.CatmullRomCurve3(K.map(function(k){return V3(k[1])}),false,'catmullrom',.5);
  /* entrada al monitor: eje exacto = centro de la pantalla + su normal (la cámara entra siempre por el centro) */
  pc.updateMatrixWorld(true);scr.getWorldPosition(scrW);scr.getWorldDirection(nW);nW.y=0;nW.normalize();
  var E=scrW.clone().addScaledVector(nW,-EXD);
  KC2=new T.CatmullRomCurve3([E,V3([0,1.9,-7]),V3([0,2.1,-14.8])],false,'catmullrom',.5);
  KL2=new T.CatmullRomCurve3([E.clone().addScaledVector(nW,-D0),V3([0,2.3,-16]),V3([0,1.9,-19])],false,'catmullrom',.5);
  /* plano final: el logo completo y de frente, algo elevado para dejar sitio al texto */
  var th=Math.tan(C.fov*Math.PI/360),D=Math.max(LOGO_H/(2*.45*th),LOGO_W/(.86*2*th*C.aspect)),dy=.125*2*D*th;
  FP.set(0,LOGO_Y-dy,LOGO_Z+D);FLk.set(0,LOGO_Y-dy,LOGO_Z)}
 function size(){W=innerWidth;H=innerHeight;var dp=Math.min(devicePixelRatio,1.5);R.setPixelRatio(dp);R.setSize(W,H,false);rt.setSize(Math.round(W*dp),Math.round(H*dp));pm.uniforms.res.value.set(W*dp,H*dp);C.aspect=W/H;C.fov=C.aspect<.9?52:38;C.updateProjectionMatrix();buildKeys()}
 size();addEventListener('resize',size);
 var cp1=new T.Vector3(),cl3=new T.Vector3(),tp=new T.Vector3(),ray=new T.Raycaster(),clk=new T.Clock(),ready=false,t0=0,lastP=0;
 function camAt(p){
  if(p<KP[KP.length-1]){var i=0;while(i<KP.length-2&&p>KP[i+1])i++;var u=(i+cl((p-KP[i])/(KP[i+1]-KP[i]),0,1))/(KP.length-1);KC.getPoint(u,cp1);KL.getPoint(u,cl3)}
  else if(p<.56){
   if(p<.49){var a0=sm(.46,.49,p);KC.getPoint(1,cp1);KL.getPoint(1,cl3);cp1.lerp(tp.copy(scrW).addScaledVector(nW,D0),a0);cl3.lerp(scrW,a0)}
   else{var x=(p-.49)/.07,d=D0-(D0+EXD)*Math.pow(x,1.5);cp1.copy(scrW).addScaledVector(nW,d);cl3.copy(cp1).addScaledVector(nW,-D0)}}
  else if(p<.64){var u3=(p-.56)/.08;KC2.getPoint(u3,cp1);KL2.getPoint(u3,cl3)}
  else{var u2=cl((p-.64)/.29,0,1)*.93,a=curve.getPointAt(u2),b=curve.getPointAt(Math.min(u2+.06,1));cp1.set(a.x,a.y+.9,a.z+2.8);cl3.set(b.x,b.y+.2,b.z);var w=sm(.86,.95,p);if(w>0){cp1.lerp(FP,w);cl3.lerp(FLk,w)}}}
 addEventListener('click',function(e){if(e.target.closest('button,a,input,dialog,select,textarea,header,section,footer'))return;if(PR<.2||PR>.46)return;
  ray.setFromCamera({x:e.clientX/W*2-1,y:-(e.clientY/H*2-1)},C);var h=ray.intersectObjects(ring.map(function(r){return r.p}));if(h.length){var i=ring.map(function(r){return r.p}).indexOf(h[0].object);if(i>-1)openCase(i)}});
 /* ---- animación de entrada: la escena se "construye" pieza por pieza ---- */
 var BR=reduce?[]:pc.children.filter(function(o){return o.isMesh||o.isInstancedMesh}).map(function(o,i){return{o:o,p:o.position.clone(),s:o.scale.clone(),r:o.rotation.clone(),d:.04+i*.08}}),tb=-1,fr=0,bt=reduce?1:0,ROT0=pc.rotation.y;
 function eo(x){x=1-x;return 1-x*x*x}
 function build(t){var q=tb<0?-9:t-tb,e=Math.max(0,Math.min(1,q/1.7));bt=tb<0?0:e;
  BR.forEach(function(b){var k=Math.max(0,Math.min(1,(q-b.d)/.6)),w=eo(k),v=1-w;b.o.visible=k>0;
   b.o.position.set(b.p.x,b.p.y+(b.o.isInstancedMesh?0:.5)*v,b.p.z);var s=Math.max(.001,w);b.o.scale.set(b.s.x*s,b.s.y*s,b.s.z*s)});
  pc.rotation.y=ROT0+(1-eo(Math.min(1,Math.max(0,q)/1.6)))*.35;glow.material.opacity=Math.min(1,Math.max(0,(q-.1)/.9));
  if(q>.8&&!document.body.classList.contains('built'))document.body.classList.add('built')}
 build(0);
 function start(){if(ready)return;ready=true;t0=clk.elapsedTime;vids.forEach(function(v){v.play().catch(function(){})})}
 var left=vids.length;vids.forEach(function(v){v.addEventListener('loadeddata',function(){if(--left<=0)start()},{once:true});v.load()});setTimeout(start,5000);
 addEventListener('pointerdown',function(){vids.forEach(function(v){if(v.paused)v.play().catch(function(){})})},{once:true});
 (function loop(){requestAnimationFrame(loop);var dt=Math.min(clk.getDelta(),.05),t=clk.elapsedTime;if(tb<0&&++fr>6)tb=t;if(bt<1)build(t);
  var raw=scrollY/span();PR=raw;var tgt=cl(raw,0,1);P+=(tgt-P)*(reduce?1:1-Math.exp(-dt*6));var vel=Math.abs(tgt-P)*40,p=P;
  overlays();hud();texs.forEach(function(x){x.update()});
  /* PC y pantalla */
  scr.getWorldPosition(scrW);
  /* carrusel */
  var col=sm(.46,.5,p),s=cl((p-.2)/.26,0,1)*3,fl2=Math.floor(s),rot=(Math.min(fl2,2)+(fl2>=3?1:sm(.3,.7,s-fl2)))*Math.PI/2,ai=((Math.round(rot/(Math.PI/2))%4)+4)%4;
  if(PR>.1&&PR<.5)setCap(ai);
  ring.forEach(function(r,i){var e=sm(.1+i*.02,.17+i*.02,p)*(1-col),th=i*Math.PI/2-rot,act=Math.max(0,Math.cos(th)),sx=CEN.x+Math.sin(th)*RAD,sz=CEN.z+Math.cos(th)*RAD;
   r.g.visible=e>.01;r.g.position.set(scrW.x+(sx-scrW.x)*e,scrW.y+(CEN.y+Math.sin(t+i)*.06-scrW.y)*e,scrW.z+(sz-scrW.z)*e);r.g.rotation.y=th*e+(1-e)*-.5;r.g.scale.setScalar(Math.max(.001,e*(.75+.3*act)));
   var b=.35+.65*act;r.m.color.setScalar(b);r.f.material.color.setRGB(.88*act+.1,.2*act+.05,.2*act+.05)});
  var lv=p>.45,rf=1-sm(.86,.94,p);cas.visible=lv;logo.visible=p>.78;ribbon.visible=lv&&rf>.01;ribbon.material.opacity=rf;frames.forEach(function(f){f.visible=lv&&rf>.01;f.scale.setScalar(Math.max(.001,rf))});
  if(t-ldr>.1){ldr=t;drawScr(t)}
  var ie=ready?sm(0,2.2,t-t0):0,ic=(1-sm(.06,.13,p))*ie;
  icons.forEach(function(sp,i){var b=IB[i];sp.visible=ic>.01;sp.position.set(scrL.x+(b[0]-scrL.x)*ic+Math.sin(t*.7+i*1.3)*.1*ic,scrL.y+(b[1]-scrL.y)*ic+Math.cos(t*.9+i)*.12*ic,scrL.z+(b[2]-scrL.z)*ic);sp.scale.setScalar(.55*ic+.001);sp.material.opacity=ic});
  beam.visible=p<.5;beam.material.opacity=.02+.06*(1-sm(.1,.2,p))*ie;
    tsps.forEach(function(s2,i){s2.visible=p<.5;s2.position.y=s2.userData.y+Math.sin(t*.6+i)*.25;s2.material.opacity=.45*(1-sm(.42,.5,p))*ie});
  /* cinta y logo */
  cas.rotation.y=Math.sin(t*.4)*.18+(p-.6)*.8;reels.forEach(function(g,i){g.rotation.z=-t*1.4*(i?1:1.2)-p*40});
  var k=sm(.84,.965,p),ik=1-k;pcs.forEach(function(q,i){var m=q.m,w=ik*ik;m.position.set(q.s[0]*ik,q.s[1]*ik+Math.sin(t*.8+i*1.7)*.25*ik,q.s[2]*ik);m.rotation.set(w*(2.4+i*1.1)+Math.sin(t*.7+i)*.18*ik,w*(-3+i*1.7),w*(1.5-i*.9))});
  logo.rotation.y=Math.sin(t*.5)*.05*k+mx*.1*k;logo.rotation.x=my*.05*k;
  /* cámara */
  camAt(p);var par=cl(1-sm(.44,.49,p)+sm(.56,.62,p),0,1);C.position.copy(cp1);C.position.x+=mx*.5*par;if(bt<1){var ib=1-eo(Math.min(1,Math.max(0,tb<0?0:(t-tb)/1.8)));C.position.z+=ib*1.6;C.position.y+=ib*.3}C.position.y-=my*.3*par;C.lookAt(cl3);C.rotateZ(cl((tgt-P)*10,-1,1)*.03);
  /* render + VHS */
  pm.uniforms.time.value=t;pm.uniforms.k.value=VK*(1-.5*sm(.7,.95,p));S.fog.density=.026*(1-.7*sm(.85,.95,p));pm.uniforms.g.value=(reduce?0:.04)+Math.min(vel,1.2)*.6+Math.exp(-Math.pow((p-.54)*45,2))*1.1+Math.exp(-Math.pow((p-.645)*60,2))*.5;
  R.setRenderTarget(rt);R.render(S,C);R.setRenderTarget(null);R.render(qs,qc)})();
}catch(err){document.body.classList.remove('xp','w7');document.body.classList.add('nogl','e11');document.body.classList.add('built');window.__gova_err=err}
})();
