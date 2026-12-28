/* Comptes : connexion et synchronisation (Firebase). Aucun affichage ici, les écrans sont dans js/vues/compte.js.
   L’appareil reste la référence immédiate : on écrit d’abord localement, puis on envoie. Tout marche donc hors connexion. */
import { COMPTES } from './config.js';
import { S, save, adopterEtat, surSave, wipe } from './store.js';
import { fusion, pareil } from './fusion.js';
import { inFrame } from './ui.js';

const CLE = 'lumij.sync', MAX = 850000;
export const actif = !!COMPTES.firebase && !inFrame;
const lire = () => { try { return actif && JSON.parse(localStorage.getItem(CLE)) || null; } catch (e) { return null; } };
/* { uid, mail, base : dernière version commune, n : son numéro, sale : changements à envoyer } */
let lien = lire(), horsLigne = false, ecoute = false, fb = null, app = null, encours = null, minuterie = 0, dernier = 0;
const noter = () => { try { lien ? localStorage.setItem(CLE, JSON.stringify(lien)) : localStorage.removeItem(CLE); } catch (e) {} };

export const compte = { user: null, etat: 'attente' }; /* etat : attente, ok, erreur, plein, expire */
export const relie = () => !!lien;
export const mail = () => compte.user?.email || lien?.mail || '';
export const ouvert = () => !!S.profile && (!actif || relie() || horsLigne || (!COMPTES.obligatoire && !!S.sansCompte));
export const continuerHorsLigne = () => { horsLigne = true; };
export const lieuJournal = () => relie() && !S.jl ? 'Écris librement. C’est gardé dans ton journal.' : 'Écris librement. Cela reste sur ton appareil.';

/* ── Firebase, chargé seulement quand on en a besoin ── */
export const charger = () => fb ||= import('./vendor/firebase.js').then(m => m.ouvrir(COMPTES.firebase, !lien)).catch(e => { fb = null; throw e; });
const MESSAGES = {
  'auth/invalid-credential': 'Adresse ou mot de passe incorrect.', 'auth/wrong-password': 'Adresse ou mot de passe incorrect.', 'auth/user-not-found': 'Adresse ou mot de passe incorrect.',
  'auth/email-already-in-use': 'Un compte existe déjà avec cette adresse. Connecte-toi, ou demande un nouveau mot de passe.',
  'auth/invalid-email': 'Cette adresse ne semble pas valide.', 'auth/missing-password': 'Écris ton mot de passe.', 'auth/weak-password': 'Choisis un mot de passe d’au moins 8 caractères.',
  'auth/too-many-requests': 'Trop d’essais à la suite. Attends quelques minutes, puis réessaie.', 'auth/user-disabled': 'Ce compte a été désactivé.',
  'auth/popup-blocked': 'Ton navigateur a bloqué la fenêtre Google. Autorise-la, ou utilise ton adresse e-mail.', 'auth/popup-closed-by-user': '', 'auth/cancelled-popup-request': '', 'auth/user-cancelled': '',
  'auth/operation-not-allowed': 'Cette façon de se connecter n’est pas encore activée.', 'auth/unauthorized-domain': 'La connexion Google n’est pas encore autorisée sur cette adresse.',
  'auth/account-exists-with-different-credential': 'Un compte existe déjà avec cette adresse. Connecte-toi avec ton mot de passe.', 'auth/user-mismatch': 'Ce n’est pas le compte ouvert ici.',
  'autre-compte': 'Cet appareil garde le chemin d’un autre compte. Connecte-toi avec celui-ci, ou déconnecte-le d’abord dans les réglages.'
};
export const message = e => MESSAGES[e?.code] ?? (!navigator.onLine || /network|unavailable|import|fetch/i.test(`${e?.code} ${e?.message}`) ? 'Connexion impossible pour l’instant. Vérifie ton réseau, puis réessaie.' : 'Quelque chose n’a pas fonctionné. Réessaie dans un instant.');

/* ── Synchronisation ── */
const LOCAL = ['chat', 'ui', 'instLater', 'sansCompte', 'origine'];
/* Ce qui part vers le compte. Le journal reste à la maison si la personne l’a demandé (S.jl). */
const envoi = (s, jl = s.jl) => { const o = JSON.parse(JSON.stringify(s)); LOCAL.forEach(k => delete o[k]); if (jl) delete o.journal; return o; };
const garder = r => { const o = { ...r }; for (const k of LOCAL) if (k in S) o[k] = S[k]; if (r.jl || !('journal' in r)) o.journal = S.journal; return o; };

export function synchroniser() { return encours ||= tour().finally(() => { encours = null; if (lien?.sale && compte.etat === 'ok') planifier(); }); }
async function tour() {
  clearTimeout(minuterie); minuterie = 0;
  if (!lien || !compte.user) return false;
  try {
    const f = await charger(), avant = envoi(S), uid = lien.uid;
    const base = lien.base, nBase = lien.n; lien.sale = false;
    const { etat, n } = await f.echanger(uid, distant => {
      if (!distant) return { etat: avant, n: 1 };
      const la = JSON.parse(distant.etat);
      if (distant.n === nBase && pareil(base, avant)) return { etat: avant, n: distant.n, rien: true };
      let r = fusion(base, avant, la); if (r.jl) delete r.journal;
      return pareil(r, la) ? { etat: r, n: distant.n, rien: true } : { etat: r, n: distant.n + 1 };
    }, MAX);
    if (!lien || lien.uid !== uid) return false;
    const pendant = envoi(S), final = pareil(pendant, avant) ? etat : fusion(avant, pendant, etat);
    const change = !pareil(final, pendant);
    lien.base = etat; lien.n = n; lien.sale = !pareil(final, etat); dernier = Date.now();
    if (change) adopterEtat(garder(final));
    noter(); dire('ok');
    if (change) app?.render();
    return true;
  } catch (e) {
    if (lien) { lien.sale = true; noter(); }
    dire(e?.code === 'plein' ? 'plein' : navigator.onLine ? 'erreur' : 'attente');
    return false;
  }
}
const dire = e => { if (compte.etat === e) return; compte.etat = e; const el = document.getElementById('etat-sync'); if (el) el.textContent = phraseSync(); };
export const phraseSync = () => ({ ok: 'Tout est enregistré dans ton compte.', attente: 'Enregistré sur cet appareil. L’envoi se fera dès que tu auras du réseau.', erreur: 'L’envoi n’a pas abouti. Tout est gardé ici, un nouvel essai suivra.', plein: 'Ton journal est devenu trop long pour être envoyé. Il est gardé sur cet appareil : télécharge tes données, puis allège-le.', expire: 'Ta session a expiré. Reconnecte-toi pour que tes appareils restent à jour.' })[compte.etat];
const planifier = (ms = 4000) => { clearTimeout(minuterie); minuterie = setTimeout(synchroniser, ms); };
surSave(() => { if (!lien) return; if (!lien.sale) { lien.sale = true; noter(); } if (compte.user) planifier(); });

/* ── Entrer, sortir ── */
/* Après une connexion. Renvoie « accord » si la personne n’a encore rien accepté, « ok » sinon. */
async function accueillir(user) {
  const f = await charger();
  if (lien && lien.uid !== user.uid) { await f.sortir(); throw { code: 'autre-compte' }; }
  if (!lien && !S.accord && !(await f.existe(user.uid))) { compte.user = user; return 'accord'; }
  compte.user = user; lien ||= { uid: user.uid, base: null, n: 0 }; lien.mail = user.email; lien.sale = true; noter(); save();
  if (!(await synchroniser()) && !S.profile) { lien = null; noter(); throw { code: 'unavailable' }; }
  return 'ok';
}
export const creer = async (m, p) => { const f = await charger(), u = await f.creer(m, p); f.confirmer().catch(() => {}); return accueillir(u); };
export const entrer = async (m, p) => accueillir(await (await charger()).entrer(m, p));
export const google = async () => accueillir(await (await charger()).google());
export const oubli = async m => (await charger()).oubli(m);
export const confirmer = async () => (await charger()).confirmer();
export const accepter = () => { S.accord = new Date().toISOString(); return compte.user && accueillir(compte.user); };
export async function refuser() { const f = await charger(); try { await f.supprimer(); } catch (e) { await f.sortir(); } compte.user = null; }
const oublierAppareil = () => { clearTimeout(minuterie); lien = null; compte.user = null; horsLigne = false; noter(); wipe(); };
/* Renvoie false si des changements ne sont pas encore partis, sauf si on force. */
export async function sortir(force) {
  if (lien?.sale && !(await synchroniser()) && !force) return false;
  if (lien?.sale && !force) return false;
  try { await (await charger()).sortir(); } catch (e) { if (!force) return false; }
  oublierAppareil(); return true;
}
export const parMotDePasse = () => compte.user?.providerData.some(p => p.providerId === 'password');
export async function supprimer(motDePasse) {
  const f = await charger(); await f.prouver(motDePasse);
  clearTimeout(minuterie); if (encours) await encours;
  await f.effacer(lien.uid); await f.supprimer(); oublierAppareil();
}

/* ── Démarrage ── */
export async function demarrerCompte(a) {
  app = a; if (!actif) return;
  if (!ecoute) { ecoute = true; addEventListener('storage', e => { if (e.key === CLE) lien = lire(); }); }
  if (!lien) return;
  try {
    const u = await (await charger()).session();
    if (u?.uid === lien?.uid) { compte.user = u; await synchroniser(); } else if (lien) { dire('expire'); app.render(); }
  } catch (e) { dire('attente'); }
}
addEventListener('online', () => { if (!lien) return; compte.user ? synchroniser() : demarrerCompte(app); });
document.addEventListener('visibilitychange', () => { if (!lien || !compte.user) return; if (document.hidden ? lien.sale : Date.now() - dernier > 6e4) synchroniser(); });
