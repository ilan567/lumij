/* Écrans du compte : création, connexion, consentement, section des réglages, page Confidentialité. */
import { $, esc, fmtFull } from '../lib.js';
import { S, save, pathOrder } from '../store.js';
import { ic, open, close, closeBtn, toast, inFrame } from '../ui.js';
import { scene } from '../art.js';
import { COMPTES, RESPONSABLE } from '../config.js';
import * as C from '../compte.js';

/* mode : creer, entrer, oubli, envoye, accord */
let ecran = null, occupe = false, erreur = '', adresse = '', reseau = false;
export const ouvrirEcran = m => { ecran = m; erreur = ''; reseau = false; };
export const ecranOuvert = () => !!ecran;
export const fermerEcran = () => { ecran = null; };
/* Faut-il montrer l’écran du compte à la place de l’application ? */
export const enCours = () => !!ecran || (C.actif && !!S.profile && !C.ouvert());

const G = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const accord = `<label class="coche"><input type="checkbox" id="c-ok"><span>J’ai 15 ans ou plus et j’accepte que LumiJ enregistre mon profil, ma progression et mon journal dans mon compte. Ces informations peuvent révéler mes convictions religieuses. <a href="#confidentialite" target="_blank" rel="noopener">Ce qui est gardé, et comment l’effacer</a></span></label>`;
const champMail = `<label class="lab" for="c-mail">Adresse e-mail</label><input type="email" id="c-mail" autocomplete="email" inputmode="email" required value="">`;
const champMdp = (neuf, t = 'Mot de passe') => `<label class="lab" for="c-mdp" style="margin-top:16px">${t}</label><div class="mdp"><input type="password" id="c-mdp" autocomplete="${neuf ? 'new' : 'current'}-password" required${neuf ? ' minlength="8" aria-describedby="c-aide"' : ''}><button type="button" class="round" data-a="c-voir" aria-label="Afficher le mot de passe" aria-pressed="false">${ic('oeil')}</button></div>${neuf ? '<p class="small muted" id="c-aide" style="margin:6px 0 0">8 caractères au minimum.</p>' : ''}`;
const btn = t => `<button class="btn fort large" type="submit"${occupe ? ' disabled' : ''}>${occupe ? 'Un instant…' : t}</button>`;
const alerte = () => `<p class="err" role="alert"${erreur ? '' : ' hidden'}>${esc(erreur)}</p>`;
const googleBtn = t => `<button class="btn google large" type="button" data-a="c-google"${occupe ? ' disabled' : ''}>${G}${t}</button><p class="ou"><span>ou avec ton adresse</span></p>`;

export function ecranCompte() {
  const m = ecran || 'creer', n = S.profile?.name;
  const bas = { creer: `<p class="muted" style="margin-top:26px">Tu as déjà un compte ? <button class="link" data-a="c-mode" data-id="entrer">Me connecter</button></p>`, entrer: `<p class="muted" style="margin-top:26px">Première visite ? <button class="link" data-a="${n ? 'c-mode' : 'c-nouveau'}" data-id="creer">Créer mon chemin</button></p>` }[m] || '';
  const corps = {
    creer: () => `<h1>${n ? `Garde ton chemin, ${esc(n)}` : 'Crée ton compte'}</h1><p class="big muted">Ton compte retient ta semaine, tes gestes et ton carnet de famille. Tu les retrouves sur ton téléphone, ta tablette ou un autre ordinateur.</p>${accord}${googleBtn('Continuer avec Google')}<form id="c-form" novalidate>${champMail}${champMdp(1)}${alerte()}${btn('Créer mon compte')}</form>`,
    entrer: () => `<h1>Te revoilà</h1><p class="big muted">Connecte-toi pour reprendre là où tu t’es arrêté·e.</p>${googleBtn('Continuer avec Google')}<form id="c-form" novalidate>${champMail}${champMdp()}${alerte()}${btn('Me connecter')}<button type="button" class="link" data-a="c-mode" data-id="oubli">Mot de passe oublié ?</button></form>`,
    oubli: () => `<h1>Nouveau mot de passe</h1><p class="big muted">Écris ton adresse. Tu recevras un lien pour en choisir un autre.</p><form id="c-form" novalidate>${champMail}${alerte()}${btn('Recevoir le lien')}<button type="button" class="link" data-a="c-mode" data-id="entrer">Revenir à la connexion</button></form>`,
    envoye: () => `<h1>Regarde ta boîte mail</h1><p class="big">Si un compte existe pour ${esc(adresse)}, un message vient de partir avec un lien pour choisir un nouveau mot de passe.</p><p class="muted">Rien au bout de quelques minutes ? Regarde dans les indésirables.</p><button class="btn fort" data-a="c-mode" data-id="entrer">Me connecter</button>`,
    accord: () => `<h1>Une dernière chose</h1><p class="big muted">Avant d’ouvrir ton compte, il nous faut ton accord.</p><form id="c-form" novalidate>${accord}${alerte()}${btn('Ouvrir mon compte')}<button type="button" class="link" data-a="c-refus">Annuler, ne rien garder</button></form>`
  }[m]();
  const plusTard = S.profile && !C.ouvert() && m !== 'accord' && (!COMPTES.obligatoire || reseau) ? `<button class="link" data-a="c-plustard">${reseau ? 'Continuer sans connexion pour cette fois' : 'Plus tard'}</button>` : (!S.profile || C.ouvert()) && m !== 'accord' ? `<button class="link" data-a="c-fermer">${ic('back')}Retour</button>` : '';
  return `<div class="cpt"><div class="cpt-art">${scene(S.profile ? pathOrder(S.profile)[0] : 'fond')}</div><main class="cpt-in"><div>${corps}${bas}${plusTard}${S.profile && !C.ouvert() && m === 'creer' ? '<p><a class="link" href="#vendredi">Continuer la visite, sans rien garder</a></p>' : ''}</div></main></div>`;
}
/* Redessine l’écran sans perdre ce qui est écrit. */
function maj(app) {
  const v = ['c-mail', 'c-mdp'].map(i => [i, $('#' + i)?.value]), ok = $('#c-ok')?.checked; app.demarrer();
  v.forEach(([i, x]) => { const e = $('#' + i); if (e && x) e.value = x; }); if (ok && $('#c-ok')) $('#c-ok').checked = true;
  if (!erreur && !occupe) $('h1')?.scrollIntoView({ block: 'nearest' });
}
export const apresEcran = () => { const e = $('#c-mail'); if (e && !e.value && adresse) e.value = adresse; };
const fini = (r, app) => {
  if (r === 'accord') { ecran = 'accord'; return maj(app); }
  ecran = null; if (!S.profile) return app.questionnaire(); history.replaceState(null, '', '#accueil'); app.demarrer(); scrollTo(0, 0); toast(`Bienvenue, ${S.profile.name}.`);
};
async function essayer(app, f) {
  if (occupe) return; occupe = true; erreur = ''; maj(app);
  try { const r = await f(); occupe = false; r !== undefined && fini(r, app); }
  catch (e) { occupe = false; erreur = C.message(e); reseau = !navigator.onLine || /réseau/.test(erreur); if (enCours()) maj(app); }
}
const valider = app => {
  const m = ecran || 'creer', mail = $('#c-mail')?.value.trim() || '', p = $('#c-mdp')?.value || '', ok = $('#c-ok')?.checked;
  const non = (t, id) => { erreur = t; maj(app); $(id)?.focus(); };
  if (mail) adresse = mail;
  if (m === 'accord') return ok ? essayer(app, () => C.accepter()) : non('Coche la case pour continuer.', '#c-ok');
  if (m === 'creer' && !ok) return non('Coche la case ci-dessus pour créer ton compte.', '#c-ok');
  if (!/^\S+@\S+\.\S+$/.test(mail)) return non('Écris ton adresse e-mail complète.', '#c-mail');
  if (m === 'oubli') return essayer(app, async () => { await C.oubli(mail); ecran = 'envoye'; occupe = false; maj(app); });
  if (m === 'creer' && p.length < 8) return non('Choisis un mot de passe d’au moins 8 caractères.', '#c-mdp');
  if (!p) return non('Écris ton mot de passe.', '#c-mdp');
  if (m === 'creer') S.accord = new Date().toISOString();
  essayer(app, async () => { try { return await C[m](mail, p); } catch (e) { if (m === 'creer' && !C.relie()) delete S.accord; throw e; } });
};
let laApp = null; export const brancher = a => { laApp = a; };
document.addEventListener('submit', e => { if (e.target.id === 'c-form') { e.preventDefault(); valider(laApp); } });

/* ── Réglages ── */
export const sectionCompte = () => {
  if (!C.actif) return '';
  if (!C.relie()) return `<div><h2>Ton compte</h2><p>Tu utilises LumiJ sans compte : tout est gardé sur cet appareil seulement.</p><button class="btn sm" data-a="c-ouvrir" data-id="creer">Créer mon compte</button></div>`;
  const u = C.compte.user, exp = C.compte.etat === 'expire';
  return `<div><h2>Ton compte</h2><p style="margin-bottom:6px"><b>${esc(C.mail())}</b></p><p class="muted row" style="gap:8px;flex-wrap:nowrap;align-items:flex-start">${ic('nuage')}<span id="etat-sync" role="status">${esc(C.phraseSync())}</span></p>
    ${exp ? '<button class="btn sm" data-a="c-reco">Me reconnecter</button>' : ''}${u && !u.emailVerified ? `<p class="small muted" style="margin:0">Ton adresse n’est pas encore confirmée. Le lien se trouve dans le message de bienvenue. <button class="link small" data-a="c-confirmer">Renvoyer le message</button></p>` : ''}
    <label class="coche" style="margin:14px 0 18px"><input type="checkbox" data-a="c-journal"${S.jl ? ' checked' : ''}><span>Garder mon journal sur cet appareil seulement<small>Il ne part plus vers ton compte, et sa copie en ligne est effacée. Il ne sera donc pas sur tes autres appareils.</small></span></label>
    <div class="row"><button class="btn ghost sm" data-a="c-sortir">Me déconnecter</button><button class="link" data-a="c-export">Télécharger mes données</button><button class="link" data-a="c-supprimer" style="color:var(--no)">Supprimer mon compte</button></div></div>`;
};

/* ── Confidentialité ── */
/* Tout ce qui est écrit ici doit rester vrai : si le code enregistre, envoie ou efface autre chose, changer ce texte et sa date. */
function confidentialite() {
  const c = C.actif, { nom, contact } = RESPONSABLE, guide = !!window.claude?.use;
  const bloc = (t, x) => `<h2>${t}</h2>${x.filter(Boolean).map(y => `<p>${y}</p>`).join('')}`;
  const lien = /^\S+@\S+$/.test(contact) ? `<a href="mailto:${esc(contact)}">${esc(contact)}</a>` : `<b>${esc(contact)}</b>`;
  const qui = [nom && `Responsable de LumiJ : <b>${esc(nom)}</b>.`, contact && `Pour écrire : ${lien}.`].filter(Boolean).join(' ');
  const visite = 'Le site est hébergé par GitHub, qui enregistre l’adresse IP des visiteurs pour des raisons de sécurité. LumiJ n’y a pas accès.';
  return `<section class="band"><div class="wrap narrow"><h1>Confidentialité</h1><p class="big muted">Ce que tu vis avec LumiJ te regarde. Voici, simplement, ce qui est gardé et ce que tu peux en faire.</p><div class="prose conf">
    ${c ? bloc('Ce que LumiJ enregistre', ['Ton adresse e-mail et, si tu passes par Google, le nom et la photo associés à ton compte Google. Tes réponses au questionnaire, dont ton prénom. Ta progression : leçons, réponses aux quiz, alphabet, gestes, défis, programmes, bilans, favoris, préparation de ta semaine, ville choisie et jours de visite. La date de ton accord. Ton journal, avec ton carnet de famille, sauf si tu choisis de le garder sur ton appareil. L’origine de ta famille, si tu l’indiques, ne quitte pas ton appareil.', 'Si tu choisis un mot de passe, c’est Google qui le vérifie : LumiJ ne le garde pas et ne peut pas le lire.', 'Ces informations peuvent révéler tes convictions religieuses. La loi européenne les protège particulièrement : elles ne sont enregistrées dans ton compte qu’avec ton accord explicite, que tu peux retirer à tout moment en supprimant ton compte.'])
      + bloc('À quoi cela sert', ['Uniquement à te rendre ton chemin quand tu reviens, sur n’importe lequel de tes appareils. Pas de publicité, pas de mesure d’audience, pas de vente de tes données.'])
      + bloc('Où elles se trouvent', ['Une copie sur ton appareil, une autre dans ton compte, hébergée par Google (service Firebase). Chaque compte ne peut ouvrir que sa propre fiche. La personne qui administre LumiJ peut techniquement accéder à la base pour la maintenir ou répondre à ta demande ; si tu préfères que ton journal n’y soit pas, coche « Garder mon journal sur cet appareil seulement » dans les réglages.', 'Ta fiche est gardée en Europe. La connexion, elle, passe par les serveurs de Google aux États-Unis : ton adresse e-mail, ton adresse IP et le type de ton navigateur y sont traités, dans le cadre des engagements contractuels de Google.', visite])
      + bloc('Combien de temps', ['Tant que ton compte existe. Quand tu le supprimes, ta fiche et ton accès sont effacés, ainsi que la copie de l’appareil que tu utilises. Google peut mettre jusqu’à 180 jours à retirer tes données de connexion de ses sauvegardes.', 'Si tu as ouvert LumiJ sur d’autres appareils, déconnecte-toi d’abord sur chacun d’eux : leur copie ne s’efface qu’à ce moment-là.', 'Te déconnecter efface la copie de l’appareil, y compris le journal si tu le gardais sur cet appareil seulement. Pense à télécharger tes données avant.'])
      + bloc('Tes droits', ['Dans les réglages, tu peux télécharger tes données, refaire le questionnaire et supprimer ton compte. Tu peux aussi demander un accès, une correction ou un effacement.', qui, 'Si une réponse ne te convient pas, tu peux t’adresser à la CNIL (cnil.fr).', 'Le compte est réservé aux personnes de 15 ans et plus.'])
      : bloc('Ce qui est gardé', ['Ta progression, tes réponses et ton journal sont enregistrés sur ton appareil, dans ton navigateur. LumiJ ne les reçoit pas. Pas de publicité, pas de mesure d’audience.', 'Si tu effaces les données de ton navigateur, elles disparaissent aussi. Dans les réglages, tu peux copier un code de sauvegarde ou tout effacer.', guide ? '' : visite])
      + (guide ? bloc('Quand tu écris au guide', ['Le guide est une intelligence artificielle, Claude, de la société Anthropic. Pour te répondre, il reçoit tes derniers messages, ton prénom et tes réponses au questionnaire, sauf le temps par jour. Ces informations peuvent révéler tes convictions religieuses : n’écris que ce que tu veux bien lui confier. Ton journal et ta progression ne lui sont pas envoyés.', 'La conversation est gardée avec ta progression. « Nouvelle conversation » l’efface de LumiJ.']) : '')
      + (qui ? bloc('Qui contacter', [qui]) : '')}
    ${bloc('Sources et relecture', ['LumiJ s’appuie sur les textes de la tradition et cite ses références. Il ne remplace pas un rav, ni un médecin ou un professionnel quand la situation le demande.'])}
    <p class="small muted">Dernière mise à jour : décembre 2026.</p></div></div></section>`;
}
export const vues = { confidentialite: { s: '', t: 'Confidentialité', v: confidentialite } };

function dialogueSuppression() {
  const mdp = C.parMotDePasse();
  open(`<div class="in">${closeBtn}<h2>Supprimer ton compte ?</h2><p>Ta progression, tes notes et ton accès seront effacés, ici et en ligne. Ce n’est pas réversible. Si tu veux garder une copie, télécharge d’abord tes données.</p><form id="c-suppr">${mdp ? champMdp(0, 'Confirme avec ton mot de passe') : '<p class="muted">Google va te demander de confirmer que c’est bien toi.</p>'}<p class="err" role="alert" hidden></p><div class="row" style="margin-top:20px"><button class="btn danger" type="submit">Supprimer définitivement</button><button class="btn ghost" type="button" data-a="fermer">Annuler</button></div></form></div>`, 'low');
  $('#c-suppr').onsubmit = async e => {
    e.preventDefault(); const f = e.target, b = $('.danger', f), er = $('.err', f); b.disabled = true; er.hidden = true;
    try { await C.supprimer(mdp ? $('#c-mdp', f).value : null); close(); history.replaceState(null, '', '#accueil'); laApp.demarrer(); toast('Ton compte et tes données sont supprimés.'); }
    catch (x) { b.disabled = false; er.textContent = C.message(x) || 'Confirmation annulée.'; er.hidden = false; }
  };
}
async function sortir(el, app) {
  const force = !!el.dataset.ok; el.disabled = true;
  if (await C.sortir(force)) { close(); history.replaceState(null, '', '#accueil'); app.demarrer(); return toast('À bientôt.'); }
  const t = 'Tes derniers changements ne sont pas encore envoyés. Vérifie ton réseau.', er = $('.err', el.closest('dialog') || el);
  el.disabled = false; el.dataset.ok = 1; el.textContent = 'Me déconnecter quand même'; if (er) { er.textContent = t; er.hidden = false; } else toast(t);
}
function dialogueSortie() {
  open(`<div class="in">${closeBtn}<h2>Ton journal sera effacé</h2><p>Tu as choisi de le garder sur cet appareil seulement : il n’est pas dans ton compte. Si tu te déconnectes, ${S.journal.length > 1 ? `tes ${S.journal.length} notes seront perdues` : 'ta note sera perdue'}.</p><p>Pour en garder une copie, télécharge d’abord tes données.</p><p class="err" role="alert" hidden></p><div class="row" style="margin-top:20px"><button class="btn" data-a="c-export">Télécharger mes données</button><button class="btn danger" data-a="c-sortir-ok">Me déconnecter et effacer</button><button class="btn ghost" data-a="fermer">Annuler</button></div></div>`, 'low');
}
export const actions = {
  'c-mode': (el, e, app) => { adresse = $('#c-mail')?.value.trim() || adresse; ouvrirEcran(el.dataset.id); app.demarrer(); scrollTo(0, 0); },
  'c-ouvrir': (el, e, app) => { ouvrirEcran(el.dataset.id); app.demarrer(); scrollTo(0, 0); },
  'c-nouveau': (el, e, app) => { fermerEcran(); app.questionnaire(); },
  'c-fermer': (el, e, app) => { fermerEcran(); app.demarrer(); },
  'c-voir': el => { const i = $('input', el.parentElement), v = i.type === 'password'; i.type = v ? 'text' : 'password'; el.setAttribute('aria-pressed', v); el.setAttribute('aria-label', v ? 'Masquer le mot de passe' : 'Afficher le mot de passe'); },
  'c-google': (el, e, app) => { if ((ecran || 'creer') === 'creer') { if (!$('#c-ok').checked) { erreur = 'Coche la case ci-dessus pour créer ton compte.'; maj(app); return $('#c-ok').focus(); } S.accord = new Date().toISOString(); } essayer(app, () => C.google()); },
  'c-refus': (el, e, app) => essayer(app, async () => { await C.refuser(); ecran = null; occupe = false; app.demarrer(); toast('Rien n’a été gardé.'); }),
  'c-plustard': (el, e, app) => { if (reseau) C.continuerHorsLigne(); else { S.sansCompte = 1; save(); } fermerEcran(); app.demarrer(); scrollTo(0, 0); },
  'c-reco': (el, e, app) => { adresse = C.mail(); ouvrirEcran('entrer'); app.demarrer(); scrollTo(0, 0); },
  'c-confirmer': async () => { try { await C.confirmer(); toast('Message envoyé.'); } catch (x) { toast(C.message(x)); } },
  'c-journal': (el, e, app) => { if (el.checked) S.jl = 1; else S.jl = 0; save(); toast(el.checked ? 'Ton journal reste sur cet appareil.' : 'Ton journal rejoint ton compte.'); },
  /* Un journal gardé sur cet appareil seulement n’existe nulle part ailleurs : on prévient avant de l’effacer. */
  'c-sortir': (el, e, app) => S.jl && S.journal.length ? dialogueSortie() : sortir(el, app),
  'c-sortir-ok': (el, e, app) => sortir(el, app),
  'c-export': () => { const { ui, instLater, ...d } = S, u = URL.createObjectURL(new Blob([JSON.stringify({ compte: C.mail() || null, exporte: new Date().toISOString(), ...d }, null, 2)], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = 'mes-donnees-lumij.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); },
  'c-supprimer': () => { if (!C.compte.user) return toast('Connecte-toi d’abord, avec du réseau, pour supprimer ton compte.'); dialogueSuppression(); }
};
