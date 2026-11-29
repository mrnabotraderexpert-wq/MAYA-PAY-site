// « Faire ma boutique avec l'IA » : le vendeur discute avec l'assistant, qui remplit directement le profil de la vitrine,
// la bannière et les produits (en ajoutant seulement : rien n'est supprimé). Aucun bouton « Appliquer ».
// Ce que le vendeur écrit est envoyé à Google (Gemini) par l'intermédiaire du serveur MAYA-PAY, qui ne l'enregistre pas.
// La photo importée reste sur le téléphone. Tout ce que l'IA renvoie est revérifié ici avant d'être appliqué.
import { renderSvg, applyRequest, toJpeg, fitImage, readPhoto } from './banner.js';

const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const clean = (s) => String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
const num = (v, max) => { const n = Math.trunc(Number(v)); return Number.isFinite(n) && n >= 0 && n <= max ? n : null; };

export function openShopAi(h) {
  const hist = [];
  const st0 = h.state();
  let bs = { l: 0, p: 0, t: st0.name.slice(0, 40) || 'Ma boutique', s: st0.slogan.slice(0, 60), b: '', ph: '' };
  let touched = false, changed = false, busy = false;

  const back = mk('div', 'bs'), box = mk('div', 'bs-box'), prev = mk('div', 'bs-prev');
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Ma boutique avec l’IA');
  const head = mk('div', 'sa-head'), done = mk('button', 'btn primary small', 'Terminer');
  done.type = 'button';
  head.append(mk('strong', null, 'Ma boutique avec l’IA'), done);
  const log = mk('div', 'sa-log'); log.setAttribute('aria-live', 'polite');

  const ia = mk('input'), go = mk('button', 'bs-send', '→'), plus = mk('button', 'bs-plus', '+'), file = mk('input');
  const thumb = mk('span', 'bs-thumb'), timg = mk('img'), rm = mk('button', 'bs-thumb-x', '×');
  ia.type = 'text'; ia.maxLength = 300; ia.autocomplete = 'off'; ia.placeholder = 'Écrivez ici…'; ia.setAttribute('aria-label', 'Votre message');
  go.type = 'button'; go.setAttribute('aria-label', 'Envoyer');
  plus.type = 'button'; plus.setAttribute('aria-label', 'Ajouter une photo pour la bannière');
  file.type = 'file'; file.accept = 'image/*'; file.hidden = true;
  rm.type = 'button'; rm.setAttribute('aria-label', 'Retirer la photo'); timg.alt = ''; thumb.hidden = true; thumb.append(timg, rm);
  const comp = mk('div', 'bs-comp'), crow = mk('div', 'bs-comp-row');
  crow.append(plus, thumb, mk('span', 'bs-sp'), go); comp.append(ia, crow, file);
  const note = mk('p', 'hint', 'Ce que vous écrivez est envoyé à Google Gemini pour que l’assistant vous réponde. Votre photo reste sur votre téléphone.');
  box.append(head, prev, log, comp, note); back.append(box); document.body.append(back);

  const showPrev = () => {
    if (!touched && st0.bn) { const im = mk('img'); im.alt = ''; im.src = st0.bn; im.style.cssText = 'width:100%;border-radius:12px;display:block'; prev.replaceChildren(im); }
    else prev.innerHTML = renderSvg(bs);
  };
  const say = (who, text) => { const m = mk('div', 'sa-msg ' + (who === 'u' ? 'sa-u' : 'sa-a'), text); log.append(m); log.scrollTop = log.scrollHeight; return m; };
  const extra = (m, text) => {
    const box2 = mk('div', 'sa-msg sa-a'), t = mk('div', null, text), row = mk('div', 'sa-actions');
    const cp = mk('button', 'btn secondary small', 'Copier'), wa = mk('a', 'btn primary small', 'WhatsApp');
    const full = () => text + (/^https:\/\/\S+$/.test(String(h.link() || '')) ? '\n\nCommandez ici : ' + h.link() : '');
    cp.type = 'button'; cp.onclick = async () => h.toast((await h.copyText(full())) ? 'Message copié.' : 'Copie impossible : sélectionnez le texte à la main.');
    wa.target = '_blank'; wa.rel = 'noopener noreferrer'; wa.href = 'https://wa.me/?text=' + encodeURIComponent(full());
    row.append(cp, wa); box2.append(t, row); m.after(box2); log.scrollTop = log.scrollHeight;
  };
  const pushBanner = async () => {
    touched = true; showPrev();
    try { h.setBanner(await toJpeg(bs)); changed = true; return true; } catch { return false; }
  };
  const sync = () => { thumb.hidden = !bs.ph; if (bs.ph) timg.src = bs.ph; };

  const close = () => { document.removeEventListener('keydown', onKey); back.remove(); h.onDone(changed); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  done.onclick = close;

  // Applique ce que l'IA renvoie (revérifié) et retourne la liste de ce qui a été mis à jour.
  async function apply(d) {
    const got = [];
    if (d.set && typeof d.set === 'object') got.push(...h.setFields(d.set));
    if (Array.isArray(d.add_products)) {
      const items = d.add_products.slice(0, 5).map((x) => ({ n: clean(x && x.n).slice(0, 40), p: num(x && x.p, 100000000) })).filter((x) => x.n && x.p > 0);
      const r = items.length ? h.addProducts(items) : 0;
      if (r) got.push(r + (r > 1 ? ' produits' : ' produit'));
    }
    let bn = false;
    const b = d.banner && typeof d.banner === 'object' ? d.banner : {};
    const l = num(b.l, 9), p = num(b.p, 9);
    if (l != null && l !== bs.l) { bs.l = l; bn = true; }
    if (p != null && p !== bs.p) { bs.p = p; bn = true; }
    for (const [k, max] of [['t', 40], ['s', 60], ['b', 8]]) if (typeof b[k] === 'string' && clean(b[k]).slice(0, max) !== bs[k]) { bs[k] = clean(b[k]).slice(0, max); bn = true; }
    if (typeof d.img === 'string' && d.img) { try { bs.ph = await fitImage(d.img); sync(); bn = true; } catch { /* image inutilisable : on garde le reste */ } }
    if (bn && (await pushBanner())) got.push('bannière');
    return got;
  }

  async function send() {
    const q = clean(ia.value);
    if (!q || busy) return;
    ia.value = ''; say('u', q);
    const ai = h.aiConf();
    if (!ai) { say('a', 'Créez d’abord votre vitrine (bouton « Créer ma vitrine » sur la page, avec au moins un produit), puis revenez ici : l’IA a besoin de votre boutique enregistrée sur cet appareil.'); return; }
    busy = true; go.disabled = true;
    const wait = say('a', '…'); wait.classList.add('sa-wait');
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 40000);
    try {
      const { bn: _bn, ...st } = h.state(); // la bannière (image) n'est jamais envoyée
      const r = await fetch(ai.url, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
        body: JSON.stringify({ id: ai.id, key: ai.key, mode: 'shop', message: q, history: hist.slice(-8), state: st, banner: { l: bs.l, p: bs.p, t: bs.t, s: bs.s, b: bs.b }, hasPhoto: !!bs.ph }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.status === 429) throw Object.assign(new Error('limit'), { code: 'limit' });
      if (!r.ok || !d.ok) throw new Error('ai');
      const got = await apply(d);
      const reply = clean(d.reply) || (got.length ? 'C’est fait.' : 'Dites-moi en plus sur votre boutique.');
      wait.textContent = reply; wait.classList.remove('sa-wait');
      if (got.length) log.append(mk('div', 'sa-done', 'Mis à jour : ' + got.join(', ') + '.'));
      if (d.note === 'limit_img') log.append(mk('div', 'sa-done', 'Limite d’images du jour atteinte.'));
      if (typeof d.message === 'string' && d.message.trim()) extra(wait, d.message.slice(0, 900));
      hist.push({ r: 'u', t: q }, { r: 'a', t: reply });
    } catch (e) {
      wait.classList.remove('sa-wait');
      if (e && e.code === 'limit') wait.textContent = 'Limite du jour atteinte pour l’IA. Réessayez demain.';
      else {
        // L'assistant local prend le relais en silence pour la bannière (couleur, titre, pourcentage…).
        const [n, ch] = applyRequest(q, bs);
        if (ch.length) { bs = { ...n, ph: bs.ph }; wait.textContent = (await pushBanner()) ? 'C’est fait.' : 'La bannière n’a pas pu être mise à jour.'; }
        else wait.textContent = 'L’IA ne répond pas pour le moment. Réessayez dans un instant.';
      }
    } finally { clearTimeout(timer); busy = false; go.disabled = false; log.scrollTop = log.scrollHeight; ia.focus(); }
  }
  go.onclick = send;
  ia.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
  plus.onclick = () => file.click();
  file.onchange = async () => {
    const f = file.files && file.files[0]; file.value = '';
    if (!f) return;
    try { bs.ph = await readPhoto(f); sync(); say('a', (await pushBanner()) ? 'Photo ajoutée comme fond de la bannière.' : 'La photo n’a pas pu être utilisée.'); }
    catch { say('a', 'Cette photo ne peut pas être utilisée. Essayez une photo JPEG ou PNG.'); }
  };
  rm.onclick = async () => { bs.ph = ''; sync(); await pushBanner(); say('a', 'Photo retirée.'); };

  showPrev();
  say('a', st0.name ? `Bonjour ! Je prépare la boutique « ${st0.name} » avec vous. Que vendez-vous, et dans quelle ville ?` : 'Bonjour ! Je prépare votre boutique avec vous. Comment s’appelle-t-elle, et que vendez-vous ?');
  ia.focus();
}
