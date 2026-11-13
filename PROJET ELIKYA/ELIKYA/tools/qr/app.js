'use strict';
/* ELIKYA QR — app.js
  Aucun serveur, aucune bibliothèque externe : l'encodeur QR est intégré ci-dessous.
  Lien relatif vers la liste des outils, affiché dans l'en-tête. */
const ELIKYA_TOOLS_URL = '../../pages/outils.html';

/* ============================================================
   1. ENCODEUR QR (norme ISO 18004, mode octets UTF-8, versions 1-40)
   ============================================================ */
// <QR>
const QR = (() => {
  const EXP = [], LOG = [];
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

  // Codewords de correction par bloc et nombre de blocs, par niveau [L,M,Q,H] et par version (index 1-40)
  const ECW = [
    [0,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],
    [0,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],
    [0,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],
    [0,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]];
  const NB = [
    [0,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],
    [0,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],
    [0,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],
    [0,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]];

  function rsEncode(data, n) {
    let g = [1];
    for (let i = 0; i < n; i++) {
      const q = new Array(g.length + 1).fill(0);
      for (let j = 0; j < g.length; j++) { q[j] ^= g[j]; q[j + 1] ^= mul(g[j], EXP[i]); }
      g = q;
    }
    const r = new Array(n).fill(0);
    for (const b of data) {
      const f = b ^ r.shift(); r.push(0);
      for (let i = 0; i < n; i++) r[i] ^= mul(g[i + 1], f);
    }
    return r;
  }
  function rawModules(v) {
    let r = (16 * v + 128) * v + 64;
    if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function alignPos(v) {
    if (v === 1) return [];
    const n = Math.floor(v / 7) + 2;
    const step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2;
    const r = [6];
    for (let p = v * 4 + 10; r.length < n; p -= step) r.splice(1, 0, p);
    return r;
  }
  const MASKS = [
    (x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => (x * y) % 2 + (x * y) % 3 === 0,
    (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0, (x, y) => ((x + y) % 2 + (x * y) % 3) % 2 === 0];

  function make(text, level) {
    const L = { L: 0, M: 1, Q: 2, H: 3 }[level];
    if (L === undefined) throw new Error('Niveau de correction invalide.');
    const bytes = Array.from(new TextEncoder().encode(text));
    let v = 1, cap = 0;
    for (;; v++) {
      if (v > 40) throw new Error('Contenu trop long pour un QR code. Raccourcissez-le ou choisissez un niveau de correction plus bas.');
      cap = Math.floor(rawModules(v) / 8) - ECW[L][v] * NB[L][v];
      if (4 + (v < 10 ? 8 : 16) + 8 * bytes.length <= cap * 8) break;
    }
    // Flux de bits : mode octets + longueur + données + terminaison + remplissage
    const bits = [];
    const put = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach(b => put(b, 8));
    put(0, Math.min(4, cap * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    for (let p = 0xEC; bits.length < cap * 8; p ^= 0xEC ^ 0x11) put(p, 8);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));

    // Blocs + correction d'erreur + entrelacement
    const nb = NB[L][v], ecl = ECW[L][v], rawCw = Math.floor(rawModules(v) / 8);
    const nShort = nb - (rawCw % nb), shortLen = Math.floor(rawCw / nb);
    const blocks = [];
    for (let i = 0, k = 0; i < nb; i++) {
      const dat = data.slice(k, k + shortLen - ecl + (i < nShort ? 0 : 1)); k += dat.length;
      const ec = rsEncode(dat, ecl);
      if (i < nShort) dat.push(0);
      blocks.push(dat.concat(ec));
    }
    const cw = [];
    for (let i = 0; i < blocks[0].length; i++)
      blocks.forEach((b, j) => { if (i !== shortLen - ecl || j >= nShort) cw.push(b[i]); });

    // Matrice
    const size = v * 4 + 17;
    const m = Array.from({ length: size }, () => new Array(size).fill(false));
    const fn = Array.from({ length: size }, () => new Array(size).fill(false));
    const set = (x, y, val) => { m[y][x] = val; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const finder = (cx, cy) => {
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
        const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy;
        if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, d !== 2 && d !== 4);
      }
    };
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    const ap = alignPos(v), na = ap.length;
    for (let i = 0; i < na; i++) for (let j = 0; j < na; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === na - 1) || (i === na - 1 && j === 0)) continue;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++)
        set(ap[i] + dx, ap[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    const drawFormat = mask => {
      const d = ([1, 0, 3, 2][L] << 3) | mask;
      let rem = d;
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const f = ((d << 10) | rem) ^ 0x5412, bit = i => ((f >>> i) & 1) === 1;
      for (let i = 0; i <= 5; i++) set(8, i, bit(i));
      set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
      set(8, size - 8, true);
    };
    drawFormat(0);
    if (v >= 7) {
      let rem = v;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
      const vb = (v << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const c = ((vb >>> i) & 1) === 1, a = size - 11 + (i % 3), b = Math.floor(i / 3);
        set(a, b, c); set(b, a, c);
      }
    }
    // Placement des données en zigzag
    const total = cw.length * 8;
    for (let i = 0, right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, y = ((right + 1) & 2) === 0 ? size - 1 - vert : vert;
        if (!fn[y][x] && i < total) { m[y][x] = ((cw[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
      }
    }
    // Choix du masque (pénalités ISO simplifiées)
    const applyMask = k => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && MASKS[k](x, y)) m[y][x] = !m[y][x]; };
    const penalty = () => {
      let p = 0;
      for (let pass = 0; pass < 2; pass++) for (let a = 0; a < size; a++) {
        let run = 1;
        for (let b = 1; b < size; b++) {
          const cur = pass ? m[b][a] : m[a][b], prev = pass ? m[b - 1][a] : m[a][b - 1];
          if (cur === prev) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1;
        }
      }
      for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++)
        if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
      const pat = /00001011101|10111010000/g, rows = m.map(r => r.map(Number).join(''));
      const cols = m[0].map((_, x) => m.map(r => +r[x]).join(''));
      rows.concat(cols).forEach(s => { p += 40 * (s.match(pat) || []).length; });
      let dark = 0; m.forEach(r => r.forEach(c => { if (c) dark++; }));
      p += Math.max(0, Math.ceil(Math.abs(dark * 20 - size * size * 10) / (size * size)) - 1) * 10;
      return p;
    };
    let best = 0, bestP = Infinity;
    for (let k = 0; k < 8; k++) {
      applyMask(k); drawFormat(k);
      const p = penalty(); if (p < bestP) { bestP = p; best = k; }
      applyMask(k);
    }
    applyMask(best); drawFormat(best);
    return { size, version: v, get: (x, y) => m[y][x] };
  }
  return { make };
})();
// </QR>

/* ============================================================
   2. OUTILS
   ============================================================ */
const $ = id => document.getElementById(id);
class UserError extends Error { constructor(msg, empty) { super(msg); this.empty = !!empty; } }
const need = (v, label) => { if (!v) throw new UserError('Renseignez : ' + label + '.', true); return v; };

function normUrl(raw) {
  let u = raw;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u;
  let o;
  try { o = new URL(u); } catch (e) { throw new UserError('Adresse URL invalide.'); }
  const okHost = o.hostname.includes('.') || o.hostname === 'localhost';
  if (!/^https?:$/.test(o.protocol) || !okHost) throw new UserError('Adresse URL invalide (http ou https requis).');
  return o.href;
}
function normTel(s) {
  const t = s.replace(/[\s().-]/g, '');
  if (!/^\+?\d{6,15}$/.test(t)) throw new UserError('Numéro invalide (6 à 15 chiffres, « + » possible).');
  return t;
}
function checkEmail(s) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) throw new UserError('Adresse e-mail invalide.');
  return s;
}
const escWifi = s => s.replace(/([\\;,:"])/g, '\\$1');
const escVc = s => s.replace(/([\\;,])/g, '\\$1').replace(/\r?\n/g, '\\n');
const short = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

/* ============================================================
   3. TYPES DE QR CODES (champs + construction du contenu)
   ============================================================ */
const TYPES = {
  url: { label: 'URL', fields: [{ id: 'url', label: 'Adresse du site', type: 'url', ph: 'https://exemple.com' }],
    build(v) { const u = normUrl(need(v.url, 'l’adresse du site')); return { payload: u, desc: u }; } },
  text: { label: 'Texte', fields: [{ id: 'text', label: 'Texte libre', type: 'textarea', ph: 'Votre texte…' }],
    build(v) { const t = need(v.text, 'le texte'); return { payload: t, desc: short(t.replace(/\s+/g, ' '), 70) }; } },
  tel: { label: 'Téléphone', fields: [{ id: 'tel', label: 'Numéro de téléphone', type: 'tel', ph: '+243 900 000 000' }],
    build(v) { const t = normTel(need(v.tel, 'le numéro')); return { payload: 'tel:' + t, desc: t }; } },
  email: { label: 'E-mail', fields: [{ id: 'email', label: 'Adresse e-mail', type: 'email', ph: 'nom@exemple.com' }],
    build(v) { const e = checkEmail(need(v.email, 'l’adresse e-mail')); return { payload: 'mailto:' + e, desc: e }; } },
  wifi: { label: 'Wi-Fi', fields: [
      { id: 'ssid', label: 'Nom du réseau (SSID)', type: 'text' },
      { id: 'sec', label: 'Sécurité', type: 'select', options: [['WPA', 'WPA/WPA2/WPA3'], ['WEP', 'WEP'], ['nopass', 'Aucune']] },
      { id: 'pass', label: 'Mot de passe', type: 'password', secret: true }],
    build(v) {
      const ssid = need(v.ssid, 'le nom du réseau'), sec = v.sec || 'WPA';
      if (sec !== 'nopass') need(v.pass, 'le mot de passe');
      return { payload: 'WIFI:T:' + sec + ';S:' + escWifi(ssid) + ';P:' + (sec === 'nopass' ? '' : escWifi(v.pass)) + ';;', desc: 'Réseau Wi-Fi : ' + ssid };
    } },
  vcard: { label: 'Contact', fields: [
      { id: 'name', label: 'Nom complet', type: 'text' }, { id: 'phone', label: 'Téléphone', type: 'tel' },
      { id: 'mail', label: 'E-mail', type: 'email' }, { id: 'org', label: 'Organisation', type: 'text' }],
    build(v) {
      const name = need(v.name, 'le nom');
      if (!v.phone && !v.mail) throw new UserError('Renseignez au moins un téléphone ou un e-mail.', true);
      const lines = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + escVc(name), 'N:;' + escVc(name) + ';;;'];
      if (v.org) lines.push('ORG:' + escVc(v.org));
      if (v.phone) lines.push('TEL:' + normTel(v.phone));
      if (v.mail) lines.push('EMAIL:' + checkEmail(v.mail));
      lines.push('END:VCARD');
      return { payload: lines.join('\r\n'), desc: 'Contact : ' + name };
    } },
  whatsapp: { label: 'WhatsApp', fields: [
      { id: 'wa', label: 'Numéro (avec indicatif) ou lien WhatsApp', type: 'text', ph: '+243900000000 ou https://wa.me/…' },
      { id: 'msg', label: 'Message prérempli (facultatif)', type: 'textarea' }],
    build(v) {
      const w = need(v.wa, 'le numéro ou le lien');
      if (/wa\.me|whatsapp\.com/i.test(w)) { const u = normUrl(w); return { payload: u, desc: 'WhatsApp : ' + u }; }
      const digits = w.replace(/[\s().+-]/g, '');
      if (!/^\d{6,15}$/.test(digits)) throw new UserError('Numéro WhatsApp invalide (indicatif pays + chiffres).');
      return { payload: 'https://wa.me/' + digits + (v.msg ? '?text=' + encodeURIComponent(v.msg) : ''), desc: 'WhatsApp : +' + digits };
    } }
};

/* ============================================================
   4. PARAMÈTRES, COULEURS, CONTRASTE
   ============================================================ */
const DEFAULTS = { size: 320, margin: 4, ecl: 'M', fg: '#09090F', bg: '#FFFFFF' };
const PALETTE = ['#09090F', '#6D28D9', '#8B5CF6', '#A78BFA', '#F5F3FF', '#FFFFFF'];
const lum = h => {
  const c = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(x => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const readOpts = () => ({ size: +$('size').value, margin: +$('margin').value, ecl: $('ecl').value, fg: $('fg').value.toUpperCase(), bg: $('bg').value.toUpperCase() });
function applyOpts(o) {
  $('size').value = o.size; $('margin').value = o.margin; $('ecl').value = o.ecl; $('fg').value = o.fg.toLowerCase(); $('bg').value = o.bg.toLowerCase();
  syncOptsUi();
}
function syncOptsUi() {
  $('sizeVal').textContent = $('size').value; $('marginVal').textContent = $('margin').value;
  [['fgSw', 'fg'], ['bgSw', 'bg']].forEach(([box, inp]) => {
    $(box).querySelectorAll('.sw').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c.toLowerCase() === $(inp).value.toLowerCase())));
  });
}
function buildSwatches(box, inp) {
  PALETTE.forEach(c => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sw'; b.style.background = c; b.dataset.c = c;
    b.setAttribute('aria-label', 'Couleur ' + c);
    b.addEventListener('click', () => { $(inp).value = c.toLowerCase(); syncOptsUi(); update(false); });
    $(box).appendChild(b);
  });
}

/* ============================================================
   5. FORMULAIRE DYNAMIQUE
   ============================================================ */
let curType = 'url';
function renderTabs() {
  const box = $('typeTabs'); box.textContent = '';
  Object.keys(TYPES).forEach(k => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tab'; b.setAttribute('role', 'tab'); b.dataset.type = k;
    b.textContent = TYPES[k].label; b.setAttribute('aria-selected', String(k === curType));
    b.addEventListener('click', () => { setType(k); update(false); });
    box.appendChild(b);
  });
}
function setType(k) {
  curType = k; renderTabs();
  const form = $('dynForm'); form.textContent = '';
  TYPES[k].fields.forEach(f => {
    const lab = document.createElement('label'); lab.textContent = f.label;
    let el;
    if (f.type === 'textarea') el = document.createElement('textarea');
    else if (f.type === 'select') {
      el = document.createElement('select');
      f.options.forEach(([val, txt]) => { const o = document.createElement('option'); o.value = val; o.textContent = txt; el.appendChild(o); });
    } else { el = document.createElement('input'); el.type = f.type; }
    el.id = 'f_' + f.id; if (f.ph) el.placeholder = f.ph;
    if (f.type === 'password') el.autocomplete = 'off';
    if (f.type === 'url') el.autocapitalize = 'off';
    lab.appendChild(el); form.appendChild(lab);
  });
  const sec = $('f_sec'), pass = $('f_pass');
  if (sec) sec.addEventListener('change', () => { pass.disabled = sec.value === 'nopass'; });
}
function readFields() {
  const v = {};
  TYPES[curType].fields.forEach(f => { v[f.id] = $('f_' + f.id).value.trim(); });
  return v;
}

/* ============================================================
   6. RENDU (canvas, SVG) ET APERÇU
   ============================================================ */
let current = null;
function drawCanvas(cv, qr, px, o) {
  const total = qr.size + 2 * o.margin, ctx = cv.getContext('2d');
  cv.width = cv.height = px;
  ctx.fillStyle = o.bg; ctx.fillRect(0, 0, px, px);
  ctx.fillStyle = o.fg;
  for (let y = 0; y < qr.size; y++) for (let x = 0; x < qr.size; x++) {
    if (!qr.get(x, y)) continue;
    const x0 = Math.round((x + o.margin) * px / total), x1 = Math.round((x + 1 + o.margin) * px / total);
    const y0 = Math.round((y + o.margin) * px / total), y1 = Math.round((y + 1 + o.margin) * px / total);
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  }
}
function toSvg(qr, o) {
  const total = qr.size + 2 * o.margin; let d = '';
  for (let y = 0; y < qr.size; y++) for (let x = 0; x < qr.size; x++)
    if (qr.get(x, y)) d += 'M' + (x + o.margin) + ' ' + (y + o.margin) + 'h1v1h-1z';
  return '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total +
    '" width="1024" height="1024" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="' + o.bg + '"/><path fill="' + o.fg + '" d="' + d + '"/></svg>';
}
function setStatus(msg, kind) { const s = $('status'); s.textContent = msg; s.className = 'status ' + kind; }
function enableActions(on) { ['btnPng', 'btnSvg', 'btnShare', 'btnPrint'].forEach(id => { $(id).disabled = !on; }); }
function clearPreview(msg, kind) {
  current = null; enableActions(false); $('qrCanvas').hidden = true;
  $('metaType').textContent = ''; $('metaDesc').textContent = ''; setStatus(msg, kind);
}
/* Génère l'aperçu. save=true : validation stricte + ajout à l'historique. */
function update(save) {
  const o = readOpts(), vals = readFields(); let built;
  $('notice').textContent = '';
  try { built = TYPES[curType].build(vals); }
  catch (e) {
    if (e instanceof UserError) {
      const quiet = e.empty && !save;
      clearPreview(quiet ? 'Saisissez le contenu pour afficher l’aperçu.' : e.message, quiet ? 'hint' : 'err');
    } else clearPreview('Erreur inattendue : ' + e.message, 'err');
    return false;
  }
  const ratio = contrast(o.fg, o.bg);
  if (ratio < 3) { clearPreview('Contraste insuffisant (' + ratio.toFixed(1) + ':1, minimum 3:1) : le QR code ne serait pas lisible. Modifiez les couleurs.', 'err'); return false; }
  if (lum(o.fg) > lum(o.bg)) $('notice').textContent = 'Attention : modules plus clairs que le fond. Certains lecteurs ne scannent pas les QR codes inversés.';
  let qr;
  try { qr = QR.make(built.payload, o.ecl); } catch (e) { clearPreview(e.message, 'err'); return false; }
  try { const cv = $('qrCanvas'); cv.hidden = false; drawCanvas(cv, qr, o.size, o); }
  catch (e) { clearPreview('Impossible de dessiner le QR code : ' + e.message, 'err'); return false; }
  current = { qr, o, type: curType, desc: built.desc };
  $('metaType').textContent = TYPES[curType].label + ' :'; $('metaDesc').textContent = built.desc;
  enableActions(true); setStatus('QR code prêt.', 'ok');
  if (save) addHistory(vals, o, built.desc);
  if (save) window.ELIKYA_FEEDBACK?.completed('ELIKYA QR');
  return true;
}

/* ============================================================
   7. TÉLÉCHARGEMENT, PARTAGE, IMPRESSION
   ============================================================ */
function saveBlob(blob, name) {
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function pngBlob(cb) {
  const cv = document.createElement('canvas');
  drawCanvas(cv, current.qr, Math.max(current.o.size, 1024), current.o);
  cv.toBlob(b => cb(b), 'image/png');
}
function downloadPng() {
  if (!current) return;
  pngBlob(b => {
    if (!b) { setStatus('Échec de la création du PNG.', 'err'); return; }
    saveBlob(b, 'elikya-qr.png'); setStatus('Téléchargement de elikya-qr.png lancé.', 'ok');
  });
}
function downloadSvg() {
  if (!current) return;
  saveBlob(new Blob([toSvg(current.qr, current.o)], { type: 'image/svg+xml' }), 'elikya-qr.svg');
  setStatus('Téléchargement de elikya-qr.svg lancé.', 'ok');
}
function shareQr() {
  if (!current) return;
  pngBlob(b => {
    if (!b) { setStatus('Échec de la création du PNG.', 'err'); return; }
    const file = new File([b], 'elikya-qr.png', { type: 'image/png' });
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'QR code ELIKYA' })
        .then(() => setStatus('QR code partagé.', 'ok'))
        .catch(e => setStatus(e && e.name === 'AbortError' ? 'Partage annulé.' : 'Le partage a échoué : ' + (e && e.message || 'erreur inconnue'), e && e.name === 'AbortError' ? 'hint' : 'err'));
    } else {
      saveBlob(b, 'elikya-qr.png');
      setStatus('Partage non pris en charge par ce navigateur : le PNG a été téléchargé à la place.', 'hint');
    }
  });
}

/* ============================================================
   8. HISTORIQUE (localStorage, 20 éléments max, sans mot de passe)
   ============================================================ */
const HKEY = 'elikya-qr-history', HMAX = 20;
function loadHistory() {
  try { const a = JSON.parse(localStorage.getItem(HKEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
function storeHistory(list) {
  try { localStorage.setItem(HKEY, JSON.stringify(list.slice(0, HMAX))); return true; }
  catch (e) { $('notice').textContent = 'Historique indisponible : le stockage local du navigateur est bloqué.'; return false; }
}
function addHistory(vals, o, desc) {
  const fields = {};
  TYPES[curType].fields.forEach(f => { if (!f.secret) fields[f.id] = vals[f.id]; });
  const list = loadHistory();
  list.unshift({ id: Date.now() + '-' + Math.random().toString(36).slice(2, 7), type: curType, desc, date: new Date().toISOString(), fields, opts: o });
  if (storeHistory(list)) renderHistory();
}
function restoreItem(it) {
  if (!TYPES[it.type]) return false;
  setType(it.type);
  TYPES[it.type].fields.forEach(f => { if (!f.secret && it.fields && it.fields[f.id] != null) $('f_' + f.id).value = it.fields[f.id]; });
  const sec = $('f_sec'); if (sec) $('f_pass').disabled = sec.value === 'nopass';
  applyOpts(Object.assign({}, DEFAULTS, it.opts));
  return true;
}
function renderHistory() {
  const list = loadHistory(), ul = $('histList'); ul.textContent = '';
  $('histEmpty').hidden = list.length > 0; $('btnClear').disabled = list.length === 0;
  list.forEach(it => {
    const li = document.createElement('li'); li.className = 'hist-item';
    const info = document.createElement('div'); info.className = 'hist-info';
    const t = document.createElement('strong'); t.textContent = TYPES[it.type] ? TYPES[it.type].label : it.type;
    const d = document.createElement('span'); d.className = 'd'; d.textContent = it.desc;
    const dt = document.createElement('small'); dt.textContent = new Date(it.date).toLocaleString('fr-FR');
    info.append(t, d, dt);
    const btns = document.createElement('div'); btns.className = 'hist-btns';
    const mk = (txt, fn, cls) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small ' + (cls || ''); b.textContent = txt; b.addEventListener('click', fn); btns.appendChild(b); };
    mk('Retrouver', () => { if (restoreItem(it)) { $('dynForm').scrollIntoView({ behavior: 'smooth', block: 'center' }); } });
    mk('Régénérer', () => {
      if (!restoreItem(it)) return;
      if (it.type === 'wifi') { clearPreview('Le mot de passe Wi-Fi n’est pas conservé : saisissez-le pour régénérer ce QR code.', 'err'); $('f_pass').focus(); return; }
      update(false);
    });
    mk('Supprimer', () => { storeHistory(loadHistory().filter(x => x.id !== it.id)); renderHistory(); }, 'danger');
    li.append(info, btns); ul.appendChild(li);
  });
}
function clearHistory() {
  if (!loadHistory().length) return;
  if (!window.confirm('Effacer tout l’historique ? Cette action est définitive.')) return;
  try { localStorage.removeItem(HKEY); } catch (e) { /* ignoré */ }
  renderHistory();
}

/* ============================================================
   9. INITIALISATION
   ============================================================ */
function resetOpts() { applyOpts(DEFAULTS); update(false); }
function init() {
  if (ELIKYA_TOOLS_URL) { const a = $('toolsLink'); a.href = ELIKYA_TOOLS_URL; a.hidden = false; }
  buildSwatches('fgSw', 'fg'); buildSwatches('bgSw', 'bg');
  setType('url'); applyOpts(DEFAULTS); renderHistory();
  let timer = null;
  const live = () => { syncOptsUi(); clearTimeout(timer); timer = setTimeout(() => update(false), 150); };
  $('dynForm').addEventListener('input', live); $('dynForm').addEventListener('change', live);
  ['size', 'margin', 'ecl', 'fg', 'bg'].forEach(id => $(id).addEventListener('input', live));
  $('btnGen').addEventListener('click', () => update(true));
  $('btnReset').addEventListener('click', resetOpts);
  $('btnPng').addEventListener('click', downloadPng);
  $('btnSvg').addEventListener('click', downloadSvg);
  $('btnShare').addEventListener('click', shareQr);
  $('btnPrint').addEventListener('click', () => { if (current) window.print(); });
  $('btnClear').addEventListener('click', clearHistory);
  if (typeof QR === 'undefined' || !document.createElement('canvas').getContext) {
    $('btnGen').disabled = true;
    setStatus('Le moteur de génération n’a pas pu démarrer dans ce navigateur. Essayez un navigateur récent.', 'err');
  }
}
document.addEventListener('DOMContentLoaded', init);
