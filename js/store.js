/* État de la personne : un seul objet S, enregistré sur l’appareil.
   Règle d’or pour les mises à jour : ne jamais renommer une clé ni un identifiant de leçon, seulement en ajouter. */
import { PARCOURS, LECONS, GESTES, VILLES } from '../content/index.js';
import { today, keyOf, addDays, weekKey } from './lib.js';

const KEY = 'lumij.v1';
const blank = () => ({ v: 1, profile: null, done: {}, quiz: {}, prac: {}, journal: [], chat: [], city: 'paris', days: {}, created: today(), fav: {}, defis: {}, alpha: {}, ui: {} });
export let S = blank();
export let canStore = true;
const fill = d => { const b = blank(), o = Object.assign(b, d); for (const k of ['done', 'quiz', 'prac', 'days', 'fav', 'defis', 'alpha', 'ui']) if (!o[k] || typeof o[k] !== 'object') o[k] = {}; for (const k of ['journal', 'chat']) if (!Array.isArray(o[k])) o[k] = []; if (!o.profile && o._redo) o.profile = o._redo; delete o._redo; return o; };
export function load(seed) {
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch (e) { canStore = false; }
  try { S = raw ? fill(JSON.parse(raw)) : seed?.S ? fill(seed.S) : blank(); } catch (e) { S = blank(); }
}
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { canStore = false; } }
export const touch = () => { S.days[today()] = 1; };
export function setProfile(p) { S.profile = p; touch(); save(); }
export function wipe() { try { localStorage.removeItem(KEY); } catch (e) {} S = blank(); }
export const backupCode = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
export function restoreCode(code) {
  try { const d = JSON.parse(decodeURIComponent(escape(atob(code.trim())))); if (d?.v !== 1) return false; S = fill(d); save(); return true; } catch (e) { return false; }
}

/* ── Progression ── */
export const LECON = Object.fromEntries(LECONS.map(l => [l.id, l]));
export const PARC = Object.fromEntries(PARCOURS.map(p => [p.id, p]));
export const GESTE = Object.fromEntries(GESTES.map(p => [p.id, p]));
export const leconsDe = pid => LECONS.filter(l => l.p === pid);
/* Un parcours ajouté plus tard apparaît aussi chez ceux qui ont déjà un ordre enregistré. */
export const ordre = () => { const o = (S.profile?.order || []).filter(id => PARC[id]); return [...o, ...PARCOURS.map(p => p.id).filter(id => !o.includes(id))]; };
export const toutes = () => ordre().flatMap(leconsDe);
export const prochaine = () => toutes().find(l => !S.done[l.id]);
export const faites = pid => leconsDe(pid).filter(l => S.done[l.id]).length;
export const part = pid => faites(pid) / leconsDe(pid).length;
export const genre = () => S.profile?.g || 'm';
export const ville = () => VILLES.find(v => v.id === S.city) || VILLES[0];
export const jours = () => Object.keys(S.days).length;

/* ── Gestes ── */
export const cleGeste = p => p.f === 'w' ? weekKey(new Date()) : p.f === 'o' ? 'fait' : today();
export const visible = p => !(p.who === 'm' && genre() === 'f');
export const fait = p => !!S.prac[p.id]?.log?.[cleGeste(p)];
export const total = p => Object.keys(S.prac[p.id]?.log || {}).length;
export const mesGestes = () => GESTES.filter(p => S.prac[p.id] && visible(p));
export const semaine = () => { const d = addDays(new Date(), -new Date().getDay()); return Array.from({ length: 7 }, (_, i) => { const k = keyOf(addDays(d, i)); return { i, k, on: !!S.days[k], now: k === today() }; }); };

/* ── Profil ── */
export const SIT = [
  ['loin', 'Je suis juif·ve, mais j’ai grandi loin de la tradition', 'Je connais peu de choses et j’ai envie de renouer.'],
  ['racines', 'Je découvre mes racines juives', 'Une histoire familiale, des origines que je veux comprendre.'],
  ['base', 'Je pratique un peu, je veux comprendre en profondeur', 'Je fais certaines choses sans toujours savoir pourquoi.'],
  ['pratiquant', 'Je pratique et je veux approfondir', 'Je cherche plus de sens et plus de profondeur.'],
  ['exterieur', 'Je m’intéresse au judaïsme de l’extérieur', 'Je ne suis pas juif·ve, mais je veux comprendre.']
];
export const GOALS = [
  ['torah', 'Comprendre ce qu’est vraiment la Torah'], ['identite', 'Retrouver mon identité juive'], ['pratiquer', 'Commencer à pratiquer, pas à pas'], ['fetes', 'Vivre Chabbat et les fêtes'],
  ['histoire', 'Connaître l’histoire de mon peuple'], ['questions', 'Trouver des réponses à mes questions'], ['spirituel', 'Me reconnecter spirituellement']
];
export const MODES = [
  ['r', 'J’ai besoin de comprendre le pourquoi', 'Arguments, sources, logique.'],
  ['c', 'J’ai besoin de ressentir', 'Le sens, les histoires, ce que ça change en moi.'],
  ['p', 'J’ai besoin de concret', 'Quoi faire, comment, par où commencer.']
];
export const LVLS = [
  ['1', 'Je pars de zéro', 'Les mots, les bases, sans rien supposer.'],
  ['2', 'Je connais les bases', 'Chabbat, les fêtes, quelques prières.'],
  ['3', 'Je connais bien, je veux aller loin', 'Sources, débats, profondeur.']
];
export const TIMES = [['5', '5 minutes'], ['15', '15 minutes'], ['30', '30 minutes ou plus']];
export const label = (arr, id) => (arr.find(a => a[0] === id) || [])[1] || '';
export function pathOrder(pr) {
  const sc = Object.fromEntries(PARCOURS.map((p, i) => [p.id, -i * 0.01]));
  const add = (id, n) => { if (id in sc) sc[id] += n; };
  const G = { torah: ['torah', 'fond'], identite: ['histoire', 'fond'], pratiquer: ['priere', 'vivre'], fetes: ['temps'], histoire: ['histoire'], questions: ['pensee', 'fond'], spirituel: ['priere', 'pensee'] };
  (pr.goals || []).forEach(g => (G[g] || []).forEach((p, i) => add(p, i ? 1 : 2)));
  const B = { loin: { fond: 2 }, racines: { histoire: 2, fond: 1 }, base: { torah: 1, pensee: 1 }, pratiquant: { torah: 1, pensee: 2 }, exterieur: { fond: 3, histoire: 1 } }[pr.sit] || {};
  for (const k in B) add(k, B[k]);
  const ids = PARCOURS.map(p => p.id).sort((a, b) => sc[b] - sc[a]);
  return pr.lvl === '3' ? ids : ['fond', ...ids.filter(i => i !== 'fond')];
}
