// Bannières Maya Express : 10 mises en page × 10 palettes = 100 modèles.
// L'assistant local ne quitte pas le téléphone ; l'IA n'est utilisée que si le vendeur coche la case. La photo importée reste toujours sur le téléphone.
// Le résultat est un JPEG 8:3 de moins de 58 000 caractères, le même format que la bannière choisie dans la galerie.
const P = [['Or et noir', '#111111', '#2c2c2c', '#f5c542', '#ffffff'], ['Rouge vif', '#b3001b', '#ff3b30', '#ffd166', '#ffffff'],
  ['Bleu océan', '#0a3d91', '#1ea1f2', '#ffffff', '#ffffff'], ['Vert nature', '#0b6e3a', '#34c759', '#fff3b0', '#ffffff'],
  ['Violet royal', '#4a148c', '#9c27b0', '#ffd54f', '#ffffff'], ['Orange soleil', '#e65100', '#ffb300', '#ffffff', '#ffffff'],
  ['Rose doux', '#d81b60', '#ff80ab', '#ffffff', '#ffffff'], ['Turquoise', '#00796b', '#26c6da', '#ffffff', '#ffffff'],
  ['Marine et or', '#0d1b3d', '#1c3a73', '#e6b800', '#ffffff'], ['Gris moderne', '#263238', '#607d8b', '#ff7043', '#ffffff']];
const L = ['Simple', 'Cercles', 'Diagonale', 'Rayures', 'Bulles', 'Cadre', 'Vagues', 'Grand badge', 'Points', 'Triangles'];
const W = 1200, H = 450;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function renderSvg(o) {
  const [, c1, c2, a, tx] = P[o.p], l = o.l, id = 'bg' + Math.random().toString(36).slice(2, 8);
  const ph = typeof o.ph === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(o.ph) ? o.ph : '';
  const bg = ph ? `<image href="${ph}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/><rect width="${W}" height="${H}" fill="#000" opacity=".45"/>` : `<rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  let d = '', i;
  if (l === 1) d = `<circle cx="1050" cy="130" r="190" fill="${a}" opacity=".25"/><circle cx="1130" cy="370" r="120" fill="${a}" opacity=".4"/>`;
  if (l === 2) d = `<polygon points="760,0 1200,0 1200,450 560,450" fill="${a}" opacity=".22"/>`;
  if (l === 3) for (i = 0; i < 12; i++) d += `<rect x="${i * 110 - 40}" y="-60" width="40" height="570" fill="${a}" opacity=".12" transform="rotate(20 ${i * 110} 225)"/>`;
  if (l === 4) for (i = 0; i < 14; i++) d += `<circle cx="${(i * 197) % 1200}" cy="${(i * 131) % 450}" r="${30 + (i * 17) % 50}" fill="${a}" opacity=".15"/>`;
  if (l === 5) d = `<rect x="24" y="24" width="1152" height="402" fill="none" stroke="${a}" stroke-width="6"/><rect x="42" y="42" width="1116" height="366" fill="none" stroke="${a}" stroke-width="2" opacity=".6"/>`;
  if (l === 6) d = `<path d="M0 350Q300 270 600 350T1200 340V450H0Z" fill="${a}" opacity=".35"/><path d="M0 395Q300 335 600 395T1200 390V450H0Z" fill="${a}" opacity=".6"/>`;
  if (l === 7) d = `<circle cx="1040" cy="225" r="160" fill="${a}" opacity=".9"/>`;
  if (l === 8) for (i = 0; i < 60; i++) d += `<circle cx="${(i % 12) * 100 + 50}" cy="${Math.floor(i / 12) * 90 + 45}" r="6" fill="${a}" opacity=".3"/>`;
  if (l === 9) d = `<polygon points="0,450 300,450 150,230" fill="${a}" opacity=".25"/><polygon points="900,450 1200,450 1200,140" fill="${a}" opacity=".25"/><polygon points="1000,0 1200,0 1200,150" fill="${a}" opacity=".5"/>`;
  const left = [1, 2, 3, 7, 9].includes(l), x = left ? 70 : 600, an = left ? 'start' : 'middle', w = left ? (l === 7 ? 700 : 780) : 1000;
  const t = String(o.t || '').slice(0, 40), sz = Math.max(36, Math.min(96, w / (Math.max(t.length, 1) * 0.55)));
  let b = '';
  if (o.b) {
    const big = l === 7;
    b = (big ? '' : `<circle cx="1090" cy="90" r="68" fill="${a}"/>`) + `<text x="${big ? 1040 : 1090}" y="${big ? 250 : 101}" text-anchor="middle" font-size="${big ? 72 : 34}" font-weight="800" fill="${c1}">${esc(o.b)}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Arial,Helvetica,sans-serif"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>${bg}${d}<text x="${x}" y="225" text-anchor="${an}" font-size="${sz}" font-weight="800" fill="${tx}">${esc(t)}</text><text x="${x}" y="305" text-anchor="${an}" font-size="36" fill="${a}">${esc(String(o.s || '').slice(0, 60))}</text>${b}</svg>`;
}

const CATS = [[/v[êe]tement|mode|habit|robe|boubou|pagne|chaussure/, 'Nouvelle collection', 'Mode et style'],
  [/t[ée]l[ée]phone|smartphone|ordinateur|[ée]lectronique/, 'Technologie', 'Les meilleurs prix'],
  [/nourriture|restaurant|repas|cuisine|g[âa]teau/, 'Un vrai régal', 'Fait maison, livré chaud'],
  [/beaut[ée]|cosm[ée]tique|parfum|coiffure/, 'Beauté naturelle', 'Prenez soin de vous'],
  [/maison|meuble|d[ée]co/, 'Votre maison, votre style', 'Qualité garantie'],
  [/ouverture|inauguration/, 'Grande ouverture', 'Venez nombreux']];
const COL = { rouge: 1, bleu: 2, vert: 3, violet: 4, orange: 5, jaune: 5, rose: 6, turquoise: 7, marine: 8, gris: 9, noir: 0, or: 0 };
const STY = [[/simple|sobre|uni\b/, 0], [/cercle|rond/, 1], [/moderne|diagonal/, 2], [/rayure|ray[ée]/, 3], [/festif|f[êe]te|ramadan|tabaski/, 4],
  [/luxe|[ée]l[ée]gant|cadre/, 5], [/vague|mer\b|eau\b/, 6], [/point|pois/, 8], [/g[ée]om|triangle/, 9]];

// Comprend une demande en français. Retourne [nouveaux réglages, liste de ce qui a changé].
export function applyRequest(q, cur) {
  const o = { ...cur }, s = String(q || '').toLowerCase(), ch = [];
  let m;
  if ((m = q.match(/["«“](.+?)["»”]/))) { o.t = m[1].slice(0, 40); ch.push('titre'); }
  for (const k in COL) if (new RegExp(`\\b${k}(?:e|te|s|es)?\\b`).test(s)) { o.p = COL[k]; ch.push('couleur : ' + P[o.p][0]); break; }
  if (/(sans|pas de) (badge|promo)/.test(s)) { o.b = ''; ch.push('badge retiré'); }
  else if ((m = s.match(/(\d{1,2})\s?%/))) { o.b = '-' + m[1] + '%'; o.l = 7; ch.push('badge ' + o.b); }
  else if (/promo|solde|r[ée]duction/.test(s)) { o.b = 'PROMO'; o.l = 7; ch.push('badge PROMO'); }
  for (const [r, n] of STY) if (r.test(s)) { o.l = n; ch.push('style : ' + L[n]); break; }
  if (!/["«“]/.test(q)) for (const [r, t, u] of CATS) if (r.test(s)) { o.t = t; o.s = u; ch.push('textes'); break; }
  if ((m = q.match(/(\+?\d[\d ]{7,})/))) { o.s = 'Tél : ' + m[1].trim(); ch.push('téléphone'); }
  return [o, ch];
}

// SVG → JPEG 8:3, réduit jusqu'à tenir dans la limite du serveur.
export function toJpeg(o, max = 58000) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => {
      for (const [w, q] of [[640, 0.72], [560, 0.65], [480, 0.6], [400, 0.55], [320, 0.5]]) {
        const c = document.createElement('canvas');
        c.width = w; c.height = Math.round((w * H) / W);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        const d = c.toDataURL('image/jpeg', q);
        if (/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d) && d.length <= max) return res(d);
      }
      rej(new Error('too_big'));
    };
    im.onerror = () => rej(new Error('decode'));
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(renderSvg(o));
  });
}

// Appel facultatif à l'IA (fonction maya-ia). Toute erreur ou lenteur → l'appelant retombe sur l'assistant local.
async function askRemote(ai, message, cur, img = false) {
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), img ? 50000 : 14000);
  try {
    const r = await fetch(ai.url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: ai.id, key: ai.key, message, current: cur, mode: img ? 'image' : 'text' }), signal: ctrl.signal });
    const d = await r.json().catch(() => ({}));
    if (r.status === 429) throw Object.assign(new Error('limit'), { code: 'limit' });
    if (!r.ok || !d.ok) throw new Error('ai');
    return d;
  } finally { clearTimeout(timer); }
}

const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const field = (label, input) => { const f = mk('div', 'field'), lb = mk('label', '', label), w = mk('div', 'inp'); lb.htmlFor = input.id; w.append(input); f.append(lb, w); return f; };
const input = (id, ph, max) => { const i = mk('input'); i.id = id; i.type = 'text'; i.maxLength = max; i.placeholder = ph; i.autocomplete = 'off'; return i; };

// Image (photo du vendeur ou image dessinée par l'IA) → JPEG 8:3 pour le fond de la bannière, traitée sur le téléphone.
export function fitImage(src) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onerror = () => rej(new Error('decode'));
    im.onload = () => {
      const w = 640, h = 240, c = document.createElement('canvas');
      c.width = w; c.height = h;
      const k = Math.max(w / im.width, h / im.height), dw = im.width * k, dh = im.height * k;
      c.getContext('2d').drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
      for (const q of [0.72, 0.6, 0.5]) {
        const d = c.toDataURL('image/jpeg', q);
        if (/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d) && d.length <= 90000) return res(d);
      }
      rej(new Error('too_big'));
    };
    im.src = src;
  });
}
export function readPhoto(file) {
  return new Promise((res, rej) => {
    if (!file || !/^image\//.test(file.type) || file.size > 15e6) return rej(new Error('type'));
    const fr = new FileReader();
    fr.onerror = () => rej(new Error('read'));
    fr.onload = () => fitImage(fr.result).then(res, rej);
    fr.readAsDataURL(file);
  });
}

// Fenêtre de création. init : { t, s } (nom de la boutique et slogan). done(jpegDataUri) est appelé quand le vendeur valide.
export function openBannerStudio(init, done) {
  let o = { l: 0, p: 0, t: String(init.t || '').slice(0, 40) || 'Ma boutique', s: String(init.s || '').slice(0, 60), b: '' };
  const back = mk('div', 'bs'), box = mk('div', 'bs-box'), prev = mk('div', 'bs-prev');
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Créer une bannière');
  const ia = input('bs-ia', 'Que voulez-vous faire ? Ex. bannière rouge, -30%', 120), go = mk('button', 'bs-send', '→'), msg = mk('p', 'hint');
  go.type = 'button'; go.setAttribute('aria-label', 'Envoyer à l’assistant'); msg.setAttribute('aria-live', 'polite');
  ia.setAttribute('aria-label', 'Votre demande');
  const comp = mk('div', 'bs-comp'), crow = mk('div', 'bs-comp-row'), plus = mk('button', 'bs-plus', '+'), file = mk('input');
  const thumb = mk('span', 'bs-thumb'), timg = mk('img'), rm = mk('button', 'bs-thumb-x', '×');
  plus.type = 'button'; plus.setAttribute('aria-label', 'Ajouter une photo de fond');
  file.type = 'file'; file.accept = 'image/*'; file.hidden = true;
  rm.type = 'button'; rm.setAttribute('aria-label', 'Retirer la photo');
  timg.alt = ''; thumb.hidden = true; thumb.append(timg, rm);
  crow.append(plus, thumb, mk('span', 'bs-sp'), go); comp.append(ia, crow, file);
  const useAi = mk('input'), aiLab = mk('label', 'hint');
  useAi.type = 'checkbox'; useAi.id = 'bs-ai'; aiLab.htmlFor = 'bs-ai';
  const useImg = mk('input'), imgLab = mk('label', 'hint');
  useImg.type = 'checkbox'; useImg.id = 'bs-img'; imgLab.htmlFor = 'bs-img';
  imgLab.append(useImg, ' Dessiner le fond avec l’IA (3 images par jour ; votre demande est envoyée à Google et à Cloudflare)');
  aiLab.append(useAi, ' Utiliser l’IA (votre demande, le titre et le sous-titre sont envoyés à Google Gemini ; la photo reste sur votre téléphone)');
  const t = input('bs-t', 'Titre', 40), s = input('bs-s', 'Sous-titre', 60), b = input('bs-b', 'Ex. -30%', 8);
  const chips = (label, names, key, dot) => {
    const row = mk('div', 'bs-chips'); row.setAttribute('role', 'group'); row.setAttribute('aria-label', label);
    names.forEach((n, i) => {
      const c = mk('button', 'bs-chip', n); c.type = 'button';
      if (dot) { const d = mk('span', 'bs-dot'); d.style.background = P[i][2]; c.prepend(d); }
      c.onclick = () => { o[key] = i; sync(); };
      row.append(c);
    });
    return row;
  };
  const rowL = chips('Mise en page', L, 'l', false), rowP = chips('Couleurs', P.map((p) => p[0]), 'p', true);
  const ok = mk('button', 'btn primary block', 'Utiliser cette bannière'), no = mk('button', 'btn secondary block small', 'Fermer');
  ok.type = 'button'; no.type = 'button';
  const err = mk('p', 'err'); err.setAttribute('role', 'alert');
  function sync() {
    prev.innerHTML = renderSvg(o);
    t.value = o.t; s.value = o.s; b.value = o.b;
    rowL.querySelectorAll('.bs-chip').forEach((c, i) => c.setAttribute('aria-pressed', String(i === o.l)));
    rowP.querySelectorAll('.bs-chip').forEach((c, i) => c.setAttribute('aria-pressed', String(i === o.p)));
    thumb.hidden = !o.ph; if (o.ph) timg.src = o.ph;
  }
  const close = () => { document.removeEventListener('keydown', esc2); back.remove(); };
  const esc2 = (e) => { if (e.key === 'Escape') close(); };
  go.onclick = async () => {
    const q = ia.value;
    let pre = '';
    if (init.ai && (useAi.checked || useImg.checked)) {
      const wantImg = useImg.checked;
      go.disabled = true; msg.textContent = wantImg ? 'L’IA dessine votre bannière… (jusqu’à 30 secondes)' : 'L’IA réfléchit…';
      try {
        const d = await askRemote(init.ai, q, { l: o.l, p: o.p, t: o.t, s: o.s, b: o.b }, wantImg);
        o = { ...o, ...d.o };
        let extra = '';
        if (wantImg) {
          if (d.img) { try { o.ph = await fitImage(d.img); } catch { extra = ' (l’image n’a pas pu être utilisée)'; } }
          else extra = ' (image indisponible pour le moment)';
        }
        msg.textContent = (d.reply || 'Fait.') + extra; sync(); go.disabled = false; return;
      } catch (e) { pre = e.code === 'limit' ? 'Limite du jour atteinte pour l’IA. ' : ''; }
      go.disabled = false;
    }
    const [n, ch] = applyRequest(q, o); o = n;
    msg.textContent = pre + (ch.length ? 'C’est fait.' : 'Je n’ai pas compris. Précisez votre demande : une couleur, un titre entre guillemets, un pourcentage ou un type de produit.');
    sync();
  };
  plus.onclick = () => file.click();
  file.onchange = async () => {
    const f = file.files && file.files[0]; file.value = '';
    if (!f) return;
    msg.textContent = 'Préparation de la photo…';
    try { o.ph = await readPhoto(f); msg.textContent = 'Photo ajoutée comme fond de la bannière.'; sync(); }
    catch { msg.textContent = 'Cette photo ne peut pas être utilisée. Essayez une photo JPEG ou PNG.'; }
  };
  rm.onclick = () => { delete o.ph; msg.textContent = 'Photo retirée.'; sync(); };
  ia.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go.click(); } });
  [[t, 't'], [s, 's'], [b, 'b']].forEach(([el, k]) => el.addEventListener('input', () => { o[k] = el.value; prev.innerHTML = renderSvg(o); }));
  no.onclick = close;
  back.addEventListener('click', (e) => { if (e.target === back) close(); });
  ok.onclick = async () => {
    err.textContent = ''; ok.disabled = true;
    try { done(await toJpeg(o)); close(); } catch { err.textContent = 'La bannière n’a pas pu être créée. Réessayez.'; ok.disabled = false; }
  };
  const manual = mk('details', 'bs-manual');
  manual.append(mk('summary', null, 'Réglages manuels (facultatif)'), rowL, rowP, field('Titre', t), field('Sous-titre', s), field('Badge', b));
  box.append(prev, mk('p', 'hint', 'Écrivez ce que vous voulez et ajoutez une photo avec +. Mises en page, couleurs et textes sont réglés pour vous ; vous pouvez les modifier à la main plus bas.'), comp, ...(init.ai ? [aiLab, imgLab] : []), msg, manual, err, ok, no);
  back.append(box); document.body.append(back); document.addEventListener('keydown', esc2);
  sync(); ia.focus();
}
