/* Programmes (une petite étape par jour) et bilan (cinq repères pour se situer). Textes dans content/programmes.js */
import { PROGRAMMES, REPERES } from '../../content/index.js';
import { $, esc, pl, fmtDay, parseKey, fmtFull, today } from '../lib.js';
import { S, save, touch, profil, LECON, GESTE, PROG, etapesFaites, etapeCourante, progsEnCours, progDuJour, bilans, bilanConseille, prochaine, visible } from '../store.js';
import { ic, open, close, closeBtn, toast, titres, barre } from '../ui.js';
import { scene } from '../art.js';
import { lieuJournal } from '../compte.js';

titres(r => r.startsWith('pg-') && PROG[r.slice(3)] && [PROG[r.slice(3)].t, 'Programme']);
const PAGES = { paracha: 'La paracha de la semaine', benedictions: 'Les bénédictions', vivre: 'Tous les gestes', bilan: 'Faire le point' };
const n = (p, k) => `${p.u} ${k + 1}`;
export const conseille = () => { const p = profil(), id = ['pratiquant', 'exterieur'].includes(p.sit) ? 'clarte' : p.goals.includes('fetes') && p.sit === 'base' ? 'chabbat' : 'renouer'; return S.prog[id] ? PROGRAMMES.find(x => !S.prog[x.id])?.id : id; };

export const carteProg = p => { const d = etapesFaites(p.id), t = p.e.length; return `<a class="cover" href="#pg-${p.id}">${scene(p.art)}<div class="b"><h3>${esc(p.t)}</h3><p>${esc(p.s)}</p>${S.prog[p.id] ? `<span class="small muted" style="margin-top:auto;padding-bottom:5px">${d === t ? 'Terminé' : `${d} sur ${t}`}</span>${barre(d / t)}` : `<span class="small muted" style="margin-top:auto">${t} étapes, quelques minutes chacune</span>`}</div></a>`; };
export const rangeeProgs = () => `<h2>Programmes</h2><p class="muted" style="max-width:38em">Une petite étape par jour, pour passer de la lecture à la vie. Un jour sauté ne fait rien perdre.</p><div class="covers" style="margin-bottom:44px">${PROGRAMMES.map(carteProg).join('')}</div>`;

/* Le programme sur l’accueil. */
export function progAccueil() {
  const p = progsEnCours()[0];
  if (p) { const k = etapeCourante(p.id), ok = progDuJour(p.id); return `<a class="jour" href="#pg-${p.id}">${ok ? `<span class="n ok">${ic('check')}</span>` : `<span class="n">${k + 1}</span>`}<span><small>${esc(p.t)}</small><b>${ok ? 'C’est fait pour aujourd’hui' : esc(p.e[k][0])}</b><small>${ok ? `La suite : ${esc(p.e[k][0].toLowerCase())}` : `${n(p, k)} sur ${p.e.length}`}</small></span>${ic('arrow')}</a>`; }
  const c = PROG[conseille()]; if (!c) return '';
  return `<a class="jour" href="#pg-${c.id}"><span class="n">${ic('drapeau')}</span><span><small>Un programme pour toi</small><b>${esc(c.t)}</b><small>${esc(c.s)}</small></span>${ic('arrow')}</a>`;
}

const liens = o => [o.l && LECON[o.l] && [`l-${o.l}`, `Lire : ${LECON[o.l].t}`], o.g && GESTE[o.g] && visible(GESTE[o.g]) && [`g-${o.g}`, `Le geste : ${GESTE[o.g].t}`], o.r && [o.r, PAGES[o.r]]].filter(Boolean);
const corps = (p, k, actif) => { const [, x, faire, o] = p.e[k], ls = liens(o); return `<div class="prose"><p>${esc(x)}</p></div><div class="faire"><p class="kick">À faire</p><p>${esc(faire)}</p>${ls.length ? `<div class="row" style="margin-top:12px">${ls.map(([r, t]) => `<a class="btn ghost sm" href="#${r}">${esc(t)}</a>`).join('')}</div>` : ''}</div>${actif && o.j ? `<label class="sr" for="pg-note">Ta note</label><textarea id="pg-note" placeholder="${lieuJournal()}" style="margin-top:14px"></textarea>` : ''}`; };
function programme(id) {
  const p = PROG[id]; if (!p) return `<section class="band"><div class="wrap">${rangeeProgs()}</div></section>`;
  const s = S.prog[id], d = etapesFaites(id), t = p.e.length, c = s ? etapeCourante(id) : 0, ok = progDuJour(id), fini = s && c < 0;
  return `<div class="top-art">${scene(p.art, '', true)}<div class="wrap"><a class="link" href="#apprendre">${ic('back')}Apprendre</a><h1>${esc(p.t)}</h1><p class="big">${esc(p.s)}</p></div></div><div class="raies"></div><section class="sheet"><div class="wrap narrow" style="padding-bottom:60px">
    
    ${s ? `<p class="small muted" style="margin-bottom:6px">${fini ? `Terminé. Commencé le ${fmtDay(parseKey(s.d))}.` : `${d} sur ${pl(t, 'étape')}`}</p>${barre(d / t)}` : `<p>${esc(p.pour)}</p><p class="muted">${t} étapes, une par jour ou à ton rythme. Rien ne se perd si tu fais une pause.</p><p style="margin:26px 0 10px"><button class="btn fort" data-a="pg-go" data-id="${id}">Commencer ${ic('arrow')}</button></p>`}
    ${s && !fini ? `<div class="card etape" id="etape"><p class="kick">${ok ? 'Pour demain, ou tout de suite si tu en as envie' : `${n(p, c)} sur ${t}`}</p><h2>${esc(p.e[c][0])}</h2>${corps(p, c, true)}<p style="margin:20px 0 0"><button class="btn fort" data-a="pg-fait" data-id="${id}" data-k="${c}">${ic('check')}C’est fait</button></p></div>` : ''}
    ${fini ? `<div class="card tint" style="margin-top:28px"><h2>Tu es allé${profil().g === 'f' ? 'e' : profil().g === 'n' ? '·e' : ''} au bout</h2><p>Ce que tu as mis en place t’appartient. Prends deux minutes pour mesurer ce qui a changé.</p><div class="row"><a class="btn" href="#bilan">Faire le point</a><button class="link" data-a="pg-refaire" data-id="${id}">Refaire ce programme</button></div></div>` : ''}
    <h2 style="margin-top:44px">${s ? 'Toutes les étapes' : 'Ce qui t’attend'}</h2>
    <div>${p.e.map((e, k) => { const f = s?.f?.[k]; return `<details class="more"><summary><span><small class="muted" style="font-family:var(--sans);font-weight:500;font-size:.88rem;display:block">${n(p, k)}${f ? `, fait le ${fmtDay(parseKey(f))}` : ''}</small>${esc(e[0])}</span></summary><div style="padding-bottom:20px">${corps(p, k)}${s && !f && k !== c ? `<button class="link" data-a="pg-fait" data-id="${id}" data-k="${k}">Marquer comme faite</button>` : ''}</div></details>`; }).join('')}</div>
    ${s && !fini ? `<button class="link" style="margin-top:18px" data-a="pg-pause" data-id="${id}">${s.pause ? 'Reprendre et l’afficher sur l’accueil' : 'Mettre en pause'}</button>` : ''}
  </div></section>`;
}

/* ── Bilan ── */
const MOTS = ['Pas du tout', 'Un peu', 'À moitié', 'Plutôt', 'Tout à fait'];
let rep = [], refaire = false;
const suite = () => ({ 0: prochaine() ? ['l-' + prochaine().id, 'Ta prochaine leçon', 'Une seule idée claire suffit pour aujourd’hui.'] : ['reviser', 'Réviser', 'Cinq questions pour ancrer ce que tu sais.'], 1: ['p-histoire', 'Le parcours d’histoire', 'Le lien grandit quand on place sa propre histoire dans la grande.'], 2: ['vivre', 'Choisir un geste', 'Un seul, assez petit pour tenir même un mauvais jour.'], 3: ['l-havrouta', 'Trouver un compagnon d’étude', 'Envoie une leçon à quelqu’un et propose-lui d’en parler dix minutes.'], 4: ['pg-clarte', '7 jours pour y voir clair', 'Une semaine de questions simples pour choisir la suite.'] });
function bilan() {
  const l = bilans(), der = l.at(-1), pre = l[0];
  if (!der || refaire) return `<section class="band"><div class="wrap narrow"><h1>Faire le point</h1><p class="big muted">Cinq phrases, deux minutes. Il n’y a pas de bonne réponse : c’est une photo de toi, aujourd’hui, à comparer avec toi seul·e.</p>
    ${REPERES.map(([t, x], i) => `<fieldset class="rep"><legend><span class="kick">${esc(t)}</span>${esc(x)}</legend><div class="ech">${MOTS.map((m, k) => `<button data-a="bil" data-id="${i}" data-k="${k + 1}" aria-pressed="${rep[i] === k + 1}" aria-label="${m}">${k + 1}</button>`).join('')}</div><div class="row between small muted"><span>${MOTS[0]}</span><span>${rep[i] ? `<b>${MOTS[rep[i] - 1]}</b>` : ''}</span><span>${MOTS[4]}</span></div></fieldset>`).join('')}
    <div class="row" style="margin-top:30px"><button class="btn fort" data-a="bil-ok"${rep.filter(Boolean).length < 5 ? ' disabled' : ''}>Voir où j’en suis</button>${der ? '<button class="link" data-a="bil-non">Annuler</button>' : ''}</div></div></section>`;
  const bas = der.v.indexOf(Math.min(...der.v)), [r, t, x] = suite()[bas], plus = l.length > 1 ? REPERES.map(([a], i) => [a, der.v[i] - pre.v[i]]).filter(y => y[1] > 0) : [];
  return `<section class="band"><div class="wrap narrow"><h1>Où tu en es</h1><p class="big muted">${l.length > 1 ? plus.length ? `Depuis le ${fmtFull(new Date(pre.id))}, tu as avancé sur ${plus.length > 1 ? `${plus.length} repères` : `« ${plus[0][0]} »`}.` : 'Tes repères sont proches de la première fois. Les choses profondes bougent lentement, et parfois on devient simplement plus exigeant avec soi.' : 'Voici ta première photo. Reviens dans un mois : c’est la comparaison qui parlera.'}</p>
    <div class="mes">${REPERES.map(([a, y], i) => `<div><p><b>${esc(a)}</b><span class="small muted">${MOTS[der.v[i] - 1]}</span></p><div class="pts" role="img" aria-label="${der.v[i]} sur 5${l.length > 1 ? `, ${pre.v[i]} au départ` : ''}">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= der.v[i] ? 'on' : ''}${l.length > 1 && k === pre.v[i] ? ' dep' : ''}"></i>`).join('')}</div><small class="muted">${esc(y)}</small></div>`).join('')}</div>
    ${l.length > 1 ? `<p class="small muted"><i class="cle"></i>Ton premier point, le ${fmtFull(new Date(pre.id))}. ${pl(l.length, 'point')} en tout, le dernier le ${fmtFull(new Date(der.id))}.</p>` : ''}
    <div class="card tint" style="margin-top:30px"><p class="kick">Un pas utile maintenant</p><h2>${esc(t)}</h2><p>${esc(x)}</p><a class="btn" href="#${r}">Y aller ${ic('arrow')}</a></div>
    <button class="link" style="margin-top:22px" data-a="bil-re">Refaire le point aujourd’hui</button></div></section>`;
}
export const invitationBilan = () => bilanConseille() ? `<a class="jour mince" href="#bilan" data-a="bil-re"><span class="n">${ic('cible')}</span><span><b>Faire le point</b><small>${S.bilans.length ? 'Un mois a passé. Regarde ce qui a bougé.' : 'Cinq phrases pour te situer, deux minutes.'}</small></span>${ic('arrow')}</a>` : '';

export const vues = {
  'pg-': { s: 'apprendre', t: id => PROG[id]?.t || 'Programmes', v: programme },
  bilan: { s: 'moi', t: 'Faire le point', v: bilan, quitter: () => { rep = []; refaire = false; } }
};
const faire = (el, e, app) => {
  const { id, k } = el.dataset, p = PROG[id], ta = $('#pg-note'), t = ta && !el.closest('details') && ta.value.trim(), derniere = etapesFaites(id) === p.e.length - 1;
  if (t) { S.journal.unshift({ id: Date.now(), d: new Date().toISOString(), p: p.e[k][0], t, r: 'pg-' + id }); ta.value = ''; }
  S.prog[id].f[k] = today(); delete S.prog[id].pause; touch(); save(); app.render();
  if (!derniere) { toast(t ? 'C’est fait, et gardé dans ton journal.' : 'C’est fait.'); return $('#etape')?.scrollIntoView({ block: 'nearest' }); }
  open(`<div class="in">${closeBtn}<h2>${esc(p.t)} : tu l’as fait</h2><p>${p.e.length} étapes, une par une. C’est ainsi que l’on change pour de bon.</p><div class="row" style="justify-content:center"><a class="btn fort" href="#bilan" data-a="bil-re">Mesurer le chemin</a><button class="btn ghost" data-a="fermer">Rester ici</button></div></div>`, 'party pop-in');
};
export const actions = {
  'pg-go': (el, e, app) => { S.prog[el.dataset.id] = { d: today(), f: {} }; touch(); save(); app.render(); scrollTo(0, 0); $('#etape')?.scrollIntoView({ block: 'center' }); },
  'pg-refaire': (el, e, app) => { S.prog[el.dataset.id] = { d: today(), f: {} }; save(); app.render(); scrollTo(0, 0); },
  'pg-pause': (el, e, app) => { const s = S.prog[el.dataset.id]; if (s.pause) delete s.pause; else s.pause = 1; save(); app.render(); toast(s.pause ? 'En pause. Il t’attendra ici.' : 'C’est reparti.'); },
  'pg-fait': faire,
  bil: (el, e, app) => { rep[+el.dataset.id] = +el.dataset.k; app.render(); },
  'bil-ok': (el, e, app) => { S.bilans.push({ id: Date.now(), v: [...rep] }); rep = []; refaire = false; touch(); save(); app.render(); scrollTo(0, 0); },
  'bil-re': (el, e, app) => { rep = []; refaire = true; if (el.tagName === 'BUTTON') { app.render(); scrollTo(0, 0); } },
  'bil-non': (el, e, app) => { rep = []; refaire = false; app.render(); }
};
