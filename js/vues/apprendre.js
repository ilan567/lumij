import { LECONS, PARCOURS, PARACHIOT, LEXIQUE } from '../../content/index.js';
import { $, $$, esc, norm, pl, fmtDay, parseKey, paracha, today } from '../lib.js';
import { S, save, touch, profil, LECON, PARC, ordre, toutes, prochaine, faites, leconsDe, part, ville } from '../store.js';
import { ic, favBtn, open, close, toast, titres, barre } from '../ui.js';
import { scene, menorah } from '../art.js';
import { guideAbsent } from './questions.js';
import { lieuJournal } from '../compte.js';
import { couverture, bandeParacha, voie, bandeLumiere } from './accueil.js';
import { rangeeProgs } from './programmes.js';

titres(r => r.startsWith('l-') && LECON[r.slice(2)] && [LECON[r.slice(2)].t, 'Leçon']);
titres(r => r.startsWith('par-') && PARACHIOT[r.slice(4) - 1] && [PARACHIOT[r.slice(4) - 1].n, 'Paracha']);
titres(r => r.startsWith('p-') && PARC[r.slice(2)] && [PARC[r.slice(2)].t, 'Parcours']);

function apprendre() {
  const n = prochaine(), ids = ordre(), par = paracha(ville());
  const etag = [['paracha', '<span class="he" style="font-size:1.7rem;line-height:1">פ</span>', 'Paracha', par ? `Cette semaine : ${PARACHIOT[par.n[0] - 1].n}` : 'La lecture de la semaine'], ['alphabet', '<span class="he" style="font-size:1.7rem;line-height:1">א</span>', 'Alphabet hébreu', '22 lettres, quelques minutes par jour'], ['reviser', ic('redo'), 'Réviser', 'Cinq questions sur ce que tu as lu'], ['lexique', ic('book'), 'Lexique', `${LEXIQUE.length} mots expliqués simplement`]];
  return `<section class="band"><div class="wrap">
    <h1>Apprendre</h1><p class="big muted" style="max-width:36em">Sept parcours, dans l’ordre qui te correspond. Rien n’est verrouillé : suis le chemin, ou ta curiosité.</p>
    ${n ? `<a class="feat" href="#l-${n.id}" style="text-decoration:none;color:inherit;margin:26px 0 34px">${scene(n.p)}<div class="b"><p class="kick">${esc(PARC[n.p].t)}, ${n.d} min</p><h2>${esc(n.t)}</h2><p class="muted">${esc(n.k)}</p><span class="btn fort">${Object.keys(S.done).length ? 'Continuer' : 'Commencer'} ${ic('arrow')}</span></div></a>` : ''}
    <div class="shelf" style="margin-bottom:34px">${etag.map(([r, i, t, s]) => `<a href="#${r}"><span class="ico">${i}</span><span><b>${t}</b><small>${esc(s)}</small></span></a>`).join('')}</div>
    ${rangeeProgs()}<h2>Les parcours</h2><div class="covers">${ids.map(couverture).join('')}</div>
  </div></section>${voie()}${bandeLumiere()}`;
}
function parcours(id) {
  const p = PARC[id]; if (!p) return apprendre();
  const ls = leconsDe(id), cur = ls.find(l => !S.done[l.id]), d = faites(id);
  return `<div class="top-art">${scene(id, '', true)}<div class="wrap"><a class="link" href="#apprendre">${ic('back')}Tous les parcours</a><h1>${esc(p.t)}</h1><p class="big">${esc(p.s)}</p></div></div><div class="raies"></div><section class="sheet"><div class="wrap narrow" style="padding-bottom:50px">
    ${p.i ? `<p class="prose" style="font-size:1.1rem">${p.i}</p>` : ''}
    <p class="small muted" style="margin-bottom:6px">${d === ls.length ? 'Parcours terminé. La branche est allumée.' : d ? `${d} sur ${pl(ls.length, 'leçon')}` : `${pl(ls.length, 'leçon')}, environ ${ls.reduce((a, l) => a + l.d, 0)} minutes en tout`}</p>${barre(part(id))}
    <ol class="steps">${ls.map((l, i) => `<li class="${S.done[l.id] ? 'done' : l === cur ? 'cur' : ''}"><a href="#l-${l.id}"><span class="n">${S.done[l.id] ? ic('check') : i + 1}</span><span><b>${esc(l.t)}</b><small>${esc(l.k)}</small></span><span class="m">${l.d} min</span></a></li>`).join('')}</ol>
    ${cur ? `<p style="margin-top:28px"><a class="btn fort" href="#l-${cur.id}">${d ? 'Continuer' : 'Commencer'} ${ic('arrow')}</a></p>` : ''}
  </div></section>`;
}

/* ── Leçon ── */
export const suivante = l => { const list = toutes(), i = list.indexOf(l); return list.slice(i + 1).find(x => !S.done[x.id]) || list.find(x => !S.done[x.id] && x !== l) || null; };
const ANGLES = { r: 'Comprendre', c: 'Ressentir', p: 'Pratiquer' };
let angle = null;
const reflexion = (id, l) => `<div class="sect"><h2>${l.v ? 'Et toi ?' : 'À méditer'}</h2><p class="prose">${esc(l.q)}</p><label class="sr" for="j-${id}">Ta réflexion</label><textarea id="j-${id}" placeholder="${lieuJournal()}"></textarea>
      <div class="row" style="margin-top:12px"><button class="btn ghost sm" data-a="noter" data-id="${id}">Garder dans mon journal</button>${guideAbsent() ? '' : `<button class="link" data-a="demander" data-id="${id}">Poser une question au guide</button>`}</div></div>`;
const finLecon = (id, nx) => `<div class="endbar">${S.done[id] ? `<p class="muted">Leçon terminée ${fmtDay(parseKey(S.done[id]))}.</p>${nx ? `<a class="btn fort" href="#l-${nx.id}">Suivante : ${esc(nx.t)} ${ic('arrow')}</a>` : ''}<p style="margin:14px 0 0"><a class="link" href="#reviser">Réviser en cinq questions</a></p>` : `<button class="btn fort" data-a="fini" data-id="${id}" style="min-width:min(100%,280px)">${ic('check')}J’ai terminé cette leçon</button>`}</div>`;
const tete = l => `<div class="prog" id="prog"></div><div class="top-art">${scene(l.p, '', true)}<div class="wrap"><a class="link" href="#p-${l.p}">${ic('back')}${esc(PARC[l.p].t)}</a><h1>${esc(l.t)}</h1></div></div><div class="raies"></div>`;
const citation = (id, l) => `<aside class="marge"><div class="raies"></div><p class="cit">${esc(l.src.txt)}</p><cite>${esc(l.src.ref)}</cite><br><button class="link" data-a="partager" data-id="${id}">${ic('share')}Partager en image</button></aside>`;
const recit = l => l.h ? `<aside class="marge recit2"><div class="raies"></div><h2>${esc(l.h.t)}</h2><p>${l.h.x}</p><cite>${esc(l.h.s)}</cite></aside>` : '';
const duree = (id, l) => `<div class="row small muted" style="margin:0 0 24px"><span class="row" style="gap:6px">${ic('clock')}${l.d} min</span>${favBtn('l-' + id)}</div>`;
const paras = x => [x].flat().map(y => `<p>${y}</p>`).join('');
/* La forme vécue : une scène, le pourquoi, une chose à essayer, une phrase à garder. Le détail reste, replié. */
function vecue(id, l) {
  const v = l.v;
  return `${tete(l)}<section class="sheet"><div class="wrap" style="padding-bottom:60px">
    <div class="daf">${citation(id, l)}<div class="coeur">${duree(id, l)}<div class="scene-vecue">${paras(v.sc)}</div><h2>Pourquoi</h2><div class="prose gloss">${paras(v.pq)}</div>
    <div class="garde"><p class="kick">La phrase à garder</p><p>${esc(v.m)}</p></div></div>${recit(l)}</div><article class="read">
    <div class="sect card tint"><h2 style="font-size:1.35rem">À essayer</h2><p class="big"${v.go ? '' : ' style="margin:0"'}>${esc(v.ess)}</p>${v.go ? `<a class="link" href="#${v.go[0]}">${esc(v.go[1])}</a>` : ''}</div>
    ${reflexion(id, l)}
    <div class="sect"><details class="more"${profil().lvl === '3' ? ' open' : ''}><summary>Pour comprendre en profondeur</summary><div class="prose gloss">${paras(l.e)}<h3>Les raisons</h3>${paras(l.a.r)}<h3>Ce que l’on ressent</h3>${paras(l.a.c)}<h3>En pratique</h3>${paras(l.a.p)}<h3>Encore plus loin</h3><p>${l.loin}</p></div></details></div>
    ${finLecon(id, suivante(l))}</article></div></section>`;
}
function lecon(id) {
  const l = LECON[id]; if (!l) return apprendre();
  if (l.v) return vecue(id, l);
  const a = angle?.id === id ? angle.k : profil().mode || 'r', df = S.defis[id];
  return `${tete(l)}<section class="sheet"><div class="wrap" style="padding-bottom:60px">
    <div class="daf">${citation(id, l)}
    <div class="coeur"><p class="key" style="margin-bottom:22px">${esc(l.k)}</p>${duree(id, l)}
    <div class="prose gloss">${paras(l.e)}</div></div>
    ${recit(l)}</div><article class="read">
    <div class="sect"><h2>Trois façons d’entrer</h2>
      <div class="seg" role="tablist" aria-label="Angle de lecture">${Object.keys(ANGLES).map(k => `<button role="tab" id="ong-${k}" aria-controls="angle" aria-selected="${k === a}" data-a="angle" data-id="${id}" data-k="${k}">${ANGLES[k]}</button>`).join('')}</div>
      <div class="prose gloss" id="angle" role="tabpanel" aria-labelledby="ong-${a}">${paras(l.a[a])}</div></div>
    <div class="sect"><details class="more"${profil().lvl === '3' ? ' open' : ''}><summary>Pour aller plus loin</summary><div class="prose">${l.loin}</div></details></div>
    <div class="sect card tint"><h2 style="font-size:1.35rem">Ton défi</h2><p class="big">${esc(l.defi)}</p>${df?.ok ? `<b class="row" style="gap:8px">${ic('check')}Défi relevé</b>` : df ? `<div class="row"><button class="btn sm" data-a="defi" data-id="${id}">C’est fait</button><span class="small muted">Il t’attend aussi sur l’accueil.</span></div>` : `<button class="btn sm" data-a="defi-pris" data-id="${id}">Je le relève</button>`}</div>
    ${reflexion(id, l)}
    ${finLecon(id, suivante(l))}
  </article></div></section>`;
}
export const choix = (q, rep, act, id) => q.o.map((o, k) => `<button class="opt${rep != null ? (k === q.r ? ' ok' : k === rep ? ' no' : '') : ''}" data-a="${act}" data-id="${id}" data-k="${k}"${rep != null ? ' disabled' : ''}><span>${esc(o)}</span>${rep != null && k === q.r ? ic('check') : rep === k ? ic('x') : ''}</button>`).join('') + (rep != null ? `<p class="after" role="status"><b>${rep === q.r ? 'Exact.' : 'Pas tout à fait.'}</b> ${esc(q.x)}</p>` : '');

/* Mots du lexique soulignés dans le texte, avec leur explication (niveaux 1 et 2). */
const MOTS = LEXIQUE.map(([m, d]) => [m, d, norm(m.split(/[ (,/]/)[0])]).filter(x => x[2].length > 3 && x[2] !== 'brit');
function gloser() {
  if (profil().lvl === '3') return;
  const vus = new Set();
  $$('.gloss').forEach(box => {
    const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), nodes = []; while (w.nextNode()) if (!w.currentNode.parentElement.closest('a,button')) nodes.push(w.currentNode);
    nodes.forEach(nd => {
      const re = /[\p{L}‘’]{4,}/gu; let m, last = 0, frag = null; const s = nd.data;
      while ((m = re.exec(s))) {
        const mot = m[0].replace(/^[dl]’/i, ''), hit = MOTS.find(x => x[2] === norm(mot)); if (!hit || vus.has(hit[0]) || mot === 'Torah') continue;
        vus.add(hit[0]); frag ||= document.createDocumentFragment(); const at = m.index + m[0].length - mot.length;
        const b = document.createElement('button'); b.className = 'term'; b.dataset.a = 'mot'; b.dataset.id = hit[0]; b.textContent = mot;
        frag.append(s.slice(last, at), b); last = at + mot.length;
      }
      if (frag) { frag.append(s.slice(last)); nd.replaceWith(frag); }
    });
  });
}
const lireBarre = () => { const p = $('#prog'); if (p) p.style.width = Math.min(100, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100) + '%'; };
addEventListener('scroll', lireBarre, { passive: true });

/* ── Paracha ── */
const LIVRES = { 'Béréchit': 'Genesis', 'Chemot': 'Exodus', 'Vayikra': 'Leviticus', 'Bamidbar': 'Numbers', 'Devarim': 'Deuteronomy' };
const refSef = p => `https://www.sefaria.org/${LIVRES[p.li]}.${p.r.replace(/\s/g, '').replace(/[–—]/g, '-').replace(/:/g, '.')}?lang=bi`;
function listeParacha() {
  const p = paracha(ville()), livres = [...new Set(PARACHIOT.map(x => x.li))], ici = PARACHIOT[(p?.n[0] || 1) - 1].li;
  return `${p ? bandeParacha(p) : ''}<section class="band"><div class="wrap narrow"><h1>Les 54 parachiot</h1><p class="muted">La Torah se lit en un an, une portion par semaine. Partout dans le monde, on lit la même.</p>
    ${livres.map(li => `<details class="more"${li === ici ? ' open' : ''}><summary>${esc(li)}</summary><ol class="steps" style="margin:0 0 18px">${PARACHIOT.map((x, i) => x.li === li ? `<li class="${p?.n.includes(i + 1) ? 'cur' : ''}"><a href="#par-${i + 1}"><span class="n">${i + 1}</span><span><b>${esc(x.n)}</b><small>${esc(x.r)}</small></span><span class="he" lang="he" style="font-size:1.15rem">${esc(x.he)}</span></a></li>` : '').join('')}</ol></details>`).join('')}</div></section>`;
}
function uneParacha(n) {
  n = +n; const p = PARACHIOT[n - 1]; if (!p) return listeParacha();
  const c = paracha(ville()), ici = c?.n.includes(n), r = 'par-' + n;
  return `<div class="prog" id="prog"></div><section class="par"><div class="art">${scene('torah')}</div><div class="wrap"><div class="txt"><a class="link" href="#paracha">${ic('back')}Toutes les parachiot</a><h1 style="margin-top:8px">${esc(p.n)}</h1><p class="he" style="text-align:left">${esc(p.he)}</p><p style="margin:0">${esc(p.li)} ${esc(p.r)}${ici ? (c.fete ? `. Lue le ${fmtDay(c.sat)}` : '. Lue ce Chabbat') : ''}</p></div></div></section>
    <section class="band"><div class="wrap"><article class="read"><div class="row" style="margin-bottom:26px">${favBtn(r)}<a class="btn ghost sm" href="${refSef(p)}" target="_blank" rel="noopener">Lire le texte sur Sefaria</a></div>
    <h2>Ce qui s’y passe</h2><div class="prose gloss"><p>${esc(p.s)}</p>${p.s2 ? `<p>${p.s2}</p>` : ''}</div>
    <div class="sect"><h2>Une idée pour la table</h2><div class="prose gloss"><p>${esc(p.i)}</p>${p.i2 ? `<p>${p.i2}</p>` : ''}</div></div>
    <div class="src"><p>${esc(p.q)}</p><cite>La question à poser autour de toi</cite></div>
    <div class="sect"><label class="lab" for="j-${r}">Ta réflexion</label><textarea id="j-${r}" placeholder="${lieuJournal()}"></textarea><button class="btn ghost sm" style="margin-top:12px" data-a="noter" data-id="${r}">Garder dans mon journal</button></div>
    <div class="endbar row between">${n > 1 ? `<a class="btn ghost" href="#par-${n - 1}">${ic('back')}${esc(PARACHIOT[n - 2].n)}</a>` : '<span></span>'}${n < 54 ? `<a class="btn ghost" href="#par-${n + 1}">${esc(PARACHIOT[n].n)}${ic('arrow')}</a>` : ''}</div>
  </article></div></section>`;
}

/* ── Réviser ── */
let rev = null;
const melange = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function nouvelle() {
  const lues = melange(LECONS.filter(l => S.done[l.id])).sort((a, b) => (S.quiz[b.id] !== b.quiz.r) - (S.quiz[a.id] !== a.quiz.r)).slice(0, 3);
  const qs = lues.map(l => { const o = melange(l.quiz.o); return { q: l.quiz.q, o, r: o.indexOf(l.quiz.o[l.quiz.r]), x: l.quiz.x, l: l.id }; });
  melange(LEXIQUE).slice(0, 5 - qs.length).forEach(([m, d]) => { const o = melange([d, ...melange(LEXIQUE.filter(x => x[0] !== m)).slice(0, 2).map(x => x[1])]); qs.push({ q: `Que veut dire « ${m} » ?`, o, r: o.indexOf(d), x: `${m} : ${d}` }); });
  rev = { qs: melange(qs), i: 0, rep: null, ok: 0 };
}
function reviser() {
  if (!rev) nouvelle();
  if (rev.i >= rev.qs.length) return `<section class="band"><div class="wrap narrow" style="text-align:center"><h1>${rev.ok} sur ${rev.qs.length}</h1><p class="big muted">${rev.ok === rev.qs.length ? 'Sans faute. C’est bien ancré.' : rev.ok > 2 ? 'Beau travail. Ce qui t’a échappé reviendra plus tard.' : 'Réviser sert justement à cela. Une deuxième fois, et tout devient plus clair.'}</p><div class="row" style="justify-content:center"><button class="btn fort" data-a="rev-encore">Encore cinq questions</button><a class="btn ghost" href="#accueil">Accueil</a></div></div></section>`;
  const q = rev.qs[rev.i];
  return `<section class="band"><div class="wrap narrow"><h1 class="sr">Réviser</h1><p class="muted">Question ${rev.i + 1} sur ${rev.qs.length}</p>${barre(rev.i / rev.qs.length)}<h2 style="margin:28px 0 20px">${esc(q.q)}</h2>${choix(q, rev.rep, 'rev', '')}
    ${rev.rep != null ? `<div class="row" style="margin-top:14px"><button class="btn fort" data-a="rev-suite">${rev.i + 1 < rev.qs.length ? 'Suivante' : 'Voir le résultat'} ${ic('arrow')}</button>${q.l ? `<a class="link" href="#l-${q.l}">Relire la leçon</a>` : ''}</div>` : ''}</div></section>`;
}

function lexique() {
  return `<section class="band"><div class="wrap narrow"><h1>Lexique</h1><label class="sr" for="lexq">Chercher un mot</label><input type="search" id="lexq" placeholder="Chercher un mot, par exemple Kiddouch" style="margin:6px 0 12px">
    <dl class="lex" id="lex">${[...LEXIQUE].sort((a, b) => norm(a[0]).localeCompare(norm(b[0]))).map(([w, d]) => `<div data-w="${esc(norm(w + ' ' + d))}"><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl><p class="muted" id="lexnone" hidden>Aucun mot trouvé. Essaie une autre orthographe : une même lettre hébraïque s’écrit de plusieurs façons en français.</p></div></section>`;
}
document.addEventListener('input', e => { if (e.target.id !== 'lexq') return; const q = norm(e.target.value.trim()); let n = 0; $$('#lex>div').forEach(d => { const on = d.dataset.w.includes(q); d.hidden = !on; n += on; }); $('#lexnone').hidden = n > 0; });

export function noter(id, app) {
  const ta = $('#j-' + id), t = ta.value.trim(); if (!t) { toast('Écris quelques mots d’abord.'); return ta.focus(); }
  const l = LECON[id], p = id.startsWith('par-') && PARACHIOT[id.slice(4) - 1];
  S.journal.unshift({ id: Date.now(), d: new Date().toISOString(), p: l ? l.q : p ? p.q : '', t, l: l ? id : undefined, r: l ? 'l-' + id : id }); touch(); save(); ta.value = ''; toast('Gardé dans ton journal.', 'Voir', () => app.go('journal'));
}
const apres = () => { gloser(); lireBarre(); };
export const vues = {
  apprendre: { s: 'apprendre', t: 'Apprendre', v: apprendre, sub: 1 }, paracha: { s: 'apprendre', t: 'Paracha', v: listeParacha, sub: 1 }, reviser: { s: 'apprendre', t: 'Réviser', v: reviser, sub: 1 }, lexique: { s: 'apprendre', t: 'Lexique', v: lexique, sub: 1 },
  'p-': { s: 'apprendre', t: id => PARC[id]?.t, v: parcours }, 'l-': { s: 'apprendre', t: id => LECON[id]?.t, v: lecon, apres }, 'par-': { s: 'apprendre', t: n => PARACHIOT[n - 1]?.n, v: uneParacha, apres }
};
export const actions = {
  angle: (el, e, app) => { angle = { id: el.dataset.id, k: el.dataset.k }; app.render(); },
  mot: el => { $('.tip')?.remove(); const m = LEXIQUE.find(x => x[0] === el.dataset.id), t = document.createElement('div'); t.className = 'tip pop-in'; t.setAttribute('role', 'status'); t.innerHTML = `<b>${esc(m[0])}</b>${esc(m[1])}`; document.body.append(t); const r = el.getBoundingClientRect(); t.style.left = Math.max(16, Math.min(r.left, innerWidth - t.offsetWidth - 16)) + 'px'; t.style.top = r.bottom + scrollY + 8 + 'px'; },
  noter: (el, e, app) => noter(el.dataset.id, app),
  'defi-pris': (el, e, app) => { S.defis[el.dataset.id] = { d: today() }; save(); app.render(); toast('Ton défi t’attend sur l’accueil.'); },
  defi: (el, e, app) => { const id = el.dataset.id; S.defis[id] = { ...S.defis[id], ok: today() }; touch(); save(); app.render(); toast('Défi relevé. Bravo.', 'Annuler', () => { delete S.defis[id].ok; save(); app.render(); }); },
  fini: (el, e, app) => {
    const id = el.dataset.id, l = LECON[id], av = ordre().map(x => ({ id: x, t: PARC[x].t, p: part(x) }));
    S.done[id] = today(); touch(); save(); app.render();
    const nx = suivante(l), plein = part(l.p) === 1;
    const br = av.map(b => b.id === l.p ? { ...b, p: part(l.p) } : b);
    open(`<div class="in">${menorah(br, { pick: false })}<h2>${plein ? `« ${esc(PARC[l.p].t)} » brille entièrement` : 'Une lumière de plus'}</h2><p>${plein ? 'Tu as terminé ce parcours. Prends un instant pour savourer.' : `${faites(l.p)} sur ${leconsDe(l.p).length} dans « ${esc(PARC[l.p].t)} ».`}</p><div class="stack" style="gap:10px;margin-top:20px">${nx ? `<a class="btn fort" href="#l-${nx.id}" data-a="fermer-lien">${esc(nx.t)} ${ic('arrow')}</a>` : ''}<a class="btn ghost" href="#accueil" data-a="fermer-lien">C’est assez pour aujourd’hui</a></div></div>`, 'party pop-in');
  },
  'fermer-lien': () => close(),
  rev: (el, e, app) => { const q = rev.qs[rev.i]; rev.rep = +el.dataset.k; if (q.l) S.quiz[q.l] = LECON[q.l].quiz.o.indexOf(q.o[rev.rep]); if (rev.rep === rev.qs[rev.i].r) rev.ok++; touch(); save(); app.render(); },
  'rev-suite': (el, e, app) => { rev.i++; rev.rep = null; app.render(); scrollTo(0, 0); },
  'rev-encore': (el, e, app) => { rev = null; app.render(); }
};
