/* Ta semaine vers Chabbat : une chose par jour, et le carnet de famille. Textes dans content/semaine.js */
import { JOURS_SEMAINE, POURQUOI, PHRASES, SOUVENIRS, AINES, COURSES, PARACHIOT } from '../../content/index.js';
import { $, esc, pl, fmtDay, fmtFull, fmtTime, chabbat, paracha, parseKey, weekKey, today, dans, daysBetween } from '../lib.js';
import { S, save, touch, ville } from '../store.js';
import { ic, hebreu, optHebreu, clsHebreu, toast, titres } from '../ui.js';
import { lieuJournal, ouvert } from '../compte.js';
import { origine, avis, particularites, havdala } from './vendredi.js';

titres(r => r === 'carnet' && ['Le carnet de famille', 'Moi']);
const cle = () => weekKey(new Date());
const rang = () => { const d = parseKey(cle()); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 6048e5); };
const tour = l => l[rang() % l.length];
const sem = () => S.sem[cle()] || {};
/* On n’écrit qu’ici : la semaine en cours est créée au premier geste, les anciennes sont oubliées après deux mois. */
const ecrireSem = f => { const s = S.sem[cle()] ||= {}; f(s); Object.keys(S.sem).sort().slice(0, -9).forEach(k => delete S.sem[k]); touch(); save(); };
export const jourFait = i => !!sem().f?.[i];
const aujourdhui = () => new Date().getDay();
const route = i => i === 5 ? 'vendredi' : 'j-' + i;

/* Le titre précis de la chose du jour. */
function resume(i) {
  const j = JOURS_SEMAINE[i], p = i === 0 && paracha(ville());
  if (p) return { ...j, t: p.fete ? 'La prochaine histoire' : j.t, h: PARACHIOT[p.n[0] - 1].n, x: j.x };
  if (i === 1) return { ...j, h: tour(POURQUOI).q };
  if (i === 2) return { ...j, h: tour(PHRASES).fr.replace(/\.$/, '') };
  if (i === 3) return { ...j, h: tour(SOUVENIRS) };
  return { ...j, h: j.t, t: '' };
}
/* Le panneau de tête de l’accueil. */
export function choseDuJour() {
  const i = aujourdhui(), r = resume(i), ok = jourFait(i);
  return `<div class="next"><div class="raies"></div><p class="kick">Aujourd’hui, ${r.d} min${r.t ? `. ${esc(r.t)}` : ''}</p><h2>${esc(r.h)}</h2><p>${ok ? 'C’est fait. À demain, ou reste un moment si tu en as envie.' : esc(r.x)}</p><div><a class="btn fort" href="#${route(i)}">${ok ? 'Revoir' : ['Lire', 'Découvrir', 'M’exercer', 'Raconter', 'Ouvrir la liste', 'Ouvrir ma table', 'Commencer'][i]} ${ic('arrow')}</a></div></div>`;
}
export function versChabbat(c, sh) {
  const n = daysBetween(new Date(), sh.fri), a = aujourdhui();
  return n === 0 ? `Bougies ce soir à ${fmtTime(sh.light, c.tz)}, à ${esc(c.n)}.` : `Chabbat entre ${n === 1 ? 'demain' : a === 6 ? 'vendredi prochain' : 'vendredi'} à ${fmtTime(sh.light, c.tz)}, à ${esc(c.n)}.`;
}
export function chemin() {
  const a = aujourdhui();
  return `<ol class="chemin">${JOURS_SEMAINE.map((j, i) => `<li class="${jourFait(i) ? 'on' : ''}${i === a ? ' now' : ''}${i === 5 ? ' but' : ''}"><a href="#${route(i)}"${i === a ? ' aria-current="date"' : ''}><span class="n">${jourFait(i) ? ic('check') : ''}</span><span><small>${['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi soir'][i]}</small><b>${esc(j.c)}</b></span></a></li>`).join('')}</ol>`;
}

/* ── Une page par jour ── */
const PAGES = [
  () => { const p = paracha(ville()); if (!p) return ''; const xs = p.n.map(n => PARACHIOT[n - 1]);
    return `${p.fete ? '<p class="muted">Ce Chabbat, la lecture est celle de la fête. Voici la paracha qui suivra.</p>' : ''}${xs.map(x => `<h2>${esc(x.n)}</h2><p class="he" lang="he" style="text-align:left;font-size:1.6rem">${esc(x.he)}</p><div class="prose"><p>${esc(x.s)}</p><p>${esc(x.s2)}</p></div>`).join('')}<div class="garde"><p class="kick">La question à garder pour vendredi</p><p>${esc(xs[0].q)}</p></div><p><a class="link" href="#par-${p.n[0]}">L’idée à partager à table</a></p>`; },
  () => { const p = tour(POURQUOI); return `<h2>${esc(p.q)}</h2><div class="prose">${p.x.map(y => `<p>${esc(y)}</p>`).join('')}</div><div class="garde"><p class="kick">La phrase à garder</p><p>${esc(p.m)}</p></div><div class="card tint"><p class="kick">Si un enfant te le demande</p><p class="prose" style="margin:0">${esc(p.enf)}</p></div><p class="small muted" style="margin-top:14px">Source : ${esc(p.s)}.</p>`; },
  () => { const p = tour(PHRASES); return `<h2>${esc(p.fr)}</h2><p class="muted">${esc(p.k)}</p><div style="margin:14px 0">${optHebreu()}</div>${hebreu(p)}<ol class="how prose" style="margin-top:26px"><li><span>Lis la phrase lentement, une fois, en suivant la phonétique.</span></li><li><span>Dis-la trois fois à voix basse. Se tromper ici ne compte pas.</span></li><li><span>Cache la phonétique, et essaie encore.</span></li></ol><p>${esc(p.n)}</p>`; },
  () => souvenir(tour(SOUVENIRS)),
  () => liste(),
  null,
  () => `<p class="big">Quand les étoiles sont sorties, on raccompagne Chabbat comme on raccompagne un invité.</p>${havdala(origine())}<h2 style="margin-top:40px">Que veux-tu garder ?</h2><p class="muted">De ce Chabbat, ou de cette semaine. Une phrase suffit.</p><label class="sr" for="sam">Ce que tu veux garder</label><textarea id="sam" placeholder="${lieuJournal()}"></textarea><button class="btn fort" style="margin-top:12px" data-a="garder-sam">Garder</button>`
];
function jour(i) {
  i = +i; const j = JOURS_SEMAINE[i]; if (!j || !PAGES[i]) return jour(aujourdhui() === 5 ? 4 : aujourdhui());
  const c = ville(), sh = chabbat(c), ok = jourFait(i);
  return `<section class="band"><div class="wrap narrow ${clsHebreu()}"><a class="link" href="#accueil">${ic('back')}Ta semaine</a><h1>${esc(j.t)}</h1>${i === 4 || i === 6 ? avis(particularites(c, sh)) : ''}${PAGES[i]()}
    ${i === 3 || i === 6 ? '' : `<p style="margin-top:34px"><button class="btn ${ok ? 'ghost' : 'fort'}" data-a="sem-fait" data-id="${i}" aria-pressed="${ok}">${ic('check')}${ok ? 'Fait, annuler' : 'C’est fait'}</button></p>`}</div></section>`;
}
const souvenir = q => `<h2>${esc(q)}</h2><p class="muted">Pas de souvenir ? Écris celui que tu voudrais créer, ou garde la question pour quelqu’un de ta famille.</p><label class="sr" for="souv">Ta réponse</label><textarea id="souv" placeholder="${lieuJournal()}" style="min-height:170px"></textarea><div class="row" style="margin-top:12px"><button class="btn fort" data-a="souvenir" data-q="${esc(q)}">Garder dans mon carnet</button><a class="link" href="#carnet">Voir mon carnet</a></div>`;
function liste() {
  const s = sem(), n = COURSES.flatMap(x => x[1]), d = n.filter(([id]) => s.c?.[id]).length;
  return `<p class="big muted">${d === n.length ? 'Tout est prêt.' : 'Prends ce qui te sert, laisse le reste. Deux bougies et un pain partagé, c’est déjà un vendredi soir.'}</p><p>${esc(origine().plat)}</p>
    ${COURSES.map(([t, l]) => `<h2 style="margin:30px 0 0">${t}</h2><ul class="todo">${l.map(([id, x]) => `<li><button class="tick" data-a="course" data-id="${id}" aria-pressed="${!!s.c?.[id]}" aria-label="${esc(x)}">${ic('check')}</button><div class="t">${esc(x)}</div></li>`).join('')}</ul>`).join('')}
    ${ouvert() ? `<label class="lab" for="menu" style="margin-top:26px">Ton menu, tes invités</label><textarea id="menu" placeholder="Ce que tu cuisines, qui vient, qui apporte quoi">${esc(s.m || '')}</textarea>` : ''}<p style="margin:22px 0 0"><button class="btn ghost" data-a="imprimer">Imprimer la feuille de table</button></p>`;
}
document.addEventListener('change', e => { if (e.target.id === 'menu') ecrireSem(s => { s.m = e.target.value.slice(0, 2000); }); });

/* ── Carnet de famille ── */
let choisie = '';
function carnet() {
  const l = S.journal.filter(x => x.f), faites = new Set(l.map(x => x.p)), q = choisie || SOUVENIRS.find(x => !faites.has(x)) || SOUVENIRS[0];
  return `<section class="band"><div class="wrap narrow"><h1>Le carnet de famille</h1><p class="big muted">Les plats, les airs, les prénoms, les histoires. Ce que personne d’autre ne peut écrire à ta place.</p>
    ${souvenir(q)}<details class="more" style="margin-top:26px"><summary>Choisir une autre question</summary><div class="chips" style="padding-bottom:18px">${SOUVENIRS.map(x => `<button class="chip" data-a="question" aria-pressed="${x === q}">${esc(x)}</button>`).join('')}</div></details>
    <details class="more"><summary>À demander à un aîné, tant qu’on le peut</summary><ul class="prose" style="padding-bottom:12px">${AINES.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
    <h2 style="margin-top:44px">${l.length ? pl(l.length, 'souvenir gardé', 'souvenirs gardés') : 'Ton carnet est encore vide'}</h2>${l.map(x => `<article class="entry"><h3>${esc(x.p)}</h3><p class="tx">${esc(x.t)}</p><p class="small muted" style="margin:0">${fmtFull(new Date(x.d))} <button class="link small" data-a="j-suppr" data-id="${x.id}">Supprimer</button></p></article>`).join('') || '<p class="muted">Un nom et une ville suffisent pour commencer.</p>'}</div></section>`;
}
export const vues = {
  'j-': { s: 'accueil', t: i => JOURS_SEMAINE[i]?.t, v: jour },
  carnet: { s: 'moi', t: 'Carnet de famille', v: carnet, sub: 1, quitter: () => { choisie = ''; } }
};
const noter = (app, champ, p, plus, jourFini, msg) => {
  const ta = $(champ), t = ta.value.trim(); if (!t) return ta.focus();
  S.journal.unshift({ id: Date.now(), d: new Date().toISOString(), p, t, ...plus }); ta.value = '';
  ecrireSem(s => { (s.f ||= {})[jourFini] = today(); }); app.render(); toast(msg);
};
export const actions = {
  'sem-fait': (el, e, app) => { const i = el.dataset.id; ecrireSem(s => { s.f ||= {}; if (s.f[i]) delete s.f[i]; else s.f[i] = today(); }); app.render(); },
  course: (el, e, app) => { const i = el.dataset.id; ecrireSem(s => { s.c ||= {}; if (s.c[i]) delete s.c[i]; else s.c[i] = 1; }); app.render(); },
  souvenir: (el, e, app) => { choisie = ''; noter(app, '#souv', el.dataset.q, { f: 1 }, 3, 'C’est gardé dans ton carnet de famille.'); },
  'garder-sam': (el, e, app) => noter(app, '#sam', 'Ce que je veux garder de ce Chabbat', { r: 'j-6' }, 6, 'C’est gardé. Bonne semaine.'),
  question: (el, e, app) => { choisie = SOUVENIRS.find(x => el.textContent.replace(/\s|\u2060/g, '') === x.replace(/\s/g, '')) || ''; app.render(); scrollTo(0, 0); }
};
