/* Sahra City — Downtown 3D (Camel Run Jordan) */
(function(){
'use strict';
const TH=window.THREE;
const {S,curU,saveUsers,refresh,posPay,T2,tone,sfx,fmtN,bankOf,bankId,cardNo,CAMELS,G,LS,show,playUI,goMenu,rtInit,myUid,srvNow,ONLINE,lvOf,lvNeed,addXP,LVMAX,ac}=window.__CR;
const AR=()=>S.lang==='ar';
const PI=Math.PI,TAU=PI*2;
const cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const angLerp=(a,b,t)=>{let d=((b-a+PI)%TAU+TAU)%TAU-PI;return a+d*t};
const rnd=(()=>{let s=12345;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}})();
const DT=window.DT={on:false};

/* ---------- data ---------- */
const OUT={
casual:{p:0,en:'Casual',ar:'كاجوال',top:'#3b6ea5',bot:'#2b2f3a',ic:'👕'},
thobe:{p:250,en:'White thobe',ar:'ثوب أبيض',top:'#f4f1ea',bot:'#f4f1ea',long:1,ic:'🥼'},
bedla_black:{p:600,en:'Black suit (bedla)',ar:'بدلة سوداء',top:'#1d1d24',bot:'#1d1d24',tie:'#c8102e',ic:'🤵'},
bedla_navy:{p:600,en:'Navy suit (bedla)',ar:'بدلة كحلي',top:'#23315c',bot:'#23315c',tie:'#d9b44a',ic:'🤵'},
bedla_grey:{p:550,en:'Grey suit (bedla)',ar:'بدلة رمادي',top:'#6c727b',bot:'#6c727b',tie:'#1d1d24',ic:'🤵'},
farwa:{p:450,en:'Farwa (winter coat)',ar:'فروة',top:'#7a5232',bot:'#2b2f3a',trim:'#efe4cc',ic:'🧥'},
leather:{p:400,en:'Leather jacket',ar:'جاكيت جلد',top:'#3a2a20',bot:'#2b2f3a',ic:'🧥'},
nashama:{p:300,en:'Nashama jersey',ar:'بلوزة النشامى',top:'#c8102e',bot:'#f4f1ea',ic:'⚽'}};
const HEADS={char:{p:0,en:'My usual',ar:'زي شخصيتي'},red:{p:150,en:'Red shemagh',ar:'شماغ أحمر'},white:{p:120,en:'White hatta',ar:'حطّة بيضا'},black:{p:150,en:'Black shemagh',ar:'شماغ أسود'},none:{p:0,en:'No head cover',ar:'بدون'}};
const BKC={white:[0,'White','أبيض','#f1f1ee'],red:[200,'Red','أحمر','#b3202a'],black:[250,'Black','أسود','#1c1c20'],sand:[200,'Desert sand','رملي','#cdb07a'],gold:[400,'Gold','ذهبي','#d4a82a'],green:[250,'Green','أخضر','#1f6b45']};
const SADC={red:'#c8102e',flag:'#151515',tatreez:'#7a1f2b',blue:'#2a4f9a',gold:'#d4a82a',green:'#1f6b45'};
/* shops: type, building block, name */
const SHOPS={
clothes:{en:'Al-Badia Fashion',ar:'أزياء البادية',sub:'Suits · Thobes · Shemagh',subAr:'بدل · ثياب · شماغات',bg:'#2b3a67',wall:'#e9e2d3',ic:'👔'},
gas:{en:'Sahra Gas',ar:'غاز الصحرا',sub:'Gas for your soba',subAr:'غاز للصوبة',bg:'#1d5fa8',wall:'#dfe6ee',ic:'🔵'},
falafel:{en:'Abu Jamal Falafel',ar:'فلافل أبو جمل',sub:'Falafel · Hummus · Ful',subAr:'فلافل · حمص · فول',bg:'#1f6b45',wall:'#f3e7c8',ic:'🧆'},
knafeh:{en:'Sahra Sweets',ar:'حلويات الصحرا',sub:'Knafeh · Awameh',subAr:'كنافة · عوامة',bg:'#c8641e',wall:'#f7ead2',ic:'🧁'},
mansaf:{en:'Al-Madafa Mansaf',ar:'مضافة المنسف',sub:'Mansaf · Maqluba',subAr:'منسف · مقلوبة',bg:'#7a1f2b',wall:'#efe2c8',ic:'🍲'},
souk:{en:'Al-Balad Souk',ar:'سوق البلد',sub:'Jordanian stuff',subAr:'أغراض أردنية',bg:'#8a5a14',wall:'#e8d6b0',ic:'🏺'},
coffee:{en:'Al-Dawar Coffee',ar:'قهوة الدوار',sub:'Coffee · Tea · Sahlab',subAr:'قهوة · شاي · سحلب',bg:'#3a2a20',wall:'#eadcc4',ic:'☕'},
garage:{en:'Abu Al-Abed Garage',ar:'كراج أبو العبد',sub:'Paint your bekam',subAr:'دهان البكم',bg:'#333',wall:'#d6d6d0',ic:'🔧'},
home:{en:'My home',ar:'بيتي',sub:'',subAr:'',bg:'#7a5232',wall:'#f2e8d6',ic:'🏠'}};
/* items: [id, price, en, ar, icon, kind, value, descEn, descAr] */
const ITEMS={
clothes:[].concat(Object.entries(OUT).map(([id,o])=>['o:'+id,o.p,o.en,o.ar,o.ic,'out',id]),Object.entries(HEADS).filter(([id])=>id!=='char'&&id!=='none').map(([id,o])=>['h:'+id,o.p,o.en,o.ar,'🧣','head',id])),
gas:[['gas',7,'Gas cylinder for the soba','جرّة غاز للصوبة','🔵','gas',1,'Goes in your bekam. Take it home to light the soba.','بتنحط بالبكم. وديها البيت وشغّل الصوبة.']],
falafel:[['f1',10,'Falafel sandwich','ساندويش فلافل','🥙','food',22],['f2',15,'Hummus plate','صحن حمص','🥣','food',30],['f3',15,'Ful plate','صحن فول','🫘','food',30],['f4',5,'Mint tea','شاي بالنعنع','🍵','food',6]],
knafeh:[['k1',20,'Soft knafeh','كنافة ناعمة','🧁','food',28],['k2',20,'Rough knafeh','كنافة خشنة','🥮','food',28],['k3',10,'Awameh','عوامة','🍩','food',14],['k4',15,'Qatayef','قطايف','🥟','food',20]],
mansaf:[['m1',60,'Mansaf','منسف','🍲','food',100,'Fills you up completely!','بشبعك للآخر!'],['m2',45,'Maqluba','مقلوبة','🍛','food',80],['m3',8,'Shaneeneh','شنينة','🥛','food',10]],
souk:[['s:dallah',120,'Coffee dallah (for your home)','دلّة قهوة (للبيت)','🫖','deco','dallah'],['s:flag',100,'Jordan flag for your bekam','علم الأردن للبكم','🇯🇴','deco','flag'],['s:misbaha',40,'Misbaha','مسبحة','📿','deco','misbaha'],['s:dates',15,'Dates','تمر','🌴','food',16],['s:bukhoor',30,'Bukhoor','بخور','🪔','deco','bukhoor']],
coffee:[['c1',5,'Arabic coffee','قهوة سادة','☕','food',5],['c2',5,'Tea with sage','شاي بالميرمية','🍵','food',6],['c3',10,'Sahlab','سحلب','🥛','food',14],['c4',12,'Ka\'ak with za\'atar','كعك بزعتر','🥯','food',18]],
garage:Object.entries(BKC).map(([id,c])=>['b:'+id,c[0],c[1]+' paint','دهان '+c[2],'🎨','paint',id])};
const PLACES=[
['home',-90,82,0,'My home','بيتي','🏠'],['clock',0,0,0,'Clock roundabout','دوار الساعة','🕰️'],['mosque',30,30,0,'Grand Mosque','الجامع الكبير','🕌'],
['park',-30,30,0,'Palm Park','حديقة النخيل','🌴'],['roman',30,-30,0,'Roman columns','الأعمدة الرومانية','🏛️'],['souk',-30,-30,0,'Al-Balad Souk','سوق البلد','🏺'],
['track',205,0,0,'Camel race track','مضمار الهجن','🐪'],['gas',90,-90,0,'Gas station','محطة الغاز','🔵'],['falafel',-90,-30,0,'Falafel','الفلافل','🧆'],
['knafeh',-30,-90,0,'Knafeh','الكنافة','🧁'],['mansaf',90,-30,0,'Mansaf','المنسف','🍲'],['clothes',-90,30,0,'Clothes shop','محل الملابس','👔'],
['coffee',90,30,0,'Coffee shop','القهوة','☕'],['garage',90,90,0,'Garage','الكراج','🔧'],['bank',30,90,0,'Bank & ATM','البنك والصراف','🏦'],['dunes',-185,-170,0,'Dunes viewpoint','إطلالة الكثبان','🏜️']];
PLACES.forEach(p=>{p[3]=p[4];p[4]=p[5];p[5]=p[6];p.length=6});
const PL=id=>PLACES.find(p=>p[0]===id);
const plName=p=>AR()?p[4]:p[3];

/* ---------- profile ---------- */
function tw(u){u=u||curU();if(!u)return null;const d={o:'casual',h:'char',bk:'white',gas:0,warm:0,hun:100,disc:{},own:{},deco:{},rb:{best:0,wins:0,races:0},km:0};
if(!u.town||typeof u.town!=='object')u.town={};Object.keys(d).forEach(k=>{if(u.town[k]==null||typeof u.town[k]!==typeof d[k])u.town[k]=d[k]});['disc','own','deco','rb'].forEach(k=>{if(typeof u.town[k]!=='object')u.town[k]=d[k]});return u.town}
function owns(key){const u=curU();if(!u)return false;if(u.vip||u.twAll)return true;const T=tw(u);if(key.startsWith('o:'))return OUT[key.slice(2)]&&(OUT[key.slice(2)].p===0||T.own[key]);if(key.startsWith('h:'))return HEADS[key.slice(2)]&&(HEADS[key.slice(2)].p===0||T.own[key]);if(key.startsWith('b:'))return BKC[key.slice(2)]&&(BKC[key.slice(2)][0]===0||T.own[key]);return!!T.own[key]}
function lookU(u){u=u||curU();const ch=(u&&u.char)||{};const T=tw(u)||{};return{g:ch.g||'boy',skin:ch.skin==null?1:ch.skin,out:T.o||'casual',head:T.h==='char'?(ch.g==='girl'?'hij':(ch.head||'red')):T.h,hij:ch.hij||'white',face:ch.face||'mus',cam:(u&&u.equip&&u.equip.camel)||'classic',sad:(u&&u.equip&&u.equip.saddle)||'red',bk:T.bk||'white',flag:!!(T.deco&&T.deco.flag),gas:T.gas|0}}

/* ---------- materials & textures ---------- */
const MC={};
function M(c,opt){const k=c+(opt?JSON.stringify(opt):'');if(!MC[k])MC[k]=new TH.MeshLambertMaterial(Object.assign({color:c},opt||{}));return MC[k]}
function cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function texWin(){const c=cvs(64,64),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,64,64);g.fillStyle='#e6e1d6';g.fillRect(0,60,64,4);g.fillStyle='#5d6f80';g.fillRect(16,14,32,32);g.fillStyle='#8ea8bd';g.fillRect(18,16,13,28);g.fillRect(33,16,13,28);g.fillStyle='#d9d3c6';g.fillRect(13,46,38,4);const t=new TH.CanvasTexture(c);t.wrapS=t.wrapT=TH.RepeatWrapping;t.magFilter=TH.LinearFilter;t.minFilter=TH.LinearMipmapLinearFilter;return t}
function texCheck(a,b,n){const c=cvs(32,32),g=c.getContext('2d');g.fillStyle=a;g.fillRect(0,0,32,32);g.strokeStyle=b;g.lineWidth=2;for(let i=0;i<=32;i+=32/n){g.beginPath();g.moveTo(i,0);g.lineTo(i,32);g.moveTo(0,i);g.lineTo(32,i);g.stroke()}const t=new TH.CanvasTexture(c);t.magFilter=TH.NearestFilter;return t}
function texFlag(){const c=cvs(128,64),g=c.getContext('2d');[['#111',0],['#fff',21.3],['#007a3d',42.6]].forEach(([f,y])=>{g.fillStyle=f;g.fillRect(0,y,128,21.4)});g.fillStyle='#ce1126';g.beginPath();g.moveTo(0,0);g.lineTo(64,32);g.lineTo(0,64);g.fill();g.fillStyle='#fff';g.beginPath();for(let i=0;i<14;i++){const r=i%2?3:7.5,a=-PI/2+i*PI/7;g.lineTo(21+r*Math.cos(a),32+r*Math.sin(a))}g.fill();return new TH.CanvasTexture(c)}
function texSign(en,ar,bg,ic){const c=cvs(512,128),g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,512,128);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=6;g.strokeRect(6,6,500,116);g.fillStyle='#fff';g.textAlign='center';g.font='900 54px Cairo, "Reem Kufi", sans-serif';g.fillText(ar,256,64);g.font='700 30px Cairo, sans-serif';g.fillStyle='#ffe9a8';g.fillText((ic?ic+'  ':'')+en,256,108);const t=new TH.CanvasTexture(c);t.anisotropy=4;return t}
function texTag(txt,col){const c=cvs(256,64),g=c.getContext('2d');g.font='800 30px Cairo, sans-serif';const w=Math.min(250,g.measureText(txt).width+28);g.fillStyle='rgba(0,0,0,.55)';const x=(256-w)/2;g.beginPath();g.moveTo(x+14,6);g.arcTo(x+w,6,x+w,58,16);g.arcTo(x+w,58,x,58,16);g.arcTo(x,58,x,6,16);g.arcTo(x,6,x+w,6,16);g.fill();g.fillStyle=col||'#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,128,33);return new TH.CanvasTexture(c)}
function tagSprite(txt,col){const s=new TH.Sprite(new TH.SpriteMaterial({map:texTag(txt,col),depthTest:true,transparent:true}));s.scale.set(2.4,.6,1);return s}

/* ---------- merged static geometry builder ---------- */
function GB(){this.p=[];this.n=[];this.c=[];this.u=[]}
const _v=new TH.Vector3(),_c=new TH.Color(),_m=new TH.Matrix4(),_q=new TH.Quaternion(),_e=new TH.Euler(),_s=new TH.Vector3(),_n3=new TH.Matrix3();
GB.prototype.quad=function(a,b,c,d,nx,ny,nz,col,uv){_c.set(col);const P=this.p,N=this.n,C=this.c,U=this.u;[[a,uv[0]],[b,uv[1]],[c,uv[2]],[a,uv[0]],[c,uv[2]],[d,uv[3]]].forEach(([v,t])=>{P.push(v[0],v[1],v[2]);N.push(nx,ny,nz);C.push(_c.r,_c.g,_c.b);U.push(t[0],t[1])})};
/* box: center x,z; bottom y; size w,h,d; colour; o:{ry,win,tc} */
GB.prototype.quadUp=function(a,b,c,d,col){const ux=b[0]-a[0],uz=b[2]-a[2],vx=c[0]-a[0],vz=c[2]-a[2];const ny=uz*vx-ux*vz;const K=[[.02,.02],[.02,.02],[.02,.02],[.02,.02]];if(ny>=0)this.quad(a,b,c,d,0,1,0,col,K);else this.quad(a,d,c,b,0,1,0,col,K)};
GB.prototype.box=function(x,y,z,w,h,d,col,o){o=o||{};const ry=o.ry||0,cs=Math.cos(ry),sn=Math.sin(ry);const T=(lx,ly,lz)=>[x+lx*cs+lz*sn,y+ly,z-lx*sn+lz*cs];const R=(nx,nz)=>[nx*cs+nz*sn,-nx*sn+nz*cs];
const hw=w/2,hd=d/2,P0=[0.02,0.02],K=[P0,P0,P0,P0];const W=o.win?3.4:0,Hh=o.win?3.3:0;
const side=(len)=>W?[[0,0],[len/W,0],[len/W,h/Hh],[0,h/Hh]]:K;
let nn;nn=R(0,1);this.quad(T(-hw,0,hd),T(hw,0,hd),T(hw,h,hd),T(-hw,h,hd),nn[0],0,nn[1],col,side(w));
nn=R(0,-1);this.quad(T(hw,0,-hd),T(-hw,0,-hd),T(-hw,h,-hd),T(hw,h,-hd),nn[0],0,nn[1],col,side(w));
nn=R(1,0);this.quad(T(hw,0,hd),T(hw,0,-hd),T(hw,h,-hd),T(hw,h,hd),nn[0],0,nn[1],col,side(d));
nn=R(-1,0);this.quad(T(-hw,0,-hd),T(-hw,0,hd),T(-hw,h,hd),T(-hw,h,-hd),nn[0],0,nn[1],col,side(d));
this.quad(T(-hw,h,hd),T(hw,h,hd),T(hw,h,-hd),T(-hw,h,-hd),0,1,0,o.tc||col,K);
if(o.bottom)this.quad(T(-hw,0,-hd),T(hw,0,-hd),T(hw,0,hd),T(-hw,0,hd),0,-1,0,col,K)};
/* any three geometry */
GB.prototype.geo=function(geo,x,y,z,sx,sy,sz,col,rx,ry,rz){const g=geo.index?geo.toNonIndexed():geo;_e.set(rx||0,ry||0,rz||0,'YXZ');_q.setFromEuler(_e);_s.set(sx,sy,sz);_v.set(x,y,z);_m.compose(_v,_q,_s);_n3.getNormalMatrix(_m);const pa=g.attributes.position,na=g.attributes.normal;_c.set(col);const a=new TH.Vector3(),b=new TH.Vector3();
for(let i=0;i<pa.count;i++){a.fromBufferAttribute(pa,i).applyMatrix4(_m);b.fromBufferAttribute(na,i).applyMatrix3(_n3).normalize();this.p.push(a.x,a.y,a.z);this.n.push(b.x,b.y,b.z);this.c.push(_c.r,_c.g,_c.b);this.u.push(.02,.02)}};
GB.prototype.mesh=function(mat){const g=new TH.BufferGeometry();g.setAttribute('position',new TH.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new TH.Float32BufferAttribute(this.n,3));g.setAttribute('color',new TH.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new TH.Float32BufferAttribute(this.u,2));g.computeBoundingSphere();const m=new TH.Mesh(g,mat);m.matrixAutoUpdate=false;return m};
const G_CYLC=new TH.CylinderGeometry(1,1,1,12),G_CYL=new TH.CylinderGeometry(1,1,1,10),G_CYL6=new TH.CylinderGeometry(1,1,1,6),G_SPH=new TH.SphereGeometry(1,12,8),G_HEMI=new TH.SphereGeometry(1,14,8,0,TAU,0,PI/2),G_CONE=new TH.ConeGeometry(1,1,8),G_ICO=new TH.IcosahedronGeometry(1,1),G_BOX=new TH.BoxGeometry(1,1,1);
G_CYL.translate(0,.5,0);G_CYL6.translate(0,.5,0);G_CONE.translate(0,.5,0);

/* ---------- models ---------- */
const BX=(w,h,d,c,x,y,z,par)=>{const m=new TH.Mesh(G_BOX,typeof c==='string'?M(c):c);m.scale.set(w,h,d);m.position.set(x,y,z);if(par)par.add(m);return m};
const SKN=['#f6d2b4','#e3b48c','#c98d62','#a0673f','#6e4529'];
const HIJC={white:'#f3eee6',black:'#1d1b25',red:'#b3122a',green:'#0f6b3e',pink:'#e58fb0',blue:'#3a6fb0',sand:'#cfae7c'};
let SHM=null;
function shmMat(k){if(!SHM){SHM={red:new TH.MeshLambertMaterial({map:texCheck('#f6f1ea','#c8102e',4)}),black:new TH.MeshLambertMaterial({map:texCheck('#f6f1ea','#151515',4)}),white:M('#fbfaf7')}}return SHM[k]||SHM.red}
function person(L){const g=new TH.Group(),O=OUT[L.out]||OUT.casual,sk=M(SKN[L.skin]||SKN[1]),top=M(O.top),bot=M(O.bot),dark=M('#222');
const hip=new TH.Group();hip.position.y=.92;g.add(hip);
const leg=s=>{const p=new TH.Group();p.position.set(s*.11,0,0);hip.add(p);BX(.15,.84,.17,bot,0,-.42,0,p);BX(.16,.1,.26,dark,0,-.87,.04,p);return p};
const lL=leg(1),lR=leg(-1);
if(O.long){const sk2=new TH.Mesh(G_CYL,top);sk2.scale.set(.27,.78,.22);sk2.position.y=-.74;hip.add(sk2)}
BX(.44,.62,.25,top,0,.31,0,hip);
if(O.tie){BX(.13,.44,.02,'#f4f4f4',0,.38,.13,hip);BX(.05,.36,.025,O.tie,0,.36,.14,hip)}
if(O.trim){BX(.48,.09,.29,O.trim,0,.6,0,hip);BX(.07,.6,.27,O.trim,.12,.31,.01,hip);BX(.07,.6,.27,O.trim,-.12,.31,.01,hip)}
if(L.out==='nashama'){BX(.3,.06,.02,'#f4f1ea',0,.45,.13,hip)}
const arm=s=>{const p=new TH.Group();p.position.set(s*.29,.58,0);hip.add(p);BX(.12,.56,.14,O.trim&&0?O.trim:top,0,-.27,0,p);BX(.1,.1,.1,sk,0,-.6,0,p);return p};
const aL=arm(1),aR=arm(-1);
const head=new TH.Group();head.position.y=.79;hip.add(head);BX(.08,.08,.08,sk,0,-.12,0,head);BX(.24,.27,.25,sk,0,.02,0,head);
BX(.045,.03,.02,dark,.055,.05,.126,head);BX(.045,.03,.02,dark,-.055,.05,.126,head);
if(L.g==='girl'||L.head==='hij'){const hc=M(HIJC[L.hij]||HIJC.white);BX(.3,.34,.29,hc,0,.04,-.02,head);BX(.21,.21,.02,sk,0,.01,.13,head);BX(.04,.03,.022,dark,.055,.05,.142,head);BX(.04,.03,.022,dark,-.055,.05,.142,head);BX(.48,.12,.3,hc,0,-.18,-.01,head)}
else{if(L.face==='mus'||L.face==='beard')BX(.12,.03,.02,'#3a2416',0,-.04,.127,head);if(L.face==='beard')BX(.22,.08,.04,'#3a2416',0,-.1,.12,head);
if(L.head==='none')BX(.26,.07,.27,'#2a1a10',0,.16,0,head);else{const sm=shmMat(L.head);BX(.3,.12,.3,sm,0,.17,0,head);BX(.31,.36,.06,sm,0,-.02,-.14,head);BX(.06,.3,.2,sm,.15,0,-.04,head);BX(.06,.3,.2,sm,-.15,0,-.04,head);const ag=new TH.Mesh(new TH.TorusGeometry(.13,.022,5,14),M('#111'));ag.rotation.x=PI/2;ag.position.y=.21;head.add(ag)}}
return{g,hip,lL,lR,aL,aR,ph:0,anim(sp,dt,mode){if(mode==='sit'){lL.rotation.x=lR.rotation.x=-1.45;aL.rotation.x=aR.rotation.x=-.5;hip.position.y=.92;return}if(mode==='air'){lL.rotation.x=-.5;lR.rotation.x=.3;aL.rotation.x=aR.rotation.x=-2.4;return}this.ph+=dt*(sp>.1?4+sp*1.3:0);const a=Math.min(.75,sp*.12)*Math.sin(this.ph);lL.rotation.x=a;lR.rotation.x=-a;aL.rotation.x=-a*.8;aR.rotation.x=a*.8;if(sp<.1){lL.rotation.x*=.8;lR.rotation.x*=.8}hip.position.y=.92+Math.abs(Math.cos(this.ph))*Math.min(.06,sp*.01)}}}
function camelM(cid,sad,robot){const C=CAMELS[cid]||CAMELS.classic,g=new TH.Group(),b=M(C.b),lb=M(C.lb),lf=M(C.lf),sn=M(C.sn);
const root=new TH.Group();g.add(root);
const body=new TH.Mesh(G_SPH,b);body.scale.set(.55,.5,1.02);body.position.set(0,1.62,0);root.add(body);
const hump=new TH.Mesh(G_SPH,b);hump.scale.set(.42,.48,.5);hump.position.set(0,2.02,-.08);root.add(hump);
const neck=new TH.Mesh(G_CYL,b);neck.scale.set(.17,1.05,.2);neck.position.set(0,1.75,.85);neck.rotation.x=.75;root.add(neck);
const head=new TH.Group();head.position.set(0,2.5,1.5);root.add(head);BX(.3,.3,.55,b,0,0,0,head);BX(.26,.22,.25,sn,0,-.05,.33,head);BX(.06,.12,.06,C.ear||C.b,.11,.2,-.15,head);BX(.06,.12,.06,C.ear||C.b,-.11,.2,-.15,head);BX(.05,.05,.02,'#1a1008',.15,.06,.1,head);BX(.05,.05,.02,'#1a1008',-.15,.06,.1,head);
const legs=[];[[.27,.62,lf],[-.27,.62,lb],[.27,-.62,lf],[-.27,-.62,lb]].forEach(([x,z,m],i)=>{const p=new TH.Group();p.position.set(x,1.38,z);root.add(p);const u=new TH.Mesh(G_CYL,m);u.scale.set(.1,1.3,.1);u.position.y=-1.3;p.add(u);BX(.2,.07,.24,'#5a4030',0,-1.33,.03,p);legs.push(p)});
const tail=BX(.06,.5,.06,lb,0,1.55,-1.02,root);tail.rotation.x=-.3;
const sc=SADC[sad]||SADC.red;if(sad==='flag'){const ft=new TH.MeshLambertMaterial({map:texFlag()});BX(1.14,.5,.9,ft,0,1.85,-.05,root)}else BX(1.14,.5,.9,sc,0,1.85,-.05,root);BX(.7,.14,.7,'#8a4a1a',0,2.42,-.08,root);
let jockey=null;if(robot){jockey=new TH.Group();jockey.position.set(0,2.5,-.1);root.add(jockey);BX(.22,.32,.16,robot,0,.16,0,jockey);BX(.16,.14,.14,'#bfc7cf',0,.4,0,jockey);const w=BX(.02,.6,.02,'#222',.1,.5,-.05,jockey);w.rotation.x=-.8}
return{g,root,legs,head,neck,ph:0,seatY:2.48,jockey,anim(sp,dt,mode){if(mode==='sit'){root.position.y=-1.05;legs.forEach((p,i)=>{p.rotation.x=i<2?-1.45:1.45});neck.rotation.x=.5;head.position.y=2.6;return}root.position.y=0;neck.rotation.x=.75;head.position.y=2.5;this.ph+=dt*(sp>.1?2.5+sp*.42:0);const a=Math.min(.6,sp*.06);legs.forEach((p,i)=>{p.rotation.x=a*Math.sin(this.ph+(i===0||i===3?0:PI))});root.position.y=Math.abs(Math.sin(this.ph))*Math.min(.12,sp*.012);head.rotation.x=Math.sin(this.ph*2)*.06*Math.min(1,sp/6);if(this.jockey){const w=this.jockey.children[2];if(w)w.rotation.x=-.8+Math.sin(this.ph*3)*.6*Math.min(1,sp/8)}}}}
function bekamM(L){const g=new TH.Group(),body=M((BKC[L.bk]||BKC.white)[3]),dark=M('#1f2328'),glass=M('#2c3e50'),chrome=M('#c9cdd2');
BX(1.9,.34,5.1,dark,0,.6,0,g);BX(1.92,.95,1.72,body,0,.78,.8,g);BX(1.92,.5,1.0,body,0,.78,2.1,g);BX(1.94,.3,5.16,body,0,.62,0,g);
BX(1.7,.55,.05,glass,0,1.18,1.67,g).rotation.x=-.25;BX(.05,.42,1.2,glass,.965,1.22,.8,g);BX(.05,.42,1.2,glass,-.965,1.22,.8,g);BX(1.7,.42,.05,glass,0,1.22,-.07,g);
BX(1.9,.08,2.55,'#3a3f45',0,.9,-1.27,g);BX(.08,.5,2.6,body,.93,.92,-1.28,g);BX(.08,.5,2.6,body,-.93,.92,-1.28,g);BX(1.92,.5,.08,body,0,.92,-2.56,g);
BX(1.96,.22,.14,chrome,0,.5,2.62,g);BX(1.96,.2,.12,chrome,0,.5,-2.62,g);BX(.32,.14,.04,'#fff7c2',.72,1.0,2.61,g);BX(.32,.14,.04,'#fff7c2',-.72,1.0,2.61,g);BX(.16,.24,.04,'#c0161c',.85,1.05,-2.61,g);BX(.16,.24,.04,'#c0161c',-.85,1.05,-2.61,g);
BX(1.5,.16,.3,'#2a2f35',0,1.73,.8,g);
const wheels=[];[[.92,1.62],[-.92,1.62],[.92,-1.55],[-.92,-1.55]].forEach(([x,z])=>{const w=new TH.Group();w.position.set(x,.43,z);g.add(w);const t=new TH.Mesh(G_CYLC,dark);t.scale.set(.43,.3,.43);t.rotation.z=PI/2;w.add(t);const h=new TH.Mesh(G_CYLC,chrome);h.scale.set(.22,.32,.22);h.rotation.z=PI/2;w.add(h);BX(.33,.08,.08,'#7d848c',0,0,0,w);wheels.push(w)});
const cm=camelM(L.cam,L.sad);cm.g.scale.setScalar(.6);cm.g.position.set(0,.95,-1.3);g.add(cm.g);cm.anim(0,0,'sit');
let gasM=null;if(L.gas>0){gasM=new TH.Group();gasM.position.set(.55,.95,-2.2);g.add(gasM);const c=new TH.Mesh(G_CYL,M('#6f86a0'));c.scale.set(.18,.62,.18);gasM.add(c);const v=new TH.Mesh(G_CYL,M('#c0161c'));v.scale.set(.07,.1,.07);v.position.y=.62;gasM.add(v)}
if(L.flag){BX(.04,1.5,.04,'#ddd',-.85,1.92,-.12,g);const fl=new TH.Mesh(new TH.PlaneGeometry(.9,.45),new TH.MeshLambertMaterial({map:texFlag(),side:TH.DoubleSide}));fl.position.set(-.85,2.45,-.6);fl.rotation.y=PI/2;g.add(fl)}
return{g,wheels,cm}}
function taxiM(col){const g=new TH.Group(),b=M(col||'#f2c230'),dark=M('#1f2328'),glass=M('#2c3e50');BX(1.8,.6,4.4,b,0,.35,0,g);BX(1.6,.55,2.2,b,0,.95,-.1,g);BX(1.5,.45,.05,glass,0,1.0,1.02,g).rotation.x=-.4;BX(1.5,.45,.05,glass,0,1.0,-1.22,g).rotation.x=.4;BX(.05,.35,1.9,glass,.81,1.05,-.1,g);BX(.05,.35,1.9,glass,-.81,1.05,-.1,g);if(!col||col==='#f2c230')BX(.5,.18,.25,'#fff',0,1.58,-.1,g);
[[.86,1.4],[-.86,1.4],[.86,-1.4],[-.86,-1.4]].forEach(([x,z])=>{const t=new TH.Mesh(G_CYLC,dark);t.scale.set(.34,.24,.34);t.rotation.z=PI/2;t.position.set(x,.34,z);g.add(t)});BX(.3,.12,.04,'#fff7c2',.6,.55,2.21,g);BX(.3,.12,.04,'#fff7c2',-.6,.55,2.21,g);return{g}}
function gasTruckM(){const g=new TH.Group(),bl=M('#1d5fa8'),dark=M('#1f2328');BX(2.2,1.6,2.0,bl,0,.6,2.6,g);BX(1.9,.6,.05,M('#2c3e50'),0,1.5,3.61,g);BX(2.3,.3,6.6,dark,0,.4,0,g);BX(2.3,.2,4.4,'#d9dde2',0,.7,-.9,g);
const cy=M('#6f86a0'),rv=M('#c0161c');for(let r=0;r<2;r++)for(let i=0;i<5;i++)for(let j=0;j<3;j++){const c=new TH.Mesh(G_CYL,cy);c.scale.set(.28,.95,.28);c.position.set(-.7+j*.7,.9+r*1.0,-2.6+i*.8);g.add(c);if(r===1){const v=new TH.Mesh(G_CYL,rv);v.scale.set(.09,.12,.09);v.position.set(c.position.x,2.85,c.position.z);g.add(v)}}
[[1.05,2.4],[-1.05,2.4],[1.05,-2.2],[-1.05,-2.2]].forEach(([x,z])=>{const t=new TH.Mesh(G_CYLC,dark);t.scale.set(.48,.32,.48);t.rotation.z=PI/2;t.position.set(x,.48,z);g.add(t)});const sg=new TH.Mesh(new TH.PlaneGeometry(2,.5),new TH.MeshBasicMaterial({map:texSign('GAS','غاز','#c0161c','')}));sg.position.set(0,2.45,3.62);g.add(sg);return{g}}

/* ---------- world ---------- */
const COL=[],CIRC=[],SLAB=[],DUNES=[],DOORS=[],LAMPS=[];
const RC=[-120,-60,0,60,120],BCS=[-90,-30,30,90],RW=12,SLH=.18;
const TX=210,TSL=60,TR=40,TLEN=4*TSL+TAU*TR,TS0=TSL;
function trackPt(s,d){s=((s%TLEN)+TLEN)%TLEN;let x,z,dx,dz;const a=2*TSL,b=a+PI*TR,c=b+2*TSL;
if(s<a){x=TX-TR;z=-TSL+s;dx=0;dz=1}else if(s<b){const th=PI-(s-a)/TR;x=TX+TR*Math.cos(th);z=TSL+TR*Math.sin(th);dx=Math.sin(th);dz=-Math.cos(th)}else if(s<c){x=TX+TR;z=TSL-(s-b);dx=0;dz=-1}else{const th=-(s-c)/TR;x=TX+TR*Math.cos(th);z=-TSL+TR*Math.sin(th);dx=Math.sin(th);dz=-Math.cos(th)}
const lx=-dz,lz=dx;return{x:x+lx*(d||0),z:z+lz*(d||0),h:Math.atan2(dx,dz)}}
const STONE=['#efe8da','#e7dcc6','#f3ede1','#dcc59b','#e3d5b8','#d9cdb4','#f0e2c4'];
function buildWorld(scene){const gb=new GB();
gb.box(40,-1,0,1600,1,1600,'#e6c48f');
/* roads */
RC.forEach(c=>{const ext=c===0?166:126;gb.box(c===0?20:0,0,c,c===0?292:252,.04,RW,'#45484f');gb.box(c,0,0,RW,.04,252,'#45484f')});
const mk=(x,z,w,d)=>gb.box(x,0,z,w,.05,d,'#f2efe6');const nearX=v=>RC.some(c=>Math.abs(v-c)<10);
RC.forEach(c=>{for(let v=-120;v<=(c===0?160:120);v+=8){if(nearX(v)&&!(c===0&&v>126))continue;mk(v,c,3,.25);if(Math.abs(v)<=120)mk(c,v,.25,3)}});
const ring=new TH.CylinderGeometry(17,17,.045,28);gb.geo(ring,0,.022,0,1,1,1,'#45484f');
/* blocks slabs */
BCS.forEach(bx=>BCS.forEach(bz=>{const park=bx===-30&&bz===30;gb.box(bx,0,bz,48,SLH,48,'#d6cdbb',{tc:park?'#7fae5a':'#d6cdbb'});SLAB.push({x0:bx-24,x1:bx+24,z0:bz-24,z1:bz+24})}));
/* roundabout */
gb.geo(new TH.CylinderGeometry(8,8,.35,24),0,.17,0,1,1,1,'#e9e3d6');gb.geo(new TH.CylinderGeometry(7.4,7.4,.37,24),0,.18,0,1,1,1,'#6fa24c');CIRC.push({x:0,z:0,r:8.2});
gb.box(0,.35,0,2.4,11,2.4,'#e7dcc6',{win:false});gb.box(0,11.35,0,3,1.2,3,'#d9cdb4');gb.geo(G_CONE,0,12.5,0,2.1,2.6,2.1,'#2f6f4f',0,PI/4);
[[0,1.22],[0,-1.22],[1.22,0],[-1.22,0]].forEach(([dx,dz])=>{gb.geo(new TH.CylinderGeometry(.95,.95,.06,18),dx*1.02,9.6,dz*1.02,1,1,1,'#fbfaf3',dz?PI/2:0,0,dx?PI/2:0)});
gb.box(4.5,.35,0,.18,22,.18,'#dcdcdc');
/* buildings */
const bld=(x,z,w,d,h,col,o)=>{o=o||{};gb.box(x,SLH,z,w,h,d,col,{win:o.win!==false,tc:o.roof||'#cfc4ad'});gb.box(x,SLH+h,z,w+.3,.5,d+.3,o.trim||'#d8cbb0');COL.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h:h+SLH});
if(o.tanks!==false){const n=1+((x*7+z*3)&1)+(h>12?1:0);for(let i=0;i<n;i++){const tx=x-w/4+i*(w/4),tz=z+d/5;gb.geo(G_CYL,tx,SLH+h+.5,tz,.62,1.15,.62,'#1b1b1d');gb.box(tx,SLH+h+.5,tz,.15,.15,.15,'#333')}if(((x+z)|0)%3===0)gb.geo(new TH.SphereGeometry(.7,8,6,0,TAU,0,PI/2.4),x+w/3,SLH+h+1.1,z-d/4,1,.5,1,'#f4f4f4',-.8)}};
const resi=(bx,bz,skip,tall)=>{[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz],i)=>{if(skip&&skip.some(q=>q[0]===sx&&q[1]===sz))return;const r=rnd(),w=16+r*5,d=16+rnd()*5,h=(tall?12:6)+Math.floor(rnd()*(tall?4:3))*3.3;bld(bx+sx*12,bz+sz*12,w,d,h,STONE[Math.floor(rnd()*STONE.length)])})};
const shopB=(type,cx,cz,w,d,h,face)=>{const S2=SHOPS[type],col=S2.wall;bld(cx,cz,w,d,h,col,{tanks:true});const f={n:[0,1],s:[0,-1],e:[1,0],w:[-1,0]}[face];const fx=cx+f[0]*(f[0]?w/2:0),fz=cz+f[1]*(f[1]?d/2:0);const ry=Math.atan2(f[0],f[1]);
gb.box(fx+f[0]*.05,SLH,fz+f[1]*.05,f[0]?.12:3.2,2.8,f[0]?3.2:.12,'#2a2f36');gb.box(fx+f[0]*.08,SLH,fz+f[1]*.08,f[0]?.12:7,.25,f[0]?7:.12,'#9a8f7c');
gb.box(fx+f[0]*1.1,SLH+3.2,fz+f[1]*1.1,f[0]?2.2:9,.15,f[0]?9:2.2,S2.bg);
const sg=new TH.Mesh(new TH.PlaneGeometry(8,2),new TH.MeshBasicMaterial({map:texSign(S2.en,S2.ar,S2.bg,S2.ic),fog:true}));sg.position.set(fx+f[0]*.16,SLH+4.6,fz+f[1]*.16);sg.rotation.y=ry;scene.add(sg);
const door={type,x:fx+f[0]*1.6,z:fz+f[1]*1.6,out:[fx+f[0]*3,fz+f[1]*3],ry};DOORS.push(door);return door};
/* plan */
const homeHouse=()=>{const x=-90,z=94;gb.box(x,SLH,z,16,7,13,'#f3ede1',{win:true,tc:'#cfc4ad'});gb.box(x,SLH+7,z,16.4,.5,13.4,'#c9a46b');gb.box(x,SLH+7.5,z+2,9,3,7,'#f3ede1',{win:true});COL.push({x0:x-8,x1:x+8,z0:z-6.5,z1:z+6.5,h:8});gb.geo(G_CYL,x+5,SLH+7.5,z+4,.62,1.15,.62,'#1b1b1d');
gb.box(x,SLH,z-6.55,2,2.6,.12,'#6b3f22');gb.box(x,SLH+2.8,z-7.6,4,.15,2.2,'#7a5232');
const sg=new TH.Mesh(new TH.PlaneGeometry(4.6,1.15),new TH.MeshBasicMaterial({map:texSign('My home','بيتي','#7a5232','🏠')}));sg.position.set(x,SLH+3.9,z-6.62);sg.rotation.y=PI;scene.add(sg);
DOORS.push({type:'home',x,z:z-8,out:[x,z-9.5],ry:PI});
[[-114,90,.6,48],[-66,90,.6,48],[-90,114,48,.6]].forEach(([wx,wz,ww,wd])=>{gb.box(wx,SLH,wz,ww,1.3,wd,'#e3d5b8');COL.push({x0:wx-ww/2,x1:wx+ww/2,z0:wz-wd/2,z1:wz+wd/2,h:1.5})});
[[-108,66,12],[-73,66,14]].forEach(([wx,wz,ww])=>{gb.box(wx,SLH,wz,ww,1.3,.6,'#e3d5b8');COL.push({x0:wx-ww/2,x1:wx+ww/2,z0:wz-.3,z1:wz+.3,h:1.5})});
gb.box(-78,SLH,74,6,.03,9,'#9b9488')};
homeHouse();resi(-30,90);
/* bank */
bld(30,79,40,18,10,'#ece4d4',{});const bkSign=new TH.Mesh(new TH.PlaneGeometry(10,2.2),new TH.MeshBasicMaterial({map:texSign('BANK','البنك','#0f5f58','🏦')}));bkSign.position.set(30,SLH+6,69.85);bkSign.rotation.y=PI;scene.add(bkSign);
gb.box(36,SLH,69.2,1.4,2.2,.8,'#2f3a44');gb.box(36,SLH+1.3,68.75,1,.6,.05,'#7fd3ff');DOORS.push({type:'atm',x:36,z:67.6,out:[36,66.5],ry:PI});
resi(30,90,[[-1,-1],[1,-1]]);
/* garage */
shopB('garage',90,80,24,16,7,'s');resi(90,90,[[-1,-1],[1,-1]]);
/* clothes */
shopB('clothes',-78,18,20,18,8,'e');resi(-90,30,[[1,-1]]);
/* park */
[[-30,30]].forEach(([px,pz])=>{gb.geo(new TH.CylinderGeometry(4,4.4,.6,20),px,SLH,pz,1,1,1,'#e9e3d6');gb.geo(new TH.CylinderGeometry(3.4,3.4,.05,20),px,SLH+.58,pz,1,1,1,'#3fa9d6');gb.geo(G_CYL,px,SLH+.6,pz,.35,1.6,.35,'#e9e3d6');gb.geo(G_SPH,px,SLH+2.3,pz,.9,.5,.9,'#7fd3ff');CIRC.push({x:px,z:pz,r:4.6});
for(let i=0;i<6;i++){const a=i/6*TAU+.3,bx2=px+Math.cos(a)*9,bz2=pz+Math.sin(a)*9;gb.box(bx2,SLH,bz2,2.2,.45,.6,'#7a5232',{ry:-a+PI/2});gb.box(bx2+Math.cos(a)*.3,SLH+.45,bz2+Math.sin(a)*.3,2.2,.5,.1,'#7a5232',{ry:-a+PI/2})}});
/* mosque */
(()=>{const x=30,z=30;gb.box(x,SLH,z,26,8,26,'#f3efe6',{win:true,tc:'#e7dfcf'});COL.push({x0:x-13,x1:x+13,z0:z-13,z1:z+13,h:8.2});gb.geo(new TH.CylinderGeometry(7,7,1.6,20),x,SLH+8,z,1,1,1,'#e7dfcf');gb.geo(G_HEMI,x,SLH+9.6,z,7,7.6,7,'#2f8a7a');gb.geo(G_CYL,x,SLH+16.8,z,.15,2,.15,'#d4a82a');gb.geo(G_SPH,x,SLH+18.6,z,.4,.4,.4,'#d4a82a');
const mx=x+10.5,mz=z+10.5;gb.geo(G_CYL,mx,SLH+8,mz,1.3,18,1.3,'#f3efe6');gb.geo(new TH.CylinderGeometry(1.9,1.9,.8,14),mx,SLH+20,mz,1,1,1,'#e7dfcf');gb.geo(G_CYL,mx,SLH+20.8,mz,1.1,3,1.1,'#f3efe6');gb.geo(G_CONE,mx,SLH+23.8,mz,1.25,3,1.25,'#2f8a7a');gb.geo(G_SPH,mx,SLH+27.1,mz,.3,.3,.3,'#d4a82a');
gb.box(x,SLH,z-13.05,4,4.5,.12,'#2f6f5f');gb.box(x,SLH+4.5,z-13.1,5,.6,.2,'#d4a82a')})();
/* coffee */
shopB('coffee',78,18,20,16,7,'s');resi(90,30,[[-1,-1]]);for(let i=0;i<3;i++){const cx=72+i*5,cz=8.5;gb.geo(G_CYL,cx,SLH,cz,.5,.75,.5,'#ddd');gb.box(cx-.9,SLH,cz,.5,.5,.5,'#7a5232');gb.box(cx+.9,SLH,cz,.5,.5,.5,'#7a5232')}
/* falafel */
shopB('falafel',-78,-18,20,16,7,'n');resi(-90,-30,[[1,-1]]);
/* souk */
shopB('souk',-18,-18,20,16,6,'n');[[-42,-14],[-42,-26],[-42,-38],[-30,-42],[-18,-42]].forEach(([sx,sz],i)=>{const aw=['#c8102e','#1f6b45','#f2c230','#2a4f9a','#e86a1e'][i];gb.box(sx,SLH,sz,6,1,3.6,'#a87343');gb.box(sx,SLH+2.6,sz,6.6,.15,4.2,aw);[[-2.9,-1.7],[2.9,-1.7],[-2.9,1.7],[2.9,1.7]].forEach(([px,pz])=>gb.box(sx+px,SLH,sz+pz,.12,2.6,.12,'#6b4a2e'));for(let k=0;k<5;k++)gb.box(sx-2.2+k*1.1,SLH+1,sz,.6,.35,.6,['#d4a82a','#c8102e','#e7dcc6','#8a5a14','#1f6b45'][(k+i)%5]);COL.push({x0:sx-3,x1:sx+3,z0:sz-1.8,z1:sz+1.8,h:1.2})});
/* roman */
(()=>{const x=30,z=-30;gb.box(x,SLH,z,30,.4,18,'#e3d2b0');for(let i=0;i<6;i++)for(let r=0;r<2;r++){const cx=x-12.5+i*5,cz=z-6+r*12,h=(i===2&&r===0)?5:(i===4&&r===1)?3:10;gb.geo(G_CYL,cx,SLH+.4,cz,.75,h,.75,'#e8d9bb');gb.box(cx,SLH+.4,cz,1.9,.5,1.9,'#d9c7a2');if(h===10)gb.box(cx,SLH+10.4,cz,1.9,.6,1.9,'#d9c7a2');CIRC.push({x:cx,z:cz,r:1})}gb.box(x-7.5,SLH+11,z-6,17,1.1,1.9,'#e3d2b0');gb.box(x+5,SLH+11,z+6,12,1.1,1.9,'#e3d2b0');gb.box(x+9,SLH+.4,z-2,4,1.2,1.6,'#d9c7a2',{ry:.4})})();
/* mansaf */
shopB('mansaf',78,-18,20,16,7,'n');resi(90,-30,[[-1,-1]]);
/* south rows */
resi(-90,-90);shopB('knafeh',-18,-78,20,16,7,'n');resi(-30,-90,[[1,-1]]);resi(30,-90,null,true);
/* gas station */
(()=>{const S2=shopB('gas',104,-82,14,12,6,'w');gb.box(80,SLH,-84,18,.3,12,'#efefef');[[-8,-5],[8,-5],[-8,5],[8,5]].forEach(([px,pz])=>{gb.box(80+px,SLH,-84+pz,.5,5.4,.5,'#d9dde2');CIRC.push({x:80+px,z:-84+pz,r:.5})});gb.box(80,SLH+5.4,-84,19,.8,13,'#1d5fa8');gb.box(80,SLH+6.2,-84,19.2,.25,13.2,'#c0161c');
[-4,4].forEach(px=>{gb.box(80+px,SLH,-84,1.2,1.8,.8,'#e3e7ec');gb.box(80+px,SLH+1.2,-84.42,.8,.4,.05,'#1a1a1a');COL.push({x0:80+px-.6,x1:80+px+.6,z0:-84.4,z1:-83.6,h:2})});
for(let i=0;i<4;i++)for(let j=0;j<6;j++){gb.geo(G_CYL,86+j*.75,SLH,-100+i*.75,.3,1,.3,'#6f86a0');gb.geo(G_CYL,86+j*.75,SLH+1,-100+i*.75,.1,.14,.1,'#c0161c')}gb.box(88,SLH,-98.9,5.2,1.4,.08,'#888');COL.push({x0:85.4,x1:90.8,z0:-100.5,z1:-97.4,h:1.4});
})();
/* track */
(()=>{const st=4,N=Math.ceil(TLEN/st);for(let i=0;i<N;i++){const a=trackPt(i*st,-6.5),b=trackPt(i*st,6.5),c=trackPt((i+1)*st,6.5),d=trackPt((i+1)*st,-6.5);const y=.035;gb.quadUp([a.x,y,a.z],[d.x,y,d.z],[c.x,y,c.z],[b.x,y,b.z],'#c49a5e')}
const posts=Math.floor(TLEN/6);[-7.2,7.2].forEach(dd=>{for(let i=0;i<posts;i++){const p=trackPt(i*6,dd),q=trackPt((i+1)*6,dd);gb.box(p.x,0,p.z,.18,1.1,.18,'#f4f4f4');const mx=(p.x+q.x)/2,mz=(p.z+q.z)/2,len=Math.hypot(q.x-p.x,q.z-p.z);gb.box(mx,.95,mz,.1,.12,len,i%2?'#c8102e':'#f4f4f4',{ry:Math.atan2(q.x-p.x,q.z-p.z)})}});
const sl=trackPt(TS0,0);gb.box(sl.x,.04,sl.z,13,.03,.7,'#fff');[-7,7].forEach(dd=>{const p=trackPt(TS0,dd);gb.box(p.x,0,p.z,.5,4.5,.5,'#c8102e')});const pp=trackPt(TS0,0);gb.box(pp.x,4.5,pp.z,14.5,.6,.5,'#c8102e');
const ts=new TH.Mesh(new TH.PlaneGeometry(9,1.6),new TH.MeshBasicMaterial({map:texSign('FINISH · START','خط البداية والنهاية','#c8102e',''),side:TH.DoubleSide}));ts.position.set(pp.x,5.5,pp.z);ts.material.side=TH.FrontSide;ts.rotation.y=PI;scene.add(ts);const ts2=ts.clone();ts2.rotation.y=0;ts2.position.z-=.02;scene.add(ts2);
for(let r=0;r<5;r++)gb.box(161-r*1.6,0,28,1.6,.6+r*.6,32,r%2?'#d6cdbb':'#c8b896');gb.box(155.5,6,28,3.4,.3,34,'#c8102e');[[12],[44]].forEach(([zz])=>gb.box(154.5,0,zz,.3,6,.3,'#999'));COL.push({x0:153,x1:162,z0:12,z1:44,h:3});
const gs=new TH.Mesh(new TH.PlaneGeometry(12,2.6),new TH.MeshBasicMaterial({map:texSign('CAMEL RACE TRACK','مضمار الهجن','#7a1f2b','🐪')}));gs.position.set(154.4,8.2,28);gs.rotation.y=-PI/2;scene.add(gs);
gb.box(152,0,-14,10,.03,8,'#45484f')})();
/* lamps */
RC.forEach(c=>{for(let v=-108;v<=108;v+=24){[[v,c+6.6],[c+6.6,v]].forEach(([lx,lz])=>{gb.geo(G_CYL6,lx,0,lz,.09,6.2,.09,'#5b6168');gb.box(lx,6.1,lz,.7,.18,.32,'#5b6168');gb.box(lx,5.95,lz,.5,.1,.26,'#fff4c8')})}});
/* palms */
const palm=(x,z,h)=>{h=h||6+rnd()*2.5;const lean=(rnd()-.5)*.25;gb.geo(new TH.CylinderGeometry(.18,.3,1,6).translate(0,.5,0),x,SLH,z,1,h,1,'#8a6a45',lean,0,0);const tx=x,ty=SLH+h,tz=z+Math.sin(lean)*h;for(let i=0;i<8;i++){const a=i/8*TAU+rnd()*.3;gb.geo(G_BOX,tx+Math.sin(a)*1.3,ty-.25,tz+Math.cos(a)*1.3,.55,.07,2.8,i%2?'#3f8a3a':'#4f9a45',.55,a,0)}gb.geo(G_SPH,tx,ty,tz,.35,.35,.35,'#7a5a2a')};
for(let i=0;i<10;i++){const a=i/10*TAU;palm(-30+Math.cos(a)*16,30+Math.sin(a)*16)}
[[-100,74],[-102,104],[-76,104]].forEach(([x,z])=>palm(x,z));[-5,5].forEach(dz=>{for(let x=130;x<=150;x+=10)palm(x,dz*1.9,7)});
for(let i=0;i<8;i++){const p=trackPt(i*TLEN/8,0);palm(TX+(p.x-TX)*.4,(p.z)*.4,7)}
/* dunes & mountains */
for(let i=0;i<70;i++){let x,z;do{x=(rnd()-.5)*760;z=(rnd()-.5)*760}while((Math.abs(x)<150&&Math.abs(z)<150)||(x>120&&x<285&&Math.abs(z)<125));const r=14+rnd()*30,h=3+rnd()*9;DUNES.push({x,z,r,h});gb.geo(G_HEMI,x,0,z,r,h,r*(.7+rnd()*.5),['#e2bd85','#dcb57b','#e8c891','#d8ae72'][i%4],0,rnd()*PI)}
DUNES.push({x:-185,z:-170,r:34,h:14});gb.geo(G_HEMI,-185,0,-170,34,14,34,'#e0b97f');
for(let i=0;i<26;i++){const a=i/26*TAU,r=560+rnd()*90;gb.geo(G_CONE,Math.cos(a)*r+40,-2,Math.sin(a)*r,60+rnd()*70,40+rnd()*70,60+rnd()*60,['#b9845a','#a87449','#c49468'][i%3],0,rnd()*3)}
const mat=new TH.MeshLambertMaterial({map:texWin(),vertexColors:true});const mesh=gb.mesh(mat);mesh.updateMatrix();scene.add(mesh);
/* flag */
const fl=new TH.Mesh(new TH.PlaneGeometry(5,2.5,10,1),new TH.MeshLambertMaterial({map:texFlag(),side:TH.DoubleSide}));fl.position.set(4.5+2.55,19.8,0);scene.add(fl);
/* sky */
const sg=new TH.SphereGeometry(900,24,12),cc=[],pos=sg.attributes.position,top=new TH.Color('#5fa8e6'),hor=new TH.Color('#f7dfb4');for(let i=0;i<pos.count;i++){const y=pos.getY(i)/900;_c.copy(hor).lerp(top,cl(y*1.8,0,1));cc.push(_c.r,_c.g,_c.b)}sg.setAttribute('color',new TH.Float32BufferAttribute(cc,3));const sky=new TH.Mesh(sg,new TH.MeshBasicMaterial({vertexColors:true,side:TH.BackSide,fog:false,depthWrite:false}));scene.add(sky);
const sun=new TH.Mesh(new TH.CircleGeometry(30,24),new TH.MeshBasicMaterial({color:'#fff6d8',fog:false}));sun.position.set(-420,330,380);sun.lookAt(0,0,0);scene.add(sun);
/* fix place coordinates to doors */
DOORS.forEach(d=>{const p=PL(d.type==='atm'?'bank':d.type);if(p){p[1]=d.x;p[2]=d.z}});PL('track')[1]=152;PL('track')[2]=4;
return{flag:fl,sky}}
function groundY(x,z){let y=0;for(const s of SLAB)if(x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1){y=SLH;break}for(const d of DUNES){const dx=x-d.x,dz=z-d.z,q=(dx*dx+dz*dz)/(d.r*d.r);if(q<1)y=Math.max(y,d.h*Math.sqrt(1-q)*.92)}return y}
function collide(p,r){for(const b of COL){const cx=cl(p.x,b.x0,b.x1),cz=cl(p.z,b.z0,b.z1);let dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;if(d2<r*r){if(d2>1e-6){const d=Math.sqrt(d2),k=(r-d)/d;p.x+=dx*k;p.z+=dz*k}else{const l=p.x-b.x0,rr=b.x1-p.x,t=p.z-b.z0,bt=b.z1-p.z,m=Math.min(l,rr,t,bt);if(m===l)p.x=b.x0-r;else if(m===rr)p.x=b.x1+r;else if(m===t)p.z=b.z0-r;else p.z=b.z1+r}p.hit=1}}
for(const c of CIRC){const dx=p.x-c.x,dz=p.z-c.z,d=Math.hypot(dx,dz),m=c.r+r;if(d<m&&d>1e-4){p.x=c.x+dx/d*m;p.z=c.z+dz/d*m;p.hit=1}}p.x=cl(p.x,-340,380);p.z=cl(p.z,-340,340)}
function blocked(x,z,y){for(const b of COL)if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&y<b.h)return true;return false}

/* ---------- interiors ---------- */
function buildInterior(type){const sc=new TH.Scene(),S2=SHOPS[type]||SHOPS.home,gb=new GB();sc.background=new TH.Color('#1a120c');
sc.add(new TH.HemisphereLight('#fff6e6','#6b5640',.95));const pl=new TH.PointLight('#ffe9c4',.6,30);pl.position.set(0,3.6,0);sc.add(pl);
const W=12,D=10,H=4.2,wall=S2.wall,floor=type==='home'?'#a0663a':type==='garage'?'#8a8a86':'#cdbf9f';
gb.box(0,-.1,0,W,.1,D,floor);gb.box(0,H,0,W,.1,D,'#f7f3ea');
gb.box(0,0,D/2,W,H,.2,wall);gb.box(-W/2,0,0,.2,H,D,wall);gb.box(W/2,0,0,.2,H,D,wall);gb.box(-3.75,0,-D/2,4.5,H,.2,wall);gb.box(3.75,0,-D/2,4.5,H,.2,wall);gb.box(0,2.6,-D/2,3,H-2.6,.2,wall);
gb.box(0,3.5,D/2-.12,W,.3,.05,S2.bg);for(let i=-5;i<=5;i+=2)for(let j=-4;j<=4;j+=2)if((i+j)%4===0)gb.box(i,.001,j,1.95,.01,1.95,type==='home'?'#8f5a32':'#bfb08d');
const sign=new TH.Mesh(new TH.PlaneGeometry(5,1.25),new TH.MeshBasicMaterial({map:texSign(S2.en,S2.ar,S2.bg,S2.ic)}));sign.position.set(0,3.05,D/2-.13);sign.rotation.y=PI;sc.add(sign);
const cols=[{x0:-6,x1:6,z0:4.8,z1:6},{x0:-6.5,x1:-5.9,z0:-6,z1:6},{x0:5.9,x1:6.5,z0:-6,z1:6},{x0:-6,x1:-1.5,z0:-5.6,z1:-4.8},{x0:1.5,x1:6,z0:-5.6,z1:-4.8}];
let counter={x:0,z:2.2},kpr=null,extra={};
const shelf=(x,z,w,items)=>{gb.box(x,0,z,w,2.6,.6,'#8a5a32');[.6,1.3,2].forEach((y,k)=>{gb.box(x,y,z-.05,w,.06,.62,'#a0703f');for(let i=0;i<Math.floor(w/.7);i++){const c=items[(i+k)%items.length];gb.box(x-w/2+.4+i*.7,y+.06,z-.05,.45,.4,.4,c)}})};
if(type!=='home'&&type!=='garage'){gb.box(0,0,2.2,7,1.05,1,'#7a5232');gb.box(0,1.05,2.2,7.2,.08,1.15,'#d6c29a');cols.push({x0:-3.6,x1:3.6,z0:1.6,z1:2.8});kpr=person({g:'boy',skin:2,out:type==='clothes'?'bedla_grey':'thobe',head:type==='coffee'?'red':'white',face:'mus'});kpr.g.position.set(.5,0,3.3);kpr.g.rotation.y=PI;sc.add(kpr.g);counter={x:0,z:1.1}}
if(type==='clothes'){shelf(-4,4.3,3.4,['#1d1d24','#23315c','#6c727b','#f4f1ea']);shelf(4,4.3,3.4,['#c8102e','#f6f1ea','#7a5232','#3a2a20']);[[-4.6,-1],[-4.6,1.2],[4.6,-1],[4.6,1.2]].forEach(([x,z],i)=>{const mq=person({g:'boy',skin:0,out:['bedla_black','bedla_navy','farwa','thobe'][i],head:['none','red','white','none'][i]});mq.g.position.set(x,0,z);mq.g.rotation.y=x<0?PI/2:-PI/2;sc.add(mq.g);cols.push({x0:x-.4,x1:x+.4,z0:z-.4,z1:z+.4})})}
if(type==='gas'){for(let i=0;i<10;i++){gb.geo(G_CYL,-5+i*.6,0,4.2,.28,1,.28,'#6f86a0');gb.geo(G_CYL,-5+i*.6,1,4.2,.1,.15,.1,'#c0161c')}shelf(3.8,4.3,3.4,['#c0161c','#e3e7ec'])}
if(type==='falafel'||type==='coffee'){shelf(-3.8,4.3,3.4,['#d4a82a','#8a5a14','#f3e7c8']);gb.geo(G_CYL,2.4,1.13,2.2,.5,.12,.5,'#d4a82a');for(let i=0;i<7;i++)gb.geo(G_SPH,2.2+(i%3)*.18,1.3,2.0+Math.floor(i/3)*.18,.08,.08,.08,'#7a4a1a');gb.geo(G_CYL,-2.2,1.13,2.2,.18,.45,.18,'#d4a82a');gb.geo(G_CONE,-2.2,1.58,2.2,.12,.18,.12,'#d4a82a')}
if(type==='knafeh'){[-2.4,0,2.4].forEach((x,i)=>{gb.geo(G_CYL,x,1.13,2.2,.75,.08,.75,'#b8bec4');gb.geo(G_CYL,x,1.2,2.2,.7,.08,.7,i===1?'#f0a63a':'#e8892a');gb.geo(G_CYL,x,1.28,2.2,.4,.02,.4,'#3fa04a')});shelf(-3.8,4.3,3.4,['#e8892a','#f3d38a'])}
if(type==='mansaf'){gb.geo(G_CYL,-1.5,1.13,2.2,.95,.08,.95,'#c9cdd2');gb.geo(G_SPH,-1.5,1.2,2.2,.85,.25,.85,'#f6efe0');[[0,0],[.3,.25],[-.3,.2],[.1,-.3]].forEach(([dx,dz])=>gb.geo(G_SPH,-1.5+dx,1.42,2.2+dz,.18,.14,.18,'#9a5a2a'));gb.geo(G_SPH,-1.5,1.4,2.2,.2,.08,.2,'#f2c230');[[-4,-3],[4,-3],[-4,0],[4,0]].forEach(([x,z])=>{gb.box(x,0,z,2.4,.25,2.4,'#7a1f2b');gb.box(x,.25,z,.8,.08,.8,'#c9cdd2')})}
if(type==='souk'){shelf(-3.8,4.3,3.4,['#c8102e','#1f6b45','#d4a82a','#151515']);shelf(3.8,4.3,3.4,['#8a5a14','#d4a82a','#f4f1ea']);gb.geo(G_CYL,2.2,1.13,2.2,.22,.5,.22,'#d4a82a');gb.geo(G_CONE,2.2,1.63,2.2,.16,.3,.16,'#d4a82a');gb.geo(G_CYL,-2.2,1.13,2.2,.3,.2,.3,'#6b3f22')}
if(type==='garage'){gb.box(0,0,1.5,3.2,.25,6,'#c0161c');[[-1.8,-1],[1.8,-1],[-1.8,4],[1.8,4]].forEach(([x,z])=>gb.box(x,0,z,.3,3,.3,'#d4a82a'));shelf(-4.6,4.3,2.4,['#b3202a','#1c1c20','#d4a82a','#1f6b45']);counter={x:-3.5,z:2};extra.lift=1}
if(type==='home'){/* majlis */[[-5.4,1],[-5.4,-1.5]].forEach(([x,z])=>{gb.box(x,0,z,.9,.45,2.4,'#b3122a');gb.box(x-.35,.45,z,.2,.6,2.4,'#8a0f20')});gb.box(-2,0,4.4,4.8,.45,.9,'#b3122a');gb.box(-2,.45,4.75,4.8,.6,.2,'#8a0f20');gb.box(-2.6,0,1,3,.02,2.6,'#7a1f2b');
gb.box(3.8,0,4.5,2.6,.8,.6,'#5a3d25');gb.box(3.8,.8,4.65,2.2,1.3,.08,'#111');cols.push({x0:2.4,x1:5.2,z0:4,z1:5});
const sx=3.8,sz=1.6;gb.box(sx,0,sz,.9,1,.55,'#c9cdd2');gb.box(sx,.25,sz-.28,.7,.5,.02,'#444');gb.geo(G_CYL,sx,1,sz,.08,.4,.08,'#888');gb.geo(G_CYL,sx-.75,0,sz,.3,.95,.3,'#6f86a0');cols.push({x0:sx-1.1,x1:sx+.5,z0:sz-.35,z1:sz+.35});counter={x:sx,z:sz-1.1};
const fl=new TH.Mesh(new TH.PlaneGeometry(.6,.42),new TH.MeshBasicMaterial({color:'#ff7a1a',transparent:true,opacity:.95}));fl.position.set(sx,.5,sz-.3);fl.rotation.y=PI;fl.visible=false;sc.add(fl);extra.flame=fl;const gl=new TH.PointLight('#ff8a3a',0,6);gl.position.set(sx,.8,sz-.8);sc.add(gl);extra.glow=gl;
const dl=new TH.Group();dl.position.set(-2.6,0,1);const dm=M('#d4a82a');const db=new TH.Mesh(G_CYL,dm);db.scale.set(.18,.35,.18);dl.add(db);const dc=new TH.Mesh(G_CONE,dm);dc.scale.set(.13,.2,.13);dc.position.y=.35;dl.add(dc);const sp=BX(.05,.05,.3,dm,0,.25,.2,dl);sp.rotation.x=-.6;sc.add(dl);extra.dallah=dl;
const win=new TH.Mesh(new TH.PlaneGeometry(2.4,1.4),new TH.MeshBasicMaterial({color:'#9fd4ff'}));win.position.set(-5.88,2,-1);win.rotation.y=PI/2;sc.add(win)}
const mesh=gb.mesh(new TH.MeshLambertMaterial({vertexColors:true}));mesh.updateMatrix();sc.add(mesh);
return{sc,cols,counter,kpr,extra,type,bounds:{x0:-5.6,x1:5.6,z0:-4.6,z1:4.5}}}

/* ---------- UI ---------- */
const CSS=`#twRoot{position:fixed;inset:0;z-index:30;background:#000;touch-action:none;user-select:none;-webkit-user-select:none;font-family:Cairo,system-ui,sans-serif;color:#fff;overflow:hidden}
#twRoot.hide{display:none}#twC{position:absolute;inset:0;width:100%;height:100%;display:block}#twTouch{position:absolute;inset:0}
#twHud{position:absolute;left:0;right:0;top:0;pointer-events:none;padding:max(8px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) 0 max(10px,env(safe-area-inset-left));display:flex;align-items:flex-start;gap:10px}
.twMapW{position:relative;width:var(--mm,112px);height:var(--mm,112px);flex:none}#twMini{width:100%;height:100%;border-radius:50%;border:3px solid rgba(255,255,255,.85);box-shadow:0 4px 14px rgba(0,0,0,.45);background:#e6c48f}
.twN{position:absolute;left:50%;top:-4px;transform:translateX(-50%);font:900 11px/1 Cairo;background:#c8102e;border-radius:6px;padding:2px 5px}
.twHun{position:absolute;left:0;right:0;bottom:-20px;display:flex;align-items:center;gap:4px;font-size:13px}.twBar{flex:1;height:9px;background:rgba(0,0,0,.45);border-radius:9px;overflow:hidden;border:1px solid rgba(255,255,255,.4)}.twBar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#3fd36b,#a6f05c);transition:width .3s}
.twMid{flex:1;display:flex;justify-content:center}.twLv{display:flex;align-items:center;gap:8px;background:rgba(0,0,0,.45);border:2px solid rgba(245,197,66,.8);border-radius:30px;padding:4px 14px 4px 4px;backdrop-filter:blur(4px)}
.twLv b{width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe28a,#d49a14);color:#4a2a00;display:grid;place-items:center;font:900 17px/1 Cairo;box-shadow:inset 0 -3px 0 rgba(0,0,0,.2)}.twLv>div{min-width:110px}.twLv small{display:block;font-size:11px;opacity:.9;margin-bottom:3px;font-weight:700}.twXp{height:8px;border-radius:8px;background:rgba(255,255,255,.18);overflow:hidden}.twXp i{display:block;height:100%;width:0;background:linear-gradient(90deg,#f5c542,#ffe8a0);transition:width .4s}
.twTR{display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:auto}.twWal{background:rgba(0,0,0,.5);border:2px solid rgba(255,255,255,.35);border-radius:20px;padding:4px 12px;font:800 15px/1.2 Cairo;white-space:nowrap}
.twIco{width:46px;height:46px;border-radius:14px;border:2px solid rgba(255,255,255,.45);background:rgba(0,0,0,.5);font-size:24px;color:#fff;display:grid;place-items:center;padding:0}
.twIco.warm{border-color:#ff8a3a}
#twJoy{position:absolute;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.35);pointer-events:none;display:none}#twJoy i{position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px;border-radius:50%;background:rgba(255,255,255,.55);box-shadow:0 2px 8px rgba(0,0,0,.4)}
#twJoyHint{position:absolute;left:max(24px,env(safe-area-inset-left));bottom:max(26px,env(safe-area-inset-bottom));width:100px;height:100px;border-radius:50%;border:2px dashed rgba(255,255,255,.35);pointer-events:none;display:grid;place-items:center;font-size:12px;opacity:.75;text-align:center}
.twBtns{position:absolute;right:max(16px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:flex-end;gap:10px}
.twB{border:0;border-radius:50%;width:62px;height:62px;font-size:26px;background:rgba(0,0,0,.45);border:2px solid rgba(255,255,255,.45);color:#fff;display:grid;place-items:center;padding:0}.twB.on{background:#f5c542;color:#3a2400}
.twRow{display:flex;gap:10px;align-items:flex-end}
#twAct{border:0;border-radius:18px;min-height:56px;padding:6px 18px;font:900 17px/1.15 Cairo;color:#3a2400;background:linear-gradient(#ffe28a,#f5b82e);box-shadow:0 5px 0 #a8740a,0 8px 20px rgba(0,0,0,.4);max-width:62vw}#twAct.hide{display:none}#twAct small{display:block;font-size:12px;font-weight:700}
#twSpd.hide{display:none}#twSpd{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);background:rgba(0,0,0,.5);border-radius:14px;padding:4px 14px;font:900 22px/1.1 Cairo;pointer-events:none}#twSpd small{font-size:12px;opacity:.8}
#twToast{position:absolute;left:50%;top:calc(max(8px,env(safe-area-inset-top)) + 64px);transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none;width:min(92vw,440px)}#twToast div{background:rgba(20,12,4,.82);border:2px solid #f5c542;border-radius:14px;padding:7px 14px;font:800 14px/1.3 Cairo;text-align:center;animation:twIn .35s}
@keyframes twIn{from{transform:translateY(-12px);opacity:0}}
#twBig{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%) scale(.6);opacity:0;pointer-events:none;text-align:center;font:900 64px/1 Cairo;text-shadow:0 4px 0 #7a4a00,0 10px 30px rgba(0,0,0,.5);transition:.3s;color:#ffe28a;white-space:nowrap}#twBig.show{opacity:1;transform:translate(-50%,-50%) scale(1)}#twBig small{display:block;font-size:22px;margin-top:8px;color:#fff}
.twPanel{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:min(100vw,760px);max-height:62%;background:rgba(28,18,10,.94);border:2px solid rgba(245,197,66,.6);border-bottom:0;border-radius:22px 22px 0 0;padding:12px 14px max(14px,env(safe-area-inset-bottom));display:flex;flex-direction:column;box-shadow:0 -10px 40px rgba(0,0,0,.5)}.twPanel.hide{display:none}
.twPanel h3{margin:0 0 2px;font:900 20px/1.2 Cairo;display:flex;align-items:center;gap:8px}.twPanel h3 button{margin-inline-start:auto}.twX{border:0;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:18px}
.twGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;overflow:auto;padding:6px 2px}
.twIt{background:rgba(255,255,255,.08);border-radius:14px;padding:8px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px}.twIt i{font-style:normal;font-size:30px}.twIt b{font-size:13px;line-height:1.2}.twIt small{font-size:11px;opacity:.75;line-height:1.2}
.twIt button{margin-top:auto;border:0;border-radius:12px;padding:6px 10px;width:100%;font:900 14px/1.2 Cairo;background:#f5c542;color:#3a2400}.twIt button.own{background:#1e8c45;color:#fff}.twIt button.wear{background:rgba(255,255,255,.2);color:#fff}
#twPhone{position:absolute;right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));width:min(300px,86vw);height:min(560px,calc(100% - 24px));background:#111;border-radius:34px;border:3px solid #3a3a3e;box-shadow:0 20px 60px rgba(0,0,0,.6);padding:10px;display:flex;flex-direction:column;transition:transform .35s cubic-bezier(.2,1.2,.4,1)}#twPhone.hide{transform:translateY(120%);pointer-events:none}
.twPs{flex:1;border-radius:24px;overflow:hidden;background:linear-gradient(160deg,#f6b25b,#c8641e 55%,#5a2a10);display:flex;flex-direction:column;position:relative}
.twSb{display:flex;justify-content:space-between;padding:6px 14px 2px;font:800 12px/1 Cairo}.twPg{flex:1;overflow:auto;padding:8px 12px 12px;display:flex;flex-direction:column;gap:8px}
.twApps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 8px;padding-top:10px}.twApp{border:0;background:none;color:#fff;display:flex;flex-direction:column;align-items:center;gap:4px;font:700 11px/1.15 Cairo}.twApp span{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-size:28px;background:rgba(255,255,255,.22);box-shadow:0 4px 10px rgba(0,0,0,.25)}
.twPh h4{margin:0;font:900 17px/1.2 Cairo;display:flex;align-items:center;gap:8px}.twPh h4 button{border:0;background:rgba(0,0,0,.3);color:#fff;border-radius:10px;padding:4px 10px;font:800 13px Cairo}
.twLi{display:flex;align-items:center;gap:8px;background:rgba(0,0,0,.28);border-radius:12px;padding:7px 10px;font-size:13px}.twLi b{flex:1}.twLi button{border:0;border-radius:10px;padding:5px 9px;font:800 12px Cairo;background:#f5c542;color:#3a2400}
.twCard{border-radius:16px;padding:14px;background:linear-gradient(135deg,#c9773b,#7a3a12);box-shadow:0 8px 20px rgba(0,0,0,.35);font-weight:800}.twCard.jm{background:linear-gradient(135deg,#1f8a70,#0d4a3c)}.twCard big{display:block;font-size:26px;margin:8px 0}
.twPBtn{border:0;border-radius:14px;padding:11px;font:900 15px Cairo;background:#f5c542;color:#3a2400}.twPBtn.red{background:#c8102e;color:#fff}.twPBtn.g{background:rgba(0,0,0,.35);color:#fff}
#twBigMap{width:100%;border-radius:14px;background:#e6c48f;touch-action:none}
#twRace{position:absolute;inset:0;pointer-events:none}#twRace.hide{display:none}.twRTop{position:absolute;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);display:flex;gap:10px;align-items:center;background:rgba(0,0,0,.5);border-radius:16px;padding:6px 14px;font:900 18px Cairo}
.twProg{width:160px;height:10px;border-radius:9px;background:rgba(255,255,255,.2);overflow:hidden}.twProg i{display:block;height:100%;width:0;background:#f5c542}
#twTap{position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;border:4px solid #fff;background:radial-gradient(circle at 40% 35%,#ffe28a,#e08a10);color:#3a2400;font:900 22px/1.1 Cairo;pointer-events:auto;box-shadow:0 8px 0 #8a5300,0 12px 30px rgba(0,0,0,.4)}#twTap:active{transform:translateY(4px);box-shadow:0 4px 0 #8a5300}
#twTap2{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:110px;height:110px;border-radius:50%;border:4px solid #fff;background:radial-gradient(circle at 40% 35%,#ffe28a,#e08a10);color:#3a2400;font:900 18px/1.1 Cairo;pointer-events:auto;box-shadow:0 7px 0 #8a5300}
.twStam{position:absolute;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(46vw,260px);text-align:center;font:800 12px Cairo}.twStam div{height:14px;border-radius:9px;background:rgba(0,0,0,.45);overflow:hidden;border:2px solid rgba(255,255,255,.6);margin-top:3px}.twStam i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ff5a3c,#ffd23c,#3fd36b)}
#twLobby{position:absolute;left:50%;top:30%;transform:translateX(-50%);background:rgba(20,12,4,.85);border:2px solid #f5c542;border-radius:18px;padding:12px 18px;text-align:center;font:800 15px/1.4 Cairo;min-width:240px}#twLobby.hide{display:none}
#twFade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .25s}#twFade.on{opacity:1}
#twRes{pointer-events:auto}
@media (max-height:460px){.twMapW{--mm:92px}.twLv b{width:32px;height:32px;font-size:15px}.twB{width:54px;height:54px;font-size:22px}#twTap{width:112px;height:112px}.twPanel{max-height:72%}#twPhone{height:calc(100% - 20px);width:min(290px,60vw)}}`;
let ROOT,CV,R=null,scene,cam,WORLD,player=null,car=null,raf=0,last=0;
const $t=s=>ROOT.querySelector(s);
const ST={mode:'walk',yaw:PI,pitch:.33,camD:5.5,dragT:0,inside:null,panel:null,shopNear:false,gps:null,q:'auto',beam:null,warmIcon:false,saveT:0,toastQ:[],hint:1};
const P={x:-90,y:0,z:76,h:PI,vy:0,sp:0,air:false,run:false,anim:0};
const CAR={x:-79,z:75,h:PI,v:0,y:0};
const J={id:null,x0:0,y0:0,x:0,y:0},LK={id:null,x:0,y:0},K={};
function html(){ROOT=document.createElement('div');ROOT.id='twRoot';ROOT.className='hide';ROOT.innerHTML=`<style>${CSS}</style><canvas id="twC"></canvas><div id="twTouch"></div>
<div id="twHud"><div class="twMapW"><canvas id="twMini" width="220" height="220"></canvas><i class="twN">N</i><div class="twHun"><span id="twHunI">🍞</span><div class="twBar"><i id="twHunF"></i></div></div></div>
<div class="twMid"><div class="twLv"><b id="twLvN">1</b><div><small id="twLvT"></small><div class="twXp"><i id="twXpF"></i></div></div></div></div>
<div class="twTR"><div class="twWal">💳 <b id="twWalN">0</b> د</div><div class="twRow"><button class="twIco" id="twWarm" style="display:none">🔥</button><button class="twIco" id="twPhoneB" aria-label="Phone">📱</button></div></div></div>
<div id="twJoy"><i></i></div><div id="twJoyHint"></div>
<div class="twBtns"><button id="twAct" class="hide"></button><div class="twRow"><button class="twB" id="twHorn" style="display:none">📯</button><button class="twB" id="twJump">⤒</button><button class="twB" id="twRun">🏃</button></div></div>
<div id="twSpd" class="hide"></div><div id="twToast"></div><div id="twBig"></div>
<div id="twRace" class="hide"><div class="twRTop"><span id="twPlace">1/4</span><div class="twProg"><i id="twProgF"></i></div><span id="twTime">0.0</span></div><div id="twLobby" class="hide"></div><div class="twStam"><span id="twStamT"></span><div><i id="twStamF"></i></div></div><button id="twTap2">🐪<br>TAP</button><button id="twTap">🐪<br>YALLA!</button></div>
<div id="twShop" class="twPanel hide"></div>
<div id="twPhone" class="hide twPh"><div class="twPs"><div class="twSb"><span id="twClock"></span><span>📶 🔋</span></div><div class="twPg" id="twPg"></div></div></div>
<div id="twFade"></div>`;(document.getElementById('app')||document.body).appendChild(ROOT);CV=$t('#twC')}

function toast(txt){const w=$t('#twToast'),d=document.createElement('div');d.textContent=txt;w.appendChild(d);while(w.children.length>3)w.firstChild.remove();setTimeout(()=>{d.style.transition='opacity .4s';d.style.opacity=0;setTimeout(()=>d.remove(),400)},2800)}
function big(txt,sub,ms){const b=$t('#twBig');b.innerHTML='';b.append(document.createTextNode(txt));if(sub){const s=document.createElement('small');s.textContent=sub;b.appendChild(s)}b.classList.add('show');clearTimeout(big.t);big.t=setTimeout(()=>b.classList.remove('show'),ms||1400)}
DT.levelUp=(l,rw)=>{big('⭐ '+T2('LEVEL ','المستوى ')+l,'+'+rw+' د',2400);[523,659,784,1046,1318].forEach((f,i)=>tone(f,.18,'triangle',.07,0,i*.09));hud()};
function fade(cb){const f=$t('#twFade');f.classList.add('on');setTimeout(()=>{cb();setTimeout(()=>f.classList.remove('on'),60)},260)}

/* ---------- HUD ---------- */
function hud(){const u=curU();if(!u)return;const T=tw(u);lvOf(u);$t('#twLvN').textContent=u.lvl;const need=lvNeed(u.lvl);$t('#twXpF').style.width=(u.lvl>=LVMAX?100:Math.round(100*u.xp/need))+'%';$t('#twLvT').textContent=u.lvl>=LVMAX?T2('MAX LEVEL','أعلى مستوى'):T2('Level ','المستوى ')+u.lvl+' · '+u.xp+'/'+need+' XP';
$t('#twWalN').textContent=u.vip?'∞':fmtN(Math.floor(u.wallet));const h=cl(T.hun,0,100),f=$t('#twHunF');f.style.width=h+'%';f.style.background=h>50?'linear-gradient(90deg,#3fd36b,#a6f05c)':h>20?'linear-gradient(90deg,#f5a623,#ffd23c)':'linear-gradient(90deg,#d0021b,#ff5a3c)';
const warm=Date.now()<T.warm;$t('#twWarm').style.display=warm?'':'none'}

/* ---------- minimap ---------- */
let MAPC=null;const MX0=-200,MZ0=200,MS=2;
function mapStatic(){const c=cvs(1000,800),g=c.getContext('2d');g.fillStyle='#e6c48f';g.fillRect(0,0,1000,800);const X=x=>(x-MX0)*MS,Y=z=>(MZ0-z)*MS;
g.fillStyle='#d9b27a';DUNES.forEach(d=>{g.beginPath();g.ellipse(X(d.x),Y(d.z),d.r*MS*.9,d.r*MS*.9,0,0,TAU);g.fill()});
g.fillStyle='#d6cdbb';SLAB.forEach(s=>g.fillRect(X(s.x0),Y(s.z1),(s.x1-s.x0)*MS,(s.z1-s.z0)*MS));g.fillStyle='#7fae5a';g.fillRect(X(-54),Y(54),48*MS,48*MS);
g.fillStyle='#4a4d55';RC.forEach(cc=>{g.fillRect(X(-126),Y(cc+6),(cc===0?292:252)*MS,12*MS);g.fillRect(X(cc-6),Y(126),12*MS,252*MS)});g.beginPath();g.arc(X(0),Y(0),17*MS,0,TAU);g.fill();g.fillStyle='#6fa24c';g.beginPath();g.arc(X(0),Y(0),8*MS,0,TAU);g.fill();
g.fillStyle='#b9ad98';COL.forEach(b=>{if(b.h>2)g.fillRect(X(b.x0),Y(b.z1),(b.x1-b.x0)*MS,(b.z1-b.z0)*MS)});
g.strokeStyle='#b5884d';g.lineWidth=13*MS;g.beginPath();for(let s=0;s<=TLEN;s+=5){const p=trackPt(s,0);s?g.lineTo(X(p.x),Y(p.z)):g.moveTo(X(p.x),Y(p.z))}g.closePath();g.stroke();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();
MAPC=c}
function w2m(x,z,k,ya){const dx=(x-P2().x)*k,dy=-(z-P2().z)*k,a=-ya,cs=Math.cos(a),sn=Math.sin(a);return[dx*cs-dy*sn,dx*sn+dy*cs]}
const P2=()=>ST.mode==='drive'?CAR:ST.mode==='race'&&RACE.me?RACE.me.pos:P;
function drawMini(){const c=$t('#twMini'),g=c.getContext('2d'),R0=110,ya=ST.yaw,k=R0/85,me=P2();g.save();g.clearRect(0,0,220,220);g.beginPath();g.arc(R0,R0,R0,0,TAU);g.clip();g.fillStyle='#e6c48f';g.fillRect(0,0,220,220);
g.translate(R0,R0);g.rotate(-ya);const s=k/MS;g.scale(s,s);g.drawImage(MAPC,-(me.x-MX0)*MS,-(MZ0-me.z)*MS);g.restore();g.save();g.translate(R0,R0);
g.font='18px sans-serif';g.textAlign='center';g.textBaseline='middle';const u=curU(),T=tw(u);
PLACES.forEach(p=>{const[x,y]=w2m(p[1],p[2],k,ya);if(x*x+y*y<(R0-10)*(R0-10)){g.globalAlpha=T.disc[p[0]]?1:.55;g.fillText(p[5],x,y)}});g.globalAlpha=1;
if(ST.mode!=='drive'){const[x,y]=w2m(CAR.x,CAR.z,k,ya);if(x*x+y*y<(R0-8)**2){g.fillText('🛻',x,y)}}
Object.values(AV).forEach(a=>{const[x,y]=w2m(a.x,a.z,k,ya);if(x*x+y*y<(R0-6)**2){g.fillStyle='#3fa9f5';g.beginPath();g.arc(x,y,5,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}});
if(ST.gps){const p=PL(ST.gps);if(p){let[x,y]=w2m(p[1],p[2],k,ya);const d=Math.hypot(x,y);g.strokeStyle='rgba(200,16,46,.9)';g.lineWidth=4;g.setLineDash([7,6]);g.beginPath();g.moveTo(0,0);const m=Math.min(d,R0-14);g.lineTo(x/d*m,y/d*m);g.stroke();g.setLineDash([]);if(d>R0-14){x=x/d*(R0-14);y=y/d*(R0-14)}g.fillStyle='#c8102e';g.beginPath();g.arc(x,y,9,0,TAU);g.fill();g.fillStyle='#fff';g.font='12px sans-serif';g.fillText('📍',x,y)}}
const hh=(ST.mode==='drive'?CAR.h:ST.mode==='race'&&RACE.me?RACE.me.pos.h:P.h)-ya;g.rotate(hh);g.fillStyle='#fff';g.strokeStyle='#c8102e';g.lineWidth=3;g.beginPath();g.moveTo(0,-11);g.lineTo(8,8);g.lineTo(0,4);g.lineTo(-8,8);g.closePath();g.fill();g.stroke();g.restore();
const na=-PI/2-ya,n=$t('.twN');n.style.left=(50+Math.cos(na)*44)+'%';n.style.top=(50+Math.sin(na)*44)+'%';n.style.transform='translate(-50%,-50%)'}

/* ---------- three ---------- */
let INT={},AMB=null;
function init3(){R=new TH.WebGLRenderer({canvas:CV,antialias:(devicePixelRatio||1)<2,powerPreference:'high-performance'});scene=new TH.Scene();scene.fog=new TH.Fog('#f7dfb4',90,520);scene.background=new TH.Color('#f7dfb4');
cam=new TH.PerspectiveCamera(62,1,.1,1400);scene.add(new TH.HemisphereLight('#dceeff','#d8b27a',.78));const sun=new TH.DirectionalLight('#fff0d4',.72);sun.position.set(-.5,1,.35);scene.add(sun);
WORLD=buildWorld(scene);mapStatic();resize();addEventListener('resize',resize);
const sh=new TH.Mesh(new TH.CircleGeometry(.55,16),new TH.MeshBasicMaterial({color:'#000',transparent:true,opacity:.22,depthWrite:false}));sh.rotation.x=-PI/2;P.shadow=sh;scene.add(sh);
npcInit()}
function pixRatio(){const d=devicePixelRatio||1;return ST.q==='high'?Math.min(d,2):ST.q==='low'?Math.min(d,1):Math.min(d,1.35)}
function resize(){if(!R)return;R.setPixelRatio(pixRatio());R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=innerWidth<innerHeight?72:60;cam.updateProjectionMatrix()}

/* ---------- player & car models ---------- */
let LKEY='';
function rebuild(){const u=curU();const L=lookU(u),key=JSON.stringify(L);if(key===LKEY&&player)return;LKEY=key;
if(player)scene.remove(player.g);player=person(L);scene.add(player.g);
const old=car;if(old)scene.remove(old.g);car=bekamM(L);scene.add(car.g);placeCar()}
function placeCar(){if(!car)return;car.g.position.set(CAR.x,CAR.y,CAR.z);car.g.rotation.y=CAR.h}

/* ---------- input ---------- */
function bindInput(){const tl=$t('#twTouch');
const down=e=>{for(const t of e.changedTouches||[e]){const id=t.identifier!=null?t.identifier:'m',x=t.clientX,y=t.clientY;if(ST.mode==='race'){raceTap();continue}
if(x<innerWidth*.45&&J.id===null&&ST.mode!=='race'&&(t.identifier!=null)){J.id=id;J.x0=x;J.y0=y;J.x=J.y=0;const j=$t('#twJoy');j.style.display='block';j.style.left=x+'px';j.style.top=y+'px';j.firstChild.style.transform='';ST.hint=0;$t('#twJoyHint').style.display='none'}
else if(LK.id===null){LK.id=id;LK.x=x;LK.y=y}}e.preventDefault()};
const move=e=>{for(const t of e.changedTouches||[e]){const id=t.identifier!=null?t.identifier:'m',x=t.clientX,y=t.clientY;if(id===J.id){let dx=x-J.x0,dy=y-J.y0;const d=Math.hypot(dx,dy),m=50;if(d>m){dx=dx/d*m;dy=dy/d*m}J.x=dx/m;J.y=dy/m;$t('#twJoy').firstChild.style.transform=`translate(${dx}px,${dy}px)`}
else if(id===LK.id){const dx=x-LK.x,dy=y-LK.y;LK.x=x;LK.y=y;ST.yaw-=dx*.0075;ST.pitch=cl(ST.pitch+dy*.004,.06,1.0);ST.dragT=performance.now()}}e.preventDefault()};
const up=e=>{for(const t of e.changedTouches||[e]){const id=t.identifier!=null?t.identifier:'m';if(id===J.id){J.id=null;J.x=J.y=0;$t('#twJoy').style.display='none'}if(id===LK.id)LK.id=null}};
tl.addEventListener('touchstart',down,{passive:false});tl.addEventListener('touchmove',move,{passive:false});tl.addEventListener('touchend',up);tl.addEventListener('touchcancel',up);
tl.addEventListener('mousedown',e=>{if(ST.mode==='race'){raceTap();return}LK.id='m';LK.x=e.clientX;LK.y=e.clientY});addEventListener('mousemove',e=>{if(LK.id==='m')move(e)});addEventListener('mouseup',e=>{if(LK.id==='m')LK.id=null});
addEventListener('keydown',e=>{if(!DT.on)return;const pv=document.getElementById('pos');if(pv&&!pv.classList.contains('hide')&&getComputedStyle(pv).opacity!=='0')return;K[e.code]=1;if(e.code==='Space'){e.preventDefault();if(ST.mode==='race')raceTap();else jump()}if(e.code==='KeyE'||e.code==='Enter')act();if(e.code==='KeyH')horn();if(e.code==='KeyP')phone(!ST.phone);if(e.code==='ShiftLeft'&&ST.mode==='walk'){}});addEventListener('keyup',e=>{K[e.code]=0});
const tapB=(sel,fn)=>{const b=$t(sel);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn()})};
tapB('#twJump',jump);tapB('#twRun',()=>{P.run=!P.run;$t('#twRun').classList.toggle('on',P.run)});tapB('#twHorn',horn);tapB('#twTap',raceTap);tapB('#twTap2',raceTap);
$t('#twAct').addEventListener('click',act);$t('#twPhoneB').addEventListener('click',()=>phone(!ST.phone));$t('#twWarm').addEventListener('click',()=>{const T=tw();const m=Math.max(0,Math.ceil((T.warm-Date.now())/60000));toast('🔥 '+T2('Warm from the soba: you get hungry slower ('+m+' min left)','دافي من الصوبة: بتجوع أبطأ (باقي '+m+' دقيقة)'))})}
function keyAxes(){const x=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),y=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0);return{x:J.id!==null?J.x:x,y:J.id!==null?J.y:y}}
function jump(){if(ST.mode!=='walk'&&ST.mode!=='shop')return;if(!P.air){P.vy=7.2;P.air=true;tone(330,.12,'square',.03,1.6)}}
function horn(){tone(392,.22,'square',.06);tone(494,.22,'square',.05);setTimeout(()=>{tone(392,.3,'square',.06);tone(494,.3,'square',.05)},260)}

/* ---------- interactions ---------- */
const GATE={x:156,z:0};
let ACT=null;
function near(){if(ST.mode==='walk'){let best=null,bd=1e9;const cand=(d,a)=>{if(d<bd){bd=d;best=a}};
const dc=Math.hypot(P.x-CAR.x,P.z-CAR.z);if(dc<3.6)cand(dc,{k:'drive',t:'🛻 '+T2('Drive my bekam','سوق البكم')});
DOORS.forEach(d=>{const dd=Math.hypot(P.x-d.x,P.z-d.z);if(dd<2.6){const S2=SHOPS[d.type];cand(dd,d.type==='atm'?{k:'atm',t:'💳 '+T2('ATM','الصراف')}:{k:'door',d,t:(S2.ic||'🚪')+' '+(d.type==='home'?T2('Go inside','ادخل البيت'):T2('Enter ','ادخل ')+(AR()?S2.ar:S2.en))})}});
const dg=Math.hypot(P.x-GATE.x,P.z-GATE.z);if(dg<8)cand(dg-3,{k:'race',t:'🐪 '+T2('Camel race','سباق هجن'),s:T2('Entry 50 د · win up to 250 د','الاشتراك ٥٠ د · اربح لحد ٢٥٠ د')});
if(NPC.gas){const g=NPC.gas;const d2=Math.hypot(P.x-g.x,P.z-g.z);if(d2<6.5)cand(d2,{k:'gast',t:'🔵 '+T2('Buy gas from the truck','اشتري غاز من السيارة'),s:'7 د'})}
return best}
if(ST.mode==='drive'){const dg=Math.hypot(CAR.x-GATE.x,CAR.z-GATE.z);if(dg<12)return{k:'race',t:'🐪 '+T2('Camel race','سباق هجن'),s:T2('Entry 50 د','الاشتراك ٥٠ د')};return{k:'exit',t:'🚪 '+T2('Get out','انزل')}}
if(ST.mode==='shop'&&ST.inside){const I=ST.inside;if(I.type==='home'){const c=I.counter;if(Math.hypot(P.x-c.x,P.z-c.z)<1.8){const T=tw(),warm=Date.now()<T.warm;return warm?{k:'none',t:'🔥 '+T2('The soba is on. Nice and warm!','الصوبة شغالة. دافي!')}:T.gas>0?{k:'soba',t:'🔥 '+T2('Light the soba','شغّل الصوبة'),s:T2('Uses 1 gas cylinder','بتستعمل جرّة غاز')}:{k:'none',t:'🔵 '+T2('No gas. Buy some for the soba','ما في غاز. اشتري للصوبة')}}}
return{k:'leave',t:'🚪 '+T2('Leave','اطلع')}}
return null}
function showAct(a){const b=$t('#twAct');const key=a?a.k+a.t+(a.s||''):'';if(b.dataset.key===key)return;b.dataset.key=key;ACT=a;if(!a){b.classList.add('hide');return}b.classList.remove('hide');b.innerHTML='';b.append(document.createTextNode(a.t));if(a.s){const s=document.createElement('small');s.textContent=a.s;b.appendChild(s)}}
function act(){const a=(ST.mode==='race'||ST.mode==='leaving'||ST.mode==='entering')?null:(near()||ACT);if(!a)return;sfx.click();if(a.k==='drive')enterCar();else if(a.k==='exit')exitCar();else if(a.k==='door')enterShop(a.d);else if(a.k==='leave')leaveShop();else if(a.k==='race')raceJoin();else if(a.k==='atm'){const u=curU();toast('💳 '+bankOf(u).en+' · '+T2('Balance: ','الرصيد: ')+(u.vip?'∞':fmtN(Math.floor(u.wallet)))+' د · •••• '+cardNo(u).slice(-4));discover('bank')}else if(a.k==='soba')lightSoba();else if(a.k==='gast')buyItem(ITEMS.gas[0],T2('Gas truck','سيارة الغاز'))}
function enterCar(){ST.mode='drive';player.g.visible=false;P.shadow.visible=false;$t('#twHorn').style.display='';$t('#twJump').style.display='none';$t('#twRun').style.display='none';$t('#twSpd').classList.remove('hide');engine(true);tone(180,.2,'sawtooth',.04,1.6)}
function exitCar(){ST.mode='walk';const sx=Math.cos(CAR.h),sz=-Math.sin(CAR.h);P.x=CAR.x-sx*1.9;P.z=CAR.z-sz*1.9;collide(P,.35);P.y=groundY(P.x,P.z);P.h=CAR.h;player.g.visible=true;P.shadow.visible=true;CAR.v=0;$t('#twHorn').style.display='none';$t('#twJump').style.display='';$t('#twRun').style.display='';$t('#twSpd').classList.add('hide');engine(false);tw().km=Math.round(tw().km);saveUsers()}
let ENG=null;function engine(on){try{const a=ac();if(!a||!S.sound){return}if(on&&!ENG){const o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();o.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=420;g.gain.value=.025;o.connect(f);o2.connect(f);f.connect(g).connect(a.destination);o.start();o2.start();ENG={o,o2,g}}else if(!on&&ENG){ENG.g.gain.setTargetAtTime(0,a.currentTime,.05);const E=ENG;setTimeout(()=>{try{E.o.stop();E.o2.stop()}catch(e){}},300);ENG=null}}catch(e){}}

/* ---------- shops ---------- */
function enterShop(d){closePanel();ST.mode='entering';fade(()=>{ST.outPos={x:d.out[0],z:d.out[1],h:d.ry+PI};if(!INT[d.type])INT[d.type]=buildInterior(d.type);const I=INT[d.type];ST.inside=I;ST.mode='shop';ST.shopType=d.type;P.x=0;P.z=-3.6;P.h=0;P.y=0;P.vy=0;scene.remove(player.g);I.sc.add(player.g);player.g.visible=true;
if(I.type==='home'){const T=tw();I.extra.dallah.visible=!!(T.deco.dallah||curU().vip||curU().twAll);setFlame(I)}discover(d.type);ST.panelDismiss=false;ST.yawSave=ST.yaw})}
function leaveShop(){closePanel();ST.mode='leaving';fade(()=>{const I=ST.inside;I.sc.remove(player.g);scene.add(player.g);ST.inside=null;ST.mode='walk';P.x=ST.outPos.x;P.z=ST.outPos.z;P.h=ST.outPos.h;P.y=groundY(P.x,P.z);ST.yaw=P.h;collide(P,.35);saveUsers()})}
function setFlame(I){const on=Date.now()<tw().warm;I.extra.flame.visible=on;I.extra.glow.intensity=on?1.2:0}
function lightSoba(){const T=tw();if(T.gas<=0)return;T.gas--;T.warm=Date.now()+8*60000;saveUsers();setFlame(ST.inside);LKEY='';rebuildCarOnly();tone(220,.4,'sawtooth',.04,2);toast('🔥 '+T2('The soba is on! You will get hungry slower for 8 minutes.','الصوبة اشتغلت! رح تجوع أبطأ لمدة ٨ دقايق.'));addXP(15);hud()}
function rebuildCarOnly(){const L=lookU();if(car)scene.remove(car.g);car=bekamM(L);scene.add(car.g);placeCar();LKEY=JSON.stringify(L)}
function itemOwnedKey(it){return it[5]==='out'||it[5]==='head'||it[5]==='paint'||it[5]==='deco'?it[0]:null}
function isOwned(it){const k=itemOwnedKey(it);if(!k)return false;if(it[5]==='deco')return!!tw().deco[it[6]]||curU().vip||curU().twAll;return owns(k)}
function isWorn(it){const T=tw();return(it[5]==='out'&&T.o===it[6])||(it[5]==='head'&&T.h===it[6])||(it[5]==='paint'&&T.bk===it[6])}
function openPanel(type){const P0=$t('#twShop'),S2=SHOPS[type],items=ITEMS[type]||[];ST.panel=type;P0.classList.remove('hide');P0.innerHTML='';
const h=document.createElement('h3');h.textContent=S2.ic+' '+(AR()?S2.ar:S2.en);const x=document.createElement('button');x.className='twX';x.textContent='✕';x.onclick=()=>{ST.panelDismiss=true;closePanel()};h.appendChild(x);P0.appendChild(h);
const sub=document.createElement('small');sub.style.opacity=.8;sub.textContent=T2('Pay with your card. Wallet: ','ادفع بالبطاقة. معك: ')+(curU().vip?'∞':fmtN(Math.floor(curU().wallet)))+' د';P0.appendChild(sub);
const g=document.createElement('div');g.className='twGrid';P0.appendChild(g);
const extra=[];if(type==='clothes'){extra.push(['o:casual',0,OUT.casual.en,OUT.casual.ar,'👕','out','casual']);extra.push(['h:char',0,HEADS.char.en,HEADS.char.ar,'🙂','head','char']);extra.push(['h:none',0,HEADS.none.en,HEADS.none.ar,'💇','head','none'])}
extra.concat(items).filter((it,i,a)=>a.findIndex(z=>z[0]===it[0])===i).forEach(it=>{const d=document.createElement('div');d.className='twIt';const i=document.createElement('i');i.textContent=it[4];const b=document.createElement('b');b.textContent=AR()?it[3]:it[2];const s=document.createElement('small');
s.textContent=it[5]==='food'?'+'+it[6]+' '+T2('food','شبع'):it[7]?(AR()?it[8]:it[7]):it[5]==='paint'?T2('Bekam colour','لون البكم'):it[5]==='gas'?'':' ';
const bt=document.createElement('button');const own=it[1]===0||isOwned(it);if(it[5]==='out'||it[5]==='head'||it[5]==='paint'){if(isWorn(it)){bt.textContent='✓ '+T2('Wearing','لابسه');if(it[5]==='paint')bt.textContent='✓ '+T2('Current','الحالي');bt.className='own'}else if(own){bt.textContent=it[5]==='paint'?T2('Use','استعمل'):T2('Wear','البس');bt.className='wear'}else bt.textContent=it[1]+' د'}
else if(it[5]==='deco'&&own){bt.textContent='✓ '+T2('Owned','عندك');bt.className='own'}else bt.textContent=it[1]+' د';
if(it[5]==='gas'){s.textContent=T2('In your bekam: ','بالبكم: ')+tw().gas+'/3'}
bt.onclick=()=>{if(bt.className==='own')return;if(own&&(it[5]==='out'||it[5]==='head'||it[5]==='paint')){wear(it);openPanel(type);return}buyItem(it,AR()?S2.ar:S2.en)};d.append(i,b,s,bt);g.appendChild(d)})}
function closePanel(){$t('#twShop').classList.add('hide');ST.panel=null}
function wear(it){const T=tw();if(it[5]==='out')T.o=it[6];if(it[5]==='head')T.h=it[6];if(it[5]==='paint')T.bk=it[6];saveUsers();const inside=ST.inside;if(inside)inside.sc.remove(player.g);LKEY='';rebuild();if(inside){scene.remove(player.g);inside.sc.add(player.g);player.g.position.set(P.x,P.y,P.z)}tone(660,.1,'triangle',.05);tone(880,.12,'triangle',.05,0,.08)}
function buyItem(it,place){const u=curU(),T=tw(u),price=it[1];if(it[5]==='gas'&&T.gas>=3){toast(T2('Your bekam already has 3 gas cylinders','البكم فيه ٣ جرار غاز'));return}if(it[5]==='food'&&T.hun>=99){toast(T2('You are full!','انت شبعان!'));return}
if(!u.vip&&u.wallet<price){toast(T2('Not enough dinars','ما معك دنانير كفاية'));tone(200,.15,'square',.05);return}
const label=(it[4]||'')+' '+(AR()?it[3]:it[2]);posPay(price,label,()=>{if(!u.vip)u.wallet-=price;grant(it);saveUsers();try{refresh()}catch(e){}},place).then(ok=>{if(!ok)return;sfx.kn();hud();if(ST.panel)openPanel(ST.panel)})}
function grant(it){const T=tw(),k=it[5];addXP(it[5]==='food'?3:10);if(k==='out'||k==='head'||k==='paint'){T.own[it[0]]=1;wear(it)}else if(k==='food'){T.hun=Math.min(100,T.hun+it[6]);toast('😋 '+T2('Yum! +'+it[6]+' food','يمّ! +'+it[6]+' شبع'));[300,380,300].forEach((f,i)=>tone(f,.08,'triangle',.05,0,i*.12))}else if(k==='gas'){T.gas=Math.min(3,T.gas+1);rebuildCarOnly();toast('🔵 '+T2('Gas cylinder is in your bekam. Take it home for the soba!','جرّة الغاز بالبكم. وديها البيت للصوبة!'))}else if(k==='deco'){T.deco[it[6]]=1;if(it[6]==='flag')rebuildCarOnly();toast('✅ '+(AR()?it[3]:it[2]))}}

/* ---------- discovery ---------- */
function discover(id){const u=curU(),T=tw(u);if(!PL(id)||T.disc[id])return;T.disc[id]=1;u.wallet+=25;addXP(60);toast('📍 '+T2('Discovered: ','اكتشفت: ')+plName(PL(id))+' · +60 XP · +25 د');tone(784,.1,'triangle',.06);tone(1046,.16,'triangle',.06,0,.1);saveUsers();hud();if(ST.gps===id)setGps(null)}
function setGps(id){ST.gps=id;if(ST.beam){scene.remove(ST.beam);ST.beam=null}if(!id)return;const p=PL(id);const b=new TH.Mesh(new TH.CylinderGeometry(1.4,1.4,60,12,1,true),new TH.MeshBasicMaterial({color:'#ff3b3b',transparent:true,opacity:.28,depthWrite:false,side:TH.DoubleSide}));b.position.set(p[1],30,p[2]);scene.add(b);ST.beam=b;toast('📍 GPS: '+plName(p))}

/* ---------- NPCs ---------- */
const NPC={peds:[],cars:[],gas:null,jT:0};
function mkPath(pts){const seg=[];let L=0;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);seg.push({a,b,l,s:L,h:Math.atan2(b[0]-a[0],b[1]-a[1])});L+=l}return{seg,L}}
function pathAt(p,s){s=((s%p.L)+p.L)%p.L;for(const g of p.seg)if(s<=g.s+g.l){const t=(s-g.s)/g.l;return{x:lerp(g.a[0],g.b[0],t),z:lerp(g.a[1],g.b[1],t),h:g.h}}const g=p.seg[0];return{x:g.a[0],z:g.a[1],h:g.h}}
const sq=(h,cw)=>{const c=[[-h,-h],[h,-h],[h,h],[-h,h]];return cw?c.reverse():c};
function npcInit(){[[-90,-90],[30,-90],[-30,90],[90,30],[-90,30],[30,-30],[-30,-30]].forEach(([bx,bz],i)=>{const L={g:i%3===2?'girl':'boy',skin:(i*2)%5,out:['thobe','casual','leather','farwa','nashama','bedla_grey','casual'][i],head:['red','none','white','red','none','black','white'][i],hij:['white','black','pink'][i%3],face:i%2?'mus':'none'};const m=person(L);scene.add(m.g);const h=25.3;NPC.peds.push({m,path:mkPath(sq(h).map(([x,z])=>[bx+x,bz+z])),s:rnd()*190,v:1.15+rnd()*.4})});
const mkCar=(model,pts,v)=>{scene.add(model.g);const c={model,path:mkPath(pts),s:rnd()*300,v,cv:v,x:0,z:0,h:0,hon:0};NPC.cars.push(c);return c};
mkCar(taxiM(),sq(117,true),10);mkCar(taxiM(),sq(63),8.5);mkCar(taxiM('#f1f1ee'),sq(117,true),9).s+=230;
NPC.gas=mkCar(gasTruckM(),sq(57,true),5.2)}
function npcTick(dt){const t=performance.now()/1000;NPC.peds.forEach(n=>{n.s+=n.v*dt;const p=pathAt(n.path,n.s);n.m.g.position.set(p.x,SLH,p.z);n.m.g.rotation.y=p.h;n.m.anim(n.v,dt)});
const me=ST.mode==='drive'?CAR:P;NPC.cars.forEach(c=>{const p=pathAt(c.path,c.s);const fx=Math.sin(p.h),fz=Math.cos(p.h),dx=me.x-p.x,dz=me.z-p.z,ahead=dx*fx+dz*fz,side=Math.abs(dx*fz-dz*fx);let tv=c.v;if(ahead>0&&ahead<(c===NPC.gas?9:10)&&side<2.6&&ST.mode!=='shop'&&ST.mode!=='race')tv=0;
for(const o of NPC.cars){if(o===c)continue;const ox=o.x-p.x,oz=o.z-p.z,oa=ox*fx+oz*fz;if(oa>0&&oa<8&&Math.abs(ox*fz-oz*fx)<2)tv=0}
c.cv=lerp(c.cv,tv,1-Math.exp(-dt*(tv<c.cv?6:1.5)));if(c.cv<.3&&tv===0){c.hon+=dt;if(c.hon>2.5&&c!==NPC.gas){c.hon=-3;const d=Math.hypot(dx,dz);if(d<30){tone(415,.18,'square',.035);setTimeout(()=>tone(415,.18,'square',.035),220)}}}else c.hon=Math.min(c.hon,0);
c.s+=c.cv*dt;c.x=p.x;c.z=p.z;c.h=angLerp(c.h,p.h,1-Math.exp(-dt*8));c.model.g.position.set(p.x,0,p.z);c.model.g.rotation.y=c.h});
if(NPC.gas&&S.sound&&ST.mode!=='shop'){const d=Math.hypot(me.x-NPC.gas.x,me.z-NPC.gas.z);NPC.jT-=dt;if(d<55&&NPC.jT<=0){NPC.jT=7;const v=.05*cl(1-d/55,.15,1);[784,880,988,880,784,659,784,0,659,784,880,784].forEach((f,i)=>{if(f)tone(f,.16,'triangle',v,0,i*.17)})}}
if(WORLD&&WORLD.flag){const g=WORLD.flag.geometry.attributes.position;for(let i=0;i<g.count;i++){const x=g.getX(i)+2.5;g.setZ(i,Math.sin(x*1.3-t*4)*.18*x/5)}g.needsUpdate=true}}

/* ---------- camel races ---------- */
const RACE={st:'idle'};
const AIC=['#c8102e','#2a4f9a','#1f6b45','#d4a82a','#7d3c98'];
const PRIZE=[250,120,60,0],RXP=[120,70,45,25];
function mkRider(m,L){const p=person(L);p.anim(0,0,'sit');p.g.position.set(0,m.seatY-.92,-.05);m.root.add(p.g);return p}
function srng(seed){let s=Math.abs(Math.floor(seed))%2147483646+1;return()=>(s=s*16807%2147483647)/2147483647}
function raceAI(n,lanes){(RACE.ai||[]).forEach(r=>scene.remove(r.m.g));RACE.ai=[];const u=curU(),hl=Object.values(RACE.humans||{}).map(o=>o.l||1).concat([(u&&u.lvl)||1]),lv=hl.reduce((a,b)=>a+b,0)/hl.length,rnd=srng(RACE.start/1000);for(let i=0;i<n;i++){const m=camelM(['classic','white','rose','night','gold'][(i+1)%5],'red',AIC[i]);scene.add(m.g);RACE.ai.push({m,lane:lanes[i],s:TS0,v:0,fin:0,name:T2('Robot jockey ','الجوكي الآلي ')+(i+1),base:13.3+Math.min(1.7,lv*.03)+rnd()*1.0,f:.6+rnd()*.6,ph:rnd()*6,kick:.6+rnd()*1.2})}}
const laneOff=(i,N)=>(i-(N-1)/2)*2.1;
function raceJoin(){const u=curU();if(RACE.st!=='idle')return;if(!u.vip&&u.wallet<50){toast(T2('You need 50 د to enter the race','بدك ٥٠ د للاشتراك بالسباق'));return}if(ST.mode==='drive')exitCar();if(!u.vip)u.wallet-=50;saveUsers();hud();
const L=lookU(u);Object.assign(RACE,{st:'lobby',start:srvNow()+6500,lock:false,humans:{},hm:{},rdat:{},rt:null,uid:null,wT:0,cdn:9,me:{s:TS0,v:0,stam:100,tired:0,fin:0,lane:laneOff(0,4),pos:{x:0,z:0,h:0}}});
ST.mode='race';$t('.twMid').style.visibility='hidden';player.g.visible=false;P.shadow.visible=false;$t('.twBtns').style.display='none';closePanel();phone(false);
RACE.myM=camelM(L.cam,L.sad);mkRider(RACE.myM,L);scene.add(RACE.myM.g);raceAI(3,[1,2,3].map(i=>laneOff(i,4)));racePlace();
$t('#twRace').classList.remove('hide');$t('#twLobby').classList.remove('hide');$t('#twTap').innerHTML='🐪<br>'+T2('YALLA!','يلا!');$t('#twTap2').innerHTML='🐪<br>'+T2('TAP','اضغط');const ol=$t('#twRes');if(ol)ol.remove();ST.yaw=0;
toast('🐪 '+T2('Entry paid: 50 د. Tap fast when the race starts, but watch your camel\'s energy!','دفعت ٥٠ د. اضغط بسرعة لما يبلش السباق، بس انتبه لطاقة جملك!'));
if(ONLINE)raceOnline().catch(e=>console.warn('race',e))}
async function raceOnline(){const rt=await rtInit(),me=myUid();if(!me||RACE.st!=='lobby')return;const v=(await rt.ref('tr/l').get()).val()||{},now=srvNow();let st=0;Object.entries(v).forEach(([k,o])=>{if(k!==me&&o&&o.s>now+2500&&o.s<now+30000)st=st?Math.min(st,o.s):o.s});if(RACE.st!=='lobby')return;
RACE.start=st||now+9000;RACE.rt=rt;RACE.uid=me;const u=curU(),L=lookU(u);await rt.ref('tr/l/'+me).set({n:u.name,s:RACE.start,lk:[L.g,L.skin,L.out,L.head,L.hij,L.cam,L.sad].join('|'),l:u.lvl||1,w:u.vip?1:0,t:now});
try{rt.ref('tr/l/'+me).onDisconnect().remove();rt.ref('tr/r/'+me).onDisconnect().remove()}catch(e){}
RACE.cbL=s=>{if(RACE.lock)return;const d=s.val()||{};RACE.humans={};Object.entries(d).forEach(([k,o])=>{if(k!==me&&o&&o.s===RACE.start)RACE.humans[k]=o})};rt.ref('tr/l').on('value',RACE.cbL);
RACE.cbR=s=>{RACE.rdat=s.val()||{}};rt.ref('tr/r').on('value',RACE.cbR)}
function raceLock(){RACE.lock=true;const me=RACE.uid||'me',ids=Object.keys(RACE.humans).slice(0,5).concat([me]).sort(),nAI=Math.max(0,4-ids.length),N=ids.length+nAI;
Object.values(RACE.hm).forEach(r=>scene.remove(r.m.g));RACE.hm={};
ids.forEach((id,i)=>{if(id===me){RACE.me.lane=laneOff(i,N);return}const o=RACE.humans[id],[g,sk,out,head,hij,cam,sad]=(o.lk||'').split('|');const m=camelM(cam,sad);mkRider(m,{g,skin:+sk,out,head,hij,face:'mus'});const tag=tagSprite((o.w?'♛ ':'')+o.n,o.w?'#ffd75e':'#fff');tag.position.y=4.3;m.g.add(tag);scene.add(m.g);RACE.hm[id]={m,lane:laneOff(i,N),s:TS0,v:0,fin:0,name:o.n}});
raceAI(nAI,Array.from({length:nAI},(_,i)=>laneOff(ids.length+i,N)));racePlace()}
function racers(){return[{me:1,s:RACE.me.s,fin:RACE.me.fin,name:curU().name}].concat(RACE.ai.map(r=>({s:r.s,fin:r.fin,name:r.name})),Object.values(RACE.hm).map(r=>({s:r.s,fin:r.fin,name:r.name})))}
function rankOf(){const a=racers();a.sort((x,y)=>(x.fin&&y.fin)?x.fin-y.fin:x.fin?-1:y.fin?1:y.s-x.s);return a}
function racePlace(){const put=(m,s,lane,v,dt)=>{const p=trackPt(s,lane);m.g.position.set(p.x,0,p.z);m.g.rotation.y=p.h;m.anim(v,dt||0);return p};RACE.me.pos=put(RACE.myM,RACE.me.s,RACE.me.lane,RACE.me.v,RACE.dt);RACE.ai.forEach(r=>put(r.m,r.s,r.lane,r.v,RACE.dt));Object.values(RACE.hm).forEach(r=>put(r.m,r.s,r.lane,r.v,RACE.dt))}
function raceTap(){const me=RACE.me;if(RACE.st!=='run'||!me||me.fin)return;if(me.tired>0){me.v=Math.min(19.5,me.v+.25);return}me.v=Math.min(19.5,me.v+1.35);me.stam-=6.5;tone(200+me.v*14,.05,'square',.025);if(me.stam<=0){me.stam=0;me.tired=2.2;toast('😮‍💨 '+T2('Your camel is tired! Wait a second','جملك تعب! استنى ثانية'));tone(150,.3,'sawtooth',.05)}}
function raceUpdate(dt){RACE.dt=dt;const now=srvNow(),me=RACE.me;
if(RACE.st==='lobby'){const left=RACE.start-now,hn=Object.keys(RACE.humans).length;$t('#twLobby').innerHTML='';const b=document.createElement('div');b.textContent='🐪 '+T2('Camel race','سباق الهجن');const s2=document.createElement('div');s2.textContent=T2('Starting in ','بيبلش بعد ')+Math.max(0,Math.ceil(left/1000))+T2('s',' ث');const s3=document.createElement('small');s3.textContent=ONLINE?(hn?T2('Online players joined: ','لاعبين أونلاين: ')+hn+' · '+Object.values(RACE.humans).map(o=>o.n).join(', '):T2('Waiting for online players… robots fill empty lanes','ننتظر لاعبين أونلاين… الروبوتات بتعبّي الأماكن الفاضية')):T2('Racing against robot jockeys','سباق ضد الجوكي الآلي');const s4=document.createElement('small');s4.style.display='block';s4.style.marginTop='6px';s4.textContent='💡 '+T2('Tip: tap steadily, about 3 times a second. Too fast and your camel gets tired!','نصيحة: اضغط بانتظام، تقريباً ٣ مرات بالثانية. إذا أسرعت كثير جملك بتعب!');$t('#twLobby').append(b,s2,s3,s4);
if(left<1500&&!RACE.lock)raceLock();if(left<3200){$t('#twLobby').classList.add('hide');const n=Math.ceil(left/1000);if(n!==RACE.cdn&&n>0){RACE.cdn=n;big(String(n),'',800);tone(520,.15,'square',.06)}}
if(left<=0){RACE.st='run';big(T2('YALLA!','يلا!'),'',900);tone(1046,.35,'square',.07);RACE.t0=now}}
else{const t=(now-RACE.start)/1000;let rem=Math.max(dt,RAWDT),tt=t-rem;while(rem>1e-4){const h=Math.min(.05,rem);rem-=h;tt+=h;const nowh=RACE.start+tt*1000;
if(!me.fin){me.tired-=h;me.stam=Math.min(100,me.stam+(me.tired>0?30:18)*h);me.v=Math.max(0,me.v-(.5+.23*me.v)*h);me.s+=me.v*h;if(me.s-TS0>=TLEN){me.fin=Math.max(1,Math.round(nowh-RACE.start));raceFinish()}}else{me.v*=1-h*.8;me.s+=me.v*h}
RACE.ai.forEach(r=>{const pr=(r.s-TS0)/TLEN;if(!r.fin){const tv=r.base+Math.sin(tt*r.f+r.ph)*.8+(pr>.72?r.kick:0)-(tt<1.2?6*(1.2-tt):0);r.v=lerp(r.v,Math.max(0,tv),1-Math.exp(-h*1.6));r.s+=r.v*h;if(pr>=1)r.fin=Math.round(nowh-RACE.start)}else{r.v*=1-h*.8;r.s+=r.v*h}})}
Object.entries(RACE.hm).forEach(([id,r])=>{const d=RACE.rdat[id];if(!d||d.s!==RACE.start)return;if(d.f)r.fin=d.f;const est=d.f?0:(d.v||0)*cl((now-d.t)/1000,0,1);const ts=TS0+d.p+est;const ps=r.s;r.s=lerp(r.s,ts,1-Math.exp(-dt*6));r.v=lerp(r.v,Math.max(0,(r.s-ps)/Math.max(dt,1e-3)),.3)});
if(RACE.rt&&RACE.uid&&now-RACE.wT>150){RACE.wT=now;RACE.rt.ref('tr/r/'+RACE.uid).set({p:+(me.s-TS0).toFixed(1),v:+me.v.toFixed(1),f:me.fin||0,s:RACE.start,t:now}).catch(()=>{})}
const rk=rankOf(),pl=rk.findIndex(x=>x.me)+1;$t('#twPlace').textContent=pl+'/'+rk.length;$t('#twProgF').style.width=cl(100*(me.s-TS0)/TLEN,0,100)+'%';$t('#twTime').textContent=(me.fin?me.fin/1000:t).toFixed(1)+'s'}
const sf=$t('#twStamF');sf.style.width=cl(me.stam,0,100)+'%';sf.style.opacity=me.tired>0?.45:1;$t('#twStamT').textContent=me.tired>0?T2('Tired… wait','تعبان… استنى'):T2('Camel energy','طاقة الجمل');
racePlace()}
function raceFinish(){RACE.st='done';big('🏁 '+(RACE.me.fin/1000).toFixed(1)+'s','',1100);tone(880,.2,'triangle',.06);setTimeout(raceSettle,1300)}
function raceSettle(){if(RACE.st!=='done')return;const u=curU(),T=tw(u),me=RACE.me,others=racers().filter(r=>!r.me),pl=1+others.filter(r=>r.fin&&r.fin<me.fin).length;RACE.place=pl;const prize=PRIZE[pl-1]||0,xp=RXP[pl-1]||20;T.rb.races++;if(pl===1)T.rb.wins++;if(!T.rb.best||me.fin<T.rb.best)T.rb.best=me.fin;
u.wallet+=prize;addXP(xp);saveUsers();hud();big(pl===1?'🏆 '+T2('1st!','الأول!'):pl+T2(['','st','nd','rd','th'][Math.min(pl,4)],'')+(AR()?' المركز '+pl:''),prize?'+'+prize+' د · +'+xp+' XP':'+'+xp+' XP',2600);
if(pl===1)[523,659,784,1046,1318,1568].forEach((f,i)=>tone(f,.2,'triangle',.07,0,i*.1));else[440,523,659].forEach((f,i)=>tone(f,.18,'triangle',.06,0,i*.12));
setTimeout(()=>{if(RACE.st!=='done'||$t('#twRes'))return;const box=document.createElement('div');box.id='twRes';box.className='twPanel';const h=document.createElement('h3');h.textContent='🐪 '+T2('Race results','نتيجة السباق');box.appendChild(h);
const rk=rankOf();rk.forEach((r,i)=>{const li=document.createElement('div');li.className='twLi';li.style.marginTop='4px';const b=document.createElement('b');b.textContent=(i+1)+'. '+r.name+(r.me?T2(' (you)',' (انت)'):'');const s=document.createElement('span');s.textContent=r.fin?(r.fin/1000).toFixed(1)+'s':'…';li.append(b,s);if(r.me)li.style.background='rgba(245,197,66,.35)';box.appendChild(li)});
const p=document.createElement('p');p.style.margin='8px 0';p.textContent=(prize?T2('You won ','ربحت ')+prize+' د\u200E · ':'')+'+'+xp+' XP · '+T2('Best time: ','أحسن وقت: ')+(T.rb.best/1000).toFixed(1)+'s';box.appendChild(p);
const row=document.createElement('div');row.style.display='flex';row.style.gap='8px';const a=document.createElement('button');a.className='twPBtn';a.style.flex=1;a.textContent='🔁 '+T2('Race again (50 د)','سباق كمان (٥٠ د)');a.onclick=()=>{raceEnd();setTimeout(raceJoin,50)};const c=document.createElement('button');c.className='twPBtn g';c.style.flex=1;c.textContent=T2('Back to town','ارجع عالمدينة');c.onclick=()=>raceEnd();row.append(a,c);box.appendChild(row);$t('#twRace').appendChild(box)},1700)}
function raceEnd(){if(RACE.rt&&RACE.uid){try{RACE.rt.ref('tr/l').off('value',RACE.cbL);RACE.rt.ref('tr/r').off('value',RACE.cbR);RACE.rt.ref('tr/l/'+RACE.uid).remove();RACE.rt.ref('tr/r/'+RACE.uid).remove()}catch(e){}}
if(RACE.myM)scene.remove(RACE.myM.g);(RACE.ai||[]).forEach(r=>scene.remove(r.m.g));Object.values(RACE.hm||{}).forEach(r=>scene.remove(r.m.g));const ol=$t('#twRes');if(ol)ol.remove();
Object.assign(RACE,{st:'idle',myM:null,ai:[],hm:{},rt:null,uid:null});$t('#twRace').classList.add('hide');$t('.twBtns').style.display='';$t('.twMid').style.visibility='';ST.mode='walk';P.x=GATE.x-3;P.z=GATE.z+5;P.y=0;P.h=-PI/2;ST.yaw=PI/2;player.g.visible=true;P.shadow.visible=true;hud()}

/* ---------- online town ---------- */
const AV={};let PRES=null;
async function presStart(){if(!ONLINE)return;try{const rt=await rtInit(),me=myUid();if(!me||!DT.on)return;PRES={rt,me,last:0,sent:'',full:0,data:{}};try{rt.ref('town/'+me).onDisconnect().remove()}catch(e){}PRES.cb=s=>{if(PRES)PRES.data=s.val()||{}};rt.ref('town').on('value',PRES.cb)}catch(e){console.warn('town',e)}}
function presStop(){if(!PRES)return;try{PRES.rt.ref('town').off('value',PRES.cb);PRES.rt.ref('town/'+PRES.me).remove()}catch(e){}PRES=null;Object.keys(AV).forEach(dropAv)}
function presTick(now){if(!PRES)return;const u=curU();if(now-PRES.last>200){PRES.last=now;const L=lookU(u),pos=P2(),m=ST.mode==='drive'?'c':ST.mode==='race'?'r':ST.mode==='shop'?'s':'w';const o={n:u.name,x:+pos.x.toFixed(1),z:+pos.z.toFixed(1),r:+((ST.mode==='drive'?CAR.h:ST.mode==='race'?pos.h:P.h)||0).toFixed(2),m,l:u.lvl||1,w:u.vip?1:0,lk:[L.g,L.skin,L.out,L.head,L.hij,L.cam,L.sad,L.bk,L.flag?1:0].join('|')};const key=JSON.stringify(o);if(key!==PRES.sent||now-PRES.full>3000){PRES.sent=key;PRES.full=now;o.t=srvNow();PRES.rt.ref('town/'+PRES.me).set(o).catch(()=>{})}}
const D=PRES.data||{},sn=srvNow();Object.entries(D).forEach(([k,o])=>{if(k===PRES.me||!o||typeof o!=='object'||sn-(o.t||0)>15000||o.m==='s'||(RACE.hm&&RACE.hm[k])){if(AV[k])dropAv(k);return}let a=AV[k];if(!a||a.lk!==o.lk||a.m!==o.m||a.n!==o.n+o.l){if(a)dropAv(k);a=AV[k]=mkAv(o)}a.tx=+o.x||0;a.tz=+o.z||0;a.tr=+o.r||0});Object.keys(AV).forEach(k=>{if(!D[k])dropAv(k)})}
function mkAv(o){const[g,sk,out,head,hij,cam,sad,bk,flag]=String(o.lk||'').split('|');const L={g,skin:+sk||0,out,head,hij,face:'mus',cam,sad,bk,flag:flag==='1',gas:0};const a={lk:o.lk,m:o.m,n:o.n+o.l,name:o.n,lv:o.l,x:+o.x||0,z:+o.z||0,h:+o.r||0,tx:+o.x||0,tz:+o.z||0,tr:+o.r||0,root:new TH.Group(),sp:0};
if(o.m==='c'){a.car=bekamM(L);a.root.add(a.car.g)}else if(o.m==='r'){a.cam=camelM(cam,sad);a.root.add(a.cam.g);mkRider(a.cam,L)}else{a.p=person(L);a.root.add(a.p.g)}
const tag=tagSprite((o.w?'♛ ':'')+String(o.n||'?').slice(0,16)+' · Lv'+(o.l||1),o.w?'#ffd75e':'#fff');tag.position.y=o.m==='c'?3.3:o.m==='r'?4.3:2.35;a.root.add(tag);scene.add(a.root);return a}
function dropAv(k){const a=AV[k];if(a){scene.remove(a.root);delete AV[k]}}
function avTick(dt){Object.values(AV).forEach(a=>{const px=a.x,pz=a.z,k=1-Math.exp(-dt*7);a.x=lerp(a.x,a.tx,k);a.z=lerp(a.z,a.tz,k);a.h=angLerp(a.h,a.tr,k);const sp=Math.hypot(a.x-px,a.z-pz)/Math.max(dt,1e-3);a.sp=lerp(a.sp,sp,.2);a.root.position.set(a.x,a.m==='r'?0:groundY(a.x,a.z),a.z);a.root.rotation.y=a.h;if(a.p)a.p.anim(a.sp,dt);if(a.cam)a.cam.anim(a.sp,dt);if(a.car)a.car.wheels.forEach(w=>w.rotation.x+=a.sp*dt/.43)})}

/* ---------- phone ---------- */
function phone(on){ST.phone=on;$t('#twPhone').classList.toggle('hide',!on);if(on)phPage('home')}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function phHead(pg,title){const h=el('h4');const b=el('button',null,T2('‹ Back','‹ رجوع'));b.onclick=()=>phPage('home');h.append(b,document.createTextNode(title));pg.appendChild(h)}
function phPage(name){const pg=$t('#twPg');pg.innerHTML='';const u=curU(),T=tw(u);ST.phPg=name;
if(name==='home'){const t0=el('div',null,'');t0.style.cssText='text-align:center;font:900 22px Cairo;margin-top:6px';t0.textContent=T2('Sahra City','مدينة الصحرا');pg.appendChild(t0);const g=el('div','twApps');
[['map','🗺️',T2('Map','الخريطة')],['places','📍',T2('Places','الأماكن')],['wallet','💳',T2('Wallet','المحفظة')],['bekam','🛻',T2('My bekam','البكم')],['races','🐪',T2('Races','السباقات')],['online','👥',T2('Online','أونلاين')],['homeg','🏠',T2('Go home','عالبيت')],['set','⚙️',T2('Settings','الإعدادات')],['exit','🚪',T2('Exit city','اطلع')]].forEach(([id,ic,nm])=>{const b=el('button','twApp');const s=el('span',null,ic);b.append(s,document.createTextNode(nm));b.onclick=()=>{sfx.click();if(id==='homeg'){setGps('home');phone(false)}else phPage(id)};g.appendChild(b)});pg.appendChild(g);return}
if(name==='map'){phHead(pg,T2('Map','الخريطة'));const c=el('canvas');c.id='twBigMap';c.width=480;c.height=400;pg.appendChild(c);const hint=el('small',null,T2('Tap a place to set GPS','اضغط على مكان لتشغيل الـGPS'));pg.appendChild(hint);bigMap(c);c.onclick=e=>{const r=c.getBoundingClientRect(),mx=(e.clientX-r.left)/r.width*480,my=(e.clientY-r.top)/r.height*400,wx=mx*1+MX0+0,wz=MZ0-my;let best=null,bd=30;PLACES.forEach(p=>{const d=Math.hypot(p[1]-wx,p[2]-wz);if(d<bd){bd=d;best=p}});if(best){setGps(best[0]);bigMap(c)}};return}
if(name==='places'){phHead(pg,T2('Places','الأماكن'));const n=PLACES.filter(p=>T.disc[p[0]]).length;pg.appendChild(el('small',null,T2('Discovered ','اكتشفت ')+n+' / '+PLACES.length));PLACES.forEach(p=>{const li=el('div','twLi');li.append(el('span',null,p[5]),el('b',null,plName(p)+(T.disc[p[0]]?' ✓':'')));const b=el('button',null,'GPS');b.onclick=()=>{setGps(p[0]);phone(false)};li.appendChild(b);pg.appendChild(li)});return}
if(name==='wallet'){phHead(pg,T2('Wallet','المحفظة'));const bk=bankOf(u),cd=el('div','twCard'+(bankId(u)==='jamel'?' jm':''));cd.append(el('div',null,bk.en+' · '+bk.ar),el('big',null,(u.vip?'∞':fmtN(Math.floor(u.wallet)))+' د'),el('div',null,'•••• '+cardNo(u).slice(-4)+'   '+u.name));pg.appendChild(cd);
[['⭐',T2('Level','المستوى'),u.lvl+(u.lvl<LVMAX?' · '+u.xp+'/'+lvNeed(u.lvl)+' XP':' MAX')],['🍞',T2('Food','الشبع'),Math.round(T.hun)+'%'],['🔵',T2('Gas in bekam','غاز بالبكم'),T.gas+'/3'],['🐪',T2('Race wins','فوز بالسباقات'),T.rb.wins+' / '+T.rb.races]].forEach(([i,a,b])=>{const li=el('div','twLi');li.append(el('span',null,i),el('b',null,a),el('span',null,String(b)));pg.appendChild(li)});pg.appendChild(el('small',null,T2('Same dinars as Camel Run. Send money with ','نفس دنانير جمل الأردن. ابعث مصاري بـ')+bk.app+'.'));return}
if(name==='bekam'){phHead(pg,T2('My bekam','البكم تبعي'));const li=el('div','twLi');li.append(el('span',null,'🎨'),el('b',null,T2('Colour: ','اللون: ')+(AR()?BKC[T.bk][2]:BKC[T.bk][1])));pg.appendChild(li);const l2=el('div','twLi');l2.append(el('span',null,'🐪'),el('b',null,T2('Your camel rides in the back','جملك راكب ورا')));pg.appendChild(l2);
const b=el('button','twPBtn','🛻 '+T2('Bring my bekam here','جيب البكم لعندي'));b.onclick=()=>{if(ST.mode!=='walk'){toast(T2('Go outside first','اطلع برا أول'));return}let ok=false;for(let a=0;a<8&&!ok;a++){const ang=P.h+PI/2+a*PI/4,x=P.x+Math.sin(ang)*4,z=P.z+Math.cos(ang)*4;const t={x,z,hit:0};collide(t,1.6);if(!t.hit){CAR.x=x;CAR.z=z;ok=true}}if(!ok){CAR.x=P.x+3;CAR.z=P.z}CAR.h=P.h;CAR.v=0;CAR.y=groundY(CAR.x,CAR.z);placeCar();phone(false);toast('🛻 '+T2('Your bekam is here!','البكم وصل!'));horn()};pg.appendChild(b);
const g2=el('button','twPBtn g','🔧 '+T2('GPS to the garage (paint)','GPS للكراج (دهان)'));g2.onclick=()=>{setGps('garage');phone(false)};pg.appendChild(g2);return}
if(name==='races'){phHead(pg,T2('Camel races','سباقات الهجن'));[['🏁',T2('Races','السباقات'),T.rb.races],['🏆',T2('Wins','الفوز'),T.rb.wins],['⏱️',T2('Best time','أحسن وقت'),T.rb.best?(T.rb.best/1000).toFixed(1)+'s':'-']].forEach(([i,a,b])=>{const li=el('div','twLi');li.append(el('span',null,i),el('b',null,a),el('span',null,String(b)));pg.appendChild(li)});
pg.appendChild(el('small',null,T2('Entry 50 د. Prizes: 1st 250 د, 2nd 120 د, 3rd 60 د. Online players at the track race together.','الاشتراك ٥٠ د. الجوائز: الأول ٢٥٠ د، الثاني ١٢٠ د، الثالث ٦٠ د. اللاعبين الأونلاين بالمضمار بتسابقوا مع بعض.')));const b=el('button','twPBtn','📍 '+T2('GPS to the race track','GPS للمضمار'));b.onclick=()=>{setGps('track');phone(false)};pg.appendChild(b);return}
if(name==='online'){phHead(pg,T2('Players in the city','اللاعبين بالمدينة'));if(!ONLINE||!PRES){pg.appendChild(el('small',null,T2('Online works on the game website (your bio link).','الأونلاين بشتغل على موقع اللعبة (الرابط بالبايو).')));return}const list=Object.entries(PRES.data||{}).filter(([k,o])=>o&&srvNow()-o.t<15000);pg.appendChild(el('small',null,list.length+' '+T2('online now','أونلاين هلأ')));list.forEach(([k,o])=>{const li=el('div','twLi');li.append(el('span',null,o.m==='c'?'🛻':o.m==='r'?'🐪':o.m==='s'?'🛍️':'🚶'),el('b',null,(o.w?'♛ ':'')+o.n+(k===PRES.me?T2(' (you)',' (انت)'):'')),el('span',null,'Lv'+(o.l||1)));pg.appendChild(li)});return}
if(name==='set'){phHead(pg,T2('Settings','الإعدادات'));pg.appendChild(el('b',null,T2('Graphics','الجرافيكس')));const r=el('div');r.style.cssText='display:flex;gap:6px';[['low',T2('Fast','سريع')],['auto',T2('Normal','عادي')],['high',T2('Sharp','حاد')]].forEach(([q,nm])=>{const b=el('button','twPBtn'+(ST.q===q?'':' g'),nm);b.style.flex=1;b.onclick=()=>{ST.q=q;LS.set('tw_q',q);resize();phPage('set')};r.appendChild(b)});pg.appendChild(r);
const sb=el('button','twPBtn g',(S.sound?'🔊 ':'🔇 ')+T2('Sound','الصوت'));sb.onclick=()=>{S.sound=!S.sound;LS.set('jcr_snd',S.sound);if(!S.sound)engine(false);phPage('set')};pg.appendChild(sb);
pg.appendChild(el('small',null,T2('Phone: left side moves, right side looks around. Keyboard: WASD, Shift, Space, E.','بالجوال: اليسار للمشي، اليمين للتلفّت. بالكيبورد: WASD و Shift و Space و E.')));return}
if(name==='exit'){phHead(pg,T2('Exit city','اطلع من المدينة'));pg.appendChild(el('p',null,T2('Go back to Camel Run? Your dinars, level and stuff are saved.','ترجع لجمل الأردن؟ دنانيرك ومستواك وأغراضك محفوظين.')));const b=el('button','twPBtn red','🚪 '+T2('Back to Camel Run','ارجع لجمل الأردن'));b.onclick=()=>DT.stop();pg.appendChild(b)}}
function bigMap(c){const g=c.getContext('2d');g.clearRect(0,0,480,400);g.drawImage(MAPC,0,0,960,800,0,0,480,400);const X=x=>(x-MX0),Y=z=>(MZ0-z);g.font='16px sans-serif';g.textAlign='center';g.textBaseline='middle';const T=tw();PLACES.forEach(p=>{g.globalAlpha=T.disc[p[0]]?1:.6;g.fillText(p[5],X(p[1]),Y(p[2]))});g.globalAlpha=1;
if(ST.gps){const p=PL(ST.gps);g.strokeStyle='#c8102e';g.lineWidth=3;g.beginPath();g.arc(X(p[1]),Y(p[2]),11,0,TAU);g.stroke()}Object.values(AV).forEach(a=>{g.fillStyle='#3fa9f5';g.beginPath();g.arc(X(a.x),Y(a.z),4,0,TAU);g.fill()});const me=P2();g.fillStyle='#c8102e';g.beginPath();g.arc(X(me.x),Y(me.z),6,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}

/* ---------- main loop ---------- */
function walk(dt,inside){const a=keyAxes(),T=tw(),mag=Math.min(1,Math.hypot(a.x,a.y)),starving=T.hun<=0;let tsp=0;
if(mag>.08){const fy=inside?0:ST.yaw,fx=Math.sin(fy),fz=Math.cos(fy),rx=-Math.cos(fy),rz=Math.sin(fy);let mx=fx*(-a.y)+rx*a.x,mz=fz*(-a.y)+rz*a.x;const l=Math.hypot(mx,mz)||1;mx/=l;mz/=l;const run=!inside&&(P.run||K.ShiftLeft||K.ShiftRight||mag>.96)&&!starving;tsp=(run?7.4:inside?3.2:4.3)*Math.min(1,mag*1.15)*(starving?.55:1);P.h=angLerp(P.h,Math.atan2(mx,mz),1-Math.exp(-dt*12));P.dx=mx;P.dz=mz}
P.sp=lerp(P.sp,tsp,1-Math.exp(-dt*10));if(P.sp>.01){P.x+=(P.dx||0)*P.sp*dt;P.z+=(P.dz||0)*P.sp*dt}
let gy=0;if(inside){const I=ST.inside,b=I.bounds;P.x=cl(P.x,b.x0,b.x1);if(!(Math.abs(P.x)<1.5))P.z=Math.max(P.z,b.z0);P.z=Math.min(P.z,b.z1);I.cols.forEach(c=>{const cx=cl(P.x,c.x0,c.x1),cz=cl(P.z,c.z0,c.z1),dx=P.x-cx,dz=P.z-cz,d=Math.hypot(dx,dz);if(d<.35){if(d>1e-4){P.x=cx+dx/d*.35;P.z=cz+dz/d*.35}else P.z=c.z0-.36}})}
else{collide(P,.35);const dcx=P.x-CAR.x,dcz=P.z-CAR.z,dd=Math.hypot(dcx,dcz);if(dd<1.7&&dd>.01){P.x=CAR.x+dcx/dd*1.7;P.z=CAR.z+dcz/dd*1.7}gy=groundY(P.x,P.z)}
if(P.air){P.vy-=22*dt;P.y+=P.vy*dt;if(P.y<=gy){P.y=gy;P.air=false;P.vy=0}}else{P.y+=(gy-P.y)*Math.min(1,dt*14);if(gy<P.y-.6){P.air=true;P.vy=0}}
player.g.position.set(P.x,P.y,P.z);player.g.rotation.y=P.h;player.anim(P.air?0:P.sp,dt,P.air?'air':null);if(!inside)P.shadow.position.set(P.x,gy+.03,P.z)}
function drive(dt){const a=keyAxes(),thr=-a.y,st=a.x;let v=CAR.v;
if(thr>.1)v+=v<0?16*thr*dt:8.5*thr*dt*(1-Math.max(0,v)/26);else if(thr<-.1){v-=v>.5?18*(-thr)*dt:5*(-thr)*dt;v=Math.max(-7,v)}else v-=Math.sign(v)*Math.min(Math.abs(v),3.2*dt);
if(groundY(CAR.x,CAR.z)>.4)v*=1-dt*.4;CAR.h-=st*dt*1.85*cl(v/6,-1,1);CAR.x+=Math.sin(CAR.h)*v*dt;CAR.z+=Math.cos(CAR.h)*v*dt;
const fx=Math.sin(CAR.h),fz=Math.cos(CAR.h);let hit=false;[1.7,0,-1.7].forEach(o=>{const p={x:CAR.x+fx*o,z:CAR.z+fz*o,hit:0};collide(p,1.05);if(p.hit){CAR.x+=p.x-(CAR.x+fx*o);CAR.z+=p.z-(CAR.z+fz*o);hit=true}});
NPC.cars.forEach(c=>{const dx=CAR.x-c.x,dz=CAR.z-c.z,d=Math.hypot(dx,dz);if(d<3.2&&d>.01){CAR.x=c.x+dx/d*3.2;CAR.z=c.z+dz/d*3.2;hit=true}});
if(hit){if(Math.abs(v)>5)tone(90,.22,'square',.08);v*=-.25}CAR.v=v;
const yf=groundY(CAR.x+fx*1.8,CAR.z+fz*1.8),yb=groundY(CAR.x-fx*1.8,CAR.z-fz*1.8);CAR.y=lerp(CAR.y,(yf+yb)/2,Math.min(1,dt*10));
car.g.position.set(CAR.x,CAR.y,CAR.z);car.g.rotation.set(Math.atan2(yb-yf,3.6),CAR.h,0,'YXZ');car.wheels.forEach((w,i)=>{w.rotation.order='YXZ';w.rotation.x+=v*dt/.43;if(i<2)w.rotation.y=st*.42});
if(ENG){const f=46+Math.abs(v)*5.5;ENG.o.frequency.value=f;ENG.o2.frequency.value=f*.5}
const T=tw();T.km+=Math.abs(v)*dt/1000;ST.kmXp=(ST.kmXp||0)+Math.abs(v)*dt;if(ST.kmXp>300){ST.kmXp=0;addXP(3);hud()}
$t('#twSpd').innerHTML=Math.round(Math.abs(v)*3.6)+' <small>km/h</small>';P.x=CAR.x;P.z=CAR.z}
function camUpdate(dt){if(ST.mode==='shop'){cam.position.set(P.x*.3,3.5,-4.45);cam.lookAt(P.x*.55,1.05,Math.max(P.z+2.4,.8));return}
let tx,ty,tz,dist;if(ST.mode==='drive'){tx=CAR.x;ty=CAR.y+1.9;tz=CAR.z;dist=9.5;if(performance.now()-ST.dragT>1400&&Math.abs(CAR.v)>1.5)ST.yaw=angLerp(ST.yaw,CAR.h,1-Math.exp(-dt*2.4))}
else if(ST.mode==='race'&&RACE.me){const p=RACE.me.pos;tx=p.x;ty=2.7;tz=p.z;dist=7.5;if(RACE.st==='run'||RACE.st==='done'||performance.now()-ST.dragT>1200)ST.yaw=angLerp(ST.yaw,p.h,1-Math.exp(-dt*4))}else{tx=P.x;ty=P.y+1.6;tz=P.z;dist=5.4}
const pc=Math.cos(ST.pitch),ps=Math.sin(ST.pitch),sy=Math.sin(ST.yaw),cy=Math.cos(ST.yaw);let d=dist;for(let k=1.2;k<=dist;k+=.4){if(blocked(tx-sy*pc*k,tz-cy*pc*k,ty+ps*k)){d=Math.max(1.1,k-.5);break}}
ST.camD=d<ST.camD?d:lerp(ST.camD,d,1-Math.exp(-dt*3));const cx=tx-sy*pc*ST.camD,cz=tz-cy*pc*ST.camD;let cyy=ty+ps*ST.camD;const gy=groundY(cx,cz)+.4;if(cyy<gy)cyy=gy;cam.position.set(cx,cyy,cz);cam.lookAt(tx,ty,tz)}
function hunger(dt){const T=tw();if(!T)return;let r=ST.mode==='drive'?.045:ST.mode==='race'?.1:ST.mode==='shop'?.03:P.sp>5?.16:P.sp>.5?.095:.05;if(Date.now()<T.warm)r*=.5;const b=T.hun;T.hun=Math.max(0,T.hun-r*dt);
if(b>30&&T.hun<=30)toast('🍞 '+T2("You're getting hungry. Find food!",'بلّشت تجوع. دوّر على أكل!'));if(b>10&&T.hun<=10)toast('⚠️ '+T2('Very hungry! Eat falafel, knafeh or mansaf','جوعان كثير! كُل فلافل أو كنافة أو منسف'));if(b>0&&T.hun<=0)toast('😵 '+T2('Starving! You walk slowly until you eat','ميت من الجوع! رح تمشي بطيء لحد ما تاكل'))}
let acc=0,hudT=0,discT=0;
function update(dt){const now=performance.now();if(ST.mode==='walk')walk(dt);else if(ST.mode==='drive')drive(dt);else if(ST.mode==='shop'){walk(dt,true);const I=ST.inside;if(I){if(P.z<-4.3&&Math.abs(P.x)<1.5&&(P.dz||0)<0&&P.sp>.5){leaveShop()}else if(I.type!=='home'){const c=I.counter,d=Math.hypot(P.x-c.x,P.z-c.z);if(d<1.9&&!ST.panel&&!ST.panelDismiss)openPanel(I.type);if(d>2.8){if(ST.panel)closePanel();ST.panelDismiss=false}}}}else if(ST.mode==='race')raceUpdate(dt);
if(ST.mode!=='shop'&&ST.mode!=='leaving')npcTick(dt);if(ST.mode==='entering'&&player)player.anim(0,dt);avTick(dt);presTick(now);hunger(dt);
if((discT-=dt)<=0){discT=.4;if(ST.mode==='walk'||ST.mode==='drive'){const m=P2(),T=tw();PLACES.forEach(p=>{if(T.disc[p[0]])return;const r=p[0]==='track'?24:p[0]==='dunes'?34:p[0]==='clock'?14:9;if(Math.hypot(m.x-p[1],m.z-p[2])<r)discover(p[0])});if(ST.gps){const p=PL(ST.gps);if(Math.hypot(m.x-p[1],m.z-p[2])<7){toast('📍 '+T2('You arrived: ','وصلت: ')+plName(p));setGps(null)}}}}
showAct(ST.mode==='race'||ST.mode==='leaving'||ST.mode==='entering'?null:near());camUpdate(dt);if(ST.beam)ST.beam.material.opacity=.2+.1*Math.sin(now/300);
if((hudT-=dt)<=0){hudT=.25;hud();$t('#twClock').textContent=new Date().toTimeString().slice(0,5)}drawMini();
if((ST.saveT-=dt)<=0){ST.saveT=12;saveUsers()}}
let RAWDT=0;
function frame(now){if(!DT.on)return;raf=requestAnimationFrame(frame);let dt=(now-last)/1000;last=now;if(!(dt>0))dt=0;RAWDT=Math.min(.25,dt);if(dt>.05)dt=.05;try{update(dt)}catch(e){console.error(e)}R.render(ST.mode==='shop'&&ST.inside?ST.inside.sc:scene,cam)}

/* ---------- start / stop ---------- */
DT.start=function(){const u=curU();if(!u)return;if(!R){html();bindInput();ST.q=LS.get('tw_q','auto');init3()}tw(u);lvOf(u);
ROOT.classList.remove('hide');DT.on=true;G.mode='town';try{show('');playUI(false)}catch(e){}
if(!ST.started){ST.started=1;P.x=-92;P.z=76;P.h=PI;CAR.x=-85;CAR.z=73;CAR.h=PI;ST.yaw=PI}
ST.mode='walk';ST.inside=null;P.y=groundY(P.x,P.z);LKEY='';rebuild();player.g.visible=true;P.shadow.visible=true;placeCar();hud();resize();$t('#twJoyHint').textContent=T2('Move','امشي');$t('#twJoyHint').style.display=ST.hint?'grid':'none';
$t('#twRun').classList.toggle('on',P.run);$t('#twHorn').style.display='none';$t('#twJump').style.display='';$t('#twRun').style.display='';$t('#twSpd').classList.add('hide');
toast('🏙️ '+T2('Welcome to Sahra City, ','أهلين بمدينة الصحرا يا ')+u.name+'!');if(!tw(u).disc.home)setTimeout(()=>toast('📱 '+T2('Open your phone for the map, GPS and your wallet','افتح الجوال للخريطة والـGPS والمحفظة')),1500);
presStart();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)};
DT.stop=function(){if(!DT.on)return;if(RACE.st!=='idle')raceEnd();if(ST.mode==='drive')exitCar();if(ST.mode==='shop'&&ST.inside){ST.inside.sc.remove(player.g);scene.add(player.g);P.x=ST.outPos.x;P.z=ST.outPos.z;ST.inside=null;closePanel()}ST.mode='walk';
DT.on=false;cancelAnimationFrame(raf);engine(false);presStop();phone(false);saveUsers();ROOT.classList.add('hide');G.mode='attract';G.attractT=0;try{goMenu()}catch(e){}};
window.__DT={ST,P,CAR,RACE,NPC,AV,DOORS,PLACES,ITEMS,tp:(x,z,h)=>{P.x=x;P.z=z;if(h!=null){P.h=h;ST.yaw=h}P.y=groundY(x,z)},car:(x,z,h)=>{CAR.x=x;CAR.z=z;CAR.h=h||0;placeCar()},act,near:()=>near(),enterShop,leaveShop,raceJoin,raceTap,phone,phPage,buyItem,openPanel,setGps,discover,
info:()=>({calls:R.info.render.calls,tris:R.info.render.triangles,geos:R.info.memory.geometries}),keys:K,joy:J};
})();
