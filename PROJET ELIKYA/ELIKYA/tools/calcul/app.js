/* ELIKYA CALCUL — JavaScript Vanilla */
'use strict';
const $ = id => document.getElementById(id);
const fmt = n => {
  if (!Number.isFinite(n)) throw new Error('Résultat mathématique non valide.');
  const clean = Math.abs(n) < 1e-12 ? 0 : Number(n.toPrecision(12));
  return new Intl.NumberFormat('fr-FR',{maximumFractionDigits:10}).format(clean);
};
const raw = n => Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(12)));
function toast(message){const t=$('toast');t.textContent=message;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2300);}
function num(id){const v=Number($(id).value);if($(id).value.trim()===''||!Number.isFinite(v))throw new Error('Veuillez saisir une valeur numérique valide.');return v;}
function nonNegative(id){const v=num(id);if(v<0)throw new Error('La valeur doit être positive ou nulle.');return v;}
function output(id,text){$(id).textContent=text;}
function safeRun(fn,id){try{fn();window.ELIKYA_FEEDBACK?.completed('ELIKYA CALCUL');}catch(e){output(id,'Erreur : '+e.message);}}
let currentPage='home', standardExpr='', sciExpr='', memory=0, lastResult=0;
let history=JSON.parse(localStorage.getItem('elikya_history')||'[]');
function saveHistory(expr,result,source='Calculatrice'){history.unshift({id:Date.now()+Math.random(),expr,result:String(result),source,date:new Date().toLocaleString('fr-FR')});history=history.slice(0,100);localStorage.setItem('elikya_history',JSON.stringify(history));renderHistory();}
function renderHistory(){
 const list=$('historyList'),mini=$('miniHistory');
 if(!history.length){list.innerHTML='<p class="muted">Aucun calcul enregistré pour le moment.</p>';mini.innerHTML='<p class="muted">Aucun calcul enregistré.</p>';return;}
 list.innerHTML=history.map(h=>`<div class="history-item"><div><div class="history-expression">${escapeHtml(h.expr)} <span>· ${escapeHtml(h.date)}</span></div><small class="muted">${escapeHtml(h.source)}</small></div><div class="history-result">${escapeHtml(h.result)}</div><div class="history-actions"><button data-reuse="${h.id}">Réutiliser</button><button data-remove="${h.id}" aria-label="Supprimer">✕</button></div></div>`).join('');
 mini.innerHTML=history.slice(0,5).map(h=>`<div class="history-mini-item"><span>${escapeHtml(h.expr)}</span><b>${escapeHtml(h.result)}</b></div>`).join('');
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function navigate(page){currentPage=page;document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+page));document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===page));const names={home:'Accueil',standard:'Calculatrice standard',scientific:'Calculatrice scientifique',daily:'Calculs quotidiens',converter:'Convertisseur d’unités',finance:'Calculateur financier',history:'Historique',about:'À propos'};$('pageTitle').textContent=names[page]||page;$('sidebar').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.page)));
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.goto)));
$('menuToggle').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
$('themeToggle').addEventListener('click',()=>{document.body.classList.toggle('light');const light=document.body.classList.contains('light');localStorage.setItem('elikya_theme',light?'light':'dark');$('themeToggle').innerHTML=light?'☾ <span>Passer au thème sombre</span>':'☼ <span>Passer au thème clair</span>';});
if(localStorage.getItem('elikya_theme')==='light'){$('themeToggle').click();}

/* Analyseur mathématique sécurisé : tokenizer + algorithme shunting-yard + RPN. */
function tokenize(s){
 s=s.replace(/,/g,'.').replace(/×/g,'*').replace(/÷/g,'/').replace(/π/g,'pi').replace(/\s+/g,'');
 const tokens=[];let i=0;
 while(i<s.length){
  const rest=s.slice(i);let m;
  if((m=rest.match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i))){tokens.push({t:'num',v:Number(m[0])});i+=m[0].length;continue;}
  if((m=rest.match(/^[a-zA-Z]+/))){const v=m[0].toLowerCase();if(!['sin','cos','tan','asin','acos','atan','sqrt','cbrt','exp','log','ln','abs','pi','e'].includes(v))throw new Error('Fonction inconnue : '+v);tokens.push({t:['pi','e'].includes(v)?'const':'fn',v});i+=m[0].length;continue;}
  const c=s[i];if('+-*/^()%!'.includes(c)){tokens.push({t:'op',v:c});i++;continue;}throw new Error('Caractère non reconnu : '+c);
 }
 // Multiplication implicite (2pi, 2(3), )(, etc.)
 const out=[];for(let j=0;j<tokens.length;j++){const a=tokens[j],b=tokens[j+1];out.push(a);if(b&&((['num','const'].includes(a.t)||a.v===')'||a.v==='!')&&(b.t==='const'||b.t==='fn'||b.t==='num'||b.v==='(')))out.push({t:'op',v:'*'});}
 return out;
}
const precedence={'u-':5,'!':6,'^':4,'*':3,'/':3,'%':3,'+':2,'-':2};
function toRpn(tokens){
 const out=[],stack=[];let prev=null;
 for(const tok of tokens){
  if(tok.t==='num'||tok.t==='const'){out.push(tok);prev=tok;continue;}
  if(tok.t==='fn'){stack.push(tok);prev=tok;continue;}
  const v=tok.v;
  if(v==='('){stack.push(tok);prev=tok;continue;}
  if(v===')'){while(stack.length&&stack.at(-1).v!=='(')out.push(stack.pop());if(!stack.length)throw new Error('Parenthèses non équilibrées.');stack.pop();if(stack.length&&stack.at(-1).t==='fn')out.push(stack.pop());prev=tok;continue;}
  // Factorielle et pourcentage sont des opérateurs postfixes unaires.
  if(v==='!'||v==='%'){if(!prev||prev.t==='op'||prev.v==='('||prev.t==='fn')throw new Error('Opérateur postfixe sans valeur.');out.push(tok);prev=tok;continue;}
  let op=v;if((v==='-'||v==='+')&&(!prev||prev.t==='fn'||prev.v==='('||prev.t==='op')){if(v==='+'){prev=tok;continue;}op='u-';}
  const right=op==='^'||op==='u-';
  while(stack.length&&stack.at(-1).t==='op'&&stack.at(-1).v!=='('&&((right?precedence[op]<precedence[stack.at(-1).v]:precedence[op]<=precedence[stack.at(-1).v]))){out.push(stack.pop());}
  stack.push({t:'op',v:op});prev={t:'op',v:op};
 }
 while(stack.length){const x=stack.pop();if(x.v==='(')throw new Error('Parenthèses non équilibrées.');out.push(x);}return out;
}
function factorial(n){if(n<0||!Number.isInteger(n))throw new Error('La factorielle exige un entier positif ou nul.');if(n>170)throw new Error('Nombre trop grand pour une factorielle précise.');let r=1;for(let i=2;i<=n;i++)r*=i;return r;}
function evaluateExpression(expression,angle='DEG'){
 const rpn=toRpn(tokenize(expression));const st=[];
 for(const t of rpn){
  if(t.t==='num'){st.push(t.v);continue;}if(t.t==='const'){st.push(t.v==='pi'?Math.PI:Math.E);continue;}
  if(t.t==='fn'){if(!st.length)throw new Error('Expression incomplète.');let x=st.pop(),v;const a=angle==='DEG'?x*Math.PI/180:x;
   switch(t.v){case'sin':v=Math.sin(a);break;case'cos':v=Math.cos(a);break;case'tan':v=Math.tan(a);break;case'asin':if(Math.abs(x)>1)throw new Error('Arcsinus défini pour une valeur entre −1 et 1.');v=Math.asin(x)*(angle==='DEG'?180/Math.PI:1);break;case'acos':if(Math.abs(x)>1)throw new Error('Arccosinus défini pour une valeur entre −1 et 1.');v=Math.acos(x)*(angle==='DEG'?180/Math.PI:1);break;case'atan':v=Math.atan(x)*(angle==='DEG'?180/Math.PI:1);break;case'sqrt':if(x<0)throw new Error('Racine carrée réelle impossible pour un nombre négatif.');v=Math.sqrt(x);break;case'cbrt':v=Math.cbrt(x);break;case'exp':v=Math.exp(x);break;case'log':if(x<=0)throw new Error('Le logarithme exige une valeur strictement positive.');v=Math.log10(x);break;case'ln':if(x<=0)throw new Error('Le logarithme naturel exige une valeur strictement positive.');v=Math.log(x);break;case'abs':v=Math.abs(x);break;}
   st.push(v);continue;
  }
  const op=t.v;if(op==='u-'){if(!st.length)throw new Error('Expression incomplète.');st.push(-st.pop());continue;}
  if(op==='!'){if(!st.length)throw new Error('Expression incomplète.');st.push(factorial(st.pop()));continue;}
  if(op==='%'){if(!st.length)throw new Error('Expression incomplète.');st.push(st.pop()/100);continue;}
  if(st.length<2)throw new Error('Expression incomplète.');const b=st.pop(),a=st.pop();let v;
  switch(op){case'+':v=a+b;break;case'-':v=a-b;break;case'*':v=a*b;break;case'/':if(b===0)throw new Error('Division par zéro impossible.');v=a/b;break;case'^':v=Math.pow(a,b);break;case'%':v=a*b/100;break;default:throw new Error('Opération inconnue.');}st.push(v);
 }
 if(st.length!==1||!Number.isFinite(st[0]))throw new Error('Expression invalide ou résultat hors limites.');return st[0];
}
function preview(expr,displayId,resultId,angle){$(displayId).textContent=expr||'0';try{const v=evaluateExpression(expr,angle);$(resultId).textContent=fmt(v);return v;}catch(e){$(resultId).textContent=expr?'…':'0';return null;}}
function updateCalc(which){const expr=which==='std'?standardExpr:sciExpr;preview(expr,which==='std'?'stdExpression':'sciExpression',which==='std'?'stdResult':'sciResult',$('angleMode').value);}
function insertValue(which,value){if(which==='std')standardExpr+=value;else sciExpr+=value;updateCalc(which);}
function calcAction(which,action){
 let expr=which==='std'?standardExpr:sciExpr;
 if(action==='clear')expr='';else if(action==='delete')expr=expr.slice(0,-1);else if(action==='sign'){if(!expr)expr='-';else expr='-'+expr;}
 else if(action==='equals'){try{const result=evaluateExpression(expr,$('angleMode').value);lastResult=result;saveHistory(expr,fmt(result),which==='std'?'Standard':'Scientifique');expr=raw(result);toast('Calcul effectué.');window.ELIKYA_FEEDBACK?.completed('ELIKYA CALCUL');}catch(e){toast(e.message);}}
 if(which==='std')standardExpr=expr;else sciExpr=expr;updateCalc(which);
}
['standardKeys','scientificKeys'].forEach((id,idx)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const which=idx?'sci':'std';if(b.dataset.action)calcAction(which,b.dataset.action);else if(b.dataset.value!==undefined)insertValue(which,b.dataset.value);}));
document.querySelectorAll('[data-sci]').forEach(b=>b.addEventListener('click',()=>insertValue('sci',b.dataset.sci)));
$('angleMode').addEventListener('change',()=>updateCalc('sci'));
document.addEventListener('keydown',e=>{if(!['standard','scientific'].includes(currentPage)||e.ctrlKey||e.metaKey||e.altKey)return;const which=currentPage==='standard'?'std':'sci';if(/^[0-9.+\-*/()%]$/.test(e.key)){insertValue(which,e.key);e.preventDefault();}else if(e.key==='Enter'||e.key==='='){calcAction(which,'equals');e.preventDefault();}else if(e.key==='Backspace'){calcAction(which,'delete');e.preventDefault();}else if(e.key==='Escape'){calcAction(which,'clear');e.preventDefault();}});
document.querySelectorAll('[data-memory]').forEach(b=>b.addEventListener('click',()=>{const cmd=b.dataset.memory;if(cmd==='MC')memory=0;if(cmd==='MR')insertValue(currentPage==='scientific'?'sci':'std',raw(memory));if(cmd==='M+')memory+=lastResult;if(cmd==='M-')memory-=lastResult;toast('Mémoire : '+fmt(memory));}));
$('copyBtn').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(String(lastResult));toast('Résultat copié.');}catch{toast('Copie impossible : autorisez le presse-papiers ou utilisez HTTPS.');}});
$('pasteBtn').addEventListener('click',async()=>{try{const t=await navigator.clipboard.readText();if(!t.trim()||!Number.isFinite(Number(t.replace(',','.'))))throw 0;insertValue(currentPage==='scientific'?'sci':'std',t.replace(',','.'));toast('Valeur collée.');}catch{toast('Collage impossible ou valeur invalide.');}});
$('historyList').addEventListener('click',e=>{const r=e.target.closest('[data-reuse]'),d=e.target.closest('[data-remove]');if(r){const h=history.find(x=>String(x.id)===r.dataset.reuse);if(h){standardExpr=h.expr;updateCalc('std');navigate('standard');}}if(d){history=history.filter(x=>String(x.id)!==d.dataset.remove);localStorage.setItem('elikya_history',JSON.stringify(history));renderHistory();}});
$('clearHistory').addEventListener('click',()=>{if(confirm('Effacer définitivement tout l’historique local ?')){history=[];localStorage.setItem('elikya_history','[]');renderHistory();toast('Historique effacé.');}});

/* Calculs quotidiens */
function bind(id,fn){$(id).addEventListener('click',()=>safeRun(fn,id.replace('Btn','Out').replace('Add','Out').replace('Remove','Out')));}
['pctX','pctN'].forEach(id=>$(id).addEventListener('input',()=>{const x=Number($('pctX').value),n=Number($('pctN').value);output('pctOut',$('pctX').value&&$('pctN').value?'Résultat : '+fmt(x*n/100):'Résultat : —');}));
['partA','partB'].forEach(id=>$(id).addEventListener('input',()=>{const a=Number($('partA').value),b=Number($('partB').value);output('partOut',$('partA').value&&$('partB').value?(b===0?'Division par zéro impossible.':'Résultat : '+fmt(a/b*100)+' %'):'Résultat : —');}));
function changePercent(sign){const b=num('changeBase'),r=num('changeRate');if(b<0||r<0)throw new Error('Saisissez des valeurs positives ou nulles.');const v=b*(1+sign*r/100);output('changeOut','Nouveau montant : '+fmt(v));}
$('increaseBtn').onclick=()=>safeRun(()=>changePercent(1),'changeOut');$('decreaseBtn').onclick=()=>safeRun(()=>changePercent(-1),'changeOut');
$('averageBtn').onclick=()=>safeRun(()=>{const grades=$('grades').value.split(/[;,\\s]+/).filter(Boolean).map(Number);if(!grades.length||grades.some(x=>!Number.isFinite(x)))throw new Error('Entrez une liste de notes valide.');const ws=$('weights').value.trim()?$('weights').value.split(/[;,\\s]+/).filter(Boolean).map(Number):grades.map(()=>1);if(ws.length!==grades.length||ws.some(w=>!Number.isFinite(w)||w<=0))throw new Error('Les coefficients doivent être positifs et correspondre aux notes.');const sum=ws.reduce((a,b)=>a+b,0),avg=grades.reduce((s,g,i)=>s+g*ws[i],0)/sum;output('averageOut','Moyenne : '+fmt(avg)+'\\nTotal des coefficients : '+fmt(sum));},'averageOut');
$('vatAdd').onclick=()=>safeRun(()=>{const a=nonNegative('vatAmount'),r=nonNegative('vatRate'),tax=a*r/100;output('vatOut','TVA : '+fmt(tax)+'\\nPrix TTC : '+fmt(a+tax));},'vatOut');
$('vatRemove').onclick=()=>safeRun(()=>{const t=nonNegative('vatAmount'),r=nonNegative('vatRate');if(r>=100)throw new Error('Le taux doit être inférieur à 100 %.');const ht=t/(1+r/100);output('vatOut','Prix HT : '+fmt(ht)+'\\nTVA incluse : '+fmt(t-ht));},'vatOut');
$('discountBtn').onclick=()=>safeRun(()=>{const p=nonNegative('discountPrice'),r=nonNegative('discountRate');if(r>100)throw new Error('La remise ne peut dépasser 100 %.');output('discountOut','Économie : '+fmt(p*r/100)+'\\nPrix final : '+fmt(p*(1-r/100)));},'discountOut');
$('profitBtn').onclick=()=>safeRun(()=>{const cost=nonNegative('buyPrice')+nonNegative('extraCost'),sell=nonNegative('sellPrice'),profit=sell-cost;output('profitOut','Bénéfice net : '+fmt(profit)+'\\nMarge sur vente : '+(sell?fmt(profit/sell*100)+' %':'non définie'));},'profitOut');
$('ageBtn').onclick=()=>safeRun(()=>{const d=new Date($('birthDate').value+'T00:00:00'),now=new Date();if(!$('birthDate').value||Number.isNaN(d.getTime())||d>now)throw new Error('Choisissez une date de naissance valide, non future.');let y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),days=now.getDate()-d.getDate();if(days<0){m--;days+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}if(m<0){y--;m+=12;}let next=new Date(now.getFullYear(),d.getMonth(),d.getDate());if(next<=now)next.setFullYear(now.getFullYear()+1);const diff=Math.ceil((next-now)/86400000);output('ageOut',`Âge : ${y} ans, ${m} mois et ${days} jours\\nProchain anniversaire : dans ${diff} jour(s).`);},'ageOut');

/* Convertisseur : facteurs vers une unité de base, température traitée séparément. */
const units={
 'Longueur':{'Millimètre':.001,'Centimètre':.01,'Mètre':1,'Kilomètre':1000,'Pouce':.0254,'Pied':.3048,'Mile':1609.344},
 'Masse':{'Milligramme':.000001,'Gramme':.001,'Kilogramme':1,'Tonne':1000,'Livre':.45359237},
 'Volume':{'Millilitre':.001,'Centilitre':.01,'Litre':1,'Mètre cube':1000,'Gallon US':3.785411784},
 'Temps':{'Seconde':1,'Minute':60,'Heure':3600,'Jour':86400,'Semaine':604800},
 'Vitesse':{'Mètre par seconde':1,'Kilomètre par heure':1/3.6,'Mile par heure':.44704},
 'Surface':{'Centimètre carré':.0001,'Mètre carré':1,'Kilomètre carré':1000000,'Hectare':10000},
 'Température':{'Celsius':1,'Fahrenheit':1,'Kelvin':1}
};
function convertTemp(v,from,to){let c=from==='Celsius'?v:from==='Fahrenheit'?(v-32)*5/9:v-273.15;return to==='Celsius'?c:to==='Fahrenheit'?c*9/5+32:c+273.15;}
function fillUnits(){const cat=$('unitCategory').value||'Longueur',opts=Object.keys(units[cat]);$('unitFrom').innerHTML=opts.map(x=>`<option>${x}</option>`).join('');$('unitTo').innerHTML=opts.map((x,i)=>`<option ${i===1?'selected':''}>${x}</option>`).join('');convertUnits();}
function convertUnits(){try{const cat=$('unitCategory').value,v=Number($('unitInput').value),from=$('unitFrom').value,to=$('unitTo').value;if(!Number.isFinite(v)){$('unitOutput').value='';return;}let res=cat==='Température'?convertTemp(v,from,to):v*units[cat][from]/units[cat][to];$('unitOutput').value=raw(Number(res.toPrecision(12)));$('conversionNote').textContent=`${fmt(v)} ${from} = ${fmt(res)} ${to}`;}catch{$('unitOutput').value='';}}
$('unitCategory').innerHTML=Object.keys(units).map(x=>`<option>${x}</option>`).join('');$('unitCategory').onchange=fillUnits;$('unitFrom').onchange=convertUnits;$('unitTo').onchange=convertUnits;$('unitInput').oninput=convertUnits;$('swapUnits').onclick=()=>{const a=$('unitFrom').value;$('unitFrom').value=$('unitTo').value;$('unitTo').value=a;convertUnits();};

/* Finance */
$('saveBtn').onclick=()=>safeRun(()=>{const p=nonNegative('saveDeposit'),r=nonNegative('saveRate')/100,n=nonNegative('saveYears'),f=num('saveFreq');const periods=n*f,rate=r/f;const total=rate===0?p*periods:p*((Math.pow(1+rate,periods)-1)/rate)*(1+rate);output('saveOut','Capital estimé : '+fmt(total)+'\\nVersements : '+fmt(p*periods)+'\\nIntérêts estimés : '+fmt(total-p*periods));},'saveOut');
$('simpleBtn').onclick=()=>safeRun(()=>{const p=nonNegative('simpleCapital'),r=nonNegative('simpleRate')/100,t=nonNegative('simpleYears'),i=p*r*t;output('simpleOut','Intérêts : '+fmt(i)+'\\nCapital + intérêts : '+fmt(p+i));},'simpleOut');
$('compoundBtn').onclick=()=>safeRun(()=>{const p=nonNegative('compoundCapital'),r=nonNegative('compoundRate')/100,t=nonNegative('compoundYears'),f=num('compoundFreq'),total=p*Math.pow(1+r/f,f*t);output('compoundOut','Capital final : '+fmt(total)+'\\nIntérêts générés : '+fmt(total-p));},'compoundOut');
$('loanBtn').onclick=()=>safeRun(()=>{const p=nonNegative('loanAmount'),annual=nonNegative('loanRate')/100,years=nonNegative('loanYears');if(years===0)throw new Error('La durée doit être supérieure à zéro.');const n=years*12,r=annual/12,m=r===0?p/n:p*r/(1-Math.pow(1+r,-n));output('loanOut','Mensualité : '+fmt(m)+'\\nTotal remboursé : '+fmt(m*n)+'\\nCoût des intérêts : '+fmt(m*n-p));},'loanOut');
$('marginBtn').onclick=()=>safeRun(()=>{const c=nonNegative('marginCost'),s=nonNegative('marginSell'),p=s-c;if(s===0)throw new Error('Le prix de vente doit être supérieur à zéro.');output('marginOut','Marge commerciale : '+fmt(p)+'\\nTaux de marge sur vente : '+fmt(p/s*100)+' %\\nTaux sur coût : '+(c?fmt(p/c*100)+' %':'non défini'));},'marginOut');
$('fxBtn').onclick=()=>safeRun(()=>{const a=nonNegative('fxAmount'),r=nonNegative('fxRate');if(!r)throw new Error('Le taux doit être supérieur à zéro.');output('fxOut',`${fmt(a)} ${$('fxFrom').value.toUpperCase()} = ${fmt(a*r)} ${$('fxTo').value.toUpperCase()}`);},'fxOut');

renderHistory();fillUnits();updateCalc('std');updateCalc('sci');
