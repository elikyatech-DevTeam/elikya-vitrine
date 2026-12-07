'use strict';
/* ELIKYA CARTE — app.js (JavaScript vanilla, aucune bibliothèque) */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY_P='elikya_carte_projects', KEY_C='elikya_carte_current';

/* ---------- Données ---------- */
const FONTS={sans:'"Segoe UI",Roboto,Arial,sans-serif',serif:'Georgia,"Times New Roman",serif',elegant:'"Palatino Linotype",Palatino,serif',round:'"Trebuchet MS","Segoe UI",sans-serif',mono:'"Courier New",monospace'};
const LABELS={name:'Nom et prénom',role:'Fonction / profession',org:'Entreprise / établissement',phone:'Téléphone',email:'E-mail',addr:'Adresse',web:'Site web',id:'Numéro de membre / identifiant fictif',issued:"Date d'émission",expires:"Date d'expiration"};
const T3=(l,f,x={})=>Object.assign({l,w:1011,h:638,f},x);
const TYPES={
 visite:{l:'Carte de visite professionnelle',w:1050,h:600,f:['name','role','org','phone','email','addr','web']},
 identite:T3("Carte d'identité fictive (maquette)",['name','role','org','id','issued','expires','addr'],{fake:'SPÉCIMEN — MAQUETTE FICTIVE'}),
 etudiant:T3("Carte d'étudiant",['name','role','org','id','issued','expires','email']),
 membre:T3('Carte de membre',['name','role','org','id','issued','expires','phone']),
 fidelite:T3('Carte de fidélité',['name','org','id','expires','web']),
 pro:T3('Carte professionnelle',['name','role','org','id','phone','email','expires']),
 banque:T3('Carte bancaire fictive (maquette)',['name','org','expires'],{fake:'MAQUETTE FICTIVE — NON UTILISABLE',bank:true}),
 perso:T3('Carte personnalisée',['name','role','org','phone','email','addr','web','id','issued','expires'])
};
const TPLS=[
 {n:'Minimaliste',c1:'#ffffff',c2:'#f1f1f4',tc:'#16161d',ac:'#6D28D9',font:'sans',lay:'left',al:'left',pat:'none'},
 {n:'Professionnel',c1:'#12233f',c2:'#1d3a66',tc:'#ffffff',ac:'#7dd3fc',font:'sans',lay:'band',al:'left',pat:'lines'},
 {n:'Élégant',c1:'#f6f0e6',c2:'#e9dcc5',tc:'#3a2a1a',ac:'#9a6b2f',font:'elegant',lay:'center',al:'center',pat:'none'},
 {n:'Moderne',c1:'#0ea5a4',c2:'#0b6e8a',tc:'#ffffff',ac:'#fde68a',font:'sans',lay:'split',al:'left',pat:'dots'},
 {n:'Technologique',c1:'#04120c',c2:'#06251a',tc:'#d1fae5',ac:'#34d399',font:'mono',lay:'left',al:'left',pat:'grid'},
 {n:'Luxe noir et or',c1:'#000000',c2:'#1a1608',tc:'#f3e3b0',ac:'#d4af37',font:'serif',lay:'center',al:'center',pat:'lines'},
 {n:'Violet ELIKYA',c1:'#09090F',c2:'#1b1033',tc:'#ffffff',ac:'#8B5CF6',font:'sans',lay:'left',al:'left',pat:'circles'},
 {n:'Dégradé',c1:'#f43f5e',c2:'#8b5cf6',tc:'#ffffff',ac:'#ffffff',font:'round',lay:'split',al:'left',pat:'none'},
 {n:'Corporate',c1:'#ffffff',c2:'#eef2f7',tc:'#1e293b',ac:'#1d4ed8',font:'sans',lay:'band',al:'left',pat:'none'},
 {n:'Étudiant',c1:'#fef3c7',c2:'#fde68a',tc:'#1f2937',ac:'#ea580c',font:'round',lay:'band',al:'left',pat:'dots'},
 {n:'Membre',c1:'#1e1b4b',c2:'#312e81',tc:'#ffffff',ac:'#fbbf24',font:'sans',lay:'left',al:'left',pat:'circles'},
 {n:'Créatif',c1:'#a3e635',c2:'#22d3ee',tc:'#111827',ac:'#ec4899',font:'round',lay:'center',al:'center',pat:'circles'}
];

/* ---------- État ---------- */
function applyTpl(S,i){const t=TPLS[i];S.tpl=i;['c1','c2','tc','ac','font','lay','pat'].forEach(k=>S[k]=t[k]);S.align=t.al;S.btc=t.tc;S.bc1=t.c1;S.bc2=t.c2;S.bpat=t.pat;}
function defState(){
 const S={type:'visite',tpl:6,f:{name:'Amani Kabila',role:'Responsable commercial',org:'ELIKYA',phone:'+243 000 000 000',email:'contact@exemple.com',addr:'Kinshasa, RD Congo',web:'https://exemple.com',id:'MB-0001',issued:'',expires:'',custom:'La technologie au service de vos ambitions.',back:'Merci de votre confiance.'},
  scale:1,ox:0,oy:0,radius:36,border:0,bo:false,qr:false,qrText:'',photo:null,logo:null,pid:null,pname:''};
 applyTpl(S,6);return S;
}
let S=defState();
function loadCurrent(){try{const r=localStorage.getItem(KEY_C);if(r){const o=JSON.parse(r);if(o&&TYPES[o.type]){S=Object.assign(defState(),o);S.f=Object.assign(defState().f,o.f);}}}catch(e){}}

/* ---------- Utilitaires ---------- */
let tt;function msg(t,err){const e=$('#toast');e.textContent=t;e.className='show'+(err?' err':'');clearTimeout(tt);tt=setTimeout(()=>e.className='',3500);}
const fd=s=>s?s.split('-').reverse().join('/'):'';
const slug=()=>(S.f.name||'carte').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'carte';
const imgCache=new Map();
function loadImg(src){if(!src)return Promise.resolve(null);if(!imgCache.has(src))imgCache.set(src,new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;}));return imgCache.get(src);}
const loadImgs=async s=>({p:await loadImg(s.photo),l:await loadImg(s.logo)});

/* ---------- Dessin de la carte (canvas) ---------- */
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
function txt(c,t,x,y,size,color,s,o={}){
 if(!t)return y;
 c.font=`${o.w||400} ${size*s.scale}px ${FONTS[s.font]}`;c.fillStyle=color;c.textAlign=o.al||s.align;c.textBaseline='top';c.globalAlpha=o.a==null?1:o.a;
 c.fillText(t,x,y,o.mw);c.globalAlpha=1;return y+size*s.scale*1.35;}
function wrapT(c,t,x,y,mw,s,size,a){
 if(!t)return y;c.font=`400 ${size*s.scale}px ${FONTS[s.font]}`;
 for(const para of t.split('\n')){let line='';
  for(const w of para.split(' ')){const test=line?line+' '+w:w;if(c.measureText(test).width>mw&&line){y=txt(c,line,x,y,size,s.tc,s,{a});line=w;}else line=test;}
  y=txt(c,line,x,y,size,s.tc,s,{a});}
 return y;}
function fitImg(c,img,x,y,w,h){const k=Math.min(w/img.width,h/img.height),dw=img.width*k,dh=img.height*k;c.drawImage(img,x+(w-dw)/2,y+(h-dh)/2,dw,dh);}
function photo(c,img,cx,cy,r,col){c.save();c.beginPath();c.arc(cx,cy,r,0,7);c.clip();const k=Math.max(2*r/img.width,2*r/img.height);c.drawImage(img,cx-img.width*k/2,cy-img.height*k/2,img.width*k,img.height*k);c.restore();c.lineWidth=6;c.strokeStyle=col;c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();}
function pattern(c,p,W,H,col){c.save();c.strokeStyle=c.fillStyle=col;c.globalAlpha=.14;
 if(p==='dots')for(let x=22;x<W;x+=44)for(let y=22;y<H;y+=44){c.beginPath();c.arc(x,y,4,0,7);c.fill();}
 else if(p==='lines'){c.lineWidth=3;for(let x=-H;x<W;x+=40){c.beginPath();c.moveTo(x,H);c.lineTo(x+H,0);c.stroke();}}
 else if(p==='grid'){c.lineWidth=1.5;for(let x=0;x<W;x+=48){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();}for(let y=0;y<H;y+=48){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}}
 else if(p==='circles'){c.lineWidth=3;[[W,0,300],[W,0,220],[W,0,140],[0,H,200],[0,H,120]].forEach(([x,y,r])=>{c.beginPath();c.arc(x,y,r,0,7);c.stroke();});}
 c.restore();}
/* Motif décoratif de type QR (NON scannable) : généré à partir d'un texte */
function qr(c,x,y,s,seed){const n=25,m=s/(n+2);c.fillStyle='#fff';rr(c,x,y,s,s,12);c.fill();c.fillStyle='#09090F';
 let h=0;for(const ch of seed||'elikya')h=(h*31+ch.charCodeAt(0))>>>0;const r=()=>(h=(h*1664525+1013904223)>>>0)/4294967296;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const f=(i<8&&j<8)||(i>16&&j<8)||(i<8&&j>16);if(!f&&r()>.52)c.fillRect(x+m*(i+1),y+m*(j+1),m,m);}
 [[0,0],[18,0],[0,18]].forEach(([i,j])=>{for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a==0||a==6||b==0||b==6||(a>1&&a<5&&b>1&&b<5))c.fillRect(x+m*(i+b+1),y+m*(j+a+1),m,m);});}

function front(c,s,W,H,im){
 const F=s.f,T=TYPES[s.type];
 if(T.bank){
  if(im.l)fitImg(c,im.l,W-250,36,190,90);
  txt(c,F.org,60,50,34,s.ac,s,{al:'left',w:700,mw:W-340});
  c.fillStyle='#d4af37';rr(c,60,H*.28,100,76,12);c.fill();
  txt(c,'•••• •••• •••• 0000',60,H*.5,58,s.tc,s,{al:'left',w:600,mw:W-120});
  txt(c,F.name,60,H-150,36,s.tc,s,{al:'left',w:600,mw:W-340});
  if(F.expires)txt(c,'EXP '+fd(F.expires),W-60,H-150,30,s.tc,s,{al:'right'});
  return;}
 const L=s.lay;let pr=H*.2,tx0=60,tx1=W-60,y0=H*.27;
 if(L==='band'){c.fillStyle=s.ac;c.globalAlpha=.9;c.fillRect(0,0,W,H*.3);c.globalAlpha=1;y0=H*.4;}
 if(L==='split'){c.fillStyle=s.ac;c.globalAlpha=.9;c.beginPath();c.moveTo(W*.68,0);c.lineTo(W,0);c.lineTo(W,H);c.lineTo(W*.52,H);c.closePath();c.fill();c.globalAlpha=1;tx1=W*.55;}
 if(L==='center')y0=im.p?H*.44:H*.3;
 if(im.p){
  if(L==='left'){photo(c,im.p,60+pr,H/2,pr,s.ac);tx0=60+pr*2+40;}
  else if(L==='center'){pr=H*.14;photo(c,im.p,W/2,H*.22,pr,s.ac);}
  else if(L==='band'){pr=H*.17;photo(c,im.p,W-60-pr,H*.3,pr,s.tc);}
  else{pr=H*.17;photo(c,im.p,W*.84,H*.35,pr,s.tc);}}
 if(im.l){if(L==='left')fitImg(c,im.l,W-220,36,160,90);else if(L==='center')fitImg(c,im.l,40,30,150,80);else if(L==='band')fitImg(c,im.l,50,18,170,H*.3-36);else fitImg(c,im.l,W*.7,H-130,200,100);}
 const mw=tx1-tx0,ax=(s.align==='center'?(tx0+tx1)/2:s.align==='right'?tx1:tx0)+s.ox;
 let y=y0+s.oy;
 y=txt(c,F.name,ax,y,56,s.tc,s,{w:700,mw});
 y=txt(c,F.role,ax,y,30,s.ac,s,{w:600,mw});
 y=txt(c,F.org,ax,y+6,28,s.tc,s,{a:.85,mw});
 txt(c,F.custom,ax,y+12,22,s.tc,s,{a:.7,mw});
 const meta=[];if(T.f.includes('id')&&F.id)meta.push('N° '+F.id);
 if(F.issued)meta.push('Émis le '+fd(F.issued));if(F.expires&&T.f.includes('expires'))meta.push('Expire le '+fd(F.expires));
 if(meta.length)txt(c,meta.join('   '),ax,H-90+s.oy*0,24,s.tc,s,{a:.8,mw,w:600});
}
function back(c,s,W,H,im){
 const F=s.f,T=TYPES[s.type],layout=Object.assign({},s,{align:'left',ox:0,oy:0}),mw=W-120;
 if(T.bank){c.fillStyle='#000';c.fillRect(0,H*.1,W,H*.2);c.fillStyle='#fff';c.fillRect(60,H*.4,W*.6,70);txt(c,'SPÉCIMEN',80,H*.4+20,30,'#999',layout,{al:'left',w:700});wrapT(c,F.back,60,H*.64,W*.8,layout,22,.85);return;}
 if(im.l)fitImg(c,im.l,W-220,30,160,80);
 const x=60,lim=s.qr?W-340:mw;let y=im.l?132:80;
 y=txt(c,F.org,x,y,40,s.ac,layout,{al:'left',w:700,mw:lim});
 [['phone','Tél.'],['email','E-mail'],['web','Web'],['addr','Adresse']].filter(r=>T.f.includes(r[0])&&F[r[0]]).forEach(([k,l])=>{y=txt(c,l+' : '+F[k],x,y+4,28,s.tc,layout,{al:'left',mw:lim});});
 wrapT(c,F.back,x,y+16,lim,layout,22,.75);
 if(s.qr)qr(c,W-230,H-230,170,s.qrText||F.web||F.email);
}
function drawCard(cv,s,side,im){
 const T=TYPES[s.type],W=cv.width=T.w,H=cv.height=T.h,c=cv.getContext('2d'),isB=side==='back',own=isB&&s.bo;
 const sx=own?Object.assign({},s,{tc:s.btc}):s;
 c.save();rr(c,0,0,W,H,s.radius);c.clip();
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,own?s.bc1:s.c1);g.addColorStop(1,own?s.bc2:s.c2);c.fillStyle=g;c.fillRect(0,0,W,H);
 pattern(c,own?s.bpat:s.pat,W,H,s.ac);
 (isB?back:front)(c,sx,W,H,im);
 if(T.fake){c.save();c.translate(W/2,H/2);c.rotate(-.35);c.font='700 52px '+FONTS.sans;c.textAlign='center';c.fillStyle=sx.tc;c.globalAlpha=.13;c.fillText(T.fake,0,0);c.restore();}
 c.restore();
 if(s.border>0){c.lineWidth=s.border*2;c.strokeStyle=s.ac;rr(c,s.border,s.border,W-s.border*2,H-s.border*2,Math.max(0,s.radius-s.border));c.stroke();}
}

/* ---------- Rafraîchissement & sauvegarde courante ---------- */
let tok=0,warnedStore=false;
async function refresh(){
 const t=++tok,im=await loadImgs(S);if(t!==tok)return;
 const T=TYPES[S.type];$('#card').style.aspectRatio=T.w+' / '+T.h;
 drawCard($('#cvF'),S,'front',im);drawCard($('#cvB'),S,'back',im);
 validate();
 try{localStorage.setItem(KEY_C,JSON.stringify(S));}catch(e){if(!warnedStore){warnedStore=true;msg("Stockage local plein : la dernière modification n'est pas conservée.",1);}}
}
function validate(){const F=S.f,w=[];
 if(F.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(F.email))w.push('E-mail invalide.');
 if(F.phone&&!/^[+\d\s().-]{6,20}$/.test(F.phone))w.push('Téléphone invalide (chiffres, +, espaces).');
 if(F.web&&!/^https?:\/\/\S+\.\S+$/.test(F.web))w.push('Site web : commencez par http:// ou https://.');
 if(F.issued&&F.expires&&F.expires<F.issued)w.push("La date d'expiration précède l'émission.");
 $('#warn').textContent=w.join(' ');}

/* ---------- Formulaire ---------- */
function buildFields(){
 const box=$('#fields');box.textContent='';
 TYPES[S.type].f.forEach(k=>{const l=document.createElement('label'),i=document.createElement('input');
  l.textContent=LABELS[k]+' ';i.type=/issued|expires/.test(k)?'date':'text';i.maxLength=80;i.value=S.f[k]||'';i.dataset.f=k;l.append(i);box.append(l);});
 $('#fakeNote').hidden=!TYPES[S.type].fake;
}
function syncControls(){
 $$('[data-k]').forEach(e=>{const v=S[e.dataset.k];if(e.type==='checkbox')e.checked=!!v;else e.value=v;});
 $$('[data-f]').forEach(e=>{if(!e.closest('#fields'))e.value=S.f[e.dataset.f]||'';});
 $('#tpl').value=S.tpl;$('#pname').value=S.pname||'';
}
function initForm(){
 const ts=$('#type'),tp=$('#tpl');
 Object.entries(TYPES).forEach(([k,v])=>ts.add(new Option(v.l,k)));
 TPLS.forEach((t,i)=>tp.add(new Option(t.n,i)));
 $('#form').addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset.f){S.f[t.dataset.f]=t.value;}
  else if(t.dataset.k){const k=t.dataset.k;S[k]=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;if(k==='type'){buildFields();}}
  else if(t.id==='tpl'){applyTpl(S,+t.value);syncControls();}
  else if(t.id==='pname'){S.pname=t.value;return;}
  else return;
  refresh();
 });
 $('#photoIn').onchange=e=>loadFile(e.target.files[0],'photo');
 $('#logoIn').onchange=e=>loadFile(e.target.files[0],'logo');
 $('#rmPhoto').onclick=()=>{S.photo=null;$('#photoIn').value='';refresh();};
 $('#rmLogo').onclick=()=>{S.logo=null;$('#logoIn').value='';refresh();};
}
function loadFile(file,kind){
 if(!file)return;
 if(!/^image\/(png|jpeg|webp)$/.test(file.type))return msg('Format refusé : utilisez PNG, JPG ou WebP.',1);
 if(file.size>2*1024*1024)return msg('Fichier trop lourd (2 Mo maximum).',1);
 const r=new FileReader();r.onerror=()=>msg('Lecture du fichier impossible.',1);
 r.onload=()=>{const i=new Image();i.onerror=()=>msg('Image illisible ou corrompue.',1);
  i.onload=()=>{const m=kind==='photo'?500:400,k=Math.min(1,m/Math.max(i.width,i.height)),cv=document.createElement('canvas');
   cv.width=Math.max(1,Math.round(i.width*k));cv.height=Math.max(1,Math.round(i.height*k));cv.getContext('2d').drawImage(i,0,0,cv.width,cv.height);
   S[kind]=cv.toDataURL(kind==='photo'?'image/jpeg':'image/png',.85);refresh();};
  i.src=r.result;};
 r.readAsDataURL(file);
}

/* ---------- Projets (localStorage) ---------- */
function getProjects(){try{const a=JSON.parse(localStorage.getItem(KEY_P)||'[]');return Array.isArray(a)?a:[];}catch(e){return[];}}
function saveProject(){
 const list=getProjects(),name=($('#pname').value.trim()||S.f.name||'Sans titre').slice(0,40);
 S.pname=name;if(!S.pid)S.pid='p'+Date.now();
 const rec={id:S.pid,name,date:new Date().toISOString(),state:S},i=list.findIndex(p=>p.id===S.pid);
 if(i>=0)list[i]=rec;else list.unshift(rec);
 try{localStorage.setItem(KEY_P,JSON.stringify(list));msg('Projet enregistré.');}
 catch(e){msg("Échec de l'enregistrement : espace de stockage insuffisant. Retirez une image ou supprimez un projet.",1);}
}
function renderMine(){
 const box=$('#mineGrid');box.textContent='';const list=getProjects();
 if(!list.length){const p=document.createElement('p');p.className='muted';p.textContent="Aucune création pour l'instant. Ouvrez l'éditeur et enregistrez un projet.";box.append(p);return;}
 list.forEach(async p=>{
  const d=document.createElement('div'),cv=document.createElement('canvas'),h=document.createElement('h3'),b=document.createElement('div');
  d.className='tile';h.textContent=p.name;b.className='inline';
  const o=document.createElement('button'),x=document.createElement('button');o.className=x.className='btn';o.textContent='Modifier';x.textContent='Supprimer';
  o.onclick=()=>{S=Object.assign(defState(),p.state);S.f=Object.assign(defState().f,p.state.f);buildFields();syncControls();show('editor');};
  x.onclick=()=>{if(!confirm('Supprimer « '+p.name+' » ?'))return;
   try{localStorage.setItem(KEY_P,JSON.stringify(getProjects().filter(q=>q.id!==p.id)));if(S.pid===p.id)S.pid=null;renderMine();msg('Projet supprimé.');}catch(e){msg('Suppression impossible.',1);}};
  b.append(o,x);d.append(cv,h,b);box.append(d);
  const st=Object.assign(defState(),p.state);drawCard(cv,st,'front',await loadImgs(st));
 });
}

/* ---------- Galerie & accueil ---------- */
function thumb(i){const s=defState();applyTpl(s,i);s.photo=s.logo=null;const cv=document.createElement('canvas');drawCard(cv,s,'front',{});return cv;}
function initGallery(){
 TPLS.forEach((t,i)=>{const d=document.createElement('div');d.className='tile click';d.tabIndex=0;const h=document.createElement('h3');h.textContent=t.n;d.append(thumb(i),h);
  const go=()=>{applyTpl(S,i);syncControls();show('editor');};d.onclick=go;d.onkeydown=e=>{if(e.key==='Enter')go();};$('#galGrid').append(d);});
 [6,5,3].forEach(i=>$('#homePrev').append(thumb(i)));
}

/* ---------- Sélection de la face affichée ---------- */
function flip(on){$('#card').classList.toggle('flipped',on);$('#bF').classList.toggle('on',!on);$('#bB').classList.toggle('on',on);}

/* ---------- Exportation ---------- */
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);}
const toPng=id=>new Promise((ok,ko)=>$(id).toBlob(b=>b?ok(b):ko(new Error('toBlob')),'image/png'));
async function exportPng(sides){
 try{await refresh();for(const s of sides)dl(await toPng(s==='F'?'#cvF':'#cvB'),`elikya-carte-${slug()}-${s==='F'?'recto':'verso'}.png`);msg('Téléchargement lancé. Autorisez les téléchargements multiples si nécessaire.');window.ELIKYA_FEEDBACK?.completed('ELIKYA CARTE');}
 catch(e){msg("Échec de l'exportation PNG.",1);}
}
function jpg(cv){const t=document.createElement('canvas');t.width=cv.width;t.height=cv.height;const c=t.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,t.width,t.height);c.drawImage(cv,0,0);
 const b=atob(t.toDataURL('image/jpeg',.95).split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
async function exportPdf(){
 try{await refresh();
  const T=TYPES[S.type],W=T.w,H=T.h,w=(W*.24).toFixed(2),h=(H*.24).toFixed(2),enc=new TextEncoder(),parts=[],offs=[];let len=0;
  const add=x=>{const u=typeof x==='string'?enc.encode(x):x;parts.push(u);len+=u.length;};
  const obj=(n,fn)=>{offs[n]=len;add(n+' 0 obj\n');fn();add('\nendobj\n');};
  add('%PDF-1.4\n');
  obj(1,()=>add('<</Type/Catalog/Pages 2 0 R>>'));
  obj(2,()=>add('<</Type/Pages/Count 2/Kids[3 0 R 6 0 R]>>'));
  ['#cvF','#cvB'].forEach((id,k)=>{const b=3+k*3,jb=jpg($(id)),cs=`q ${w} 0 0 ${h} 0 0 cm /Im0 Do Q`;
   obj(b,()=>add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w} ${h}]/Resources<</XObject<</Im0 ${b+2} 0 R>>>>/Contents ${b+1} 0 R>>`));
   obj(b+1,()=>add(`<</Length ${cs.length}>>\nstream\n${cs}\nendstream`));
   obj(b+2,()=>{add(`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jb.length}>>\nstream\n`);add(jb);add('\nendstream');});});
  const xr=len;add('xref\n0 9\n0000000000 65535 f \n');for(let n=1;n<9;n++)add(String(offs[n]).padStart(10,'0')+' 00000 n \n');
  add(`trailer\n<</Size 9/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`);
    dl(new Blob(parts,{type:'application/pdf'}),`elikya-carte-${slug()}.pdf`);msg('PDF généré (recto puis verso).');window.ELIKYA_FEEDBACK?.completed('ELIKYA CARTE');
 }catch(e){msg("Échec de l'exportation PDF.",1);}
}
async function printCard(){
 try{await refresh();const p=$('#printArea');p.textContent='';const T=TYPES[S.type],imgs=[];
  ['#cvF','#cvB'].forEach(id=>{const i=new Image();i.src=$(id).toDataURL('image/png');i.alt='';i.style.width=(T.w*.24)+'pt';p.append(i);imgs.push(i.decode());});
  await Promise.all(imgs);window.onafterprint=()=>{p.textContent='';};window.print();window.ELIKYA_FEEDBACK?.completed('ELIKYA CARTE');
 }catch(e){msg("Impression impossible.",1);}
}
async function preview(){
 try{await refresh();$('#pF').src=$('#cvF').toDataURL('image/png');$('#pB').src=$('#cvB').toDataURL('image/png');$('#dlg').showModal();}
 catch(e){msg("Aperçu impossible.",1);}
}

/* ---------- Navigation ---------- */
function show(page){
 $$('.page').forEach(p=>p.hidden=p.id!==page);
 $$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.page===page));
 if(page==='mine')renderMine();if(page==='editor')refresh();
 history.replaceState(null,'','#'+page);window.scrollTo(0,0);
}

/* ---------- Démarrage ---------- */
document.addEventListener('DOMContentLoaded',()=>{
 loadCurrent();initForm();initGallery();buildFields();syncControls();
 $$('[data-page]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();show(b.dataset.page);}));
 $('#cta').onclick=()=>{S=defState();buildFields();syncControls();show('editor');};
 $('#card').onclick=()=>flip(!$('#card').classList.contains('flipped'));
 $('#bF').onclick=()=>flip(false);$('#bB').onclick=()=>flip(true);
 $('#save').onclick=saveProject;
 $('#xF').onclick=()=>exportPng(['F']);$('#xB').onclick=()=>exportPng(['B']);$('#xBoth').onclick=()=>exportPng(['F','B']);
 $('#xPdf').onclick=exportPdf;$('#xPrint').onclick=printCard;$('#xPrev').onclick=preview;$('#dClose').onclick=()=>$('#dlg').close();
 const h=location.hash.slice(1);show(['home','gallery','editor','mine','about'].includes(h)?h:'home');
});
