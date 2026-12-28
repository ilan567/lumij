/* Démarrage, navigation et événements.
   Pour ajouter une page : créer un fichier dans js/vues/ qui exporte { vues, actions }, puis l’ajouter à MODULES. */
import { $, $$, typo } from './lib.js';
import { S, load, save, ville, reunir } from './store.js';
import { demarrerCompte, ouvert, actif } from './compte.js';
import { ic, applyUi, actionsUi, setInstall, toast, confort, open, close, closeBtn, inFrame } from './ui.js';
import { signe } from './art.js';
import { recherche } from './recherche.js';
import { partager } from './partage.js';
import * as accueil from './vues/accueil.js';
import * as apprendre from './vues/apprendre.js';
import * as alphabet from './vues/alphabet.js';
import * as vivre from './vues/vivre.js';
import * as questions from './vues/questions.js';
import * as moi from './vues/moi.js';
import * as programmes from './vues/programmes.js';
import * as vendredi from './vues/vendredi.js';
import * as sema from './vues/semaine.js';
import * as famille from './vues/famille.js';
import * as cpt from './vues/compte.js';
import * as credits from './vues/credits.js';
import * as pas from './vues/premier-pas.js';

const MODULES = [accueil, apprendre, alphabet, vivre, questions, moi, programmes, vendredi, sema, famille, cpt, credits];
const VUES = Object.assign({}, ...MODULES.map(m => m.vues));
const ACTIONS = Object.assign({ rechercher: recherche, partager }, actionsUi, pas.actions, ...MODULES.map(m => m.actions));
/* Anciennes adresses, gardées pour les liens déjà partagés. */
const ALIAS = { parcours: 'apprendre', pratique: 'vivre', plus: 'moi', profil: 'moi', guides: 'guide' };
const NAV = [['accueil', 'Accueil', 'home'], ['apprendre', 'Apprendre', 'book'], ['vivre', 'Vivre', 'vivre'], ['guide', 'Questions', 'chat'], ['moi', 'Moi', 'user']];
const SOUS = { apprendre: ['apprendre', 'paracha', 'alphabet', 'reviser', 'lexique'], vivre: ['vivre', 'vendredi', 'moments', 'benedictions', 'calendrier'], guide: ['guide', 'faq', 'enfant'], moi: ['moi', 'journal', 'carnet', 'favoris', 'reglages'] };
/* Sans profil ni compte, on peut lire ce qu’on a reçu par lien. Ces pages et ces actions, elles, sont personnelles. */
const PERSO = new Set(['accueil', 'moi', 'journal', 'carnet', 'favoris', 'reglages', 'reviser', 'bilan']);
const PERSO_ACTES = new Set(['fini', 'defi-pris', 'defi', 'noter', 'fav', 'adopter', 'tick', 'quitter-geste', 'pg-go', 'pg-fait', 'ecrire', 'sem-fait', 'course', 'souvenir', 'garder-sam']);
const perso = r => PERSO.has(r) || (r === 'guide' && !questions.guideAbsent());
const NOMS = { apprendre: 'Parcours', vivre: 'Gestes' };

const racine = $('#app');
let visite = false, route = null, vue = null, arg = '', neuf = false;
const scrolls = new Map();
try { history.scrollRestoration = 'manual'; } catch (e) {}

function trouver(h) {
  h = ALIAS[h] || h; if (VUES[h]) return [h, VUES[h], ''];
  const p = Object.keys(VUES).filter(k => k.endsWith('-') && h.startsWith(k)).sort((a, b) => b.length - a.length)[0];
  return p ? [h, VUES[p], h.slice(p.length)] : ['accueil', VUES.accueil, ''];
}
function coque() {
  visite = !ouvert();
  racine.innerHTML = `<a class="sr" href="#contenu" data-a="contenu">Aller au contenu</a><header class="top"><div class="wrap"><a class="logo" href="#accueil" aria-label="LumiJ, accueil">${signe()}<span>LumiJ</span></a>
    <nav class="main" aria-label="Navigation principale">${NAV.map(([r, t]) => `<a href="#${r}" data-s="${r}">${t}</a>`).join('')}</nav>
    <button class="round" data-a="rechercher" aria-label="Rechercher" title="Rechercher (Ctrl K)">${ic('search')}</button><button class="round" data-a="confort" aria-label="Confort de lecture" title="Confort de lecture" style="font-family:var(--serif);font-size:1.15rem;font-weight:600">Aa</button>${inFrame ? '<claude-share></claude-share>' : ''}${visite ? '<a class="btn fort sm" href="#accueil">Commencer</a>' : ''}</div></header>
    <nav class="sub" id="sub" aria-label="Dans cette section"></nav><main id="contenu" tabindex="-1" style="outline:none"></main>${visite ? `<section class="band" id="invite" style="background:var(--voile)"><div class="wrap narrow" style="text-align:center"><h2>LumiJ peut t’accompagner pas à pas</h2><p class="big">Deux questions et un premier geste : tu recevras une semaine qui mène à ton vendredi soir, selon les usages de ta famille.</p><a class="btn" href="#accueil">Créer mon chemin ${ic('arrow')}</a></div></section>` : ''}
    <footer class="foot"><div class="wrap"><span>LumiJ, un chemin personnel dans le judaïsme</span><span>Pour une question de halakha personnelle, parle à un rav de confiance.</span><a href="#credits">Crédits des images</a><a href="#confidentialite">Confidentialité</a></div></footer>
    <nav class="tabs" aria-label="Navigation">${NAV.map(([r, t, i]) => `<a href="#${r}" data-s="${r}"><span>${ic(i)}</span>${t}</a>`).join('')}</nav>`;
}
/* Redessine la page en gardant le texte en cours de saisie, le focus et les volets ouverts. */
function render() {
  const m = $('#contenu'); if (!m || !vue) return;
  const champs = $$('input[id],textarea[id]', m).map(e => [e.id, e.value]), f = document.activeElement, cle = m.contains(f) && (f.id ? '#' + CSS.escape(f.id) : f.dataset.a && `[data-a="${f.dataset.a}"]${f.dataset.id ? `[data-id="${CSS.escape(f.dataset.id)}"]` : ''}${f.dataset.k ? `[data-k="${f.dataset.k}"]` : ''}`);
  const ouverts = $$('details', m).map(d => d.open), y = scrollY;
  dessiner(m);
  $$('details', m).forEach((d, i) => { if (i in ouverts) d.open = ouverts[i]; });
  champs.forEach(([id, v]) => { const e = document.getElementById(id); if (e && v && !e.value) e.value = v; });
  if (cle) try { $(cle, m)?.focus({ preventScroll: true }); } catch (e) {}
  if (scrollY !== y) scrollTo(0, y);
}
function dessiner(m) { m.innerHTML = typo(vue.v(arg)); vue.apres?.(app); }
function naviguer() {
  if (pas.ob?.step) return;
  close(); $('.tip')?.remove();
  const [r, v, a] = trouver(location.hash.slice(1) || 'accueil');
  if (!ouvert() && perso(r)) { route = null; return porte(); }
  if (!$('#sub') || visite === ouvert()) { cpt.fermerEcran(); coque(); route = null; }
  if (route) { scrolls.set(route, dernierY); if (vue !== v) vue.quitter?.(); }
  const meme = route === r; route = r; vue = v; arg = a;
  $$('[data-s]').forEach(x => x.dataset.s === v.s ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  const sub = $('#sub'); sub.hidden = !v.sub; const ici = r === 'guide' && questions.guideAbsent() ? 'faq' : r; if (v.sub) { sub.innerHTML = `<div class="wrap">${SOUS[v.s].filter(k => k !== 'guide' || !questions.guideAbsent()).map(k => `<a href="#${k}"${k === ici ? ' aria-current="page"' : ''}>${NOMS[k] || VUES[k].t}</a>`).join('')}</div>`; const c = $('[aria-current]', sub); if (c) c.parentElement.scrollLeft = c.offsetLeft - 40; }
  const inv = $('#invite'); if (inv) inv.hidden = !!v.sobre?.(a);
  const m = $('#contenu'); dessiner(m); m.classList.remove('enter'); void m.offsetWidth; m.classList.add('enter');
  const t = typeof v.t === 'function' ? v.t(a) : v.t; document.title = r === 'accueil' || !t ? 'LumiJ' : `${t} · LumiJ`;
  scrollTo(0, neuf || meme ? 0 : scrolls.get(r) || 0); if (neuf) m.focus({ preventScroll: true });
  neuf = false; dernierY = scrollY;
  if (cible) { const d = document.getElementById(cible); cible = null; if (d) { d.open = true; d.scrollIntoView({ block: 'start' }); } }
}
let dernierY = 0, cible = null; addEventListener('scroll', () => { dernierY = scrollY; }, { passive: true });
export const app = {
  render, go(h) { neuf = true; if (location.hash === '#' + h) naviguer(); else location.hash = h; },
  refreshConfort(el) { const d = el.closest('dialog'); if (d) { $$('.seg', d).forEach(s => s.remove()); $$('.lab', d).forEach(s => s.remove()); $('.in', d).insertAdjacentHTML('beforeend', confort()); $(`[data-a="${el.dataset.a}"][data-id="${el.dataset.id}"]`, d)?.focus(); } else render(); },
  /* Affiche le questionnaire ou l’application, selon l’état. */
  demarrer() { applyUi(); if (pas.ob?.step || cpt.enCours() && (cpt.ecranOuvert() || perso(trouver(location.hash.slice(1) || 'accueil')[0]))) return porte(); coque(); route = null; naviguer(); },
  questionnaire() { pas.commencer(); porte(); scrollTo(0, 0); }
};
/* Avant l’application : accueil, questionnaire ou compte. */
function porte() { route = null; document.title = 'LumiJ'; const f = document.activeElement, k = f?.dataset?.id; const c = !pas.ob?.step && cpt.enCours(); racine.innerHTML = typo(c ? cpt.ecranCompte() : pas.premierPas()); if (c) cpt.apresEcran(); if (k && f.dataset.a === 'ob-choix') $(`[data-id="${k}"]`)?.focus({ preventScroll: true }); }
addEventListener('hashchange', naviguer);
document.addEventListener('click', e => {
  if (!e.target.closest('.term,.tip')) $('.tip')?.remove();
  const a = e.target.closest('a[href^="#"]'), el = e.target.closest('[data-a]');
  if (a && !e.ctrlKey && !e.metaKey) { if (a.dataset.a === 'contenu') { e.preventDefault(); return $('#contenu').focus(); } neuf = true; cible = a.dataset.cible || null; if (a.getAttribute('href') === (location.hash || '#accueil')) { e.preventDefault(); naviguer(); } }
  if (el && visite && $('#sub') && PERSO_ACTES.has(el.dataset.a)) { e.preventDefault(); return void open(`<div class="in">${closeBtn}<h2>Garde ce que tu commences</h2><p>${S.profile ? 'Crée ton compte' : 'Crée ton chemin en deux minutes'} pour retrouver ta progression, tes gestes et tes notes.</p><a class="btn fort" href="#accueil">${S.profile ? 'Créer mon compte' : 'Créer mon chemin'}</a></div>`, 'low'); }
  if (el && !el.disabled) ACTIONS[el.dataset.a]?.(el, e, app);
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.br')) { e.preventDefault(); app.go('p-' + e.target.closest('.br').dataset.id); }
  if ($('#sub') && ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !e.target.closest('input,textarea,select')))) { e.preventDefault(); recherche(); }
  if (e.key === 'Escape') $('.tip')?.remove();
});
document.addEventListener('change', e => { if (e.target.id === 'ville') { S.city = e.target.value; save(); render(); } });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); setInstall(e); if (['accueil', 'moi'].includes(route)) render(); });
addEventListener('appinstalled', () => { setInstall(null); toast('LumiJ est installée. Tu la retrouves sur ton écran d’accueil.'); render(); });
/* Une app restée ouverte se met à jour toute seule au retour, si rien n’est en cours d’écriture. */
let parti = 0;
document.addEventListener('visibilitychange', () => { if (document.hidden) { parti = Date.now(); return; } if (parti && Date.now() - parti > 9e5 && !pas.ob?.step && $('#sub')) { if ($$('textarea').some(t => t.value.trim()) || $('dialog')) return; if (Date.now() - parti > 216e5 && !inFrame) location.reload(); else render(); } });

/* Deux onglets ouverts : ils partagent la même progression. */
addEventListener('storage', e => { if (e.key !== 'lumij.v1') return; if (e.newValue === null) return location.reload(); if (reunir(e.newValue) && !pas.ob?.step && !cpt.ecranOuvert()) $('#sub') ? render() : app.demarrer(); });

function start(d) {
  load(d); if (d?.ob) pas.reprendre(d.ob); cpt.brancher(app); app.demarrer(); questions.sonder(app); demarrerCompte(app);
  d?.t?.forEach(([i, v]) => { const e = document.getElementById(i); if (e && !e.value) e.value = v; });
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S, ob: pas.ob, t: $$('textarea[id],input[type=text][id]').filter(e => e.value).map(e => [e.id, e.value]) }));
if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
try { if ('serviceWorker' in navigator && !inFrame && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {}); } catch (e) {}
