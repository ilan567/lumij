import { PARCOURS } from '../../content/index.js';
import { $, esc, pl, fmtFull, fmtDay, parseKey, moment } from '../lib.js';
import { S, save, touch, canStore, backupCode, restoreCode, wipe, LECON, PARC, ordre, part, faites, leconsDe, jours, mesGestes, ville, SIT, GOALS, MODES, LVLS, TIMES, label } from '../store.js';
import { ic, toast, confort, carteInstall, titreDe, barre } from '../ui.js';
import { reprendre } from './premier-pas.js';
import { menorah, sky, cielClair } from '../art.js';
import { actif, relie } from '../compte.js';
import { sectionCompte } from './compte.js';

function moi() {
  const nb = Object.keys(S.done).filter(i => LECON[i]).length, g = mesGestes().length, ph = moment(ville()), fav = Object.keys(S.fav).filter(titreDe).length;
  const faits = [`tu as lu ${pl(nb, 'leçon')}`, `allumé ${pl(jours(), 'jour')}`, g ? `adopté ${pl(g, 'geste')}` : '', S.journal.length ? `écrit ${pl(S.journal.length, 'note')}` : ''].filter(Boolean);
  const phrase = faits.length > 1 ? faits.slice(0, -1).join(', ') + ' et ' + faits.at(-1) : faits[0];
  const et = [['journal', 'pen', 'Journal', S.journal.length ? pl(S.journal.length, 'note') : 'Tes réflexions, rien que pour toi'], ['favoris', 'heart', 'Favoris', fav ? pl(fav, 'page gardée', 'pages gardées') : 'Ce que tu veux retrouver'], ['bilan', 'cible', 'Faire le point', S.bilans.length ? `Dernier point le ${fmtDay(new Date(Math.max(...S.bilans.map(b => b.id))))}` : 'Cinq phrases pour te situer'], ['reglages', 'gear', 'Réglages', actif ? 'Compte, profil, lecture' : 'Profil, lecture, sauvegarde']];
  return `<section class="home ${cielClair(ph) ? 'clair' : ''}">${sky(ph)}<div class="wrap" style="min-height:0;padding-bottom:40px;align-items:center"><div><h1>${esc(S.profile.name)}</h1><p class="lead" style="font-family:var(--serif);font-size:1.3rem;line-height:1.5">Depuis le ${fmtFull(parseKey(S.created))}, ${phrase}.</p></div><div class="lampe" style="padding:0">${menorah(ordre().map(id => ({ id, t: PARC[id].t, p: part(id) })), { pick: false })}</div></div></section>
    <section class="band"><div class="wrap"><div class="shelf">${et.map(([r, i, t, s]) => `<a href="#${r}"><span class="ico">${ic(i)}</span><span><b>${t}</b><small>${s}</small></span></a>`).join('')}</div>
    <h2 style="margin-top:36px">Ton chemin</h2><ol class="steps">${ordre().map((id, i) => { const d = faites(id), n = leconsDe(id).length; return `<li class="${d === n ? 'done' : d ? 'cur' : ''}"><a href="#p-${id}"><span class="n">${d === n ? ic('check') : i + 1}</span><span><b>${esc(PARC[id].t)}</b><small>${esc(PARC[id].s)}</small></span><span class="m">${d} sur ${n}</span></a></li>`; }).join('')}</ol>
    <div style="margin-top:28px">${carteInstall(false)}</div></div></section>`;
}
const AMORCES = ['De quoi suis-je reconnaissant·e aujourd’hui ?', 'Qu’ai-je appris cette semaine ?', 'Quelle question me travaille ?', 'Qu’est-ce que je veux transmettre un jour ?'];
let amorce = '';
function journal() {
  return `<section class="band"><div class="wrap narrow"><h1>Journal</h1><p class="big muted">${relie() && !S.jl ? 'Un endroit pour toi. Tes notes te suivent sur tes appareils.' : 'Ce que tu écris ici reste sur ton appareil.'} Relis-toi dans quelques mois.</p>
    <div class="chips" style="margin:20px 0 14px">${AMORCES.map(p => `<button class="chip" data-a="amorce" aria-pressed="${amorce === p}">${esc(p)}</button>`).join('')}</div><label class="sr" for="jnew">Nouvelle note</label><textarea id="jnew" placeholder="${esc(amorce || 'Écris librement…')}" style="min-height:150px"></textarea><button class="btn" data-a="ecrire" style="margin-top:12px">Garder cette note</button>
    <div style="margin-top:30px">${S.journal.map(e => { const r = e.r || (e.l && 'l-' + e.l), t = r && titreDe(r); return `<article class="entry"><p class="small muted" style="margin:0">${fmtFull(new Date(e.d))}${t ? `, <a href="#${r}">${esc(t[0])}</a>` : ''}</p>${e.p ? `<p style="margin:8px 0 0" class="muted"><i>${esc(e.p)}</i></p>` : ''}<p class="tx">${esc(e.t)}</p><button class="link small" data-a="j-suppr" data-id="${e.id}">Supprimer</button></article>`; }).join('') || '<p class="muted">Pas encore de note. La première est souvent la plus précieuse.</p>'}</div></div></section>`;
}
function favoris() {
  const l = Object.keys(S.fav).sort((a, b) => S.fav[b] - S.fav[a]).map(r => [r, titreDe(r)]).filter(x => x[1]);
  return `<section class="band"><div class="wrap narrow"><h1>Favoris</h1>${l.length ? `<ul class="todo">${l.map(([r, t]) => `<li><div class="t"><a href="#${r}">${esc(t[0])}</a><small>${t[1]}</small></div><button class="round" data-a="fav" data-id="${r}" aria-label="Retirer ${esc(t[0])}">${ic('x')}</button></li>`).join('')}</ul>` : `<p class="big muted">Touche « Garder » sur une leçon, une fête, un geste ou une paracha pour la retrouver ici.</p><a class="btn ghost" href="#apprendre">Parcourir les leçons</a>`}</div></section>`;
}
function reglages() {
  const p = S.profile, l = (t, v) => `<div><dt style="font-size:1rem;font-family:var(--sans)">${t}</dt><dd>${esc(v)}</dd></div>`;
  return `<section class="band"><div class="wrap narrow stack" style="gap:44px"><h1 style="margin:0">Réglages</h1>
    ${sectionCompte()}
    <div><h2>Confort de lecture</h2>${confort()}</div>
    <div><h2>Ton profil</h2><dl class="lex">${l('Situation', label(SIT, p.sit))}${l('Tu cherches', (p.goals || []).map(x => label(GOALS, x)).join(', '))}${l('Façon d’apprendre', label(MODES, p.mode))}${l('Niveau', label(LVLS, p.lvl))}${l('Temps par jour', label(TIMES, p.time))}${l('Ville', ville().n)}</dl><div class="row" style="margin-top:16px"><button class="btn ghost sm" data-a="refaire">Refaire le questionnaire</button><a class="link" href="#calendrier">Changer de ville</a></div></div>
    ${relie() ? '<details class="more"><summary>Retrouver une ancienne sauvegarde</summary><p class="muted">Si tu avais gardé un code avant d’avoir ton compte, colle-le ici : il s’ajoutera à ce que tu as déjà.</p><label class="sr" for="restore">Code de sauvegarde</label><textarea id="restore" style="min-height:80px;font-family:var(--sans)"></textarea><button class="btn ghost sm" data-a="restaurer" data-id="restore" style="margin:10px 0 20px">Ajouter</button></details>' : `<div><h2>Sauvegarde</h2><p>Ta progression est enregistrée sur cet appareil. ${canStore ? '' : '<b>Ton navigateur bloque l’enregistrement : garde ton code.</b> '}Pour la retrouver ailleurs, copie ton code et colle-le sur l’autre appareil. Il contient aussi ton journal : garde-le pour toi.</p><button class="btn sm" data-a="code">Copier mon code</button>
      <label class="lab" for="restore" style="margin-top:22px">Restaurer depuis un code</label><textarea id="restore" style="min-height:80px;font-family:var(--sans)"></textarea><button class="btn ghost sm" data-a="restaurer" data-id="restore" style="margin-top:10px">Restaurer</button></div>`}
    <div><h2>À propos de LumiJ</h2><p>LumiJ présente la Torah écrite et orale et la halakha comme référence, avec le souci de ne juger personne. Les textes sont une porte d’entrée, pas une décision rabbinique : pour ta situation, parle à un rav de confiance.</p><div class="row"><a class="link" href="#confidentialite">Confidentialité</a>${relie() ? '' : '<button class="link" data-a="effacer" style="color:var(--no)">Effacer toutes mes données</button>'}</div></div>
  </div></section>`;
}
export const vues = { moi: { s: 'moi', t: 'Mon chemin', v: moi, sub: 1 }, journal: { s: 'moi', t: 'Journal', v: journal, sub: 1 }, favoris: { s: 'moi', t: 'Favoris', v: favoris, sub: 1 }, reglages: { s: 'moi', t: 'Réglages', v: reglages, sub: 1 } };
export const actions = {
  amorce: (el, e, app) => { amorce = amorce === el.textContent ? '' : el.textContent; app.render(); $('#jnew').focus(); },
  ecrire: (el, e, app) => { const ta = $('#jnew'), t = ta.value.trim(); if (!t) return ta.focus(); S.journal.unshift({ id: Date.now(), d: new Date().toISOString(), p: amorce, t }); amorce = ''; touch(); save(); ta.value = ''; app.render(); toast('C’est gardé.'); },
  'j-suppr': (el, e, app) => { const i = S.journal.findIndex(x => String(x.id) === el.dataset.id); if (i < 0) return; const [o] = S.journal.splice(i, 1); save(); app.render(); toast('Note supprimée.', 'Annuler', () => { S.journal.splice(i, 0, o); save(); app.render(); }); },
  code: async () => { const c = backupCode(); try { await navigator.clipboard.writeText(c); toast('Code copié. Garde-le précieusement.'); } catch (x) { const ta = $('#restore'); ta.value = c; ta.select(); toast('Copie bloquée : le code est sélectionné ci-dessous.'); } },
  restaurer: (el, e, app) => { if (!restoreCode($('#' + el.dataset.id).value)) return toast('Ce code n’est pas valide.'); reprendre(null); app.demarrer(); app.go('accueil'); toast('Ta progression est de retour.'); },
  effacer: (el, e, app) => { if (!el.dataset.ok) { el.dataset.ok = 1; el.textContent = 'Confirmer : tout effacer définitivement'; return; } wipe(); app.demarrer(); }
};
