/* Al-Hara — the old village (Camel Run Jordan) */
(function(){
'use strict';
const TH=window.THREE;TH.ColorManagement.legacyMode=false;
const {S,curU,saveUsers,refresh,T2,tone,sfx,fmtN,G,LS,show,playUI,goMenu,lvOf,lvNeed,addXP,LVMAX,ac}=window.__CR;
const AR=()=>S.lang==='ar',PI=Math.PI,TAU=PI*2;
const cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
const angD=(a,b)=>((b-a+PI)%TAU+TAU)%TAU-PI,angDamp=(a,b,k,dt)=>a+angD(a,b)*(1-Math.exp(-k*dt));
let _s=777;const rnd=()=>{_s=(_s*16807)%2147483647;return(_s-1)/2147483646};
const DT=window.DT={on:false};

/* ---------- textures ---------- */
function cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
let ANISO=8;function tex(c,rx,ry,srgb){const t=new TH.CanvasTexture(c);t.wrapS=t.wrapT=TH.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=ANISO;t.minFilter=TH.LinearMipmapLinearFilter;if(srgb!==false)t.encoding=TH.sRGBEncoding;return t}
function noise(g,w,h,n,a,b,al){for(let i=0;i<n;i++){g.fillStyle=Math.random()<.5?a:b;g.globalAlpha=al*Math.random();const r=Math.random()*3+1;g.fillRect(Math.random()*w,Math.random()*h,r,r)}g.globalAlpha=1}
function texPlaster(){const S=512,c=cvs(S,S),g=c.getContext('2d');g.fillStyle='#f2ede5';g.fillRect(0,0,S,S);for(let i=0;i<26;i++){g.globalAlpha=.05;g.fillStyle=i%2?'#b8a88e':'#ffffff';g.beginPath();g.ellipse(Math.random()*S,Math.random()*S,30+Math.random()*80,12+Math.random()*40,Math.random()*3,0,TAU);g.fill()}g.globalAlpha=1;for(let i=0;i<9000;i++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.35)':'rgba(150,130,100,.28)';const r=Math.random()*1.8+.4;g.fillRect(Math.random()*S,Math.random()*S,r,r)}for(let i=0;i<26;i++){g.strokeStyle='rgba(140,120,90,.035)';g.lineWidth=10+Math.random()*16;const x=Math.random()*S,y=Math.random()*S,a=Math.random()*TAU,l=30+Math.random()*60;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}for(let i=0;i<7;i++){g.strokeStyle='rgba(90,70,50,.18)';g.lineWidth=1;let x=Math.random()*S,y=Math.random()*S;g.beginPath();g.moveTo(x,y);for(let k=0;k<6;k++){x+=(Math.random()-.5)*26;y+=Math.random()*18;g.lineTo(x,y)}g.stroke()}return tex(c)}
function texTiles(){const S=512,c=cvs(S,S),g=c.getContext('2d');g.fillStyle='#a8977a';g.fillRect(0,0,S,S);const n=4,s=S/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=200+Math.random()*16|0,x=i*s+3,y=j*s+3,w=s-6;const gr=g.createLinearGradient(x,y,x+w,y+w);gr.addColorStop(0,`rgb(${v+18},${v+4},${v-20})`);gr.addColorStop(1,`rgb(${v-4},${v-16},${v-38})`);g.fillStyle=gr;g.fillRect(x,y,w,w);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x,y,w,2);g.fillRect(x,y,2,w);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x,y+w-2,w,2);g.fillRect(x+w-2,y,2,w);for(let k=0;k<160;k++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.18)':'rgba(120,100,70,.18)';g.fillRect(x+Math.random()*w,y+Math.random()*w,1.5,1.5)}}return tex(c)}
function texCobble(){const S=512,c=cvs(S,S),g=c.getContext('2d');g.fillStyle='#6e5b44';g.fillRect(0,0,S,S);const n=16,s=S/n;for(let y=0;y<n;y++)for(let x=-1;x<=n;x++){const ox=(y%2)*s/2,cx=x*s+ox+s/2+(Math.random()-.5)*3,cy=y*s+s/2+(Math.random()-.5)*3,w=s*.49,h=s*.46,v=168+Math.random()*30|0,rot=Math.random()*.4;g.save();g.translate(cx,cy);g.rotate(rot);const gr=g.createRadialGradient(-w*.25,-h*.3,2,0,0,w*1.15);gr.addColorStop(0,`rgb(${v+12},${v-2},${v-28})`);gr.addColorStop(1,`rgb(${v-16},${v-30},${v-54})`);g.fillStyle=gr;g.beginPath();g.ellipse(0,0,w,h,0,0,TAU);g.fill();g.restore()}return tex(c)}
function texSand(){const S=512,c=cvs(S,S),g=c.getContext('2d');g.fillStyle='#e2c08e';g.fillRect(0,0,S,S);for(let i=0;i<12000;i++){g.fillStyle=Math.random()<.5?'rgba(250,225,180,.5)':'rgba(190,150,100,.4)';g.fillRect(Math.random()*S,Math.random()*S,1.4,1.4)}for(let i=0;i<40;i++){g.strokeStyle='rgba(180,140,90,.12)';g.lineWidth=2;const y=Math.random()*S;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(S*.3,y-10,S*.6,y+10,S,y);g.stroke()}return tex(c)}
function texSoil(){const S=512,c=cvs(S,S),g=c.getContext('2d');g.fillStyle='#bf9b6a';g.fillRect(0,0,S,S);for(let i=0;i<10000;i++){g.fillStyle=Math.random()<.5?'rgba(220,190,140,.45)':'rgba(130,100,65,.45)';g.fillRect(Math.random()*S,Math.random()*S,1.6,1.6)}for(let i=0;i<120;i++){g.fillStyle='rgba(105,140,65,.4)';g.beginPath();g.arc(Math.random()*S,Math.random()*S,2+Math.random()*6,0,TAU);g.fill()}return tex(c)}
function texBand(){const c=cvs(256,64),g=c.getContext('2d');g.fillStyle='#2f8f86';g.fillRect(0,0,256,64);g.fillStyle='#d4a441';g.fillRect(0,0,256,5);g.fillRect(0,59,256,5);for(let i=0;i<4;i++){const cx=32+i*64,cy=32;g.fillStyle='#f4efe4';g.beginPath();for(let k=0;k<16;k++){const r=k%2?11:20,a=k*PI/8;g.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}g.fill();g.fillStyle='#2f8f86';g.beginPath();g.arc(cx,cy,6,0,TAU);g.fill();g.fillStyle='#d4a441';g.beginPath();g.arc(cx,cy,3,0,TAU);g.fill()}return tex(c)}
function texDome(){const c=cvs(512,256),g=c.getContext('2d');for(let i=0;i<32;i++){g.fillStyle=i%2?'#3a968a':'#45a99c';g.fillRect(i*16,0,16,256)}const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(255,255,255,.18)');gr.addColorStop(.7,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,512,256);g.fillStyle='#d4a441';g.fillRect(0,236,512,20);g.fillStyle='#f4efe4';for(let x=8;x<512;x+=16){g.beginPath();g.arc(x,246,4,0,TAU);g.fill()}return tex(c)}
function texStripes(a,b,n){const c=cvs(64,64),g=c.getContext('2d');for(let i=0;i<n;i++){g.fillStyle=i%2?b:a;g.fillRect(i*64/n,0,64/n+1,64)}return tex(c)}
function texFrond(){const c=cvs(64,256),g=c.getContext('2d');g.strokeStyle='#4f7a2c';g.lineWidth=3;g.beginPath();g.moveTo(32,0);g.lineTo(32,256);g.stroke();for(let y=8;y<250;y+=7){const l=26*Math.sin(Math.PI*y/256)+4;g.strokeStyle=y%14?'#5f9136':'#4c8030';g.lineWidth=3;g.beginPath();g.moveTo(32,y);g.lineTo(32-l,y+12);g.moveTo(32,y);g.lineTo(32+l,y+12);g.stroke()}const t=tex(c);t.wrapS=t.wrapT=TH.ClampToEdgeWrapping;return t}
function texRug(c1,c2,c3){const c=cvs(64,128),g=c.getContext('2d');g.fillStyle=c1;g.fillRect(0,0,64,128);g.strokeStyle=c2;g.lineWidth=4;g.strokeRect(4,4,56,120);g.fillStyle=c3;for(let y=16;y<120;y+=20){g.beginPath();g.moveTo(32,y);g.lineTo(44,y+10);g.lineTo(32,y+20);g.lineTo(20,y+10);g.fill()}g.fillStyle=c2;for(let x=2;x<64;x+=6)g.fillRect(x,124,2,4);return tex(c)}
function texWater(){const c=cvs(128,128),g=c.getContext('2d');g.fillStyle='#4fb3cf';g.fillRect(0,0,128,128);for(let i=0;i<40;i++){g.strokeStyle='rgba(255,255,255,'+(.08+Math.random()*.18)+')';g.lineWidth=1.5;g.beginPath();const x=Math.random()*128,y=Math.random()*128;g.ellipse(x,y,6+Math.random()*10,2+Math.random()*3,0,0,TAU);g.stroke()}return tex(c,2,2)}
function texFlag(){const c=cvs(128,64),g=c.getContext('2d');[['#111',0],['#fff',21.3],['#007a3d',42.6]].forEach(([f,y])=>{g.fillStyle=f;g.fillRect(0,y,128,21.4)});g.fillStyle='#ce1126';g.beginPath();g.moveTo(0,0);g.lineTo(64,32);g.lineTo(0,64);g.fill();g.fillStyle='#fff';g.beginPath();for(let i=0;i<14;i++){const r=i%2?3:7.5,a=-PI/2+i*PI/7;g.lineTo(21+r*Math.cos(a),32+r*Math.sin(a))}g.fill();return tex(c)}
function texTag(txt,sub){const c=cvs(512,128),g=c.getContext('2d');g.font='800 44px Cairo, system-ui, sans-serif';const w1=g.measureText(txt).width;g.font='600 30px Cairo, system-ui, sans-serif';const w2=sub?g.measureText(sub).width:0;const w=Math.min(500,Math.max(w1,w2)+44),x=(512-w)/2,h=sub?112:70,y=(128-h)/2;g.fillStyle='rgba(20,14,8,.62)';g.beginPath();g.moveTo(x+22,y);g.arcTo(x+w,y,x+w,y+h,22);g.arcTo(x+w,y+h,x,y+h,22);g.arcTo(x,y+h,x,y,22);g.arcTo(x,y,x+w,y,22);g.fill();g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font='800 44px Cairo, system-ui, sans-serif';g.fillText(txt,256,sub?y+38:64);if(sub){g.fillStyle='#ffd98a';g.font='600 30px Cairo, system-ui, sans-serif';g.fillText(sub,256,y+82)}return tex(c)}
function tagSprite(txt,sub){const s=new TH.Sprite(new TH.SpriteMaterial({map:texTag(txt,sub),transparent:true,depthWrite:false}));s.scale.set(2.2,.55,1);s.renderOrder=5;return s}

/* ---------- merged geometry builder ---------- */
const _m=new TH.Matrix4(),_q=new TH.Quaternion(),_e=new TH.Euler(),_v=new TH.Vector3(),_sc=new TH.Vector3(),_n3=new TH.Matrix3(),_c=new TH.Color(),_a=new TH.Vector3(),_b=new TH.Vector3();
function MB(){this.p=[];this.n=[];this.c=[];this.u=[]}
/* add geometry with transform; uvm: 'world' (scale) | 'geo' | null */
MB.prototype.add=function(geo,x,y,z,rx,ry,rz,sx,sy,sz,col,uvm,us){const g=geo.index?geo.toNonIndexed():geo;_e.set(rx||0,ry||0,rz||0,'YXZ');_q.setFromEuler(_e);_sc.set(sx,sy,sz);_v.set(x,y,z);_m.compose(_v,_q,_sc);_n3.getNormalMatrix(_m);_c.set(col);
const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;for(let i=0;i<P.count;i++){_a.fromBufferAttribute(P,i).applyMatrix4(_m);_b.fromBufferAttribute(N,i).applyMatrix3(_n3).normalize();this.p.push(_a.x,_a.y,_a.z);this.n.push(_b.x,_b.y,_b.z);this.c.push(_c.r,_c.g,_c.b);
if(uvm==='world'){const s=us||3,ax=Math.abs(_b.x),ay=Math.abs(_b.y),az=Math.abs(_b.z);if(ay>ax&&ay>az)this.u.push(_a.x/s,_a.z/s);else if(ax>az)this.u.push(_a.z/s,_a.y/s);else this.u.push(_a.x/s,_a.y/s)}else if(uvm==='geo'&&U)this.u.push(U.getX(i)*(us||1),U.getY(i)*(us||1));else this.u.push(.5,.5)}return this};
MB.prototype.box=function(x,y,z,w,h,d,col,ry,uvm,us){return this.add(GEO.BOX,x,y+h/2,z,0,ry||0,0,w,h,d,col,uvm,us)};
MB.prototype.mesh=function(mat,cast,recv){if(!this.p.length)return null;const g=new TH.BufferGeometry();g.setAttribute('position',new TH.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new TH.Float32BufferAttribute(this.n,3));g.setAttribute('color',new TH.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new TH.Float32BufferAttribute(this.u,2));g.computeBoundingSphere();const m=new TH.Mesh(g,mat);m.castShadow=!!cast;m.receiveShadow=recv!==false;m.matrixAutoUpdate=false;return m};
/* chunked builders for frustum culling */
const CH=32;function Chunks(){this.m={}}Chunks.prototype.at=function(x,z){const k=Math.floor(x/CH)+','+Math.floor(z/CH);return this.m[k]||(this.m[k]=new MB())};Chunks.prototype.meshes=function(mat,cast,recv){return Object.values(this.m).map(b=>b.mesh(mat,cast,recv)).filter(Boolean)};
const GEO={BOX:new TH.BoxGeometry(1,1,1),CYL:new TH.CylinderGeometry(1,1,1,16),CYL8:new TH.CylinderGeometry(1,1,1,8),SPH:new TH.SphereGeometry(1,14,10),SPHL:new TH.SphereGeometry(1,10,7),SPHS:new TH.SphereGeometry(1,8,6),SPHE:new TH.SphereGeometry(1,6,4),TORS:new TH.TorusGeometry(1,.3,6,12),TORA:new TH.TorusGeometry(1,.16,5,16),HEMI:new TH.SphereGeometry(1,18,8,0,TAU,0,PI/2),CONE:new TH.ConeGeometry(1,1,16),ICO:new TH.IcosahedronGeometry(1,1),ICO0:new TH.IcosahedronGeometry(1,0),TOR:new TH.TorusGeometry(1,.16,8,20)};
function archShape(w,h){const s=new TH.Shape(),r=w/2;s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,h-r);s.absarc(0,h-r,r,0,PI,false);s.lineTo(-r,0);return s}
const JAR=new TH.LatheGeometry([[0,0],[.1,0],[.15,.06],[.18,.17],[.16,.28],[.1,.36],[.07,.4],[.09,.44],[.085,.46]].map(p=>new TH.Vector2(p[0],p[1])),16),LANT=(()=>{const g=new TH.LatheGeometry([[0,0],[.12,0],[.13,.04],[.1,.07],[.11,.25],[.13,.3],[.06,.38],[.02,.46],[.035,.5],[0,.52]].map(p=>new TH.Vector2(p[0],p[1])),10);return g})();
const ARCH=new TH.ExtrudeGeometry(archShape(1,1.7),{depth:1,bevelEnabled:false,curveSegments:8});const ARCHF=new TH.ShapeGeometry(archShape(1,1.7),7);
function passage(W,H,w,h,D){const s=new TH.Shape();s.moveTo(-W/2,0);s.lineTo(W/2,0);s.lineTo(W/2,H);s.lineTo(-W/2,H);s.lineTo(-W/2,0);s.holes.push(archShape(w,h));const g=new TH.ExtrudeGeometry(s,{depth:D,bevelEnabled:false,curveSegments:14});g.translate(0,0,-D/2);return g}

/* ---------- characters (smooth, rounded) ---------- */
const SKN=['#f6d2b4','#e3b48c','#c98d62','#a0673f','#6e4529'],CLOTH={white:'#f4f1ea',beige:'#e3d3b4',grey:'#a3a8ad',navy:'#2b3a67',black:'#2a2832',green:'#1f6b45',red:'#a3242c'},HIJ={white:'#f3eee6',black:'#1d1b25',red:'#b3122a',green:'#0f6b3e',pink:'#e58fb0',blue:'#3a6fb0',sand:'#cfae7c'};
const MATV=new TH.MeshLambertMaterial({vertexColors:true});
let SHM=null;function shmTex(k){if(!SHM){const mk=(a,b)=>{const c=cvs(64,64),g=c.getContext('2d');g.fillStyle=a;g.fillRect(0,0,64,64);g.strokeStyle=b;g.lineWidth=3;g.lineWidth=4;for(let i=0;i<=64;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i,64);g.moveTo(0,i);g.lineTo(64,i);g.stroke()}g.lineWidth=1.5;for(let i=8;i<64;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i,64);g.moveTo(0,i);g.lineTo(64,i);g.stroke()}return tex(c,1.6,1.6)};SHM={red:new TH.MeshLambertMaterial({map:mk('#f6f1ea','#c8102e')}),black:new TH.MeshLambertMaterial({map:mk('#f6f1ea','#1a1a1a')})}}return SHM[k]}
const GC=new TH.CapsuleGeometry(1,1,4,10);
function human(L){L=Object.assign({g:'boy',skin:1,cl:'white',head:'white',hij:'white',face:'mus',robe:null},L||{});const skin=SKN[L.skin]||SKN[1],robe=L.robe||CLOTH[L.cl]||CLOTH.white,girl=L.g==='girl';
const g=new TH.Group(),body=new MB(),drk='#2a1d14';
/* robe (A-line) */
body.add(new TH.CylinderGeometry(.2,girl?.34:.3,1.08,16,1),0,.74,0,0,0,0,1,1,1,robe);body.add(GEO.SPHS,0,1.27,0,0,0,0,.24,.17,.19,robe);
if(!girl)body.add(GEO.BOX,0,1.18,.15,0,0,0,.035,.28,.02,'#e7e0d2');
body.add(GEO.CYL,0,1.4,0,0,0,0,.065,.1,.065,skin);
/* head */
body.add(GEO.SPH,0,1.56,0,0,0,0,.15,.165,.15,skin);body.add(GEO.SPHE,.052,1.585,.141,0,0,0,.021,.026,.014,'#20160f');body.add(GEO.SPHE,-.052,1.585,.141,0,0,0,.021,.026,.014,'#20160f');body.add(GEO.SPHS,0,1.555,.148,0,0,0,.022,.03,.02,skin);
body.add(GEO.BOX,.052,1.622,.14,0,0,.1,.045,.012,.012,'#3a2416');body.add(GEO.BOX,-.052,1.622,.14,0,0,-.1,.045,.012,.012,'#3a2416');
if(!girl&&(L.face==='mus'||L.face==='beard'))body.add(GEO.SPHS,0,1.515,.142,0,0,0,.055,.014,.016,'#3a2416');if(!girl&&L.face==='beard')body.add(GEO.SPHS,0,1.47,.1,0,0,0,.11,.08,.07,'#3a2416');
const hm=new MB();let hmMat=null;
if(girl){const hc=HIJ[L.hij]||HIJ.white;hm.add(GEO.SPH,0,1.6,-.05,0,0,0,.172,.19,.17,hc);hm.add(new TH.CylinderGeometry(.165,.27,.36,20,1,true,PI*.34,PI*1.32),0,1.4,-.04,0,0,0,1,1,1,hc);hm.add(GEO.SPHS,0,1.3,-.01,0,0,0,.27,.08,.22,hc)}
else if(L.head==='none')body.add(GEO.SPH,0,1.63,-.01,0,0,0,.152,.12,.152,'#2a1a10');
else{const hc=L.head==='white'?'#fbfaf7':'#f6f1ea';const tgt=L.head==='white'?hm:null;const hb=tgt||new MB();hb.add(GEO.SPH,0,1.625,-.04,0,0,0,.172,.14,.17,hc,'geo',2);hb.add(new TH.CylinderGeometry(.16,.27,.38,20,1,true,PI*.22,PI*1.56),0,1.45,-.03,0,0,0,1,1,1,hc,'geo',2);if(!tgt){hmMat=shmTex(L.head);const m=hb.mesh(hmMat,true);g.userData.hm=m}
body.add(GEO.TORA,0,1.69,-.01,PI/2,0,0,.15,.15,.17,'#151515')}
const bm=body.mesh(MATV,true);g.add(bm);if(hm.p.length){const m=hm.mesh(MATV,true);g.add(m)}if(g.userData.hm)g.add(g.userData.hm);
/* arms */
const arm=s=>{const p=new TH.Group();p.position.set(s*.25,1.3,0);g.add(p);const b=new MB();b.add(GC,0,-.25,0,0,0,0,.062,.21,.062,robe);b.add(GEO.SPHS,0,-.53,.01,0,0,0,.06,.065,.06,skin);p.add(b.mesh(MATV,true));p.rotation.z=s*.06;return p};
const aL=arm(1),aR=arm(-1);
/* legs (show under robe) */
const leg=s=>{const p=new TH.Group();p.position.set(s*.09,.78,0);g.add(p);const b=new MB();b.add(GC,0,-.4,0,0,0,0,.065,.6,.065,girl?robe:'#e9e3d6');b.add(GEO.SPHS,0,-.75,.05,0,0,0,.075,.05,.12,'#3b2a1e');p.add(b.mesh(MATV,true));return p};
const lL=leg(1),lR=leg(-1);
const H={g,aL,aR,lL,lR,ph:Math.random()*6,w:0,sit:0,t:Math.random()*9,wave:0,
anim(sp,dt,mode){this.t+=dt;const tw=mode==='sit'?0:cl(sp/3.2,0,1.6);this.w=damp(this.w,tw,8,dt);this.sit=damp(this.sit,mode==='sit'?1:0,10,dt);const run=cl((sp-4)/3,0,1);this.ph+=dt*(sp>.05?(4.2+sp*1.05):0);
const s=Math.sin(this.ph),A=(.55+.25*run)*Math.min(1,this.w);const breath=Math.sin(this.t*2)*.012;
lL.rotation.x=lerp(s*A,-1.5,this.sit);lR.rotation.x=lerp(-s*A,-1.5,this.sit);aL.rotation.x=lerp(-s*A*.9-run*.3,-.35,this.sit);aR.rotation.x=lerp(s*A*.9-run*.3,-.35,this.sit);
if(this.wave>0){this.wave-=dt;aR.rotation.x=-2.6+Math.sin(this.t*12)*.25;aR.rotation.z=-.3}else aR.rotation.z=damp(aR.rotation.z,-.06,8,dt);
const bob=Math.abs(Math.cos(this.ph))*.045*Math.min(1,this.w);bm.position.y=bob+breath*(1-this.w);bm.rotation.x=damp(bm.rotation.x,.08*this.w+.06*run,6,dt);
g.children.forEach(c=>{if(c!==bm&&c!==aL&&c!==aR&&c!==lL&&c!==lR){c.position.y=bm.position.y;c.rotation.x=bm.rotation.x}});aL.position.y=aR.position.y=1.3+bm.position.y;
if(mode==='air'){lL.rotation.x=-.5;lR.rotation.x=.25;aL.rotation.x=aR.rotation.x=-1.2}}};
return H}

/* ---------- the village ---------- */
const COL=[],CIRC=[],DUNES=[],OPEN=[],SEATS=[],PLACES=[],DECO={};
const _w=new TH.Color();const WALLC=['#dcbb8c','#e4caa0','#d2ad7c','#e8d4b1','#cda070','#e0c294','#d9b58a'];
const R=(x0,x1,z0,z1)=>({x0,x1,z0,z1});
[R(-4,4,-69,-18),R(18,66,-4,4),R(-66,-18,-3,3),R(-40,-35,-66,66),R(36,41,-66,66),R(-66,66,-42,-37),R(-66,66,45,50),R(-18,18,-18,23),R(41,66,4,45),R(-18,-11,23,45),R(11,18,23,45),R(-11,11,41,45),R(-4,4,-100,-69)].forEach(r=>OPEN.push(r));
const isOpen=(x,z)=>OPEN.some(r=>x>r.x0&&x<r.x1&&z>r.z0&&z<r.z1);
const BLOCKS=[R(-66,-40,-66,-42),R(-66,-40,-37,-3),R(-66,-40,3,45),R(-66,-40,50,66),R(-35,-4,-66,-42),R(-35,-4,-37,-18),R(-35,-18,-18,-3),R(-35,-18,3,45),R(-35,36,50,66),R(4,36,-66,-42),R(4,36,-37,-18),R(18,36,-18,-4),R(18,36,4,45),R(41,66,-66,-42),R(41,66,-37,-4),R(41,66,50,66)];
let WMAT,DMAT,FMAT,WATM,FALLM;
function buildWorld(scene){const W=new Chunks(),D=new Chunks(),F=new Chunks(),DF=new Chunks();
WMAT=new TH.MeshLambertMaterial({map:texPlaster(),vertexColors:true});DMAT=MATV;FMAT=new TH.MeshLambertMaterial({map:texFrond(),side:TH.DoubleSide,alphaTest:.45,vertexColors:true});
/* ground */
const plane=(w,d,x,z,y,map,rep,layer)=>{const g=new TH.PlaneGeometry(w,d);g.rotateX(-PI/2);const t=map;t.repeat.set(w/rep,d/rep);const mt=new TH.MeshLambertMaterial({map:t});if(layer){mt.polygonOffset=true;mt.polygonOffsetFactor=-layer;mt.polygonOffsetUnits=-layer*4}const m=new TH.Mesh(g,mt);m.renderOrder=layer||0;m.position.set(x,y,z);m.receiveShadow=true;m.matrixAutoUpdate=false;m.updateMatrix();scene.add(m);return m};
plane(1200,1200,0,0,-.12,texSand(),9);plane(136,136,0,0,0,texCobble(),3.6,1);plane(8,32,0,-85,0,texCobble(),3.6,1);plane(36,41,0,2.5,0,texTiles(),3.4,2);plane(25,41,53.5,24.5,0,texSoil(),5,2);
/* houses */
const facade=(b,x0,x1,z0,z1,h,col)=>{const faces=[[0,1,z1,(x0+x1)/2,x1-x0],[0,-1,z0,(x0+x1)/2,x1-x0],[1,0,x1,(z0+z1)/2,z1-z0],[-1,0,x0,(z0+z1)/2,z1-z0]];let door=false;
_c.set(col).multiplyScalar(.8);const dark='#'+_c.getHexString();_c.set(col).lerp(_w.set('#ffffff'),.42);const light='#'+_c.getHexString();
faces.forEach(([fx,fz,pos,mid,len])=>{const tx=fx?pos+fx*1.3:mid,tz=fz?pos+fz*1.3:mid;if(!isOpen(tx,tz))return;const ry=Math.atan2(fx,fz);const P=(u,y,o)=>fx?[pos+fx*(o||0),y,u]:[u,y,pos+fz*(o||0)];const B=u=>{const q=P(u,0);return DF.at(q[0],q[2])};
let q=P(mid,0,.05);B(mid).box(q[0],0,q[2],fx?.1:len+.04,.55,fx?len+.04:.1,dark);
if(h>6.5){q=P(mid,3.15,.04);B(mid).box(q[0],3.15,q[2],fx?.09:len+.02,.16,fx?len+.02:.09,light)}
q=P(mid,h-.06,.06);B(mid).box(q[0],h-.06,q[2],fx?.12:len+.02,.12,fx?len+.02:.12,light);
const n=Math.max(1,Math.floor(len/3.3)),step=len/n;const di=door?-1:Math.floor(n/2);const frame=rnd()<.4?['#2f8f86','#3a6fb0','#7a3b1d','#5e7a3a'][Math.floor(rnd()*4)]:null;const lint=rnd()<.5;
for(let i=0;i<n;i++){const u=mid-len/2+step*(i+.5);
if(i===di){door=true;const fr=frame||light;q=P(u,0,-.02);B(u).add(ARCH,q[0],0,q[2],0,ry,0,1.7,2.95/1.7,.14,fr);q=P(u,0,.0);B(u).add(ARCH,q[0],0,q[2],0,ry,0,1.25,2.5/1.7,.16,['#7a4a28','#6b3f22','#8a5a32','#2f6f6a'][i%4]);
for(let r=0;r<3;r++)for(let k=-1;k<=1;k+=2){const sq=P(u+k*.32,.55+r*.6,.17);B(u).add(GEO.ICO0,sq[0],sq[1],sq[2],0,0,0,.03,.03,.03,'#c9a24a')}const rg=P(u+.34,1.25,.2);B(u).add(GEO.ICO0,rg[0],rg[1],rg[2],0,ry,0,.06,.06,.06,'#c9a24a');
q=P(u,0,.4);B(u).box(q[0],0,q[2],fx?.8:1.9,.14,fx?1.9:.8,'#cdbb9c');
if(rnd()<.55){const lp=P(u+(rnd()<.5?1.2:-1.2),2.55,.16);B(u).add(GEO.BOX,lp[0],lp[1],lp[2],0,ry,0,.2,.3,.2,'#2b2b2b');B(u).add(GEO.BOX,lp[0],lp[1],lp[2],0,ry,0,.16,.24,.21,'#ffe2a0');B(u).add(GEO.CONE,lp[0],lp[1]+.22,lp[2],0,ry,0,.15,.14,.15,'#2b2b2b')}
if(rnd()<.6){const pp=P(u+(rnd()<.5?1.35:-1.35),0,.5);pot(D,pp[0],pp[2])}continue}
const wy=h>6.5?3.75:1.15;if(h>3.8&&rnd()<.8){q=P(u,wy-.12,.02);B(u).add(ARCHF,q[0],q[1],q[2],0,ry,0,1.12,1.62/1.7,1,light);q=P(u,wy,.035);B(u).add(ARCHF,q[0],q[1],q[2],0,ry,0,.85,1.35/1.7,1,'#33261d');
q=P(u,wy+.62,.04);B(u).add(GEO.BOX,q[0],q[1],q[2],0,ry,0,.05,.72,.02,frame||'#6b4a2e');q=P(u,wy+.55,.04);B(u).add(GEO.BOX,q[0],q[1],q[2],0,ry,0,.8,.05,.02,frame||'#6b4a2e');
q=P(u,wy-.2,.1);B(u).box(q[0],q[1],q[2],fx?.24:1.15,.1,fx?1.15:.24,light);if(lint){q=P(u,wy+1.48,.08);B(u).box(q[0],q[1],q[2],fx?.14:1.3,.13,fx?1.3:.14,'#6b4a2e')}
if(frame&&rnd()<.6){[-.6,.6].forEach(k=>{const sp=P(u+k,wy,.07);B(u).box(sp[0],sp[1],sp[2],fx?.08:.28,1.25,fx?.28:.08,frame)})}}
if(h>6.5&&rnd()<.55){q=P(u,.95,.02);B(u).add(ARCHF,q[0],q[1]-.1,q[2],0,ry,0,1.05,1.5/1.7,1,light);q=P(u,.95,.035);B(u).add(ARCHF,q[0],q[1],q[2],0,ry,0,.8,1.25/1.7,1,'#33261d')}}
const ns=len>7?2:1;for(let k=0;k<ns;k++){const u=mid+(k-(ns-1)/2)*len*.45;q=P(u,h-.35,.32);B(u).add(GEO.BOX,q[0],q[1],q[2],0,ry,0,.16,.14,.65,'#6b4a2e')}
if(rnd()<.18&&len>6&&h>6){q=P(mid,3.4,.5);B(mid).box(q[0],q[1],q[2],fx?1:2.4,1.6,fx?2.4:1,'#7a5232');for(let k=0;k<5;k++){const lq=P(mid-.9+k*.45,3.55,1.02);B(mid).box(lq[0],lq[1],lq[2],fx?.03:.05,1.3,fx?.05:.03,'#5e3d22')}B(mid).box(q[0],q[1]+1.6,q[2],fx?1.2:2.6,.18,fx?2.6:1.2,'#5e3d22')}
if(rnd()<.2){const vp=P(mid+len*.3,0,.2);vine(D,vp[0],vp[2],ry,h)}})};
const house=(x0,x1,z0,z1)=>{const w=x1-x0,d=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2,h=[4.2,5.2,6.8,7.6,8.4][Math.floor(rnd()*5)],col=WALLC[Math.floor(rnd()*WALLC.length)];
W.at(x,z).box(x,0,z,w,h,d,col,0,'world',3);_c.set(col).multiplyScalar(.86);const pc='#'+_c.getHexString();W.at(x,z).box(x,h,z,w+.22,.35,d+.22,pc,0,'world',3);COL.push({x0,x1,z0,z1,h:h+.35});
if(rnd()<.22&&w>6&&d>6){const rw=w*.4,rd=d*.4;W.at(x,z).box(x+w*.15,h+.35,z+d*.1,rw,2.2,rd,col,0,'world',3);if(rnd()<.5)D.at(x,z).add(GEO.HEMI,x+w*.15,h+2.55,z+d*.1,0,0,0,Math.min(rw,rd)*.45,Math.min(rw,rd)*.4,Math.min(rw,rd)*.45,'#eadfca')}
if(rnd()<.35)D.at(x,z).add(GEO.CYL,x-w*.25,h+.35,z-d*.2,0,0,0,.42,.7,.42,'#9a5a32');facade(D,x0,x1,z0,z1,h,col)};
BLOCKS.forEach(b=>{const w=b.x1-b.x0,d=b.z1-b.z0,alongX=w>=d;const rows=(alongX?d:w)>20?2:1;for(let r=0;r<rows;r++){let a0=alongX?b.x0:b.z0;const a1=alongX?b.x1:b.z1;const c0=alongX?b.z0+(r*(d/rows)):b.x0+(r*(w/rows)),c1=c0+(alongX?d:w)/rows;while(a0<a1-.5){let lw=6.5+rnd()*4.5;if(a1-(a0+lw)<4.5)lw=a1-a0;const e=Math.min(a1,a0+lw);if(alongX)house(a0,e,c0,c1);else house(c0,c1,a0,e);a0=e}}});
/* outer wall + gate */
const wallSeg=(x0,x1,z0,z1)=>{const x=(x0+x1)/2,z=(z0+z1)/2,w=x1-x0,d=z1-z0;W.at(x,z).box(x,0,z,w,4.4,d,'#cfa678',0,'world',3);COL.push({x0,x1,z0,z1,h:5});const n=Math.floor(Math.max(w,d)/2.2);for(let i=0;i<n;i++){const t=(i+.5)/n;const mx=w>d?x0+w*t:x,mz=w>d?z:z0+d*t;W.at(mx,mz).box(mx,4.4,mz,w>d?1.1:w+.1,.75,w>d?d+.1:1.1,'#c99f70',0,'world',3)}};
wallSeg(-69,69,68,69.4);wallSeg(-69.4,-68,-69,69.4);wallSeg(68,69.4,-69,69.4);wallSeg(-69,-7,-69.2,-67.8);wallSeg(7,69,-69.2,-67.8);
[-7,7].forEach(tx=>{W.at(tx,-68).add(GEO.CYL,tx,0,-68,0,0,0,3,8.5,3,'#d4ab7c','world',3);W.at(tx,-68).add(GEO.CYL,tx,8.5,-68,0,0,0,3.3,.6,3.3,'#c99f70','world',3);for(let i=0;i<10;i++){const a=i/10*TAU;W.at(tx,-68).box(tx+Math.cos(a)*3,9.1,-68+Math.sin(a)*3,.8,.7,.8,'#c99f70',a,'world',3)}CIRC.push({x:tx,z:-68,r:3.1})});
W.at(0,-68).add(passage(11,9.6,8,7.4,3),0,0,-68,0,0,0,1,1,1,'#d8b282','world',3);[-3.85,3.85].forEach(dx=>{D.at(dx,-65).box(dx,0,-64.9,.16,6.2,3.2,'#6b3f22');D.at(dx,-65).box(dx,2.8,-64.9,.2,.18,3.2,'#3b2a1e');COL.push({x0:dx-.1,x1:dx+.1,z0:-66.5,z1:-63.3,h:6})});
const fl=new TH.Mesh(new TH.PlaneGeometry(3.4,1.7,8,1),new TH.MeshLambertMaterial({map:texFlag(),side:TH.DoubleSide}));fl.position.set(1.7,13,-68);D.at(0,-68).box(0,9.6,-68,.12,5,.12,'#d9d9d9');scene.add(fl);DECO.flag=fl;
/* sabats (arches over alleys) */
[[0,-50,0,10,7.2,8,5.4,3],[0,-30,0,10,7.2,8,5.4,3],[-52,0,PI/2,8,6.6,6,4.8,3],[-26,0,PI/2,8,6.6,6,4.8,3],[-37.5,22,0,7,6.2,5,4.4,2.6],[48,0,PI/2,10,7.2,8,5.4,3],[38.5,-22,0,7,6.2,5,4.4,2.6],[38.5,56,0,7,6.2,5,4.4,2.6]].forEach(([x,z,ry,a,b,c,d2,e])=>W.at(x,z).add(passage(a,b,c,d2,e),x,0,z,0,ry,0,1,1,1,WALLC[Math.floor(rnd()*WALLC.length)],'world',3));
/* mosque */
(()=>{const x=0,z=33,mc='#efe6d6';W.at(x,z).box(x,0,z,22,9,16,mc,0,'world',3);W.at(x,z).box(x,9,z,22.4,.45,16.4,'#e2d6c0',0,'world',3);COL.push({x0:-11,x1:11,z0:25,z1:41,h:9.5});
for(let i=0;i<5;i++){const u=-8.8+i*4.4;if(i!==2){D.at(u,25).add(ARCHF,u,1.2,24.96,0,PI,0,1.1,2.4/1.7,1,'#3b2c22');D.at(u,25).add(ARCHF,u,5.2,24.96,0,PI,0,1,2/1.7,1,'#3b2c22')}D.at(u,41).add(ARCHF,u,4.6,41.04,0,0,0,1,2/1.7,1,'#3b2c22')}
[-1,1].forEach(s=>{for(let i=0;i<3;i++){const zz=28.5+i*4.6;D.at(s*11,zz).add(ARCHF,s*11.04,4.6,zz,0,s*PI/2,0,1,2/1.7,1,'#3b2c22')}});
D.at(0,25).add(ARCH,0,0,24.94,0,PI,0,4.4,7.2/1.7,.16,'#2f8f86');D.at(0,25).add(ARCH,0,0,24.9,0,PI,0,3,5.6/1.7,.2,'#7a4a28');D.at(0,24).box(0,0,24,6,.18,1.6,'#e6dccb');
D.at(0,33).add(GEO.CYL,0,9.4,33,0,0,0,6.3,1.4,6.3,'#e9dfcc');{const dm=new TH.Mesh(new TH.SphereGeometry(6.3,40,16,0,TAU,0,PI/2),new TH.MeshLambertMaterial({map:texDome()}));dm.position.set(0,10.8,33);dm.scale.y=1.02;dm.castShadow=true;dm.receiveShadow=true;scene.add(dm)}
for(let i=0;i<16;i++){const a=i/16*TAU;D.at(0,33).add(ARCHF,Math.cos(a)*6.32,9.55,33+Math.sin(a)*6.32,0,PI/2-a,0,.55,.95/1.7,1,'#33261d')}
const band=texBand();const bm2=new TH.MeshLambertMaterial({map:band});[[0,24.94,22,PI],[0,41.06,22,0],[-11.06,33,16,-PI/2],[11.06,33,16,PI/2]].forEach(([bx,bz,len,ry])=>{const g=new TH.PlaneGeometry(len,1);const uv=g.attributes.uv;for(let k=0;k<uv.count;k++)uv.setX(k,uv.getX(k)*len/2.2);const m=new TH.Mesh(g,bm2);m.position.set(bx,7.75,bz);m.rotation.y=ry;m.receiveShadow=true;scene.add(m)});
for(let i=0;i<16;i++){const x=-10.6+i*1.413;[24.8,41.2].forEach(z=>{D.at(x,z).box(x,9.45,z,.5,.55,.35,'#e2d6c0');D.at(x,z).add(GEO.CONE,x,10.12,z,0,PI/4,0,.33,.35,.25,'#e2d6c0')})}
for(let i=0;i<12;i++){const z=25.4+i*1.4;[-11.2,11.2].forEach(x=>{D.at(x,z).box(x,9.45,z,.35,.55,.5,'#e2d6c0');D.at(x,z).add(GEO.CONE,x,10.12,z,0,PI/4,0,.25,.35,.33,'#e2d6c0')})}
(()=>{const s2=new TH.Shape();s2.moveTo(-10.8,0);s2.lineTo(10.8,0);s2.lineTo(10.8,5.2);s2.lineTo(-10.8,5.2);s2.lineTo(-10.8,0);for(let k=0;k<7;k++){const h2=archShape(2.3,3.9);const pts=h2.getPoints(10).map(p=>new TH.Vector2(p.x-9+k*3,p.y));s2.holes.push(new TH.Path(pts))}const pg=new TH.ExtrudeGeometry(s2,{depth:.7,bevelEnabled:false,curveSegments:10});W.at(0,22.5).add(pg,0,0,22.2,0,0,0,1,1,1,'#efe6d6','world',3);W.at(0,23.6).box(0,4.9,23.6,21.6,.45,3,'#e8dcc8',0,'world',3);for(let k=0;k<8;k++){const px=-10.5+k*3;COL.push({x0:px-.32,x1:px+.32,z0:22.2,z1:22.9,h:5})}
for(let k=0;k<22;k++){const x=-10.4+k*.99;D.at(x,22.3).add(GEO.CONE,x,5.35,22.55,0,PI/4,0,.28,.35,.2,'#e2d6c0')}})();D.at(0,33).add(GEO.CYL,0,17,33,0,0,0,.14,1.4,.14,'#d4a441');D.at(0,33).add(GEO.SPH,0,18.6,33,0,0,0,.4,.4,.4,'#d4a441');D.at(0,33).add(GEO.TOR,0,19.4,33,0,0,0,.42,.42,.42,'#d4a441');
const mx=14.5,mz=34;W.at(mx,mz).box(mx,0,mz,3.6,13,3.6,mc,0,'world',3);COL.push({x0:mx-1.8,x1:mx+1.8,z0:mz-1.8,z1:mz+1.8,h:13});D.at(mx,mz).add(GEO.CYL8,mx,13,mz,0,0,0,1.4,8,1.4,mc);D.at(mx,mz).add(GEO.CYL8,mx,18.4,mz,0,0,0,2,.55,2,'#e2d6c0');D.at(mx,mz).add(GEO.CYL8,mx,18,mz,0,0,0,1.75,.4,1.75,'#d6c7ad');for(let k=0;k<16;k++){const a=k/16*TAU;D.at(mx,mz).add(GEO.CYL8,mx+Math.cos(a)*1.85,18.95,mz+Math.sin(a)*1.85,0,0,0,.05,.6,.05,'#e2d6c0')}D.at(mx,mz).add(GEO.CYL8,mx,19.55,mz,0,0,0,1.95,.1,1.95,'#e2d6c0');{const bt=new TH.Mesh(new TH.CylinderGeometry(1.42,1.42,.8,24,1,true),new TH.MeshLambertMaterial({map:(()=>{const t=texBand();t.repeat.set(4,1);return t})()}));bt.position.set(mx,16.6,mz);scene.add(bt)}D.at(mx,mz).add(GEO.CYL8,mx,21,mz,0,0,0,1.05,2.2,1.05,mc);D.at(mx,mz).add(GEO.CONE,mx,23.2,mz,0,0,0,1.25,2.8,1.25,'#3d9b8f');D.at(mx,mz).add(GEO.SPH,mx,26.3,mz,0,0,0,.25,.25,.25,'#d4a441');
for(let i=0;i<4;i++){D.at(mx,mz).add(ARCHF,mx+[1.82,0,-1.82,0][i],9.5,mz+[0,1.82,0,-1.82][i],0,[PI/2,0,-PI/2,PI][i],0,.8,1.6/1.7,1,'#3b2c22')}
for(let i=0;i<4;i++){const px=[-15,-15,15,15][i],pz=[28,40,27,40][i];if(i>1)continue;palm(W,F,px,pz,7)}})();
/* plaza */
(()=>{const st='#d9ccb3';D.at(0,0).add(GEO.CYL8,0,0,0,0,PI/8,0,4.7,.9,4.7,st);D.at(0,0).add(GEO.CYL8,0,.9,0,0,PI/8,0,4.9,.14,4.9,'#e6dbc6');D.at(0,0).add(GEO.CYL,0,0,0,0,0,0,.55,1.9,.55,st);D.at(0,0).add(new TH.CylinderGeometry(1.4,.6,.5,16),0,1.9,0,0,0,0,1,1,1,st);D.at(0,0).add(GEO.CYL,0,2.4,0,0,0,0,.18,.6,.18,st);D.at(0,0).add(GEO.SPH,0,3.05,0,0,0,0,.28,.28,.28,st);CIRC.push({x:0,z:0,r:5.1});
const wt=texWater();WATM=new TH.MeshLambertMaterial({map:wt,transparent:true,opacity:.92,emissive:new TH.Color('#1d6f86'),emissiveIntensity:.25});const wg=new TH.CylinderGeometry(4.35,4.35,.04,24);const wm=new TH.Mesh(wg,WATM);wm.position.set(0,.78,0);wm.receiveShadow=true;scene.add(wm);const bw=new TH.Mesh(new TH.CylinderGeometry(1.25,1.25,.04,16),WATM);bw.position.set(0,2.36,0);scene.add(bw);
const ft=texWater();ft.repeat.set(3,1);FALLM=new TH.MeshLambertMaterial({map:ft,transparent:true,opacity:.55,side:TH.DoubleSide,depthWrite:false});const fall=new TH.Mesh(new TH.CylinderGeometry(1.32,1.5,1.55,20,1,true),FALLM);fall.position.set(0,1.6,0);scene.add(fall);DECO.fall=fall;
for(let i=0;i<6;i++){const a=i/6*TAU+PI/6,r=9.3,x=Math.cos(a)*r,z=Math.sin(a)*r,ry=Math.atan2(-x,-z);bench(D,x,z,ry);SEATS.push({x:x+Math.sin(ry)*.15,z:z+Math.cos(ry)*.15,ry,busy:0})}
[[-15,-15],[15,-15],[-15,19],[15,19]].forEach(([x,z])=>palm(W,F,x,z));[[-16.5,-6],[-16.5,8],[16.5,-10],[16.5,10],[-6,21.5],[6,21.5]].forEach(([x,z])=>pot(D,x,z,1.3));
[[-12,-16],[12,-16],[-12,20],[12,20]].forEach(([x,z])=>lampPost(D,x,z));
stall(D,-15.2,-9,PI/2,'#c8102e','fruit');stall(D,-15.2,-2,PI/2,'#2a4f9a','cloth');stall(D,-15.2,5,PI/2,'#1f6b45','pots')})();
/* souk */
(()=>{for(let i=0;i<7;i++){const x=22+i*6.2,side=i%2?1:-1,kind=['bread','spice','rugs','fruit','lamps','sweets','cloth'][i];stall(D,x,side*3,side>0?PI:0,['#c8641e','#8a5a14','#7a1f2b','#1f6b45','#2a4f9a','#c8102e','#6b3f8a'][i],kind);if(kind==='bread')DECO.oven={x,z:side*3}}
for(let i=0;i<6;i++){const x=24+i*7;bunting(D,x,-4,x,4,5.6,i)}
for(let i=0;i<8;i++){const x=21+i*5.8,s=i%2?4.02:-4.02;const rg=new TH.Mesh(new TH.PlaneGeometry(1.4,2.6),new TH.MeshLambertMaterial({map:texRug(['#7a1f2b','#2a4f9a','#8a5a14','#1f6b45'][i%4],'#e8d3a0',['#d4a441','#c8102e','#f4f1ea'][i%3]),side:TH.DoubleSide}));rg.position.set(x,3.6,s);if(s<0)rg.rotation.y=0;else rg.rotation.y=PI;rg.position.z+=s>0?-.02:.02;rg.receiveShadow=true;scene.add(rg)}
for(let i=0;i<4;i++)lampPost(D,22+i*13,i%2?-3.6:3.6)})();
/* grove + well */
(()=>{for(let i=0;i<12;i++){const x=45+(i%4)*6.2+(rnd()-.5)*1.5,z=10+Math.floor(i/4)*10+(rnd()-.5)*2;if(Math.hypot(x-53,z-25)<4)continue;olive(D,x,z)}const x=53,z=25;D.at(x,z).add(GEO.CYL,x,0,z,0,0,0,1.35,.95,1.35,'#bfae90');D.at(x,z).add(GEO.CYL,x,.93,z,0,0,0,1.05,.04,1.05,'#203238');[-1,1].forEach(s=>D.at(x,z).box(x+s*1.2,0,z,.18,2.4,.18,'#6b4a2e'));D.at(x,z).add(GEO.CYL,x,2.25,z,0,0,PI/2,.09,2.6,.09,'#6b4a2e');D.at(x,z).add(GEO.CYL,x,1.4,z,0,0,0,.2,.3,.2,'#7a5232');CIRC.push({x,z,r:1.6});DECO.well={x,z};
[[44,6],[64,6],[44,43],[64,43]].forEach(([px,pz])=>palm(W,F,px,pz,6.5))})();
/* lanes: palms, pots, lamps */
[[-2.6,-58],[2.6,-42],[-2.6,-24]].forEach(([x,z])=>pot(D,x,z,1.2));for(let z=-62;z<-20;z+=14)lampPost(D,z%28?3.3:-3.3,z);[[-37.5,-50],[-37.5,10],[38.5,-50],[38.5,30]].forEach(([x,z])=>pot(D,x+1.6,z,1));
/* outside: dunes, path, palms */
for(let i=0;i<46;i++){let x,z;do{x=(rnd()-.5)*520;z=(rnd()-.5)*520}while(Math.abs(x)<95&&Math.abs(z)<95||Math.abs(x)<14&&z<-60);const r=16+rnd()*34,h=4+rnd()*10;DUNES.push({x,z,r,h});W.at(x,z).add(GEO.HEMI,x,-.3,z,0,rnd()*PI,0,r,h,r*(.7+rnd()*.5),['#e5c18d','#dcb67f','#e9ca97'][i%3],'world',6)}
[[-9,-80],[9,-84],[-11,-96]].forEach(([x,z])=>palm(W,F,x,z,7.5));
for(let i=0;i<22;i++){const a=i/22*TAU,r=480+rnd()*80;W.at(Math.cos(a)*r,Math.sin(a)*r).add(GEO.CONE,Math.cos(a)*r,-2,Math.sin(a)*r,0,rnd()*3,0,60+rnd()*60,40+rnd()*60,60+rnd()*50,['#c49468','#b9845a','#cfa074'][i%3])}
W.meshes(WMAT,true,true).forEach(m=>scene.add(m));D.meshes(DMAT,true,true).forEach(m=>scene.add(m));DF.meshes(DMAT,false,true).forEach(m=>scene.add(m));F.meshes(FMAT,false,true).forEach(m=>scene.add(m));
/* places */
[['square',0,-8,11,'Town square','الساحة','🕌'],['mosque',0,23,6,'The mosque','الجامع','🕌'],['souk',40,0,8,'The souk','السوق','🏺'],['well',53,25,6,'The old well','البير القديم','🪣'],['gate',0,-63,7,'The old gate','البوابة القديمة','🚪'],['grove',57,38,9,'Olive grove','كرم الزيتون','🫒'],['hara',-37.5,30,7,'The neighbourhood','الحارة','🏘️'],['desert',0,-92,12,'The desert','الصحرا','🏜️']].forEach(p=>PLACES.push({id:p[0],x:p[1],z:p[2],r:p[3],en:p[4],ar:p[5],ic:p[6]}))}
/* props */
function pot(D,x,z,s){s=s||1;const b=D.at(x,z);b.add(new TH.CylinderGeometry(.34,.24,.55,14),x,.27*s,z,0,0,0,s,s,s,'#b5653a');b.add(GEO.CYL8,x,.55*s,z,0,0,0,.37*s,.07*s,.37*s,'#a0552e');b.add(GEO.ICO,x,.78*s,z,0,rnd()*3,0,.42*s,.38*s,.42*s,['#4f8a3a','#5b9a44','#3f7a30'][Math.floor(rnd()*3)]);if(rnd()<.6)for(let i=0;i<4;i++){const a=rnd()*TAU;b.add(GEO.ICO0,x+Math.cos(a)*.3*s,(.85+rnd()*.25)*s,z+Math.sin(a)*.3*s,0,0,0,.07*s,.07*s,.07*s,['#e8455a','#f2c230','#f4f1ea'][i%3])}CIRC.push({x,z,r:.38*s})}
function vine(D,x,z,ry,h){const b=D.at(x,z);for(let i=0;i<9;i++){const y=.5+rnd()*(h-1),o=(rnd()-.5)*1.4;b.add(GEO.ICO,x+Math.cos(ry)*o,y,z-Math.sin(ry)*o,0,rnd()*3,0,.45+rnd()*.35,.4+rnd()*.3,.25,['#4f8a3a','#5f9a44','#3f7a30'][i%3])}}
function bench(D,x,z,ry){const b=D.at(x,z),c=Math.cos(ry),s=Math.sin(ry);const P=(lx,lz)=>[x+lx*c+lz*s,z-lx*s+lz*c];const wood='#7a4a28';b.box(x,.42,z,2.2,.12,.55,wood,ry);let p=P(0,-.28);b.add(GEO.BOX,p[0],.78,p[1],-.12,ry,0,2.2,.5,.1,wood);[-.95,.95].forEach(o=>{p=P(o,0);b.box(p[0],0,p[1],.12,.42,.5,'#4a2e1a',ry);p=P(o,-.26);b.box(p[0],.42,p[1],.1,.6,.1,'#4a2e1a',ry)});COL.push({x0:x-.9,x1:x+.9,z0:z-.9,z1:z+.9,h:1,bench:1})}
function lampPost(D,x,z){const b=D.at(x,z);b.add(GEO.CYL,x,0,z,0,0,0,.09,3.4,.09,'#2b2b2b');b.add(GEO.CYL,x,0,z,0,0,0,.18,.3,.18,'#2b2b2b');b.add(GEO.BOX,x,3.55,z,0,0,0,.36,.45,.36,'#2b2b2b');b.add(GEO.BOX,x,3.55,z,0,0,0,.3,.38,.3,'#ffe6a6');b.add(GEO.CONE,x,3.78,z,0,0,0,.3,.28,.3,'#2b2b2b');CIRC.push({x,z,r:.25})}
function palm(W,F,x,z,h){h=h||6+rnd()*2;const b=W.at(x,z),lean=(rnd()-.5)*.3,dir=rnd()*TAU;let px=x,pz=z,py=0;const N=7;for(let i=0;i<N;i++){const t=i/N,r=.26-.1*t,sh=h/N;b.add(new TH.CylinderGeometry(r*.92,r,sh*1.02,10),px,py+sh/2,pz,0,0,0,1,1,1,i%2?'#8a6a45':'#7d5f3d');px+=Math.cos(dir)*lean*sh*t;pz+=Math.sin(dir)*lean*sh*t;py+=sh}
const fb=F.at(x,z);for(let i=0;i<10;i++){const a=i/10*TAU+rnd()*.3,L=2.6+rnd()*.8;const g=new TH.PlaneGeometry(.8,L,1,6);const P=g.attributes.position;for(let k=0;k<P.count;k++){const yy=P.getY(k)+L/2,t=yy/L;P.setXYZ(k,P.getX(k),0,yy);P.setY(k,-t*t*1.3+t*.35)}g.computeVertexNormals();fb.add(g,px,py-.1,pz,0,a,0,1,1,1,i%2?'#8cc060':'#7ab050','geo',1)}
W.at(x,z).add(GEO.SPH,px,py-.15,pz,0,0,0,.32,.3,.32,'#6b5230');CIRC.push({x,z,r:.4})}
function olive(D,x,z){const b=D.at(x,z),h=1.6+rnd()*.6;b.add(new TH.CylinderGeometry(.16,.26,h,8),x,h/2,z,(rnd()-.5)*.2,0,(rnd()-.5)*.2,1,1,1,'#6b5a45');for(let i=0;i<5;i++){const a=rnd()*TAU,r=rnd()*.9;b.add(GEO.ICO,x+Math.cos(a)*r,h+.3+rnd()*.8,z+Math.sin(a)*r,0,rnd()*3,0,.8+rnd()*.5,.6+rnd()*.3,.8+rnd()*.5,['#8a9a5b','#7d8f52','#95a565'][i%3])}CIRC.push({x,z,r:.35})}
function bunting(D,x0,z0,x1,z1,y,k){const b=D.at(x0,(z0+z1)/2),n=10;const cols=['#c8102e','#f4f1ea','#1f6b45','#f2c230','#2a4f9a'];for(let i=0;i<n;i++){const t=(i+.5)/n,x=lerp(x0,x1,t),z=lerp(z0,z1,t),sag=Math.sin(t*PI)*.6;const g=new TH.BufferGeometry();g.setAttribute('position',new TH.Float32BufferAttribute([-.22,0,0,.22,0,0,0,-.42,0,.22,0,0,-.22,0,0,0,-.42,0],3));g.computeVertexNormals();b.add(g,x,y-sag,z,0,PI/2,0,1,1,1,cols[(i+k)%cols.length])}}
function stall(D,x,z,ry,aw,kind){const b=D.at(x,z),c=Math.cos(ry),s=Math.sin(ry);const P=(lx,lz)=>[x+lx*c+lz*s,z-lx*s+lz*c];const wood='#7a4a28';let p=P(0,0);b.box(p[0],0,p[1],2.8,.9,1.1,wood,ry);b.box(p[0],.9,p[1],3,.08,1.25,'#a0703f',ry);
[[-1.4,-.6],[1.4,-.6],[-1.4,.55],[1.4,.55]].forEach(([lx,lz])=>{p=P(lx,lz);b.box(p[0],0,p[1],.1,lz<0?2.7:2.35,.1,'#5e3d22',ry)});
for(let i=0;i<6;i++){const q=P(-1.375+i*.55,-.02);b.add(GEO.BOX,q[0],2.55,q[1],.3,ry,0,.56,.05,1.5,i%2?'#f4f1ea':aw)}for(let i=0;i<6;i++){const q=P(-1.375+i*.55,.74);b.add(GEO.BOX,q[0],2.2,q[1],0,ry,0,.56,.28,.04,i%2?aw:'#f4f1ea')}
const T0=.99,G2=(lx,lz)=>P(lx,lz);
const crate=(lx,lz)=>{const q=G2(lx,lz);b.box(q[0],T0,q[1],.78,.2,.5,'#9a6a3a',ry);b.box(q[0],T0+.2,q[1],.8,.03,.52,'#7a4a28',ry)};
if(kind==='fruit'){[[-1,'#f2a02a'],[0,'#d9363e'],[1,'#f2d43a']].forEach(([k,col])=>{crate(k*.88,-.05);for(let r=0;r<3;r++)for(let cI=0;cI<4-r;cI++)for(let dI=0;dI<2;dI++){const q=G2(k*.88-.25+cI*.165+r*.08,-.12+dI*.15);b.add(GEO.SPHS,q[0],T0+.27+r*.12,q[1],0,0,0,.08,.08,.08,col)}const lq=G2(k*.88,.18);b.add(GEO.ICO0,lq[0],T0+.38,lq[1],0,0,0,.05,.02,.08,'#4f8a3a')});for(let k=0;k<6;k++){const q=G2(.5+(k%3)*.06,.32+Math.floor(k/3)*.05);b.add(GEO.SPHL,q[0],T0+.1-Math.floor(k/3)*.04,q[1],0,0,0,.035,.035,.035,'#6b2a5a')}}
else if(kind==='bread'){for(let k=0;k<6;k++){const q=G2(-1.1+k*.36,-.15);b.add(GEO.TORS,q[0],T0+.05,q[1],PI/2,0,0,.12,.12,.12,'#d9a35a')}for(let k=0;k<5;k++){const q=G2(.55,.22);b.add(GEO.CYL,q[0],T0+.03+k*.04,q[1],0,0,0,.19,.035,.19,k%2?'#e8c58c':'#dcb478')}for(let k=0;k<4;k++){const q=G2(-.9+k*.32,.25);b.add(GEO.SPHS,q[0],T0+.06,q[1],0,0,0,.13,.06,.08,'#c98d45')}}
else if(kind==='spice'){['#c8641e','#e8b42a','#8a2a1a','#6b8a2a','#b5532a'].forEach((col,k)=>{const q=G2(-1.12+k*.56,0);b.add(GEO.CYL,q[0],T0+.16,q[1],0,0,0,.2,.32,.2,'#c9b48a');b.add(GEO.TORS,q[0],T0+.32,q[1],PI/2,0,0,.2,.2,.25,'#b8a276');b.add(GEO.CONE,q[0],T0+.38,q[1],0,0,0,.17,.16,.17,col)})}
else if(kind==='pots'){[[-1.05,1],[-.4,.8],[.25,1.15],[.9,.75]].forEach(([lx,s2],k)=>{const q=G2(lx,0);b.add(JAR,q[0],T0,q[1],0,0,0,s2,s2,s2,['#b5653a','#c97b4a','#a0552e','#8a4a2a'][k])})}
else if(kind==='lamps'){[-1.05,-.35,.35,1.05].forEach((lx,k)=>{const q=G2(lx,0);b.add(LANT,q[0],T0,q[1],0,0,0,1,1,1,k%2?'#d4a441':'#b98a3a');b.add(GEO.SPHL,q[0],T0+.2,q[1],0,0,0,.07,.09,.07,'#ffe6a6')});[-.7,.7].forEach(lx=>{const q=G2(lx,.45);b.add(LANT,q[0],1.65,q[1],0,0,0,.8,.8,.8,'#d4a441');b.add(GEO.CYL8,q[0],2.0,q[1],0,0,0,.01,.5,.01,'#333')})}
else if(kind==='rugs'){['#7a1f2b','#2a4f9a','#8a5a14'].forEach((col,k)=>{const q=G2(-.9+k*.6,-.1);b.add(GEO.CYL,q[0],T0+.13,q[1],0,ry,PI/2,.13,.95,.13,col);b.add(GEO.CYL,q[0],T0+.13,q[1],0,ry,PI/2,.135,.2,.135,'#e8d3a0')});for(let k=0;k<4;k++){const q=G2(.95,.05);b.box(q[0],T0+k*.07,q[1],.6,.065,.75,['#7a1f2b','#e8d3a0','#2a4f9a','#c8102e'][k],ry)}}
else if(kind==='sweets'){[-.9,0].forEach((lx,k)=>{const q=G2(lx,0);b.add(GEO.CYL,q[0],T0+.02,q[1],0,0,0,.38,.04,.38,'#c9cdd2');b.add(GEO.CYL,q[0],T0+.06,q[1],0,0,0,.35,.05,.35,k?'#e8892a':'#f0a63a');for(let m=0;m<14;m++){const a=m/14*TAU;b.add(GEO.ICO0,q[0]+Math.cos(a)*.22,T0+.09,q[1]+Math.sin(a)*.22,0,0,0,.025,.012,.025,'#6fa83a')}});{const q=G2(.95,0);b.box(q[0],T0,q[1],.7,.05,.5,'#c9cdd2',ry);for(let r=0;r<3;r++)for(let k=0;k<4;k++){const qq=G2(.72+k*.15,-.15+r*.15);b.add(GEO.BOX,qq[0],T0+.08,qq[1],0,ry+PI/4,0,.1,.05,.1,'#d9a35a')}}}
else{['#2a4f9a','#c8102e','#f4f1ea','#1f6b45','#6b3f8a','#d4a441'].forEach((col,k)=>{const q=G2(-1.05+(k%3)*.42,-.12);b.box(q[0],T0+Math.floor(k/3)*.09,q[1],.38,.08,.32,col,ry)});['#7a1f2b','#2f8f86'].forEach((col,k)=>{const q=G2(.6+k*.42,.05);b.add(GEO.CYL,q[0],T0+.12,q[1],0,ry,PI/2,.12,.55,.12,col)})}
if(kind==='bread'){p=P(2.15,-.35);b.add(GEO.HEMI,p[0],0,p[1],0,0,0,.75,.8,.75,'#c9a07a');b.add(GEO.CYL8,p[0],.2,p[1]+(Math.cos(ry)>0?.62:-.62),0,0,0,.25,.22,.12,'#3b2a1e');CIRC.push({x:p[0],z:p[1],r:.8})}
COL.push({x0:Math.min(P(-1.5,-.6)[0],P(1.5,.6)[0]),x1:Math.max(P(-1.5,-.6)[0],P(1.5,.6)[0]),z0:Math.min(P(-1.5,-.6)[1],P(1.5,.6)[1]),z1:Math.max(P(-1.5,-.6)[1],P(1.5,.6)[1]),h:1})}
function groundY(x,z){let y=0;for(const d of DUNES){const dx=x-d.x,dz=z-d.z,q=(dx*dx+dz*dz)/(d.r*d.r);if(q<1)y=Math.max(y,d.h*Math.sqrt(1-q)-.3)}return y}
function collide(p,r){for(const b of COL){const cx=cl(p.x,b.x0,b.x1),cz=cl(p.z,b.z0,b.z1);const dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;if(d2<r*r){if(d2>1e-8){const d=Math.sqrt(d2),k=(r-d)/d;p.x+=dx*k;p.z+=dz*k}else{const l=p.x-b.x0,rr=b.x1-p.x,t=p.z-b.z0,bt=b.z1-p.z,m=Math.min(l,rr,t,bt);if(m===l)p.x=b.x0-r;else if(m===rr)p.x=b.x1+r;else if(m===t)p.z=b.z0-r;else p.z=b.z1+r}}}
for(const c of CIRC){const dx=p.x-c.x,dz=p.z-c.z,d=Math.hypot(dx,dz),m=c.r+r;if(d<m&&d>1e-5){p.x=c.x+dx/d*m;p.z=c.z+dz/d*m}}p.x=cl(p.x,-200,200);p.z=cl(p.z,-200,200)}
function blocked(x,z,y){for(const b of COL)if(x>b.x0-.15&&x<b.x1+.15&&z>b.z0-.15&&z<b.z1+.15&&y<b.h+.2)return true;return false}

/* ---------- UI ---------- */
const CSS=`#vlRoot{position:fixed;inset:0;z-index:30;background:#000;touch-action:none;user-select:none;-webkit-user-select:none;font-family:Cairo,system-ui,sans-serif;color:#fff;overflow:hidden}#vlRoot.hide{display:none}
#vlC{position:absolute;inset:0;width:100%;height:100%;display:block}#vlTouch{position:absolute;inset:0}
.vlCard{background:rgba(28,20,12,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.16);border-radius:16px;box-shadow:0 6px 18px rgba(0,0,0,.25)}
#vlTL{position:absolute;left:max(10px,env(safe-area-inset-left));top:max(8px,env(safe-area-inset-top));display:flex;flex-direction:column;gap:6px;pointer-events:none;max-width:46vw}
.vlMe{display:flex;align-items:center;gap:9px;padding:7px 12px 8px 7px;min-width:190px}.vlLv{width:38px;height:38px;flex:none;border-radius:50%;display:grid;place-items:center;font:900 16px/1 Cairo;color:#4a2a00;background:radial-gradient(circle at 35% 30%,#ffe7a0,#d9a21b);box-shadow:inset 0 -3px 0 rgba(0,0,0,.18),0 0 0 2px rgba(255,255,255,.5)}
.vlMe b{display:block;font-size:14px;line-height:1.1}.vlXp{height:4px;border-radius:4px;background:rgba(255,255,255,.18);margin:3px 0 5px;overflow:hidden}.vlXp i{display:block;height:100%;width:0;background:#ffd25e;transition:width .5s}
.vlBars{display:grid;grid-template-columns:auto 1fr;gap:2px 6px;align-items:center;font:700 10px/1 Cairo;opacity:.95}.vlBar{height:6px;border-radius:6px;background:rgba(255,255,255,.18);overflow:hidden;min-width:70px}.vlBar i{display:block;height:100%;width:100%;transition:width .6s}.vlBar.f i{background:linear-gradient(90deg,#ff9a3c,#ffc35a)}.vlBar.w i{background:linear-gradient(90deg,#3aa0ff,#79d0ff)}
.vlQ{display:flex;align-items:center;gap:8px;padding:6px 12px 6px 6px;font:800 13px/1.2 Cairo;width:max-content;max-width:46vw}.vlQ .ar{width:26px;height:26px;border-radius:50%;background:#2fbf71;display:grid;place-items:center;flex:none;font-size:14px;transition:transform .2s}.vlQ small{opacity:.8;font-weight:700}
#vlTime{position:absolute;left:50%;top:max(8px,env(safe-area-inset-top));transform:translateX(-50%);padding:6px 16px;font:800 15px/1.2 Cairo;pointer-events:none;white-space:nowrap}
#vlTR{position:absolute;right:max(10px,env(safe-area-inset-right));top:max(8px,env(safe-area-inset-top));display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.vlRow{display:flex;gap:6px;align-items:center}.vlCoin{padding:6px 12px;font:800 15px/1.2 Cairo}.vlIb{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(28,20,12,.55);color:#fff;font-size:18px;display:grid;place-items:center;padding:0;backdrop-filter:blur(8px)}
.vlMapW{position:relative;width:var(--mm,116px);height:var(--mm,116px);pointer-events:none}#vlMap{width:100%;height:100%;border-radius:50%;border:2px solid rgba(255,255,255,.85);box-shadow:0 6px 16px rgba(0,0,0,.35)}.vlN{position:absolute;font:900 10px/1 Cairo;background:#c8102e;border-radius:6px;padding:2px 4px;transform:translate(-50%,-50%)}
#vlJoyHint{position:absolute;left:max(30px,env(safe-area-inset-left));bottom:max(30px,env(safe-area-inset-bottom));width:116px;height:116px;border-radius:50%;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.28);pointer-events:none;transition:opacity .3s}#vlJoyHint i,#vlJoy i{position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 3px 10px rgba(0,0,0,.3)}
#vlJoy{position:absolute;width:116px;height:116px;margin:-58px 0 0 -58px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.35);pointer-events:none;display:none}
#vlBR{position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));display:flex;gap:14px;align-items:flex-end}
.vlB{width:52px;height:52px;border-radius:50%;border:1.5px solid rgba(255,255,255,.4);background:rgba(28,20,12,.45);color:#fff;font:900 20px/1 Cairo;display:grid;place-items:center;padding:0;backdrop-filter:blur(6px);transition:transform .12s,background .2s}.vlB:active{transform:scale(.92)}.vlB.on{background:rgba(255,210,94,.85);color:#3a2400}
#vlAct{width:72px;height:72px;font-size:30px;background:rgba(255,255,255,.92);color:#2a1d10}#vlAct.off{opacity:.45;background:rgba(28,20,12,.45);color:#fff}
#vlActL{position:absolute;right:calc(max(18px,env(safe-area-inset-right)) + 84px);bottom:calc(max(20px,env(safe-area-inset-bottom)) + 66px);padding:7px 14px;font:800 14px/1.2 Cairo;white-space:nowrap;transition:opacity .25s,transform .25s;pointer-events:none}#vlActL.off{opacity:0;transform:translateX(10px)}
#vlToast{position:absolute;left:50%;top:62%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none;width:min(90vw,460px)}#vlToast div{padding:8px 16px;font:800 15px/1.3 Cairo;text-align:center;animation:vlIn .4s cubic-bezier(.2,1.3,.4,1)}@keyframes vlIn{from{transform:translateY(10px) scale(.96);opacity:0}}
#vlBig{position:absolute;left:50%;top:24%;transform:translate(-50%,-50%) scale(.9);opacity:0;pointer-events:none;text-align:center;font:900 34px/1.1 Cairo;color:#fff;text-shadow:0 3px 18px rgba(0,0,0,.45);transition:opacity .5s,transform .5s;white-space:nowrap}#vlBig.show{opacity:1;transform:translate(-50%,-50%) scale(1)}#vlBig small{display:block;font-size:16px;font-weight:800;color:#ffe08a;margin-top:4px}
#vlSay{position:absolute;left:50%;bottom:calc(max(20px,env(safe-area-inset-bottom)) + 10px);transform:translateX(-50%);padding:10px 18px;font:800 16px/1.35 Cairo;max-width:min(70vw,520px);text-align:center;transition:opacity .3s,transform .3s;pointer-events:none}#vlSay.off{opacity:0;transform:translate(-50%,12px)}#vlSay b{color:#ffd25e}
#vlSet{position:absolute;right:max(10px,env(safe-area-inset-right));top:calc(max(8px,env(safe-area-inset-top)) + 48px);width:min(280px,80vw);padding:14px;display:flex;flex-direction:column;gap:8px;transition:opacity .25s,transform .25s}#vlSet.off{opacity:0;transform:translateY(-8px);pointer-events:none}#vlSet h4{margin:0;font:900 17px Cairo}
.vlSB{border:0;border-radius:12px;padding:10px;font:800 14px Cairo;background:rgba(255,255,255,.16);color:#fff}.vlSB.on{background:#ffd25e;color:#3a2400}.vlSB.red{background:#c8102e}
#vlFade{position:absolute;inset:0;background:#000;opacity:1;pointer-events:none;transition:opacity .8s}#vlFade.off{opacity:0}
@media (max-height:460px){.vlMapW{--mm:96px}.vlMe{min-width:170px}#vlAct{width:62px;height:62px}.vlB{width:46px;height:46px}#vlToast{top:60%}#vlBig{top:25%}}
@media (orientation:portrait){#vlSay{bottom:calc(max(20px,env(safe-area-inset-bottom)) + 170px);max-width:84vw}#vlActL{bottom:calc(max(20px,env(safe-area-inset-bottom)) + 120px);right:max(18px,env(safe-area-inset-right))}#vlTL{max-width:58vw}.vlQ{max-width:58vw}#vlTime{top:calc(max(8px,env(safe-area-inset-top)) + 140px)}}`;
let ROOT,CV,REN,scene,cam,SUN,HEMI,player,raf=0,last=0,MAPC=null;
const $v=s=>ROOT.querySelector(s);
const ST={yaw:0,tyaw:0,yv:0,pitch:.3,tpitch:.3,dist:4.8,dragT:-9,camT:new TH.Vector3(0,1.5,-58),q:'auto',act:null,sit:null,saveT:0,fall:0,toastT:{},inside:{},say:0,setOpen:false};
const P={x:0,z:-58,y:0,h:0,vx:0,vz:0,vy:0,air:false,sp:0,run:false};
const J={id:null,x0:0,y0:0,x:0,y:0,sx:0,sy:0},LK={id:null,x:0,y:0,vx:0},K={};
function vill(u){u=u||curU();if(!u)return null;const d={done:{},talk:{},seen:{},food:100,water:100,tmin:8*60,bread:0};if(!u.vill||typeof u.vill!=='object')u.vill={};Object.keys(d).forEach(k=>{if(u.vill[k]==null||typeof u.vill[k]!==typeof d[k])u.vill[k]=d[k]});return u.vill}
function html(){ROOT=document.createElement('div');ROOT.id='vlRoot';ROOT.className='hide';ROOT.innerHTML=`<style>${CSS}</style><canvas id="vlC"></canvas><div id="vlTouch"></div>
<div id="vlTL"><div class="vlCard vlMe"><div class="vlLv" id="vlLv">1</div><div style="flex:1"><b id="vlName"></b><div class="vlXp"><i id="vlXpF"></i></div><div class="vlBars"><span id="vlFl">Food</span><div class="vlBar f"><i id="vlFood"></i></div><span id="vlWl">Water</span><div class="vlBar w"><i id="vlWater"></i></div></div></div></div><div class="vlCard vlQ" id="vlQ"><span class="ar" id="vlQa">➜</span><span id="vlQt"></span></div></div>
<div id="vlTime" class="vlCard">☀️ 08:00</div>
<div id="vlTR"><div class="vlRow"><div class="vlCard vlCoin">🪙 <b id="vlCoin">0</b></div><button class="vlIb" id="vlSetB" aria-label="Settings">⚙️</button></div><div class="vlMapW"><canvas id="vlMap" width="232" height="232"></canvas><span class="vlN" id="vlN">N</span></div></div>
<div id="vlJoyHint"><i></i></div><div id="vlJoy"><i></i></div>
<div id="vlBR"><button class="vlB" id="vlRun">»</button><button class="vlB" id="vlAct">✋</button></div><div id="vlActL" class="vlCard off"></div>
<div id="vlToast"></div><div id="vlBig"></div><div id="vlSay" class="vlCard off"></div>
<div id="vlSet" class="vlCard off"></div><div id="vlFade"></div>`;(document.getElementById('app')||document.body).appendChild(ROOT);CV=$v('#vlC')}
function toast(txt,key){if(key){const n=performance.now();if(ST.toastT[key]&&n-ST.toastT[key]<4000)return;ST.toastT[key]=n}const w=$v('#vlToast'),d=document.createElement('div');d.className='vlCard';d.textContent=txt;w.appendChild(d);while(w.children.length>2)w.firstChild.remove();setTimeout(()=>{d.style.transition='opacity .6s, transform .6s';d.style.opacity=0;d.style.transform='translateY(-8px)';setTimeout(()=>d.remove(),600)},2600)}
function big(t1,t2,ms){const b=$v('#vlBig');b.innerHTML='';b.append(document.createTextNode(t1));if(t2){const s=document.createElement('small');s.textContent=t2;b.appendChild(s)}b.classList.add('show');clearTimeout(big.t);big.t=setTimeout(()=>b.classList.remove('show'),ms||2200)}
function say(name,txt){const s=$v('#vlSay');s.innerHTML='';const b=document.createElement('b');b.textContent=name+': ';s.append(b,document.createTextNode(txt));s.classList.remove('off');ST.say=3.2}
DT.levelUp=(l,rw)=>{big('⭐ '+T2('Level ','المستوى ')+l,'+'+rw+' '+T2('dinars','دينار'),2600);[523,659,784,1046].forEach((f,i)=>tone(f,.22,'sine',.06,0,i*.1));hud()};

/* ---------- HUD ---------- */
function hud(){const u=curU();if(!u)return;const V=vill(u);lvOf(u);$v('#vlLv').textContent=u.lvl;$v('#vlName').textContent=u.name+(u.vip?' ♛':'');$v('#vlXpF').style.width=(u.lvl>=LVMAX?100:Math.round(100*u.xp/lvNeed(u.lvl)))+'%';$v('#vlFood').style.width=cl(V.food,0,100)+'%';$v('#vlWater').style.width=cl(V.water,0,100)+'%';$v('#vlFl').textContent=T2('Food','أكل');$v('#vlWl').textContent=T2('Water','مَيّ');
$v('#vlCoin').textContent=u.vip?'∞':fmtN(Math.floor(u.wallet));const m=Math.floor(V.tmin)%1440;$v('#vlTime').textContent=(m>=18*60||m<6*60?'🌙 ':'☀️ ')+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function mapStatic(){const S2=4,c=cvs(640,640),g=c.getContext('2d'),X=x=>(x+80)*S2,Y=z=>(80-z)*S2;g.fillStyle='#e2c08e';g.fillRect(0,0,640,640);g.fillStyle='#cdbfa6';g.fillRect(X(-68),Y(68),136*S2,136*S2);g.fillStyle='#e8dcc6';g.fillRect(X(-18),Y(23),36*S2,41*S2);g.fillStyle='#b9a774';g.fillRect(X(41),Y(45),25*S2,41*S2);
g.fillStyle='#a8875f';COL.forEach(b=>{if(b.h>3&&!b.bench)g.fillRect(X(b.x0),Y(b.z1),(b.x1-b.x0)*S2,(b.z1-b.z0)*S2)});g.fillStyle='#3d9b8f';g.beginPath();g.arc(X(0),Y(33),6*S2,0,TAU);g.fill();g.fillStyle='#4fb3cf';g.beginPath();g.arc(X(0),Y(0),4.4*S2,0,TAU);g.fill();g.fillStyle='#4fb3cf';g.beginPath();g.arc(X(53),Y(25),1.2*S2,0,TAU);g.fill();MAPC=c}
function drawMap(){const c=$v('#vlMap'),g=c.getContext('2d'),R0=116,ya=ST.yaw,k=R0/42,S2=4;g.save();g.clearRect(0,0,232,232);g.beginPath();g.arc(R0,R0,R0,0,TAU);g.clip();g.fillStyle='#e2c08e';g.fillRect(0,0,232,232);g.translate(R0,R0);g.rotate(-ya);g.scale(k/S2,k/S2);g.drawImage(MAPC,-(P.x+80)*S2,-(80-P.z)*S2);g.restore();
g.save();g.translate(R0,R0);const W2=(x,z)=>{const dx=(x-P.x)*k,dy=-(z-P.z)*k,a=-ya,cs=Math.cos(a),sn=Math.sin(a);return[dx*cs-dy*sn,dx*sn+dy*cs]};
NPCS.forEach(n=>{const[x,y]=W2(n.x,n.z);if(x*x+y*y<(R0-6)**2){g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x,y,3.2,0,TAU);g.fill()}});
const tq=curQ();if(tq){const t=tq.target();if(t){let[x,y]=W2(t.x,t.z);const d=Math.hypot(x,y);if(d>R0-12){x=x/d*(R0-12);y=y/d*(R0-12)}g.fillStyle='#2fbf71';g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.arc(x,y,7,0,TAU);g.fill();g.stroke()}}
g.rotate(P.h-ya);g.fillStyle='#fff';g.strokeStyle='#c8102e';g.lineWidth=3;g.beginPath();g.moveTo(0,-11);g.lineTo(8,8);g.lineTo(0,4);g.lineTo(-8,8);g.closePath();g.fill();g.stroke();g.restore();
const na=-PI/2-ya,n=$v('#vlN');n.style.left=(50+Math.cos(na)*45)+'%';n.style.top=(50+Math.sin(na)*45)+'%'}

/* ---------- three ---------- */
function init3(){REN=new TH.WebGLRenderer({canvas:CV,antialias:true,powerPreference:'high-performance'});REN.outputEncoding=TH.sRGBEncoding;REN.toneMapping=TH.ACESFilmicToneMapping;REN.toneMappingExposure=.97;REN.shadowMap.enabled=true;REN.shadowMap.type=TH.PCFSoftShadowMap;ANISO=Math.min(16,REN.capabilities.getMaxAnisotropy()||8);
scene=new TH.Scene();const fogC=new TH.Color('#f3dcb6');scene.fog=new TH.Fog(fogC,70,420);
const sg=new TH.SphereGeometry(900,32,16),cc=[],pos=sg.attributes.position,top=new TH.Color('#4f9fe0'),hor=new TH.Color('#f6dfbb');for(let i=0;i<pos.count;i++){const y=pos.getY(i)/900;_c.copy(hor).lerp(top,cl(Math.pow(Math.max(0,y),.6)*1.3,0,1));cc.push(_c.r,_c.g,_c.b)}sg.setAttribute('color',new TH.Float32BufferAttribute(cc,3));scene.add(new TH.Mesh(sg,new TH.MeshBasicMaterial({vertexColors:true,side:TH.BackSide,fog:false,depthWrite:false})));
const sunD=new TH.Mesh(new TH.CircleGeometry(26,32),new TH.MeshBasicMaterial({color:'#fff8e6',fog:false}));sunD.position.set(-380,420,300);sunD.lookAt(0,0,0);scene.add(sunD);
cam=new TH.PerspectiveCamera(60,1,.25,1000);HEMI=new TH.HemisphereLight('#d8ecff','#d9b27c',.72);scene.add(HEMI);SUN=new TH.DirectionalLight('#fff0d8',1.35);SUN.castShadow=true;SUN.shadow.camera.left=-28;SUN.shadow.camera.right=28;SUN.shadow.camera.top=28;SUN.shadow.camera.bottom=-28;SUN.shadow.camera.near=1;SUN.shadow.camera.far=160;SUN.shadow.bias=-.0003;SUN.shadow.normalBias=.045;scene.add(SUN);scene.add(SUN.target);
buildWorld(scene);mapStatic();setQuality();resize();addEventListener('resize',resize);npcInit();birdsInit()}
function setQuality(){ST.pr=0;const hi=ST.q==='high';const s=hi?2048:1024;if(SUN.shadow.mapSize.x!==s){SUN.shadow.mapSize.set(s,s);if(SUN.shadow.map){SUN.shadow.map.dispose();SUN.shadow.map=null}}resize()}
function prMax(){const d=devicePixelRatio||1;return ST.q==='high'?Math.min(d,2.5):ST.q==='low'?Math.min(d,1.25):Math.min(d,2)}
function resize(){if(!REN)return;if(!ST.pr||ST.pr>prMax())ST.pr=prMax();REN.setPixelRatio(ST.pr);REN.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=innerWidth<innerHeight?72:58;cam.updateProjectionMatrix()}
function rebuildPlayer(){const u=curU(),ch=(u&&u.char)||{};const L={g:ch.g||'boy',skin:ch.skin==null?1:ch.skin,cl:ch.cl||'white',head:ch.g==='girl'?'hij':(ch.head==='black'||ch.head==='red'?ch.head:ch.head==='none'?'none':'white'),hij:ch.hij||'white',face:ch.face||'mus'};const key=JSON.stringify(L);if(player&&player.key===key)return;if(player)scene.remove(player.g);player=human(L);player.key=key;scene.add(player.g)}

/* ---------- villagers ---------- */
const NPCS=[];
const SAY={en:['Good morning!','Ahlan, welcome!','How are you? God bless you','Lovely weather today','Have you tried the bread at the souk?','The fountain water is cold and sweet','Peace be upon you','Come again soon!'],ar:['صباح الخير!','أهلين، يا هلا!','كيفك؟ الله يسعدك','الجو حلو اليوم','جرّبت الخبز بالسوق؟','مَيّة النافورة باردة وحلوة','السلام عليكم','نوّرت الحارة!']};
function npcInit(){const mk=(o)=>{const h=human(o.L);scene.add(h.g);const tag=tagSprite(AR()?o.ar:o.en,o.sub?(AR()?o.sub[1]:o.sub[0]):null);tag.position.y=2.25;tag.material.opacity=0;h.g.add(tag);const n=Object.assign({h,tag,x:0,z:0,hd:0,v:o.v||1.15,s:0,dir:1,stop:0,look:0},o);if(o.path){n.x=o.path[0][0];n.z=o.path[0][1];n.seg=0}if(o.seat!=null){const S2=SEATS[o.seat];S2.busy=1;n.x=S2.x;n.z=S2.z;n.hd=S2.ry}if(o.at){n.x=o.at[0];n.z=o.at[1];n.hd=o.at[2]||0}NPCS.push(n);return n};
const ring=[];for(let i=0;i<16;i++){const a=i/16*TAU;ring.push([Math.cos(a)*13,Math.sin(a)*13])}
mk({id:'umahmad',en:'Um Ahmad',ar:'أم أحمد',L:{g:'girl',skin:1,hij:'black',robe:'#2a2832'},path:ring,loop:1,v:1});
mk({id:'fadi',en:'Fadi',ar:'فادي',L:{g:'boy',skin:2,head:'red',cl:'white'},path:[[1.8,-20],[1.8,-63]],v:1.3});
mk({id:'huda',en:'Huda',ar:'هدى',L:{g:'girl',skin:0,hij:'pink',robe:'#e9d7c3'},path:[[26,1],[64,1]],v:1.05});
mk({id:'abuomar',en:'Abu Omar',ar:'أبو عمر',L:{g:'boy',skin:3,head:'white',cl:'beige',face:'beard'},path:[[-18,.8],[-37.5,.8],[-37.5,40],[-37.5,.8],[-37.5,-40],[-37.5,.8]],loop:1,v:1.1});
mk({id:'tareq',en:'Tareq',ar:'طارق',L:{g:'boy',skin:1,head:'black',cl:'grey'},path:[[38.5,-60],[38.5,40]],v:1.25});
mk({id:'salma',en:'Salma',ar:'سلمى',L:{g:'girl',skin:2,hij:'blue',robe:'#3a4f7a'},path:[[-60,-39.5],[60,-39.5]],v:1.1});
mk({id:'abuyaser',en:'Abu Yaser',ar:'أبو ياسر',L:{g:'boy',skin:2,head:'red',cl:'white',face:'beard'},seat:0});
mk({id:'mariam',en:'Mariam',ar:'مريم',L:{g:'girl',skin:1,hij:'green',robe:'#f0e6d8'},seat:2});
mk({id:'hamza',en:'Hamza',ar:'حمزة',L:{g:'boy',skin:4,head:'white',cl:'navy'},seat:4});
mk({id:'rania',en:'Rania',ar:'رانيا',L:{g:'girl',skin:3,hij:'sand',robe:'#7a3b1d'},at:[-7,15,PI/2+.3]});
mk({id:'khaled',en:'Khaled',ar:'خالد',L:{g:'boy',skin:1,head:'red',cl:'white'},at:[-5.2,15.3,-PI/2-.3]});
const ov=DECO.oven||{x:22,z:-3};mk({id:'baker',en:'Abu Saleh',ar:'أبو صالح',sub:['Baker','الخبّاز'],L:{g:'boy',skin:2,head:'none',cl:'white',face:'mus'},at:[ov.x,ov.z<0?ov.z-1.1:ov.z+1.1,ov.z<0?0:PI]});
NPCS.forEach(n=>{n.h.g.position.set(n.x,0,n.z);n.h.g.rotation.y=n.hd})}
function npcTick(dt){const t=performance.now()/1000;NPCS.forEach(n=>{const dp=Math.hypot(P.x-n.x,P.z-n.z);let sp=0;
if(n.path&&n.stop<=0){const tg=n.path[n.seg],dx=tg[0]-n.x,dz=tg[1]-n.z,d=Math.hypot(dx,dz);if(d<.3){if(n.loop)n.seg=(n.seg+1)%n.path.length;else{if(n.seg+n.dir<0||n.seg+n.dir>=n.path.length)n.dir*=-1;n.seg+=n.dir}if(!n.loop&&Math.random()<.4)n.stop=1.5+Math.random()*2}else{const want=Math.atan2(dx,dz);n.hd=angDamp(n.hd,want,6,dt);const fx=Math.sin(n.hd),fz=Math.cos(n.hd);const ahead=(P.x-n.x)*fx+(P.z-n.z)*fz,side=Math.abs((P.x-n.x)*fz-(P.z-n.z)*fx);let v=n.v;if(ahead>0&&ahead<1.8&&side<.9)v=0;sp=v;n.x+=fx*v*dt;n.z+=fz*v*dt}}
if(n.stop>0)n.stop-=dt;if(n.look>0){n.look-=dt;n.hd=angDamp(n.hd,Math.atan2(P.x-n.x,P.z-n.z),6,dt);if(n.path)sp=0}
n.cs=damp(n.cs||0,sp,6,dt);n.h.g.position.set(n.x,0,n.z);n.h.g.rotation.y=n.hd;n.h.anim(n.cs,dt,n.seat!=null?'sit':null);if(n.seat!=null)n.h.g.position.y=0;
if(n.id==='rania'||n.id==='khaled'){n.h.aL.rotation.x=-.35+Math.sin(t*1.6+(n.id==='khaled'?2:0))*.25}
const op=cl(1-(dp-5)/4,0,1);n.tag.material.opacity=damp(n.tag.material.opacity,op,6,dt);n.tag.visible=n.tag.material.opacity>.02;
if(dp<.75&&dp>1e-3){const k=(.75-dp)/dp*.5;P.x+=(P.x-n.x)*k;P.z+=(P.z-n.z)*k}})}

/* ---------- pigeons ---------- */
const BIRDS=[];
function birdsInit(){const bm=new MB();bm.add(GEO.SPHL,0,.16,0,0,0,0,.11,.1,.17,'#8d939b');bm.add(GEO.SPHS,0,.27,.12,0,0,0,.065,.065,.065,'#6f7680');bm.add(GEO.SPHE,0,.24,.17,0,0,0,.015,.03,.035,'#3b2a1e');bm.add(GEO.SPHE,0,.2,-.17,0,0,0,.06,.03,.09,'#5f666e');
const body=bm.mesh(MATV,true).geometry;const wg=new TH.BoxGeometry(.24,.02,.14);wg.translate(.12,0,0);const wm=new TH.MeshLambertMaterial({color:'#7d848c'});
for(let i=0;i<9;i++){const g=new TH.Group(),b=new TH.Mesh(body,MATV);b.castShadow=true;g.add(b);const L=new TH.Mesh(wg,wm),Rw=new TH.Mesh(wg,wm);L.position.set(.06,.19,0);Rw.position.set(-.06,.19,0);Rw.rotation.y=PI;g.add(L,Rw);const hx=(rnd()-.5)*12,hz=-8-rnd()*5;g.position.set(hx,0,hz);g.rotation.y=rnd()*TAU;scene.add(g);BIRDS.push({g,b,L,R:Rw,hx,hz,st:'idle',t:rnd()*5,vx:0,vy:0,vz:0,peck:rnd()*3})}}
function birdsTick(dt){BIRDS.forEach(B=>{B.t+=dt;const g=B.g;if(B.st==='idle'){B.peck-=dt;const pk=B.peck<0?Math.max(0,Math.sin((-B.peck)*9)):0;if(B.peck<-.7)B.peck=1+Math.random()*3;B.b.rotation.x=pk*.5;B.L.rotation.z=B.R.rotation.z=-.2;const d=Math.hypot(P.x-g.position.x,P.z-g.position.z);if(d<3.2){B.st='fly';const a=Math.atan2(g.position.x-P.x,g.position.z-P.z)+(Math.random()-.5)*.8;B.vx=Math.sin(a)*5;B.vz=Math.cos(a)*5;B.vy=4.5;g.rotation.y=a;if(Math.random()<.4)tone(1500,.05,'triangle',.02,1.6)}}
else if(B.st==='fly'){B.vy-=dt*1.2;B.vy=Math.max(B.vy,1.8);g.position.x+=B.vx*dt;g.position.y+=B.vy*dt;g.position.z+=B.vz*dt;const f=Math.sin(B.t*26)*.9;B.L.rotation.z=f;B.R.rotation.z=f;if(g.position.y>22){B.st='away';B.t=0;g.visible=false}}
else if(B.st==='away'&&B.t>14){const d=Math.hypot(P.x-B.hx,P.z-B.hz);if(d>9){B.st='land';g.visible=true;g.position.set(B.hx+6,10,B.hz+6);B.t=0}}
else if(B.st==='land'){g.position.x=damp(g.position.x,B.hx,1.6,dt);g.position.z=damp(g.position.z,B.hz,1.6,dt);g.position.y=damp(g.position.y,0,1.6,dt);const f=Math.sin(B.t*20)*.7;B.L.rotation.z=B.R.rotation.z=f;if(g.position.y<.03){g.position.y=0;B.st='idle'}}})}

/* ---------- missions & places ---------- */
const QL=[{id:'square',en:'Walk to the town square',ar:'امشِ للساحة',t:()=>({x:0,z:-8})},{id:'drink',en:'Drink from the fountain',ar:'اشرب من النافورة',t:()=>({x:0,z:-5.6})},{id:'talk',en:'Talk with 3 neighbours',ar:'احكِ مع ٣ جيران',n:3,t:()=>{const V=vill();let b=null,bd=1e9;NPCS.forEach(n=>{if(V.talk[n.id]||n.id==='baker')return;const d=Math.hypot(n.x-P.x,n.z-P.z);if(d<bd){bd=d;b=n}});return b}},
{id:'bread',en:'Get bread from Abu Saleh',ar:'خذ خبز من أبو صالح',t:()=>NPCS.find(n=>n.id==='baker')},{id:'sit',en:'Sit on a bench by the fountain',ar:'اقعد على مقعد جنب النافورة',t:()=>{let b=null,bd=1e9;SEATS.forEach(s=>{if(s.busy)return;const d=Math.hypot(s.x-P.x,s.z-P.z);if(d<bd){bd=d;b=s}});return b}},
{id:'mosque',en:'Visit the mosque',ar:'زور الجامع',t:()=>({x:0,z:23})},{id:'souk',en:'Walk through the souk',ar:'امشِ بالسوق',t:()=>({x:40,z:0})},{id:'well',en:'Find the old well',ar:'لاقي البير القديم',t:()=>({x:53,z:22.8})},{id:'gate',en:'Go back to the old gate',ar:'ارجع للبوابة القديمة',t:()=>({x:0,z:-62})}];
QL.forEach(q=>{q.target=q.t});
function curQ(){const V=vill();if(!V)return null;return QL.find(q=>!V.done[q.id])||null}
function qDone(id){const V=vill(),q=curQ();if(!q||q.id!==id)return;V.done[id]=1;const u=curU();u.wallet+=20;addXP(40);big('✨ '+T2('Mission complete','خلصت المهمة'),(AR()?q.ar:q.en)+' · +40 XP · +20 '+T2('dinars','دينار'),2600);[659,784,988,1318].forEach((f,i)=>tone(f,.2,'sine',.055,0,i*.09));saveUsers();hud();
if(!curQ()){setTimeout(()=>{u.wallet+=100;addXP(100);big('🌟 '+T2('You know the whole village!','صرت تعرف الحارة كلها!'),'+100 XP · +100 '+T2('dinars','دينار'),3200);saveUsers();hud()},2800)}}
function qText(){const q=curQ(),el=$v('#vlQt');if(!q){el.textContent=T2('Explore the village','اكتشف الحارة');$v('#vlQa').style.transform='';return}const t=q.target();let txt=AR()?q.ar:q.en;if(q.id==='talk')txt+=' '+Object.keys(vill().talk).filter(k=>k!=='baker').length+'/3';if(t){const d=Math.round(Math.hypot(t.x-P.x,t.z-P.z));txt+=' · '+d+T2(' m',' م');const a=Math.atan2(t.x-P.x,t.z-P.z)-ST.yaw;$v('#vlQa').style.transform=`rotate(${(-a)*180/PI}deg)`}el.textContent=txt}
function placesTick(){const V=vill();PLACES.forEach(p=>{const d=Math.hypot(P.x-p.x,P.z-p.z),inn=d<p.r;if(inn&&!ST.inside[p.id]){ST.inside[p.id]=1;toast('📍 '+T2('You have arrived: ','وصلت: ')+(AR()?p.ar:p.en));if(!V.seen[p.id]){V.seen[p.id]=1;addXP(25);curU().wallet+=10;hud()}
if(p.id==='square')qDone('square');if(p.id==='mosque')qDone('mosque');if(p.id==='souk')qDone('souk');if(p.id==='well')qDone('well');if(p.id==='gate')qDone('gate')}else if(!inn&&d>p.r+3)ST.inside[p.id]=0})}

/* ---------- interactions ---------- */
function nearAct(){if(ST.sit)return{k:'stand',t:T2('Stand up','قوم')};let best=null,bd=1e9;const c=(d,a)=>{if(d<bd){bd=d;best=a}};
const df=Math.hypot(P.x,P.z);if(df<6.6)c(df-4.5,{k:'drink',t:'💧 '+T2('Drink water','اشرب مَيّ')});const W2=DECO.well;if(W2){const d=Math.hypot(P.x-W2.x,P.z-W2.z);if(d<2.8)c(d,{k:'drink',t:'💧 '+T2('Drink from the well','اشرب من البير')})}
SEATS.forEach(s=>{if(s.busy)return;const d=Math.hypot(P.x-s.x,P.z-s.z);if(d<1.7)c(d,{k:'sit',s,t:'🪑 '+T2('Sit down','اقعد')})});
NPCS.forEach(n=>{const d=Math.hypot(P.x-n.x,P.z-n.z);if(n.id==='baker'){if(d<2.9)c(d-.3,{k:'bread',n,t:'🍞 '+T2('Get bread · Abu Saleh','خذ خبز · أبو صالح')})}else if(d<2.3)c(d,{k:'talk',n,t:'💬 '+T2('Talk · ','احكِ · ')+(AR()?n.ar:n.en)})});return best}
function showAct(a){const l=$v('#vlActL'),b=$v('#vlAct');const key=a?a.k+a.t:'';if(l.dataset.k===key)return;l.dataset.k=key;ST.act=a;if(a){l.textContent=a.t;l.classList.remove('off');b.classList.remove('off')}else{l.classList.add('off');b.classList.add('off')}}
function act(){const a=ST.sit?{k:'stand'}:nearAct();if(!a)return;const V=vill(),u=curU();
if(a.k==='drink'){V.water=100;hud();[440,520,620].forEach((f,i)=>tone(f,.12,'sine',.04,1.3,i*.14));toast('💧 '+T2('Ahh, cold water!','آه، مَيّ باردة!'),'drink');qDone('drink')}
else if(a.k==='sit'){ST.sit=a.s;a.s.busy=1;P.x=a.s.x;P.z=a.s.z;P.h=a.s.ry;P.vx=P.vz=0;qDone('sit');ST.tyaw=P.h+PI}
else if(a.k==='stand'){if(ST.sit){ST.sit.busy=0;P.x+=Math.sin(P.h)*.75;P.z+=Math.cos(P.h)*.75;ST.sit=null}}
else if(a.k==='talk'){const n=a.n,L=SAY[AR()?'ar':'en'];say(AR()?n.ar:n.en,L[(n.cnt=(n.cnt||Math.floor(Math.random()*L.length))+1)%L.length]);n.look=4;n.h.wave=1.4;if(!V.talk[n.id]){V.talk[n.id]=1;addXP(10);hud()}tone(660,.08,'sine',.04);tone(880,.1,'sine',.04,0,.1);if(Object.keys(V.talk).filter(k=>k!=='baker').length>=3)qDone('talk');saveUsers()}
else if(a.k==='bread'){const n=a.n;n.look=3;n.h.wave=1.2;const now=Date.now();if(now-V.bread<45000){say(AR()?n.ar:n.en,T2('Come back in a bit, the next batch is in the oven!','ارجع بعد شوي، الخبزة الجاية بالفرن!'));return}V.bread=now;V.food=Math.min(100,V.food+40);say(AR()?n.ar:n.en,T2('Fresh ka\'ak for you, on the house!','كعك طازة إلك، ضيافة!'));toast('🍞 '+T2('+40 food','+٤٠ أكل'));[300,380,300].forEach((f,i)=>tone(f,.09,'triangle',.05,0,i*.12));hud();qDone('bread');saveUsers()}}

/* ---------- input ---------- */
function bindInput(){const tl=$v('#vlTouch');
const down=e=>{for(const t of e.changedTouches){const x=t.clientX,y=t.clientY;if(x<innerWidth*.45&&J.id===null){J.id=t.identifier;J.x0=x;J.y0=y;J.x=J.y=0;const j=$v('#vlJoy');j.style.display='block';j.style.left=x+'px';j.style.top=y+'px';j.firstChild.style.transform='';$v('#vlJoyHint').style.opacity=0}else if(LK.id===null){LK.id=t.identifier;LK.x=x;LK.y=y;LK.vx=0}}e.preventDefault()};
const move=e=>{for(const t of e.changedTouches){const x=t.clientX,y=t.clientY;if(t.identifier===J.id){let dx=x-J.x0,dy=y-J.y0;const d=Math.hypot(dx,dy),m=52;if(d>m){dx=dx/d*m;dy=dy/d*m}J.x=dx/m;J.y=dy/m;$v('#vlJoy').firstChild.style.transform=`translate(${dx}px,${dy}px)`}else if(t.identifier===LK.id)look(x-LK.x,y-LK.y,x,y)}e.preventDefault()};
const up=e=>{for(const t of e.changedTouches){if(t.identifier===J.id){J.id=null;J.x=J.y=0;$v('#vlJoy').style.display='none';$v('#vlJoyHint').style.opacity=1}if(t.identifier===LK.id){LK.id=null;if(performance.now()-(LK.t||0)>70)LK.vx=0}}};
tl.addEventListener('touchstart',down,{passive:false});tl.addEventListener('touchmove',move,{passive:false});tl.addEventListener('touchend',up);tl.addEventListener('touchcancel',up);
tl.addEventListener('mousedown',e=>{LK.id='m';LK.x=e.clientX;LK.y=e.clientY;LK.vx=0});addEventListener('mousemove',e=>{if(LK.id==='m')look(e.clientX-LK.x,e.clientY-LK.y,e.clientX,e.clientY)});addEventListener('mouseup',()=>{if(LK.id==='m'){LK.id=null;if(performance.now()-(LK.t||0)>70)LK.vx=0}});
addEventListener('keydown',e=>{if(!DT.on)return;const pv=document.getElementById('pos');if(pv&&!pv.classList.contains('hide')&&getComputedStyle(pv).opacity!=='0')return;K[e.code]=1;if(e.code==='Space'){e.preventDefault()}if(e.code==='KeyE'||e.code==='Enter')act()});addEventListener('keyup',e=>{K[e.code]=0});
const tap=(sel,fn)=>$v(sel).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn()});tap('#vlAct',act);tap('#vlRun',()=>{P.run=!P.run;$v('#vlRun').classList.toggle('on',P.run)});
$v('#vlSetB').addEventListener('click',()=>settings(!ST.setOpen))}
function look(dx,dy,x,y){LK.x=x;LK.y=y;const k=.0058,now=performance.now(),de=Math.max(8,now-(LK.t||0))/1000;LK.t=now;ST.tyaw-=dx*k;ST.tpitch=cl(ST.tpitch+dy*.0038,.05,1.05);LK.vx=cl(lerp(LK.vx,-dx*k/de,.35),-5,5);ST.dragT=now}
function jump(){if(ST.sit){act();return}if(!P.air){P.vy=6.4;P.air=true;tone(300,.1,'sine',.025,1.5)}}
function settings(on){ST.setOpen=on;const s=$v('#vlSet');s.classList.toggle('off',!on);if(!on)return;s.innerHTML='';const h=document.createElement('h4');h.textContent='⚙️ '+T2('Settings','الإعدادات');s.appendChild(h);
const r=document.createElement('div');r.style.cssText='display:flex;gap:6px';[['low',T2('Fast','سريع')],['auto',T2('Smooth','ناعم')],['high',T2('Sharp','حاد')]].forEach(([q,nm])=>{const b=document.createElement('button');b.className='vlSB'+(ST.q===q?' on':'');b.style.flex=1;b.textContent=nm;b.onclick=()=>{ST.q=q;LS.set('vl_q',q);setQuality();settings(true)};r.appendChild(b)});s.appendChild(r);
const sb=document.createElement('button');sb.className='vlSB';sb.textContent=(S.sound?'🔊 ':'🔇 ')+T2('Sound','الصوت');sb.onclick=()=>{S.sound=!S.sound;LS.set('jcr_snd',S.sound);amb(S.sound);settings(true)};s.appendChild(sb);
const ex=document.createElement('button');ex.className='vlSB red';ex.textContent='🚪 '+T2('Back to Camel Run','ارجع لجمل الأردن');ex.onclick=()=>DT.stop();s.appendChild(ex)}

/* ---------- ambience ---------- */
let AMB=null;function amb(on){try{const a=ac();if(!a)return;if(on&&S.sound&&!AMB){const n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.96+(Math.random()*2-1)*.04;d[i]=l*3+(Math.random()*2-1)*.15}const s=a.createBufferSource();s.buffer=b;s.loop=true;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=.6;const g=a.createGain();g.gain.value=0;s.connect(f).connect(g).connect(a.destination);s.start();AMB={s,g,bird:3}}else if(!on&&AMB){AMB.g.gain.setTargetAtTime(0,a.currentTime,.1);const A=AMB;setTimeout(()=>{try{A.s.stop()}catch(e){}},400);AMB=null}}catch(e){}}
function ambTick(dt){if(!AMB)return;const a=ac();const d=Math.hypot(P.x,P.z);AMB.g.gain.setTargetAtTime(.05*cl(1-(d-5)/22,0,1),a.currentTime,.3);AMB.bird-=dt;if(AMB.bird<=0){AMB.bird=3+Math.random()*7;const f=2200+Math.random()*1400;[0,.11,.22].slice(0,1+Math.floor(Math.random()*3)).forEach(t=>tone(f,.07,'sine',.012,1.25,t))}}

/* ---------- player & camera ---------- */
function axes(){const kx=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),ky=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0);return J.id!==null?{x:J.x,y:J.y}:{x:kx,y:ky}}
function playerTick(dt){const a=axes(),V=vill();J.sx=damp(J.sx,a.x,16,dt);J.sy=damp(J.sy,a.y,16,dt);let ix=J.sx,iy=J.sy;let mag=Math.hypot(ix,iy);
if(ST.sit){if(mag>.5)act();player.g.position.set(P.x,0,P.z);P.h=angDamp(P.h,ST.sit.ry,10,dt);player.g.rotation.y=P.h;player.anim(0,dt,'sit');return}
const dz=.12;let tvx=0,tvz=0,run=false;if(mag>dz){const m2=Math.min(1,(mag-dz)/(1-dz));const curve=m2*m2*(3-2*m2);const fy=ST.yaw,fx=Math.sin(fy),fz=Math.cos(fy),rx=-Math.cos(fy),rz=Math.sin(fy);let mx=fx*(-iy)+rx*ix,mz=fz*(-iy)+rz*ix;const l=Math.hypot(mx,mz)||1;mx/=l;mz/=l;
const tired=V.food<=0||V.water<=0;run=(P.run||K.ShiftLeft||K.ShiftRight||m2>.97)&&!tired;const spd=(run?6.2:3.4)*(tired?.7:1)*Math.max(.25,curve);tvx=mx*spd;tvz=mz*spd}
const acc=Math.hypot(tvx,tvz)>Math.hypot(P.vx,P.vz)?9:11;P.vx=damp(P.vx,tvx,acc,dt);P.vz=damp(P.vz,tvz,acc,dt);P.sp=Math.hypot(P.vx,P.vz);
if(P.sp>.15)P.h=angDamp(P.h,Math.atan2(P.vx,P.vz),Math.min(14,6+P.sp*1.5),dt);
const n=Math.max(1,Math.ceil(P.sp*dt/.2));for(let i=0;i<n;i++){P.x+=P.vx*dt/n;P.z+=P.vz*dt/n;collide(P,.32)}
const gy=groundY(P.x,P.z);if(P.air){P.vy-=19*dt;P.y+=P.vy*dt;if(P.y<=gy){P.y=gy;P.air=false;P.vy=0;tone(140,.06,'sine',.02)}}else{P.y=damp(P.y,gy,14,dt);if(gy<P.y-.5){P.air=true;P.vy=0}}
player.g.position.set(P.x,P.y,P.z);player.g.rotation.y=P.h;player.anim(P.air?0:P.sp,dt,P.air?'air':null);
const step=Math.floor(player.ph/PI);if(step!==ST.step&&P.sp>.6&&!P.air){ST.step=step;tone(run?110:95,.04,'sine',.012)}}
const _t=new TH.Vector3();
function camTick(dt){const now=performance.now(),idle=now-ST.dragT;if(LK.id===null&&Math.abs(LK.vx)>.001){ST.tyaw+=LK.vx*dt*.55;LK.vx*=Math.exp(-dt*6.5)}else if(LK.id!==null&&performance.now()-(LK.t||0)>60)LK.vx*=Math.exp(-dt*12)
if(idle>1300&&P.sp>.8&&!ST.sit){const behind=P.h,fwd=Math.cos(angD(ST.tyaw,P.h));const k=(fwd>-.3?1:.25)*cl(P.sp/6,.2,1)*.9;ST.tyaw=angDamp(ST.tyaw,behind,k,dt);ST.tpitch=damp(ST.tpitch,.3,.8,dt)}
ST.yaw=angDamp(ST.yaw,ST.tyaw,16,dt);ST.pitch=damp(ST.pitch,ST.tpitch,14,dt);
_t.set(P.x,P.y+1.45,P.z);ST.camT.x=damp(ST.camT.x,_t.x,10,dt);ST.camT.z=damp(ST.camT.z,_t.z,10,dt);ST.camT.y=damp(ST.camT.y,_t.y,6,dt);
const want=(ST.sit?4.2:P.sp>4.5?5.4:4.7);const pc=Math.cos(ST.pitch),ps=Math.sin(ST.pitch),sy=Math.sin(ST.yaw),cy=Math.cos(ST.yaw),T0=ST.camT;let lim=want;for(let k=.8;k<=want;k+=.25){if(blocked(T0.x-sy*pc*k,T0.z-cy*pc*k,T0.y+ps*k)){lim=Math.max(.9,k-.45);break}}
ST.dist=lim<ST.dist?damp(ST.dist,lim,22,dt):damp(ST.dist,lim,2.5,dt);let cx=T0.x-sy*pc*ST.dist,cz=T0.z-cy*pc*ST.dist,cyy=T0.y+ps*ST.dist;const gmin=groundY(cx,cz)+.35;if(cyy<gmin)cyy=gmin;cam.position.set(cx,cyy,cz);cam.lookAt(T0.x,T0.y,T0.z);
const tx=(SUN.shadow.camera.right-SUN.shadow.camera.left)/SUN.shadow.mapSize.x;_t.set(P.x,0,P.z);const a=_t.dot(LR),b2=_t.dot(LU),c2=_t.dot(LD);_t.copy(LR).multiplyScalar(Math.round(a/tx)*tx).addScaledVector(LU,Math.round(b2/tx)*tx).addScaledVector(LD,c2);SUN.target.position.copy(_t);SUN.position.copy(_t).addScaledVector(LD,-125);SUN.target.updateMatrixWorld()}
const LD=new TH.Vector3(60,-95,-50).normalize(),LR=new TH.Vector3().crossVectors(LD,new TH.Vector3(0,1,0)).normalize(),LU=new TH.Vector3().crossVectors(LR,LD).normalize();

/* ---------- loop ---------- */
let hudT=0,plT=0;
function needs(dt){const V=vill();if(!V)return;const r=(P.sp>4.5?1.7:P.sp>.5?1.15:.8)*(ST.sit?.6:1);const f0=V.food,w0=V.water;V.food=Math.max(0,V.food-.045*r*dt);V.water=Math.max(0,V.water-.07*r*dt);V.tmin+=dt/3;if(V.tmin>=20*60)V.tmin=6*60;
if(w0>25&&V.water<=25)toast('💧 '+T2('You are thirsty. Drink from the fountain or the well','عطشان. اشرب من النافورة أو البير'));if(f0>25&&V.food<=25)toast('🍞 '+T2('You are hungry. Abu Saleh at the souk has bread','جوعان. أبو صالح بالسوق عنده خبز'));if((w0>0&&V.water<=0)||(f0>0&&V.food<=0))toast('😮‍💨 '+T2('Too tired to run. Eat and drink!','تعبان وما بتقدر تركض. كُل واشرب!'))}
function update(dt){playerTick(dt);npcTick(dt);birdsTick(dt);camTick(dt);needs(dt);ambTick(dt);
if(WATM){WATM.map.offset.x+=dt*.02;WATM.map.offset.y+=dt*.013}if(FALLM){FALLM.map.offset.y-=dt*.9}if(DECO.flag){const g=DECO.flag.geometry.attributes.position,t=performance.now()/1000;for(let i=0;i<g.count;i++){const x=g.getX(i)+1.7;g.setZ(i,Math.sin(x*1.8-t*4)*.16*x/3.4)}g.needsUpdate=true}
if((plT-=dt)<=0){plT=.25;placesTick()}showAct(nearAct());if(ST.say>0){ST.say-=dt;if(ST.say<=0)$v('#vlSay').classList.add('off')}
if((hudT-=dt)<=0){hudT=.3;hud();qText()}drawMap();if((ST.saveT-=dt)<=0){ST.saveT=15;saveUsers()}}
const PF={n:0,s:0,good:0};
function perf(ms){if(ST.q==='high')return;PF.n++;PF.s+=ms;if(PF.n<90)return;const avg=PF.s/PF.n;PF.n=PF.s=0;if(avg>24&&ST.pr>1){ST.pr=Math.max(1,ST.pr-.25);REN.setPixelRatio(ST.pr);REN.setSize(innerWidth,innerHeight,false);PF.good=0}else if(avg<15){if(++PF.good>=3&&ST.pr<prMax()){ST.pr=Math.min(prMax(),ST.pr+.25);REN.setPixelRatio(ST.pr);REN.setSize(innerWidth,innerHeight,false);PF.good=0}}else PF.good=0}
function frame(now){if(!DT.on)return;raf=requestAnimationFrame(frame);let dt=(now-last)/1000;last=now;if(dt>0&&dt<.5)perf(dt*1000);if(!(dt>0))dt=0;if(dt>.05)dt=.05;try{update(dt)}catch(e){console.error(e)}REN.render(scene,cam)}

/* ---------- start / stop ---------- */
DT.start=function(){const u=curU();if(!u)return;if(!REN){html();bindInput();ST.q=LS.get('vl_q','auto');init3()}vill(u);lvOf(u);
ROOT.classList.remove('hide');DT.on=true;G.mode='town';try{show('');playUI(false)}catch(e){}
P.x=0;P.z=-57;P.y=0;P.h=0;P.vx=P.vz=0;ST.yaw=ST.tyaw=0;ST.pitch=ST.tpitch=.3;ST.camT.set(0,1.45,-57);ST.dist=4.7;ST.sit=null;SEATS.forEach((s,i)=>{if(!NPCS.some(n=>n.seat===i))s.busy=0});
rebuildPlayer();$v('#vlRun').classList.toggle('on',P.run);hud();qText();resize();settings(false);
const f=$v('#vlFade');f.classList.remove('off');requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.add('off')));
setTimeout(()=>big(T2('Al-Hara','الحارة'),T2('Welcome, ','أهلين يا ')+u.name,2600),500);amb(true);last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)};
DT.stop=function(){if(!DT.on)return;if(ST.sit){ST.sit.busy=0;ST.sit=null}DT.on=false;cancelAnimationFrame(raf);amb(false);saveUsers();ROOT.classList.add('hide');G.mode='attract';G.attractT=0;try{goMenu()}catch(e){}};
window.__VL={dbg:f=>f({cam,scene,REN,TH,SUN}),ST,P,NPCS,SEATS,PLACES,BIRDS,QL,act,nearAct,tp:(x,z,h)=>{P.x=x;P.z=z;P.vx=P.vz=0;if(h!=null){P.h=h;ST.yaw=ST.tyaw=h}ST.camT.set(x,1.45,z)},keys:K,joy:J,info:()=>({calls:REN.info.render.calls,tris:REN.info.render.triangles,geos:REN.info.memory.geometries,tex:REN.info.memory.textures}),settings};
})();
