/* L’arrivée : deux questions, un premier geste, puis le prénom. Le compte vient ensuite, pour garder.
   Le questionnaire complet reste dans les réglages (refaire). */
import { $, esc } from '../lib.js';
import { RAISONS, ORIGINES } from '../../content/index.js';
import { S, save, setProfile, SIT, GOALS, MODES, LVLS, TIMES, PARC, leconsDe, pathOrder } from '../store.js';
import { ic, toast } from '../ui.js';
import { scene } from '../art.js';
import { actif, relie } from '../compte.js';

export let ob = null;
export const reprendre = o => { ob = o; };
export const commencer = () => { ob = { ...vide(), court: 1, step: 1 }; };
const vide = () => ({ step: 0, d: { name: '', g: '', sit: '', goals: [], mode: '', lvl: '', time: '' } });
const N = 7;
const pick1 = (arr, k, v) => `<div class="stack" style="gap:10px;margin-top:22px">${arr.map(([id, t, s]) => `<button class="pick" data-a="ob-choix" data-k="${k}" data-id="${id}" aria-pressed="${v === id}"><span class="o"></span><span><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span></button>`).join('')}</div>`;
const prenom = d => `<label for="ob-name" class="sr">Prénom</label><input type="text" id="ob-name" value="${esc(d.name)}" placeholder="Ton prénom" autocomplete="given-name" style="font-size:1.25rem;margin:8px 0 24px"><p class="lab">On s’adresse à toi…</p>${pick1([['m', 'Au masculin'], ['f', 'Au féminin'], ['n', 'Peu importe']], 'g', d.g).replace('margin-top:22px', '')}<p class="small muted" style="margin-top:14px">Cela sert aussi pour certaines prières, comme Modé ani ou Moda ani.</p>`;
/* L’arrivée courte. Le geste ne comporte aucune bénédiction : on ne la dit qu’au moment d’allumer. */
const COURT = 4;
function court() {
  const { d, step } = ob, loin = d.sit === 'exterieur' || !S.origine || S.origine === 'nsp';
  const corps = [null,
    () => `<h1>Qu’est-ce qui t’amène ?</h1><p class="muted">Prends la phrase la plus proche de toi. Rien n’est définitif.</p>${pick1(RAISONS.map(r => [r.id, r.t, r.x]), 'raison', d.raison)}`,
    () => `<h1>D’où vient ta famille ?</h1><p class="muted">Les gestes et les textes suivront les usages de chez toi. Ta réponse reste sur cet appareil.</p>${pick1(ORIGINES.map(o => [o.id, o.t]), 'origine', S.origine)}`,
    () => `<p class="kick">Une minute, là où tu es</p><h1>${loin ? 'Un geste que des millions de personnes font le vendredi soir' : 'Tu l’as peut-être vu faire cent fois'}</h1><div class="prose"><p>Le vendredi, avant le coucher du soleil, quelqu’un allume deux bougies, puis cache ses yeux avec ses mains. Beaucoup en profitent pour penser à ceux qu’ils aiment.</p></div>
      <ol class="how prose" style="margin-top:22px"><li><span>Pose le téléphone devant toi et couvre tes yeux avec tes deux mains.</span></li><li><span>Pense à une personne. Souhaite-lui une chose, une seule, avec tes mots.</span></li><li><span>Respire, puis rouvre les yeux.</span></li></ol>
      <div class="garde"><p class="kick">Pourquoi cacher ses yeux ?</p><p>Pour que la lumière soit neuve quand on les rouvre.</p></div><p class="muted">Ce vendredi, il ne manquera que les bougies et les mots de la bénédiction. LumiJ te prépare le reste, une petite chose par jour.</p>`,
    () => `<h1>Comment t’appelles-tu ?</h1><p class="muted">Pour te retrouver demain${actif && !relie() ? '. Ensuite, un compte gardera ton chemin' : ''}.</p>${prenom(d)}`
  ][step]();
  return `<div class="ob"><div class="pips" role="img" aria-label="Étape ${step} sur ${COURT}">${Array.from({ length: COURT }, (_, i) => `<i class="${i < step ? 'on' : ''}"></i>`).join('')}</div><div class="in">${corps}</div><div class="foot2"><div><button class="btn ghost" data-a="ob-retour">${ic('back')}Retour</button>${step === COURT ? `<button class="btn fort" id="ob-next" data-a="ob-fini"${pret() ? '' : ' disabled'}>Voir ma semaine ${ic('arrow')}</button>` : `<button class="btn${step === 3 ? ' fort' : ''}" id="ob-next" data-a="ob-suite"${pret() ? '' : ' disabled'}>${step === 3 ? 'C’est fait' : 'Continuer'} ${ic('arrow')}</button>`}</div></div></div>`;
}
export function premierPas() {
  ob ||= { ...vide(), court: 1 }; const { d, step } = ob; if (step && ob.court) return court();
  if (!step) return `<div class="welcome">${scene('accueil', '', true)}<div class="c"><h1>LumiJ</h1><p class="big">La table du vendredi soir, les gestes de ta famille, et enfin le pourquoi. Une petite chose par jour, depuis là où tu en es.</p><p style="margin:26px 0 12px"><button class="btn fort" data-a="ob-suite" style="min-width:230px">Commencer ${ic('arrow')}</button></p><p class="small" style="margin:0">Deux questions, puis un premier geste. Aucun compte à créer pour commencer.</p>${actif && !relie() ? '<button class="link" data-a="c-ouvrir" data-id="entrer">J’ai déjà un compte</button>' : actif ? '' : '<button class="link" data-a="ob-code">J’ai déjà un code de sauvegarde</button>'}<div id="ob-code" hidden><label for="restore0" class="sr">Code de sauvegarde</label><textarea id="restore0" placeholder="Colle ton code ici" style="min-height:80px"></textarea><button class="btn fort sm" data-a="restaurer" data-id="restore0" style="margin-top:10px">Restaurer</button></div></div></div>`;
  const pick = (arr, k, multi) => `<div class="stack" style="gap:10px;margin-top:22px">${arr.map(([id, t, s]) => `<button class="pick" data-a="ob-choix" data-k="${k}" data-id="${id}" data-m="${multi || ''}" aria-pressed="${multi ? d[k].includes(id) : d[k] === id}"><span class="o"></span><span><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span></button>`).join('')}</div>`;
  const corps = [null,
    () => `<h1>Comment t’appelles-tu ?</h1><p class="muted">Pour que LumiJ s’adresse à toi.</p><label for="ob-name" class="sr">Prénom</label><input type="text" id="ob-name" value="${esc(d.name)}" placeholder="Ton prénom" autocomplete="given-name" style="font-size:1.25rem;margin:8px 0 24px"><p class="lab">On s’adresse à toi…</p>${pick([['m', 'Au masculin'], ['f', 'Au féminin'], ['n', 'Peu importe']], 'g').replace('margin-top:22px', '')}<p class="small muted" style="margin-top:14px">Cela sert aussi pour certaines prières, comme Modé ani ou Moda ani.</p>`,
    () => `<h1>Où en es-tu aujourd’hui ?</h1><p class="muted">Chacun part de quelque part. Toutes les réponses sont bonnes.</p>${pick(SIT, 'sit')}`,
    () => `<h1>Qu’est-ce que tu cherches ?</h1><p class="muted">Choisis jusqu’à trois réponses.</p>${pick(GOALS, 'goals', 1)}`,
    () => `<h1>Comment comprends-tu le mieux ?</h1><p class="muted">Dans chaque leçon, les explications commenceront par là.</p>${pick(MODES, 'mode')}`,
    () => `<h1>Que connais-tu déjà ?</h1><p class="muted">On adapte la profondeur, jamais la qualité.</p>${pick(LVLS, 'lvl')}`,
    () => `<h1>Combien de temps par jour ?</h1><p class="muted">Cinq minutes chaque jour valent mieux qu’une heure par mois.</p>${pick(TIMES, 'time')}`,
    () => { const ids = pathOrder(d), l = leconsDe(ids[0])[0]; return `<div class="feat" style="grid-template-columns:minmax(0,1fr)"><div style="height:210px;overflow:hidden">${scene(ids[0])}</div><div class="b"><h1>Ton chemin est prêt, ${esc(d.name.trim())}</h1><p>Chaque leçon s’ouvrira d’abord sur ${{ r: 'les raisons et les sources', c: 'le sens et ce qu’il change en toi', p: 'le concret : quoi faire, et comment' }[d.mode]}. Ta première : « ${esc(l.t)} ».</p></div></div><h2 style="margin-top:32px">L’ordre pensé pour toi</h2><ol class="how" style="margin-top:14px">${ids.map(i => `<li><span><b>${esc(PARC[i].t)}</b><br><span class="muted">${esc(PARC[i].s)}</span></span></li>`).join('')}</ol><p class="muted">Tu pourras tout changer dans les réglages.</p>`; }
  ][step]();
  return `<div class="ob"><div class="pips" role="img" aria-label="Étape ${step} sur ${N}">${Array.from({ length: N }, (_, i) => `<i class="${i < step ? 'on' : ''}"></i>`).join('')}</div><div class="in">${corps}</div><div class="foot2"><div><button class="btn ghost" data-a="ob-retour">${ic('back')}Retour</button>${step === N ? `<button class="btn fort" data-a="ob-fin">${actif && !relie() ? 'Garder ce chemin' : 'C’est parti'} ${ic('arrow')}</button>` : `<button class="btn" id="ob-next" data-a="ob-suite"${pret() ? '' : ' disabled'}>Continuer ${ic('arrow')}</button>`}</div></div></div>`;
}
const pret = () => { const d = ob.d; if (ob.court) return !![true, d.raison, S.origine, true, d.name.trim() && d.g][ob.step]; return [true, d.name.trim() && d.g, d.sit, d.goals.length, d.mode, d.lvl, d.time, true][ob.step]; };
document.addEventListener('input', e => { if (e.target.id === 'ob-name') { ob.d.name = e.target.value; $('#ob-next').disabled = !pret(); } });
document.addEventListener('keydown', e => { if (e.target.id === 'ob-name' && e.key === 'Enter' && pret()) $('#ob-next').click(); });
let tempo;
/* On ne demande pas l’origine de la famille à une personne qui n’est pas juive. */
const voisin = n => { const s = ob.step + n; return ob.court && s === 2 && ob.d.sit === 'exterieur' ? s + n : s; };
const aller = (n, app) => { clearTimeout(tempo); ob.step = n; app.demarrer(); scrollTo(0, 0); };
export const actions = {
  'ob-suite': (el, e, app) => aller(voisin(1), app),
  'ob-retour': (el, e, app) => { if (S.profile && ob.step <= 1) { ob = null; app.demarrer(); return app.go('reglages'); } aller(Math.max(0, voisin(-1)), app); },
  'ob-choix': (el, e, app) => {
    const { k, id, m } = el.dataset, d = ob.d;
    if (k === 'origine') { S.origine = id; save(); } if (k === 'raison') d.sit = RAISONS.find(r => r.id === id).sit;
    if (m) { const i = d[k].indexOf(id); if (i >= 0) d[k].splice(i, 1); else if (d[k].length < 3) d[k].push(id); else return toast('Trois choix au maximum.'); } else d[k] = id;
    app.demarrer(); const s = ob.step; if (!m && k !== 'g') { clearTimeout(tempo); tempo = setTimeout(() => ob?.step === s && aller(voisin(1), app), 260); }
  },
  'ob-code': () => { $('#ob-code').hidden = false; $('#restore0').focus(); },
  'ob-fini': (el, e, app) => { const d = ob.d, r = RAISONS.find(x => x.id === d.raison), p = { name: d.name.trim(), g: d.g, sit: r.sit, goals: [...r.goals], mode: 'c', lvl: r.lvl, time: '5' }; setProfile({ ...p, order: pathOrder(p) }); ob = null; history.replaceState(null, '', '#accueil'); app.demarrer(); scrollTo(0, 0); },
  'ob-fin': (el, e, app) => { const d = ob.d; setProfile({ name: d.name.trim(), g: d.g, sit: d.sit, goals: d.goals, mode: d.mode, lvl: d.lvl, time: d.time, order: pathOrder(d) }); ob = null; history.replaceState(null, '', '#accueil'); app.demarrer(); scrollTo(0, 0); },
  refaire: (el, e, app) => { ob = { step: 1, d: { ...vide().d, ...S.profile, goals: [...(S.profile.goals || [])] } }; app.demarrer(); scrollTo(0, 0); }
};
