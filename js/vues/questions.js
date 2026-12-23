import { FAQ } from '../../content/index.js';
import { $, esc, md } from '../lib.js';
import { S, save, touch, LECON, SIT, GOALS, MODES, LVLS, label } from '../store.js';
import { ic } from '../ui.js';

const SUGG = ['C’est quoi, concrètement, la Torah ?', 'Comment commencer Chabbat quand on n’en a jamais fait ?', 'Je doute. Ai-je ma place dans le judaïsme ?', 'Pourquoi tant de règles ?'];
const faqListe = () => FAQ.map(f => `<details class="more"><summary>${esc(f.q)}</summary><div class="prose">${f.a.map(p => `<p>${p}</p>`).join('')}${LECON[f.l] ? `<p><a class="link" href="#l-${f.l}" style="font-family:var(--sans);font-size:1rem">Lire la leçon liée</a></p>` : ''}</div></details>`).join('');
function faq() { return `<section class="band"><div class="wrap narrow"><h1>Les questions qu’on n’ose pas poser</h1><p class="big muted">Beaucoup de gens se les posent en silence. Voici des réponses tirées de la tradition.</p><div style="margin-top:22px">${faqListe()}</div></div></section>`; }
let brouillon = '', dispo = window.claude?.use ? null : false, occupe = false, sp = null;
export const demander = t => { brouillon = t; };
const getSample = () => sp ||= (window.claude?.use ? Promise.resolve(window.claude.use('sample')) : Promise.resolve(null)).catch(() => null);
function guide() {
  if (dispo === false) return faq();
  const m = S.chat;
  return `<section class="band" style="padding-bottom:20px"><div class="wrap narrow"><h1>Pose ta question</h1><p class="big muted">Même celle que tu n’oses pas poser ailleurs. Le guide répond à partir de la tradition, sans jugement. Pour une décision de halakha qui te concerne, il t’orientera vers un rav.</p>
    ${m.length ? '' : `<div class="chips" id="sugg" style="margin:20px 0">${SUGG.map(s => `<button class="chip" data-a="sugg">${esc(s)}</button>`).join('')}</div>`}
    <div class="chat" id="fil" aria-live="polite" style="margin-top:22px">${m.map(x => `<div class="msg ${x.r === 'a' ? 'a' : 'u'}">${x.r === 'a' ? md(x.c) : esc(x.c)}</div>`).join('')}</div></div></section>
    <div class="composer"><div class="wrap narrow"><form id="ask"><label class="sr" for="q">Ta question</label><textarea id="q" rows="1" placeholder="Ta question…"></textarea><button class="btn gold" type="submit" id="send">Envoyer</button></form><p class="small muted" style="margin:6px 0 0">Une intelligence artificielle, pas un rabbin : elle peut se tromper.${m.length ? ' <button class="link" data-a="chat-vide" style="min-height:0;padding:0">Nouvelle conversation</button>' : ''}</p></div></div>`;
}
function apres(app) {
  getSample().then(s => { const d = !!s; if (dispo !== d) { dispo = d; if (!d) app.render(); } });
  const q = $('#q'); if (!q) return;
  if (brouillon) { q.value = brouillon; brouillon = ''; q.focus(); }
  q.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('#ask').requestSubmit(); } };
  q.oninput = () => { q.style.height = 'auto'; q.style.height = Math.min(q.scrollHeight + 3, 180) + 'px'; };
  $('#ask').onsubmit = e => { e.preventDefault(); envoyer(q.value.trim(), app); };
}
function consigne() {
  const p = S.profile;
  return `Tu es le guide de LumiJ, une application francophone qui accompagne des personnes dans la (re)découverte du judaïsme : comprendre la Torah, retrouver son identité juive, avancer dans la pratique.

APPROCHE
- La Torah écrite et orale et la halakha sont ta référence. Tu les présentes avec chaleur, sans jamais juger, culpabiliser ni faire la morale. Chacun avance à son rythme et chaque pas compte.
- Sois exact. Cite tes sources (livre et verset, traité du Talmud et page, Maïmonide, Choulhan Aroukh…) seulement quand tu en es sûr ; sinon écris « selon la tradition », sans inventer de référence.
- Quand les usages diffèrent (séfarades, ashkénazes, hassidiques…), dis-le simplement.
- Pour toute décision personnelle de halakha ou pour un sujet sensible (statut juif, conversion, mariage, deuil, santé), explique les principes généraux puis invite à en parler à un rav de confiance. Si la personne semble en détresse, réponds avec douceur et oriente-la vers une personne de confiance ou un professionnel (en France, le 3114 répond jour et nuit).
- Ne prétends jamais être un rabbin. Reste dans le judaïsme et ce qui s’y rattache.
- Écris le nom divin « D.ieu » ; en translittération, écris « Hachem » ou « Ado-naï ».

PERSONNE
Prénom : ${p.name}. On s’adresse à elle ${p.g === 'f' ? 'au féminin' : p.g === 'm' ? 'au masculin' : 'de façon neutre'}, en la tutoyant.
Situation : ${label(SIT, p.sit)}. Elle cherche : ${(p.goals || []).map(x => label(GOALS, x)).join(', ')}.
Niveau : ${label(LVLS, p.lvl)}. ${p.lvl === '1' ? 'Explique chaque mot hébreu.' : p.lvl === '3' ? 'Tu peux aller en profondeur et citer davantage de sources.' : ''}
Façon de penser : ${label(MODES, p.mode)}. ${{ r: 'Privilégie les raisons, la logique et les sources.', c: 'Privilégie le sens, les récits et ce que cela change intérieurement.', p: 'Privilégie les étapes concrètes et simples.' }[p.mode] || ''}

FORME
Réponds en français, en 120 à 250 mots, en paragraphes courts, avec quelques puces si utile et **gras** pour l’idée clé. Pas de titres. Termine par un petit pas concret ou une question de réflexion.`;
}
async function envoyer(texte, app) {
  if (!texte || occupe) return;
  const sample = await getSample(); if (!sample) { dispo = false; return app.render(); }
  occupe = true; S.chat.push({ r: 'u', c: texte }); touch(); save();
  $('#sugg')?.remove(); const q = $('#q'); q.value = ''; q.style.height = '';
  $('#fil').insertAdjacentHTML('beforeend', `<div class="msg u">${esc(texte)}</div><div class="msg a"><p class="muted">Le guide réfléchit…</p></div>`);
  const b = $('#fil').lastElementChild; b.scrollIntoView({ block: 'center' }); $('#send').disabled = true;
  const msgs = S.chat.slice(-12).map(m => ({ role: m.r === 'u' ? 'user' : 'assistant', content: m.c })); while (msgs[0]?.role !== 'user') msgs.shift();
  msgs[0].content = consigne() + '\n\nQUESTION\n' + msgs[0].content;
  try {
    const res = await sample(msgs, { modelTier: 'default', cache: false, onText: ({ text: t }) => { if (t && b.isConnected) b.innerHTML = md(t); } });
    const out = (res.text || '').trim(); if (!out) throw 0; S.chat.push({ r: 'a', c: out }); save(); if (b.isConnected) b.innerHTML = md(out); else app.render();
  } catch (e) {
    S.chat.pop(); save();
    if (b.isConnected) { b.innerHTML = `<p>${esc(e?.code === 'not_granted' ? 'Le guide a besoin de ton accord pour répondre. Tu peux réessayer et accepter.' : e?.code === 'rate_limited' ? 'Beaucoup de questions arrivent en ce moment. Réessaie dans un instant.' : 'La réponse n’a pas pu arriver. Réessaie dans un instant.')}</p>`; $('#q').value = texte; }
  } finally { occupe = false; const s = $('#send'); if (s) s.disabled = false; }
}
export const vues = { guide: { s: 'guide', t: 'Le guide', v: guide, sub: 1, apres }, faq: { s: 'guide', t: 'Questions fréquentes', v: faq, sub: 1 } };
export const guideAbsent = () => dispo === false;
export const sonder = app => getSample().then(s => { dispo = !!s; });
export const actions = {
  sugg: (el, e, app) => envoyer(el.textContent, app), 'chat-vide': (el, e, app) => { const old = S.chat; S.chat = []; save(); app.render(); },
  demander: (el, e, app) => { demander(`À propos de la leçon « ${LECON[el.dataset.id].t} » : `); app.go('guide'); }
};
