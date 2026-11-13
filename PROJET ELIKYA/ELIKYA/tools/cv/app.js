'use strict';
/* ELIKYA CV — application 100% locale (aucune donnée envoyée à un serveur) */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const h=(t,c,x,a)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null&&x!=='')e.textContent=x;if(a)for(const k in a)e.setAttribute(k,a[k]);return e};
const LS='elikya_cv_list_v1',LSC='elikya_cv_current_v1',PAGE=1123,W=794;
const FONTS={'Arial':'Arial,Helvetica,sans-serif','Georgia':'Georgia,serif','Calibri':'Calibri,"Segoe UI",Roboto,sans-serif','Times New Roman':'"Times New Roman",Times,serif','Verdana':'Verdana,Geneva,sans-serif','Courier New':'"Courier New",monospace'};
const PAL=['#1E3A8A','#0F766E','#6D28D9','#B91C1C','#C2410C','#111827','#047857','#BE185D'];
const ORDER=['summary','exp','edu','skills','langs','certs','projects','internships','volunteer','interests','refs'];
const TPL=[
{id:'classique',name:'Classique professionnel',desc:'Sobre, une colonne, sans photo.',layout:'single',title:'line',font:'Times New Roman',color:'#1E3A8A',photo:false},
{id:'minimal',name:'Moderne minimaliste',desc:'Épuré, titres discrets.',layout:'single',title:'caps',font:'Arial',color:'#111827',photo:false,cls:'minimal'},
{id:'elegant',name:'Élégant',desc:'En-tête centré, photo ronde.',layout:'single',title:'caps',font:'Georgia',color:'#6D28D9',photo:true,cls:'elegant'},
{id:'corporate',name:'Corporate',desc:'Bandeau coloré, photo à droite.',layout:'band',title:'line',font:'Calibri',color:'#0F766E',photo:true},
{id:'etudiant',name:'Étudiant',desc:'Colonne latérale, formation en premier.',layout:'left',title:'line',font:'Calibri',color:'#1E3A8A',photo:true,aside:'dark',order:['summary','edu','exp','projects','internships','volunteer','certs','refs']},
{id:'diplome',name:'Jeune diplômé',desc:'Colonne droite claire, diplômes en tête.',layout:'right',title:'box',font:'Verdana',color:'#047857',photo:true,aside:'light',order:['summary','edu','exp','internships','projects','certs','volunteer','refs']},
{id:'info',name:'Informatique & génie logiciel',desc:'Compétences et projets en avant.',layout:'left',title:'plain',font:'Courier New',color:'#111827',photo:false,aside:'dark',cls:'mono',order:['summary','projects','exp','edu','certs','internships','volunteer','refs']},
{id:'admin',name:'Administratif',desc:'Titres en bandeaux, photo.',layout:'single',title:'bar',font:'Arial',color:'#1E3A8A',photo:true,order:['summary','exp','edu','skills','langs','certs','internships','volunteer','interests','refs','projects']},
{id:'commercial',name:'Commercial',desc:'Bandeau dynamique, résultats mis en avant.',layout:'band',title:'bar',font:'Verdana',color:'#C2410C',photo:true},
{id:'creatif',name:'Créatif',desc:'Colonne colorée, grand nom.',layout:'left',title:'caps',font:'Georgia',color:'#BE185D',photo:true,aside:'dark',cls:'creative'},
{id:'international',name:'International',desc:'Intitulés en anglais, sans photo ni date de naissance.',layout:'single',title:'line',font:'Arial',color:'#111827',photo:false,lang:'en',noBirth:true,cls:'int'},
{id:'congolais',name:'Style congolais professionnel',desc:'Présentation courante en RDC, photo facultative.',layout:'single',title:'bar',font:'Times New Roman',color:'#007FFF',photo:true,cls:'congo',order:['summary','exp','edu','skills','langs','certs','internships','volunteer','interests','refs','projects']}
];
const L={fr:{profile:'Profil professionnel',exp:'Expériences professionnelles',edu:'Formation',skills:'Compétences',langs:'Langues',contact:'Contact',certs:'Certifications',projects:'Projets réalisés',internships:'Stages',volunteer:'Bénévolat',interests:"Centres d'intérêt",refs:'Références',present:'Présent',born:'Né(e) le ',cat:{},lv:['Débutant','Intermédiaire','Avancé','Courant']},
en:{profile:'Professional Summary',exp:'Work Experience',edu:'Education',skills:'Skills',langs:'Languages',contact:'Contact',certs:'Certifications',projects:'Projects',internships:'Internships',volunteer:'Volunteering',interests:'Interests',refs:'References',present:'Present',born:'Born ',cat:{Technique:'Technical',Informatique:'IT',Personnelle:'Personal'},lv:['Beginner','Intermediate','Advanced','Fluent']}};
const MONTHS=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const SK_LV=['','Notions','Intermédiaire','Avancé','Expert'],LG_LV=L.fr.lv;
const F={
personal:[['name','Nom et prénom','text'],['title','Titre professionnel','text'],['birth','Date de naissance (facultatif)','date'],['address','Adresse','text'],['city','Ville et pays','text'],['phone','Téléphone','tel'],['email','Adresse e-mail','email'],['web','Site web','url'],['linkedin','Profil LinkedIn','url']],
exp:[['company','Entreprise','text'],['role','Poste occupé','text'],['place','Ville et pays','text'],['start','Date de début','month'],['end','Date de fin','month'],['current','Poste actuel','checkbox'],['desc','Missions et responsabilités','textarea']],
edu:[['school','Établissement','text'],['degree','Diplôme ou formation','text'],['field',"Domaine d'études",'text'],['place','Ville et pays','text'],['start','Date de début','month'],['end','Date de fin','month'],['desc','Description (facultatif)','textarea']],
skills:[['name','Compétence','text'],['type','Catégorie','select',['Technique','Informatique','Personnelle']],['level','Niveau (facultatif)','select',SK_LV]],
langs:[['name','Langue','text'],['level','Niveau','select',LG_LV]],
links:[['label','Intitulé (ex. Portfolio)','text'],['url','Lien','url']]};
const LISTS={exp:{t:'C. Expériences professionnelles',one:'Expérience',add:'+ Ajouter une expérience',head:i=>i.role||i.company},
edu:{t:'D. Formation',one:'Formation',add:'+ Ajouter une formation',head:i=>i.degree||i.school},
skills:{t:'E. Compétences',one:'Compétence',add:'+ Ajouter une compétence',head:i=>i.name},
langs:{t:'F. Langues',one:'Langue',add:'+ Ajouter une langue',head:i=>i.name},
links:{t:'Autres liens professionnels',one:'Lien',add:'+ Ajouter un lien',head:i=>i.label}};
const EXTRA=[['certs','Certifications'],['projects','Projets réalisés'],['internships','Stages'],['volunteer','Bénévolat'],['interests',"Centres d'intérêt"],['refs','Références (facultatif)']];
const OPTS={title:[['auto','Selon le modèle'],['line','Ligne'],['bar','Bandeau'],['caps','Majuscules espacées'],['plain','Simple'],['box','Barre latérale']],
layout:[['auto','Selon le modèle'],['single','Une colonne'],['left','Colonne à gauche'],['right','Colonne à droite'],['band','Bandeau en-tête']],
photo:[['auto','Selon le modèle'],['on','Afficher'],['off','Masquer']],
space:[['c','Compact'],['n','Normal'],['a','Aéré']],margin:[['n','Marges étroites'],['m','Marges normales'],['w','Marges larges']]};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const blank=k=>{const o={};F[k].forEach(d=>{o[d[0]]=d[2]==='checkbox'?false:d[2]==='select'?d[3][0]:''});return o};
function newCV(name){const t=TPL[0];return{id:uid(),name:name||'Mon CV',tpl:t.id,updated:Date.now(),
 opts:{color:t.color,font:t.font,size:13,title:'auto',layout:'auto',photo:'auto',space:'n',margin:'m'},
 data:{personal:{},photo:'',summary:'',exp:[],edu:[],skills:[],langs:[],links:[],extra:{}}}}
function fixCV(c){const n=newCV();c.opts=Object.assign(n.opts,c.opts||{});c.data=Object.assign(n.data,c.data||{});c.data.extra=c.data.extra||{};return c}
/* ---------- stockage ---------- */
let list=[],cv=null,saveT=0,renderT=0;
function load(){try{const a=JSON.parse(localStorage.getItem(LS));return Array.isArray(a)?a.filter(x=>x&&x.id).map(fixCV):[]}catch(e){return[]}}
function persist(){try{cv.updated=Date.now();localStorage.setItem(LS,JSON.stringify(list));localStorage.setItem(LSC,cv.id);status('Enregistré à '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}));return true}catch(e){status('Échec de la sauvegarde',1);toast("Sauvegarde impossible (stockage plein ou bloqué). Téléchargez votre CV en PDF.",1);return false}}
function status(m,bad){const s=$('#saveStatus');s.textContent=m;s.style.color=bad?'#fca5a5':''}
let tt=0;function toast(m,bad){const t=$('#toast');t.textContent=m;t.className='on'+(bad?' bad':'');clearTimeout(tt);tt=setTimeout(()=>t.className='',bad?5000:2800)}
/* ---------- rendu du CV ---------- */
const fmtM=v=>{const m=/^(\d{4})-(\d{2})$/.exec(v||'');return m?MONTHS[+m[2]-1]+' '+m[1]:''};
const fmtD=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');return m?`${m[3]}/${m[2]}/${m[1]}`:''};
const url=u=>(u||'').replace(/^https?:\/\//i,'').replace(/\/$/,'');
function range(s,e,cur,lb){const a=fmtM(s),b=cur?lb.present:fmtM(e);return a&&b?a+' – '+b:a||b||''}
function item(head,sub,date,desc){if(!(head||sub||desc))return null;const it=h('div','item'),r=h('div','row');r.append(h('strong',null,head||sub));if(date)r.append(h('span','dt',date));it.append(r);if(head&&sub)it.append(h('div','sub',sub));if(desc&&desc.trim())it.append(h('div','ds',desc.trim()));return it}
function buildCV(c){
 const t=TPL.find(x=>x.id===c.tpl)||TPL[0],o=c.opts,d=c.data,lb=L[t.lang||'fr'],p=d.personal||{};
 const layout=o.layout==='auto'?t.layout:o.layout,ts=o.title==='auto'?t.title:o.title;
 const root=h('div',['cv','l-'+layout,'t-'+ts,'sp-'+o.space,'mg-'+o.margin,t.cls||''].join(' '));
 root.style.setProperty('--c',/^#[0-9a-f]{6}$/i.test(o.color)?o.color:'#1E3A8A');
 root.style.setProperty('--fs',(Math.min(16,Math.max(10,+o.size||13)))+'px');
 root.style.fontFamily=FONTS[o.font]||FONTS.Arial;
 const showPh=d.photo&&/^data:image\//.test(d.photo)&&(o.photo==='on'||(o.photo==='auto'&&t.photo));
 const photo=()=>{if(!showPh)return null;const w=h('div','ph'),i=h('img');i.src=d.photo;i.alt='';w.append(i);return w};
 const contact=()=>{const ct=h('div','ct'),items=[[p.address,p.city].filter(Boolean).join(', '),p.phone,p.email,url(p.web),url(p.linkedin)];
  (d.links||[]).forEach(l=>{if(l.url||l.label)items.push((l.label&&l.url?l.label+' : ':l.label||'')+url(l.url))});
  if(p.birth&&!t.noBirth&&fmtD(p.birth))items.push(lb.born+fmtD(p.birth));
  items.filter(Boolean).forEach(x=>ct.append(h('div','ci',x)));return ct};
 const sec=(title,...n)=>{n=n.filter(Boolean);if(!n.length)return null;const s=h('section','sec');s.append(h('h2',null,title));n.forEach(x=>s.append(x));return s};
 const lines=k=>{const a=(d.extra[k]||'').split('\n').map(x=>x.trim()).filter(Boolean);if(!a.length)return null;const u=h('ul','ls');a.forEach(x=>u.append(h('li',null,x)));return u};
 const S={
 summary:()=>d.summary&&d.summary.trim()?sec(lb.profile,h('p','ds',d.summary.trim())):null,
 exp:()=>sec(lb.exp,...(d.exp||[]).map(e=>item(e.role||e.company,e.role?[e.company,e.place].filter(Boolean).join(' · '):e.place,range(e.start,e.end,e.current,lb),e.desc))),
 edu:()=>sec(lb.edu,...(d.edu||[]).map(e=>item(e.degree||e.school,[e.degree?e.school:'',e.field,e.place].filter(Boolean).join(' · '),range(e.start,e.end,false,lb),e.desc))),
 skills:()=>{const g={};(d.skills||[]).filter(s=>s.name&&s.name.trim()).forEach(s=>{const k=s.type||'Technique';(g[k]=g[k]||[]).push(s)});const ks=Object.keys(g);if(!ks.length)return null;const w=h('div');
  ks.forEach(k=>{const b=h('div','sg');if(ks.length>1)b.append(h('div','sgt',lb.cat[k]||k));g[k].forEach(s=>{const lv=SK_LV.indexOf(s.level||'');if(lv>0){const r=h('div','sk');r.append(h('span',null,s.name));const dt=h('span','dots');for(let i=1;i<=4;i++)dt.append(h('i',i<=lv?'on':''));r.append(dt);b.append(r)}else b.append(h('span','chip',s.name))});w.append(b)});return sec(lb.skills,w)},
 langs:()=>{const a=(d.langs||[]).filter(l=>l.name&&l.name.trim());if(!a.length)return null;const w=h('div');a.forEach(l=>{const r=h('div','lg');r.append(h('span',null,l.name));const i=LG_LV.indexOf(l.level);r.append(h('span',null,i>=0?lb.lv[i]:l.level||''));w.append(r)});return sec(lb.langs,w)},
 certs:()=>sec(lb.certs,lines('certs')),projects:()=>sec(lb.projects,lines('projects')),internships:()=>sec(lb.internships,lines('internships')),
 volunteer:()=>sec(lb.volunteer,lines('volunteer')),interests:()=>sec(lb.interests,lines('interests')),refs:()=>sec(lb.refs,lines('refs'))};
 const nameBlock=()=>{const n=h('div','nm');n.append(h('h1',null,(p.name||'').trim()||'Votre nom'));if(p.title&&p.title.trim())n.append(h('div','jt',p.title.trim()));return n};
 const order=t.order?t.order.concat(ORDER.filter(k=>!t.order.includes(k)&&k!=='refs'||false)):ORDER;
 const ord=[...new Set(order.concat(ORDER))];
 if(layout==='left'||layout==='right'){
  const side=['skills','langs','interests'],as=h('aside','aside '+(t.aside||'dark')),ph=photo();
  if(ph)as.append(ph);const ci=contact();if(ci.childNodes.length)as.append(sec(lb.contact,ci));
  side.forEach(k=>{const n=S[k]();if(n)as.append(n)});
  const mn=h('main','main');mn.append(nameBlock());mn.lastChild.style.marginBottom='var(--g)';
  ord.filter(k=>!side.includes(k)).forEach(k=>{const n=S[k]();if(n)mn.append(n)});
  const b=h('div','body');b.append(as,mn);root.append(b);
 }else{
  const hd=h('header','hd'),hl=h('div','hl');hl.append(nameBlock());const ci=contact();ci.classList.add('inline');if(ci.childNodes.length)hl.append(ci);hd.append(hl);
  const ph=photo();if(ph)hd.append(ph);root.append(hd);
  const mn=h('main','main');ord.forEach(k=>{const n=S[k]();if(n)mn.append(n)});root.append(mn);
 }
 return root;
}
function offscreen(el){const c=h('div');c.style.cssText='position:fixed;left:-10000px;top:0;width:'+W+'px;';c.append(el);document.body.append(c);return c}
/* ---------- aperçu ---------- */
let zoom=1,manual=false,pages=1;
function renderPreview(){
 const paper=$('#paper'),el=buildCV(cv);paper.replaceChildren(el);
 el.style.minHeight=PAGE+'px';pages=Math.max(1,Math.ceil((el.offsetHeight-2)/PAGE));el.style.minHeight=pages*PAGE+'px';
 paper.append(h('div','guides'));
 layoutPreview();checks();
}
function layoutPreview(){
 const stage=$('#stage');if(!manual)zoom=Math.min(1,Math.max(.25,(stage.clientWidth-26)/W));
 const p=$('#paper'),inner=$('#stageInner');p.style.transform=`scale(${zoom})`;p.style.height=pages*PAGE+'px';
 inner.style.width=W*zoom+'px';inner.style.height=pages*PAGE*zoom+'px';$('#zLbl').textContent=Math.round(zoom*100)+'%';pageLbl();
}
function pageLbl(){const s=$('#stage'),cur=Math.min(pages,Math.floor((s.scrollTop+s.clientHeight/3)/(PAGE*zoom))+1);$('#pLbl').textContent=cur+'/'+pages;return cur}
function checks(){const p=cv.data.personal,w=[];if(!(p.name||'').trim())w.push('nom manquant');if(!(p.email||'').trim()&&!(p.phone||'').trim())w.push('aucun moyen de contact');if(!(cv.data.exp.length||cv.data.edu.length))w.push('ni expérience ni formation');if(pages>2)w.push('plus de 2 pages : synthétisez');
 const c=$('#checks');c.replaceChildren(document.createTextNode(`${pages} page${pages>1?'s':''} A4 — traits violets = sauts de page. `));if(w.length)c.append(h('span','w','À vérifier : '+w.join(', ')+'.'));else c.append(h('span',null,'Mise en page OK.'))}
function schedule(){status('Modifications…');clearTimeout(saveT);saveT=setTimeout(persist,400);cancelAnimationFrame(renderT);renderT=requestAnimationFrame(renderPreview)}
/* ---------- formulaire ---------- */
const setP=(o,p,v)=>{const k=p.split('.');while(k.length>1)o=o[k.shift()];o[k[0]]=v};
const RE={email:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,url:/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i,tel:/^[+\d\s().-]{6,22}$/};
function validate(i){const t=i.dataset.t,v=i.value.trim();let m='';
 if(v&&RE[t]&&!RE[t].test(v))m=t==='email'?'Adresse e-mail invalide':t==='url'?'Lien invalide (ex. exemple.com)':'Numéro invalide';
 if(t==='date'&&v&&v>new Date().toISOString().slice(0,10))m='Date dans le futur';
 if(t==='month'&&i.dataset.p.endsWith('.end')){const s=$('[data-p$=".start"]',i.closest('.card')||document);if(s&&s.value&&v&&v<s.value)m='La fin précède le début'}
 i.classList.toggle('bad',!!m);const e=i.parentNode.querySelector('.err');if(e)e.textContent=m;return !m}
function fld(path,def,val){const[k,l,t,x]=def,w=h('label','f'+(t==='checkbox'?' chk':'')+(t==='textarea'?' wide':''));let i;
 if(t==='textarea'){i=h('textarea');i.rows=4;i.maxLength=1500}
 else if(t==='select'){i=h('select');x.forEach(o=>i.append(new Option(o||'—',o)))}
 else{i=h('input');i.type=t;if(t==='text')i.maxLength=120;if(t==='url')i.inputMode='url'}
 i.dataset.p=path;i.dataset.t=t;if(t==='checkbox')i.checked=!!val;else i.value=val||'';
 const s=h('span',null,l);if(t==='checkbox')w.append(i,s);else w.append(s,i);w.append(h('small','err'));return w}
function det(id,title,open){const d=h('details','acc');d.open=!!open;d.dataset.id=id;d.append(h('summary',null,title));return d}
function listSec(k){const d=det(k,LISTS[k].t),box=h('div','lst');d.append(box);
 const draw=()=>{box.replaceChildren();cv.data[k].forEach((it,i)=>{const c=h('div','card'),hd=h('div','chd');hd.append(h('strong',null,LISTS[k].head(it)||`${LISTS[k].one} ${i+1}`));
  const b=h('button','btn sm danger','Supprimer');b.type='button';b.onclick=()=>{if(!confirm('Supprimer cet élément ?'))return;cv.data[k].splice(i,1);draw();schedule()};hd.append(b);c.append(hd);
  const g=h('div','grid');F[k].forEach(df=>g.append(fld(`${k}.${i}.${df[0]}`,df,it[df[0]])));c.append(g);
  if(it.current){const e=$('[data-p$=".end"]',c);if(e)e.disabled=true}box.append(c)});
  const a=h('button','btn',LISTS[k].add);a.type='button';a.onclick=()=>{cv.data[k].push(blank(k));draw();schedule();const l=$$('.card',box).pop();if(l)l.scrollIntoView({block:'nearest'})};box.append(a)};
 draw();return d}
function optPanel(){const d=det('opt','Modèle et personnalisation',true);d.id='optpanel';const g=h('div','grid');
 const sel=(label,key,opts,list)=>{const w=h('label','f'),s=h('select');s.dataset.o=key;(list||opts).forEach(x=>s.append(new Option(x[1],x[0])));s.value=cv.opts[key];w.append(h('span',null,label),s);return w};
 const tw=h('label','f wide'),ts=h('select');ts.id='tplSel';TPL.forEach(t=>ts.append(new Option(t.name,t.id)));ts.value=cv.tpl;tw.append(h('span',null,'Modèle'),ts);g.append(tw);
 const pw=h('div','f wide'),pl=h('div','pal');PAL.forEach(c=>{const b=h('button',cv.opts.color.toLowerCase()===c.toLowerCase()?'on':'');b.type='button';b.style.background=c;b.title=c;b.dataset.col=c;pl.append(b)});
 const ci=h('input');ci.type='color';ci.value=/^#[0-9a-f]{6}$/i.test(cv.opts.color)?cv.opts.color:'#1E3A8A';ci.dataset.o='color';pl.append(ci);pw.append(h('span','','Couleur principale'),pl);pw.firstChild.style.cssText='display:block;font-size:.85rem;color:#a1a1b5;margin-bottom:3px';g.append(pw);
 g.append(sel('Police','font',Object.keys(FONTS).map(f=>[f,f])));
 const rw=h('label','f'),r=h('input');r.type='range';r.min=11;r.max=16;r.step=.5;r.value=cv.opts.size;r.dataset.o='size';rw.append(h('span',null,'Taille du texte'),r);g.append(rw);
 g.append(sel('Style des titres','title',OPTS.title),sel('Disposition','layout',OPTS.layout),sel('Photo','photo',OPTS.photo),sel('Espacement','space',OPTS.space),sel('Marges','margin',OPTS.margin));
 d.append(g);return d}
function photoField(){const w=h('div','f wide'),r=h('div','ph-up'),im=h('img');im.alt='';im.id='phThumb';const i=h('input');i.type='file';i.accept='image/jpeg,image/png,image/webp';i.id='phFile';
 const b=h('button','btn sm danger','Retirer');b.type='button';b.id='phDel';w.append(h('span',null,'Photo de profil (facultatif — JPG, PNG ou WebP, 3 Mo max)'));w.firstChild.style.cssText='display:block;font-size:.85rem;color:#a1a1b5;margin-bottom:3px';r.append(im,i,b);w.append(r);return w}
function refreshPhoto(){const im=$('#phThumb');if(!im)return;if(cv.data.photo){im.src=cv.data.photo;im.style.display=''}else{im.removeAttribute('src');im.style.display='none'}$('#phDel').style.display=cv.data.photo?'':'none'}
function loadPhoto(f){if(!f)return;if(!/^image\/(jpeg|png|webp)$/.test(f.type)){toast('Format refusé : utilisez JPG, PNG ou WebP.',1);return}
 if(f.size>3*1024*1024){toast('Image trop lourde (3 Mo maximum).',1);return}
 const r=new FileReader();r.onerror=()=>toast('Lecture de la photo impossible.',1);
 r.onload=()=>{const im=new Image();im.onerror=()=>toast('Image illisible ou corrompue.',1);
  im.onload=()=>{const k=Math.min(1,500/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));
   const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);cv.data.photo=c.toDataURL('image/jpeg',.85);refreshPhoto();schedule();toast('Photo importée.')};im.src=r.result};
 r.readAsDataURL(f)}
function buildForm(){const f=$('#form'),open=new Set($$('details.acc[open]',f).map(d=>d.dataset.id));if(!f.children.length)['opt','personal'].forEach(x=>open.add(x));f.replaceChildren();
 f.append(optPanel());
 let d=det('personal','A. Informations personnelles'),g=h('div','grid');g.append(photoField());F.personal.forEach(df=>g.append(fld('personal.'+df[0],df,cv.data.personal[df[0]])));d.append(g);f.append(d);
 d=det('summary','B. Profil professionnel');d.append(fld('summary',['s','Présentation personnelle ou résumé','textarea'],cv.data.summary));f.append(d);
 ['exp','edu','skills','langs'].forEach(k=>f.append(listSec(k)));
 d=det('extra','G. Informations complémentaires');const eg=h('div','grid');EXTRA.forEach(([k,l])=>eg.append(fld('extra.'+k,[k,l+' (une ligne par élément)','textarea'],cv.data.extra[k])));d.append(eg);f.append(d);
 f.append(listSec('links'));
 $$('details.acc',f).forEach(x=>x.open=open.has(x.dataset.id));refreshPhoto();
 $('#cvName').value=cv.name}
function applyTpl(id){const t=TPL.find(x=>x.id===id);if(!t)return;cv.tpl=id;Object.assign(cv.opts,{font:t.font,color:t.color,layout:'auto',title:'auto',photo:'auto'});
 const np=optPanel();np.open=true;$('#optpanel').replaceWith(np);schedule()}
function bindForm(){const f=$('#form');
 f.addEventListener('input',e=>{const i=e.target;
  if(i.dataset.o){cv.opts[i.dataset.o]=i.type==='range'?+i.value:i.value;if(i.dataset.o==='color')$$('.pal button',f).forEach(b=>b.classList.toggle('on',b.dataset.col.toLowerCase()===i.value.toLowerCase()));schedule();return}
  if(i.id==='tplSel'){applyTpl(i.value);return}
  const p=i.dataset.p;if(!p)return;const v=i.type==='checkbox'?i.checked:i.value;
  if(i.dataset.t==='text'||i.dataset.t==='textarea'||!i.value||validate(i)||true){setP(cv.data,p,v)}
  validate(i);
  const c=i.closest('.card');if(c){const m=/^(\w+)\.(\d+)\./.exec(p);if(m){const it=cv.data[m[1]][+m[2]];c.querySelector('.chd strong').textContent=LISTS[m[1]].head(it)||`${LISTS[m[1]].one} ${+m[2]+1}`}
   if(p.endsWith('.current')){const e2=$('[data-p$=".end"]',c);e2.disabled=i.checked}}
  schedule()});
 f.addEventListener('click',e=>{const b=e.target.closest('[data-col]');if(b){cv.opts.color=b.dataset.col;const ci=$('input[data-o=color]',f);ci.value=b.dataset.col;$$('.pal button',f).forEach(x=>x.classList.toggle('on',x===b));schedule()}
  if(e.target.id==='phDel'){cv.data.photo='';$('#phFile').value='';refreshPhoto();schedule()}});
 f.addEventListener('change',e=>{if(e.target.id==='phFile')loadPhoto(e.target.files[0])});
 $('#cvName').addEventListener('input',e=>{cv.name=e.target.value.slice(0,60)||'CV sans nom';schedule()})}
/* ---------- export ---------- */
const fname=()=>{const n=(cv.data.personal.name||'').trim().replace(/[^\p{L}\p{N}]+/gu,'_').replace(/^_+|_+$/g,'');return 'CV_'+(n||'sans_nom')+'.pdf'};
let libP=null;
function loadLib(){if(window.html2pdf)return Promise.resolve();if(libP)return libP;
 const srcs=['assets/html2pdf.bundle.min.js','https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js'];
 const tryS=i=>new Promise((res,rej)=>{if(i>=srcs.length)return rej(new Error('lib'));const s=document.createElement('script');s.src=srcs[i];s.onload=()=>window.html2pdf?res():tryS(i+1).then(res,rej);s.onerror=()=>tryS(i+1).then(res,rej);document.head.append(s)});
 libP=tryS(0).catch(e=>{libP=null;throw e});return libP}
function exportOK(){const p=cv.data.personal;if(!(p.name||'').trim()){toast('Renseignez au moins votre nom et prénom avant d’exporter.',1);return false}
 const bad=$$('#form .bad');if(bad.length){toast('Corrigez les champs en rouge avant d’exporter.',1);return false}return true}
async function doPdf(){if(!exportOK())return;const btn=$('#btnPdf');btn.disabled=true;btn.textContent='Génération…';let box=null;
 try{await loadLib().catch(()=>{throw new Error("Bibliothèque PDF indisponible : connectez-vous à Internet ou placez html2pdf.bundle.min.js dans le dossier assets/. Vous pouvez aussi utiliser « Imprimer » puis « Enregistrer en PDF ».")});
  const el=buildCV(cv);box=offscreen(el);const H=el.offsetHeight,one=H<=PAGE;if(one)el.style.minHeight=(PAGE-2)+'px';
  await window.html2pdf().set({margin:one?0:[12,0,12,0],filename:fname(),image:{type:'jpeg',quality:.98},html2canvas:{scale:2,useCORS:true,backgroundColor:'#ffffff',windowWidth:W},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:['css','legacy'],avoid:['.item','.sec h2']}}).from(el).save();
  toast('PDF téléchargé : '+fname());window.ELIKYA_FEEDBACK?.completed('ELIKYA CV')}
 catch(e){toast('Échec de l’exportation PDF. '+(e&&e.message&&e.message.length<260?e.message:'Essayez « Imprimer » puis « Enregistrer en PDF ».'),1)}
 finally{if(box)box.remove();btn.disabled=false;btn.textContent='Télécharger PDF'}}
function doPrint(){if(!exportOK())return;const el=buildCV(cv),c=offscreen(el),H=el.offsetHeight;c.remove();const one=H<=PAGE;if(one)el.style.minHeight=(PAGE-3)+'px';
 $('#pgstyle').textContent=`@page{size:A4;margin:${one?'0':'12mm 0'}}`;const pr=$('#printRoot');pr.replaceChildren(el);document.body.classList.add('printing');
 const done=()=>{document.body.classList.remove('printing');pr.replaceChildren();window.removeEventListener('afterprint',done);window.ELIKYA_FEEDBACK?.completed('ELIKYA CV')};window.addEventListener('afterprint',done);setTimeout(()=>{try{window.print()}catch(e){done();toast('Impression impossible.',1)}},60)}
/* ---------- galeries, CV enregistrés, conseils ---------- */
const SAMPLE={personal:{name:'Prénom NOM',title:'Titre professionnel',city:'Ville, Pays',phone:'+000 000 000 000',email:'exemple@mail.com',birth:'1998-01-15'},photo:'',summary:'Résumé professionnel en quelques lignes pour présenter votre profil.',
exp:[{company:'Entreprise',role:'Poste occupé',place:'Ville',start:'2022-01',end:'',current:true,desc:'Missions et responsabilités.'},{company:'Autre entreprise',role:'Poste',place:'Ville',start:'2020-01',end:'2021-12',current:false,desc:'Réalisations principales.'}],
edu:[{school:'Université',degree:'Licence',field:'Domaine',place:'Ville',start:'2016-10',end:'2019-07',desc:''}],skills:[{name:'Compétence A',type:'Technique',level:'Avancé'},{name:'Compétence B',type:'Technique',level:'Intermédiaire'}],langs:[{name:'Français',level:'Courant'},{name:'Anglais',level:'Intermédiaire'}],links:[],extra:{interests:'Lecture\nSport',projects:'Projet réalisé'}};
function thumb(t){const c={id:'s',tpl:t.id,opts:Object.assign(newCV().opts,{font:t.font,color:t.color}),data:JSON.parse(JSON.stringify(SAMPLE))};
 if(t.photo){c.data.photo='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="#cbd5e1"/><circle cx="50" cy="38" r="18" fill="#94a3b8"/><rect x="20" y="62" width="60" height="38" rx="18" fill="#94a3b8"/></svg>')}
 const w=h('div','th');w.append(buildCV(c));return w}
function gallery(el,n){el.replaceChildren();TPL.slice(0,n||99).forEach(t=>{const c=h('div','tc');c.append(thumb(t),h('b',null,t.name),h('small',null,t.desc));const b=h('button','btn sm pri','Utiliser ce modèle');b.type='button';b.onclick=()=>{cv.tpl!==t.id&&applyTplSafe(t.id);location.hash='#create'};c.append(b);el.append(c)})}
function applyTplSafe(id){const t=TPL.find(x=>x.id===id);cv.tpl=id;Object.assign(cv.opts,{font:t.font,color:t.color,layout:'auto',title:'auto',photo:'auto'});persist();buildForm();renderPreview()}
function renderSaved(){const box=$('#savedList');box.replaceChildren();if(!list.length){box.append(h('p','muted','Aucun CV enregistré.'));return}
 list.slice().sort((a,b)=>b.updated-a.updated).forEach(c=>{const d=h('div','sc');d.append(h('h3',null,c.name),h('div','muted',(c.data.personal.name||'Sans nom')+' · '+(TPL.find(t=>t.id===c.tpl)||TPL[0]).name),h('div','muted','Modifié le '+new Date(c.updated).toLocaleString('fr-FR')));
  const a=h('div','acts'),bt=(t,f,cl)=>{const b=h('button','btn sm'+(cl?' '+cl:''),t);b.type='button';b.onclick=f;a.append(b)};
  bt('Ouvrir',()=>{cv=c;localStorage.setItem(LSC,c.id);buildForm();location.hash='#create'},'pri');
  bt('Renommer',()=>{const n=prompt('Nouveau nom du CV :',c.name);if(n&&n.trim()){c.name=n.trim().slice(0,60);if(c===cv)$('#cvName').value=c.name;persist();renderSaved()}});
  bt('Dupliquer',()=>{const k=fixCV(JSON.parse(JSON.stringify(c)));k.id=uid();k.name=c.name+' (copie)';k.updated=Date.now();list.push(k);persist();renderSaved();toast('CV dupliqué.')});
  bt('Supprimer',()=>{if(!confirm('Supprimer définitivement « '+c.name+' » ?'))return;list=list.filter(x=>x!==c);if(c===cv){cv=list[0]||newCV();if(!list.includes(cv))list.push(cv);buildForm()}persist();renderSaved();toast('CV supprimé.')},'danger');
  d.append(a);box.append(d)})}
const TIPS=[
['Rédiger un bon profil professionnel','2 à 4 lignes : qui vous êtes, ce que vous savez faire, ce que vous recherchez. Adaptez-le à chaque offre.','Exemple (à adapter, ne copiez pas) :\n« Comptable diplômé, rigoureux, à l’aise avec Excel et les outils de gestion, je recherche un poste d’assistant comptable dans une PME. »'],
['Décrire une expérience professionnelle','Commencez par des verbes d’action, restez factuel, ajoutez des chiffres seulement s’ils sont vrais.','Exemple :\n• Accueil et orientation de la clientèle\n• Tenue de la caisse et du journal des ventes\n• Suivi du stock hebdomadaire'],
['Présenter ses compétences','Listez celles qui correspondent à l’offre. Séparez techniques, informatiques et personnelles. Indiquez un niveau honnête.','Exemple : Word, Excel (avancé) · Gestion du temps · Travail en équipe'],
['Rédiger un CV sans expérience','Mettez en avant la formation, les stages, projets, bénévolat, engagements associatifs et compétences acquises.','Astuce : un projet de classe ou une activité associative est une expérience valable si vous la décrivez clairement.'],
['Créer un CV étudiant','Choisissez le modèle « Étudiant » : formation en premier, stages et projets, 1 page maximum.','Indiquez votre filière, votre niveau (L1, L2, Master…) et la date de diplôme prévue.'],
['Éviter les fautes et les informations inutiles','Relisez à voix haute et faites relire par une autre personne. Utilisez une adresse e-mail sérieuse. N’indiquez que les informations utiles (pas de pièce d’identité ni numéro de compte).','À éviter : phrases trop longues, informations fausses, photo peu professionnelle, plus de 2 pages.']];
function renderTips(){const b=$('#tipsList');TIPS.forEach(([t,p,ex])=>{const d=h('div','tip');d.append(h('h3',null,t),h('p',null,p),h('p','ex',ex));b.append(d)})}
/* ---------- navigation ---------- */
function route(){const v=(location.hash||'#home').slice(1),name=['home','create','templates','saved','tips','about'].includes(v)?v:'home';
 $$('.view').forEach(x=>x.classList.toggle('active',x.id==='v-'+name));$$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.go===name));$('#nav').classList.remove('open');
 if(name==='create'){setTimeout(()=>{renderPreview()},0)}if(name==='saved')renderSaved();if(name==='templates')gallery($('#tplGallery'));window.scrollTo(0,0)}
function newDoc(){const c=newCV('CV '+(list.length+1));list.push(c);cv=c;persist();buildForm();renderPreview();toast('Nouveau CV créé.')}
function init(){list=load();const cur=localStorage.getItem(LSC);cv=list.find(c=>c.id===cur)||list[0];if(!cv){cv=newCV();list.push(cv)}
 buildForm();bindForm();renderTips();gallery($('#homeGallery'),6);
 $('#burger').onclick=()=>$('#nav').classList.toggle('open');
 $('#btnNew').onclick=newDoc;$('#btnNew2').onclick=()=>{newDoc();location.hash='#create'};
 $$('.mtabs button').forEach(b=>b.onclick=()=>{$$('.mtabs button').forEach(x=>x.classList.toggle('on',x===b));$('#createWrap').dataset.tab=b.dataset.tab;if(b.dataset.tab==='prev')setTimeout(renderPreview,0)});
 const z=d=>{manual=true;zoom=Math.min(2,Math.max(.25,zoom+d));layoutPreview()};
 $('#zIn').onclick=()=>z(.1);$('#zOut').onclick=()=>z(-.1);$('#zFit').onclick=()=>{manual=false;layoutPreview()};
 const go=d=>{const c=pageLbl()+d;$('#stage').scrollTo({top:(Math.min(pages,Math.max(1,c))-1)*PAGE*zoom,behavior:'smooth'})};
 $('#pPrev').onclick=()=>go(-1);$('#pNext').onclick=()=>go(1);$('#stage').addEventListener('scroll',pageLbl);
 $('#btnFull').onclick=()=>{const p=$('#prevcol'),f=p.classList.toggle('full');$('#btnFull').textContent=f?'Quitter l’aperçu seul':'Aperçu seul';manual=false;setTimeout(layoutPreview,0)};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#prevcol').classList.contains('full'))$('#btnFull').click()});
 $('#btnPdf').onclick=doPdf;$('#btnPrint').onclick=doPrint;
 window.addEventListener('resize',()=>{if($('#v-create').classList.contains('active'))layoutPreview()});
 window.addEventListener('hashchange',route);window.addEventListener('beforeunload',()=>{try{localStorage.setItem(LS,JSON.stringify(list))}catch(e){}});
 route();persist()}
document.addEventListener('DOMContentLoaded',init);
})();
