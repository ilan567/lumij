/* Le questionnaire d’arrivée. */
import { $, esc } from '../lib.js';
import { S, setProfile, SIT, GOALS, MODES, LVLS, TIMES, PARC, leconsDe, pathOrder } from '../store.js';
import { ic, toast } from '../ui.js';
import { sky, flamme, scene } from '../art.js';
import { actif, relie } from '../compte.js';

export let ob = null;
export const reprendre = o => { ob = o; };
export const commencer = () => { ob = { ...vide(), step: 1 }; };
const vide = () => ({ step: 0, d: { name: '', g: '', sit: '', goals: [], mode: '', lvl: '', time: '' } });
const N = 7;
export function premierPas() {
  ob ||= vide(); const { d, step } = ob;
  if (!step) return `<div class="welcome">${sky('nuit')}<div class="c"><div>${flamme()}</div><h1>Lumi<b>J</b></h1><p class="big">Un chemin personnel pour comprendre, vivre et aimer le judaïsme. À ton rythme, depuis là où tu en es.</p><p style="margin:26px 0 12px"><button class="btn gold" data-a="ob-suite" style="min-width:230px">Commencer ${ic('arrow')}</button></p><p class="small" style="margin:0">Six questions, deux minutes${actif ? ', puis ton compte pour tout garder' : ''}.</p>${actif && !relie() ? '<button class="link" data-a="c-ouvrir" data-id="entrer">J’ai déjà un compte</button>' : actif ? '' : '<button class="link" data-a="ob-code">J’ai déjà un code de sauvegarde</button>'}<div id="ob-code" hidden><label for="restore0" class="sr">Code de sauvegarde</label><textarea id="restore0" placeholder="Colle ton code ici" style="min-height:80px"></textarea><button class="btn gold sm" data-a="restaurer" data-id="restore0" style="margin-top:10px">Restaurer</button></div></div></div>`;
  const pick = (arr, k, multi) => `<div class="stack" style="gap:10px;margin-top:22px">${arr.map(([id, t, s]) => `<button class="pick" data-a="ob-choix" data-k="${k}" data-id="${id}" data-m="${multi || ''}" aria-pressed="${multi ? d[k].includes(id) : d[k] === id}"><span class="o"></span><span><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span></button>`).join('')}</div>`;
  const corps = [null,
    () => `<h1>Comment t’appelles-tu ?</h1><p class="muted">Pour que LumiJ s’adresse à toi.</p><label for="ob-name" class="sr">Prénom</label><input type="text" id="ob-name" value="${esc(d.name)}" placeholder="Ton prénom" autocomplete="given-name" style="font-size:1.25rem;margin:8px 0 24px"><p class="lab">On s’adresse à toi…</p>${pick([['m', 'Au masculin'], ['f', 'Au féminin'], ['n', 'Peu importe']], 'g').replace('margin-top:22px', '')}<p class="small muted" style="margin-top:14px">Cela sert aussi pour certaines prières, comme Modé ani ou Moda ani.</p>`,
    () => `<h1>Où en es-tu aujourd’hui ?</h1><p class="muted">Chacun part de quelque part. Toutes les réponses sont bonnes.</p>${pick(SIT, 'sit')}`,
    () => `<h1>Qu’est-ce que tu cherches ?</h1><p class="muted">Choisis jusqu’à trois réponses.</p>${pick(GOALS, 'goals', 1)}`,
    () => `<h1>Comment comprends-tu le mieux ?</h1><p class="muted">Chaque leçon s’ouvrira sur l’angle qui te correspond.</p>${pick(MODES, 'mode')}`,
    () => `<h1>Que connais-tu déjà ?</h1><p class="muted">On adapte la profondeur, jamais la qualité.</p>${pick(LVLS, 'lvl')}`,
    () => `<h1>Combien de temps par jour ?</h1><p class="muted">Cinq minutes chaque jour valent mieux qu’une heure par mois.</p>${pick(TIMES, 'time')}`,
    () => { const ids = pathOrder(d), l = leconsDe(ids[0])[0]; return `<div class="feat" style="grid-template-columns:minmax(0,1fr)"><div style="height:210px;overflow:hidden">${scene(ids[0])}</div><div class="b"><h1>Ton chemin est prêt, ${esc(d.name.trim())}</h1><p>Chaque leçon s’ouvrira d’abord sur ${{ r: 'les raisons et les sources', c: 'le sens et ce qu’il change en toi', p: 'le concret : quoi faire, et comment' }[d.mode]}. Ta première : « ${esc(l.t)} ».</p></div></div><h2 style="margin-top:32px">L’ordre pensé pour toi</h2><ol class="how" style="margin-top:14px">${ids.map(i => `<li><span><b>${esc(PARC[i].t)}</b><br><span class="muted">${esc(PARC[i].s)}</span></span></li>`).join('')}</ol><p class="muted">Tu pourras tout changer dans les réglages.</p>`; }
  ][step]();
  return `<div class="ob"><div class="pips" role="img" aria-label="Étape ${step} sur ${N}">${Array.from({ length: N }, (_, i) => `<i class="${i < step ? 'on' : ''}"></i>`).join('')}</div><div class="in">${corps}</div><div class="foot2"><div><button class="btn ghost" data-a="ob-retour">${ic('back')}Retour</button>${step === N ? `<button class="btn gold" data-a="ob-fin">${actif && !relie() ? 'Garder ce chemin' : 'C’est parti'} ${ic('arrow')}</button>` : `<button class="btn" id="ob-next" data-a="ob-suite"${pret() ? '' : ' disabled'}>Continuer ${ic('arrow')}</button>`}</div></div></div>`;
}
const pret = () => { const d = ob.d; return [true, d.name.trim() && d.g, d.sit, d.goals.length, d.mode, d.lvl, d.time, true][ob.step]; };
document.addEventListener('input', e => { if (e.target.id === 'ob-name') { ob.d.name = e.target.value; $('#ob-next').disabled = !pret(); } });
document.addEventListener('keydown', e => { if (e.target.id === 'ob-name' && e.key === 'Enter' && pret()) $('#ob-next').click(); });
let tempo;
const aller = (n, app) => { clearTimeout(tempo); ob.step = n; app.demarrer(); scrollTo(0, 0); };
export const actions = {
  'ob-suite': (el, e, app) => aller(ob.step + 1, app),
  'ob-retour': (el, e, app) => { if (S.profile && ob.step <= 1) { ob = null; app.demarrer(); return app.go('reglages'); } aller(Math.max(0, ob.step - 1), app); },
  'ob-choix': (el, e, app) => {
    const { k, id, m } = el.dataset, d = ob.d;
    if (m) { const i = d[k].indexOf(id); if (i >= 0) d[k].splice(i, 1); else if (d[k].length < 3) d[k].push(id); else return toast('Trois choix au maximum.'); } else d[k] = id;
    app.demarrer(); const s = ob.step; if (!m && s > 1) { clearTimeout(tempo); tempo = setTimeout(() => ob?.step === s && aller(s + 1, app), 260); }
  },
  'ob-code': () => { $('#ob-code').hidden = false; $('#restore0').focus(); },
  'ob-fin': (el, e, app) => { const d = ob.d; setProfile({ name: d.name.trim(), g: d.g, sit: d.sit, goals: d.goals, mode: d.mode, lvl: d.lvl, time: d.time, order: pathOrder(d) }); ob = null; history.replaceState(null, '', '#accueil'); app.demarrer(); scrollTo(0, 0); },
  refaire: (el, e, app) => { ob = { step: 1, d: { ...vide().d, ...S.profile, goals: [...(S.profile.goals || [])] } }; app.demarrer(); scrollTo(0, 0); }
};
