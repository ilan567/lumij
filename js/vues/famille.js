/* « Ton enfant te demande » et les moments de la vie. Textes dans content/enfants.js, content/moments.js et content/semaine.js */
import { ENFANTS, POURQUOI, MOMENTS, PAROLES } from '../../content/index.js';
import { esc, norm } from '../lib.js';
import { S } from '../store.js';
import { ic, hebreu, optHebreu, clsHebreu, titres } from '../ui.js';
import { origine, choixOrigine } from './vendredi.js';

const MOMENT = Object.fromEntries(MOMENTS.map(m => [m.id, m]));
titres(r => r === 'enfant' ? ['Ton enfant te demande', 'Questions'] : r === 'moments' ? ['Les moments de la vie', 'Vivre'] : r.startsWith('m-') && MOMENT[r.slice(2)] && [MOMENT[r.slice(2)].t, 'Moments de la vie']);

/* ── Ton enfant te demande ── */
/* Les questions du vendredi soir servent déjà le lundi : on les reprend ici, sans les écrire deux fois. */
const TABLE = 'À table, le vendredi soir';
const QUESTIONS = [...POURQUOI.map((p, i) => ({ id: 'table-' + i, g: TABLE, q: p.q, r: p.enf, toi: p.x.join(' '), s: p.s })), ...ENFANTS];
const reponse = e => `<details class="more" id="e-${e.id}"><summary>${esc(e.q)}</summary><p class="dire">${esc(e.r)}</p><div class="prose"><p><b>Pour toi.</b> ${esc(e.toi)}</p>${e.s ? `<p class="small muted">Source : ${esc(e.s)}.</p>` : ''}</div></details>`;
function enfant() {
  return `<section class="band"><div class="wrap narrow"><h1>Ton enfant te demande</h1><p class="big muted">Trois phrases à lui dire, telles quelles ou avec tes mots. En dessous, ce qu’il t’est utile de savoir. Tu n’as pas besoin d’avoir toutes les réponses pour en donner une.</p>
    ${[...new Set(QUESTIONS.map(e => e.g))].map(g => `<h2 style="margin-top:40px">${esc(g)}</h2>${QUESTIONS.filter(e => e.g === g).map(reponse).join('')}`).join('')}
    <div class="garde"><p class="kick">Le plus important</p><p>Il oubliera la réponse. Il se souviendra que tu l’as écouté.</p></div></div></section>`;
}

/* ── Les moments de la vie ── */
function moments() {
  return `<section class="band"><div class="wrap narrow"><h1>Les moments de la vie</h1><p class="big muted">Il y a des jours où l’on a besoin de savoir quoi faire, tout de suite. Commence par la première partie de chaque page.</p>
    <ul class="moments">${MOMENTS.map(m => `<li><a href="#m-${m.id}"><b>${esc(m.t)}</b><span>${esc(m.c)}</span>${ic('arrow')}</a></li>`).join('')}</ul></div></section>`;
}
const liens = l => l ? `<p>${l.map(([r, t]) => `<a class="link" href="#${r}">${esc(t)}</a>`).join('<br>')}</p>` : '';
function paroles(k, o) {
  const p = PAROLES[k];
  return `<div class="paroles"><div class="row between"><h3>${esc(p.t)}</h3>${optHebreu()}</div>${p.n ? `<p class="muted">${esc(p.n)}</p>` : ''}${p[o.rite].map(hebreu).join('')}<p class="small muted">Version ${o.rite === 'a' ? 'ashkénaze' : 'séfarade'}. D’une communauté à l’autre, quelques mots changent.</p>${S.origine ? '' : `<details class="more"><summary>Choisir la version de ta famille</summary>${choixOrigine()}</details>`}</div>`;
}
function unMoment(id) {
  const m = MOMENT[id]; if (!m) return moments();
  const o = origine();
  return `<section class="band"><div class="wrap narrow ${clsHebreu()}"><a class="link" href="#moments">${ic('back')}Les moments de la vie</a><h1>${esc(m.t)}</h1><p class="big">${esc(m.lead)}</p>
    <div class="maintenant"><h2>${esc(m.now.t)}</h2><ol class="how">${m.now.l.map(([a, b]) => `<li><span><b>${esc(a)}</b> ${esc(b)}</span></li>`).join('')}</ol></div>
    ${m.e.map(e => `<section class="etape"${e.id ? ` id="${e.id}"` : ''}><h2>${esc(e.t)}</h2><div class="prose"><p>${esc(e.x)}</p>${e.l ? `<ul>${e.l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${e.o?.[S.origine] ? `<p>${esc(e.o[S.origine])}</p>` : ''}</div>${e.k ? paroles(e.k, o) : ''}${liens(e.liens)}${e.s ? `<p class="small muted">Sources : ${esc(e.s)}.</p>` : ''}</section>`).join('')}
    <div class="garde"><p class="kick">À demander à un rav</p><ul class="prose">${m.rav.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <p class="muted">Cette page donne les grandes lignes. Les usages changent d’une communauté à l’autre, et ta situation est unique : pour décider, parle à un rav.</p>${m.fin ? `<p>${esc(m.fin)}</p>` : ''}</div></section>`;
}

/* Pour la recherche. */
export const indexFamille = () => [...QUESTIONS.map(e => ['enfant', e.q, 'Ton enfant te demande', norm(e.r + ' ' + e.toi), 'e-' + e.id]), ...MOMENTS.map(m => ['m-' + m.id, m.t, 'Moments de la vie', [m.c, ...m.now.l.flat(), ...m.e.flatMap(e => [e.t, e.x, ...(e.l || [])])].join(' ')])];
export const vues = {
  enfant: { s: 'guide', t: 'Ton enfant te demande', v: enfant, sub: 1 },
  moments: { s: 'vivre', t: 'Moments de la vie', v: moments, sub: 1 },
  'm-': { s: 'vivre', t: i => MOMENT[i]?.t, v: unMoment, sobre: i => !!MOMENT[i]?.grave }
};
export const actions = {};
