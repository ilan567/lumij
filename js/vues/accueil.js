import { LUMIERES, FETES, PARACHIOT, GESTES, PARCOURS, LECONS } from '../../content/index.js';
import { esc, pl, fmtDay, fmtTime, dans, chabbat, moment, hebrewNow, omer, paracha, prochaines, today, parseKey, $ } from '../lib.js';
import { S, save, PARC, LECON, ordre, prochaine, part, faites, leconsDe, mesGestes, semaine, jours, ville, visible } from '../store.js';
import { ic, tickRow, carteInstall, barre } from '../ui.js';
import { sky, cielClair, menorah, scene, embleme, flamme } from '../art.js';
import { progAccueil, invitationBilan } from './programmes.js';

export const lumiere = () => LUMIERES[Math.floor(Date.UTC(...today().split('-').map((x, i) => x - (i === 1))) / 864e5) % LUMIERES.length];
export const carteChabbat = (c, sh, lien = true) => `<div class="shab"><p class="kick">Chabbat à ${esc(c.n)}</p><p class="time">${fmtTime(sh.light, c.tz)}</p><p style="margin:8px 0 14px">Allumage des bougies, ${fmtDay(sh.fri)}.<br>Fin de Chabbat ${fmtDay(sh.sat)} vers ${fmtTime(sh.end, c.tz)}.</p>${lien ? '<a class="link" href="#calendrier">Préparer Chabbat</a>' : ''}</div>`;
export const defisEnCours = () => Object.keys(S.defis).filter(id => LECON[id] && !S.defis[id].ok);

function salut(c, sh, ph) {
  const n = esc(S.profile.name), now = new Date();
  if (sh.now) return `Chabbat chalom, ${n}`;
  if (now.getDay() === 5 && sh.light && now < sh.light && now.getHours() > 11) return `Chabbat approche, ${n}`;
  return `${now.getHours() < 5 || now.getHours() > 17 ? 'Bonsoir' : 'Bonjour'}, ${n}`;
}
function accueil() {
  const c = ville(), now = new Date(), sh = chabbat(c), ph = moment(c), h = hebrewNow(c), n = prochaine(), pr = S.profile;
  const nb = Object.keys(S.done).filter(id => LECON[id]).length, om = omer(h);
  const intro = sh.now ? `Tout sera là à la sortie de Chabbat, vers ${fmtTime(sh.end, c.tz)}. En attendant, profite de ceux que tu aimes.`
    : nb === 0 ? 'Ton chemin est prêt. Il commence ici, tranquillement.' : !n ? 'Les sept branches sont allumées. L’étude, elle, ne s’arrête jamais.' : `${pl(nb, 'leçon lue', 'leçons lues')}, ${pl(jours(), 'jour')} de lumière. Tu avances.`;
  const carte = sh.now ? '' : n ? `<div class="next"><p class="kick">${nb ? 'Ta prochaine leçon' : 'Ta première leçon'}</p><h2>${esc(n.t)}</h2><p>${esc(n.k)}</p><div class="row between"><a class="btn gold" href="#l-${n.id}">${nb ? 'Continuer' : 'Commencer'} ${ic('arrow')}</a><span class="muted" style="color:#695a48">${n.d} min</span></div></div>`
    : `<div class="next"><h2>Et maintenant ?</h2><p>Consolide ce que tu as appris, ou suis la paracha de la semaine.</p><div class="row"><a class="btn gold" href="#reviser">Réviser</a><a class="btn ghost" style="color:#2a2018" href="#paracha">La paracha</a></div></div>`;
  const branches = ordre().map(id => ({ id, t: PARC[id].t, p: part(id) }));
  const mine = mesGestes().filter(p => p.f !== 'o' || !S.prac[p.id].log?.fait), df = defisEnCours();
  const f = prochaines(c, FETES)[0], p = paracha(c), l = lumiere();
  return `<section class="home ${cielClair(ph) ? 'clair' : ''}">${sky(ph)}<div class="wrap">
      <div><p class="date">${fmtDay(now)}${h ? ` · ${h.fr}` : ''}</p><h1>${salut(c, sh, ph)}</h1><p class="lead">${intro}${om ? ` Aujourd’hui, ${pl(om, 'jour')} de l’Omer.` : ''}</p>${carte}</div>
      <div class="lampe">${menorah(branches)}<p class="cap" id="cap">Chaque parcours allume une branche. Touche-la pour l’ouvrir.</p></div>
    </div></section>
    ${sh.now ? '' : `<section class="band"><div class="wrap day">
      <div><h2>Ta journée</h2>${progAccueil()}${mine.length || df.length ? `<ul class="todo">${mine.map(tickRow).join('')}${df.map(id => `<li><button class="tick" data-a="defi" data-id="${id}" aria-pressed="false" aria-label="Défi relevé">${ic('check')}</button><div class="t">${esc(LECON[id].defi)}<small>Défi de la leçon <a href="#l-${id}">${esc(LECON[id].t)}</a></small></div></li>`).join('')}</ul>${mine.length < 3 ? `<a class="link" href="#vivre">Ajouter un geste</a>` : ''}`
        : `<p class="muted">Un seul geste, simple et régulier, change déjà une journée. Lequel t’attire ?</p><ul class="todo">${GESTES.filter(x => x.lvl === 1 && x.f !== 'o' && visible(x)).slice(0, 3).map(x => `<li><div class="t"><a href="#g-${x.id}">${esc(x.t)}</a><small>${esc(x.why)}</small></div><button class="btn ghost sm" data-a="adopter" data-id="${x.id}">Adopter</button></li>`).join('')}</ul><a class="link" href="#vivre">Voir tous les gestes</a>`}</div>
      <div><h2>Ta semaine</h2><div class="week">${semaine().map(d => `<div class="${d.on ? 'on' : ''} ${d.now ? 'now' : ''} ${d.i === 6 && !d.on ? 'repos' : ''}"><i>${d.on ? flamme(.72) : d.i === 6 ? ic('wine') : ''}</i>${['D', 'L', 'M', 'M', 'J', 'V', 'S'][d.i]}</div>`).join('')}</div>
        <p class="muted small" style="margin:0">${jours() ? `${pl(jours(), 'jour')} de lumière depuis le début. Une pause n’efface rien : ce qui est allumé reste allumé.` : 'Chaque jour où tu lis, pratiques ou écris allume une flamme. Rien ne s’éteint si tu fais une pause.'}</p>${invitationBilan()}</div>
    </div></section>`}
    ${p ? bandeParacha(p) : ''}
    <section class="band"><div class="wrap duo">${carteChabbat(c, sh)}
      ${f ? `<a class="card fline" href="#f-${f.id}" style="text-decoration:none;color:inherit">${embleme(f.id)}<div><p class="kick">${f.encours ? 'En ce moment' : dans(f.dans).replace(/^./, x => x.toUpperCase())}</p><h2 style="margin-bottom:.2em">${esc(f.n)}</h2><p style="margin:0" class="muted">${esc(f.k)}</p></div></a>` : ''}
    </div></section>
    <section class="band" style="background:var(--soft)"><div class="wrap quote"><p class="kick" style="justify-content:center">Lumière du jour</p><blockquote>${esc(l[0])}</blockquote><p><cite>${esc(l[1])}</cite></p><button class="btn ghost sm" data-a="partager" data-id="jour" style="background:var(--paper)">${ic('share')}Partager en image</button></div></section>
    <section class="band" style="padding-bottom:14px"><div class="wrap row between"><h2 style="margin:0">Explorer</h2><a class="link" href="#apprendre">Tous les parcours</a></div>
      <div class="rail" style="margin-top:12px" tabindex="0" role="group" aria-label="Parcours">${ordre().map(couverture).join('')}</div></section>
    ${carteInstall(true) ? `<section class="band" style="padding-top:10px"><div class="wrap">${carteInstall(true)}</div></section>` : ''}`;
}
export const couverture = id => { const p = PARC[id], d = faites(id), n = leconsDe(id).length; return `<a class="cover" href="#p-${id}">${scene(id)}<div class="b"><h3>${esc(p.t)}</h3><p>${esc(p.s)}</p>${d ? `<span class="small muted" style="margin-top:auto;padding-bottom:5px">${d === n ? 'Terminé' : `${d} sur ${n}`}</span>${barre(d / n)}` : `<span class="small muted" style="margin-top:auto">${n} leçons</span>`}</div></a>`; };
export function bandeParacha(p, titre = 'La paracha de la semaine') {
  const xs = p.n.map(i => PARACHIOT[i - 1]);
  return `<section class="par"><div class="wrap"><div class="txt"><p class="kick">${p.fete ? 'Chabbat de fête cette semaine. Prochaine paracha' : titre}</p><h2>${xs.map(x => esc(x.n)).join(' et ')}</h2><p class="he" style="text-align:left">${xs.map(x => esc(x.he)).join(' · ')}</p><p>${esc(xs[0].s)}</p><a class="link" href="#par-${p.n[0]}">Lire l’idée à partager à table</a></div><div class="art">${scene('torah')}</div></div></section>`;
}
export const vues = { accueil: { s: 'accueil', t: 'Accueil', v: accueil } };
export const actions = {
  branche: (el, e, app) => { const id = el.dataset.id, cap = $('#cap'); if (el.dataset.vu || e.detail === 0) return app.go('p-' + id); document.querySelectorAll('.br').forEach(b => delete b.dataset.vu); el.dataset.vu = 1; cap.innerHTML = `<b>${esc(PARC[id].t)}</b>, ${faites(id)} sur ${leconsDe(id).length}. <a href="#p-${id}">Ouvrir le parcours</a>`; }
};
