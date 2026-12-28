import { LUMIERES, FETES, PARACHIOT } from '../../content/index.js';
import { esc, pl, fmtDay, fmtTime, dans, chabbat, moment, hebrewNow, omer, prochaines, today, $ } from '../lib.js';
import { S, PARC, LECON, ordre, prochaine, part, faites, leconsDe, mesGestes, ville } from '../store.js';
import { ic, tickRow, carteInstall, barre } from '../ui.js';
import { vueDuMoment, menorah, scene, embleme } from '../art.js';
import { progAccueil, invitationBilan } from './programmes.js';
import { choseDuJour, versChabbat, chemin } from './semaine.js';
import { avis, particularites, choixOrigine } from './vendredi.js';

export const lumiere = () => LUMIERES[Math.floor(Date.UTC(...today().split('-').map((x, i) => x - (i === 1))) / 864e5) % LUMIERES.length];
export const carteChabbat = (c, sh, lien = true) => `<div class="shab">${scene("chabbat")}<p class="kick">Chabbat à ${esc(c.n)}</p><p class="time">${fmtTime(sh.light, c.tz)}</p><p style="margin:10px 0 14px">Allumage des bougies, ${fmtDay(sh.fri)}.<br>Fin de Chabbat ${fmtDay(sh.sat)} vers ${fmtTime(sh.end, c.tz)}.</p>${lien ? '<a class="link" href="#vendredi">Préparer ma table</a>' : ''}</div>`;

function salut(c, sh, ph) {
  const n = esc(S.profile.name), now = new Date();
  if (sh.now) return `Chabbat chalom, ${n}`;
  if (now.getDay() === 5 && sh.light && now < sh.light && now.getHours() > 11) return `Chabbat approche, ${n}`;
  return `${now.getHours() < 5 || now.getHours() > 17 ? 'Bonsoir' : 'Bonjour'}, ${n}`;
}
function accueil() {
  const c = ville(), now = new Date(), sh = chabbat(c), ph = moment(c), h = hebrewNow(c), n = prochaine(), om = omer(h);
  const intro = sh.now ? `Tout sera là à la sortie de Chabbat, vers ${fmtTime(sh.end, c.tz)}. En attendant, profite de ceux que tu aimes.` : versChabbat(c, sh);
  const pessah = h?.m === 'Nisan' && h.d > 14 && h.d < 23; /* pas de photo avec des ‘hallot pendant Pessa’h */
  const mine = mesGestes().filter(p => p.f !== 'o' || !S.prac[p.id].log?.fait), f = prochaines(c, FETES)[0];
  return `<section class="home${sh.now ? ' seule' : ''}"><div class="vue">${vueDuMoment(ph, sh.now && !pessah, !pessah && now.getDay() === 5 && ph !== 'aube')}<div class="mots"><p class="date">${h ? `<span class="he" lang="he">${h.he}</span>` : ''}${fmtDay(now)}${h ? ` · ${h.fr}` : ''}</p><h1>${salut(c, sh, ph)}</h1><p class="lead">${intro}${om ? ` Aujourd’hui, ${pl(om, 'jour')} de l’Omer.` : ''}</p></div></div>${sh.now ? '' : choseDuJour()}</section>
    ${sh.now ? '' : `<section class="band"><div class="wrap"><h2>Ta semaine vers Chabbat</h2><p class="muted" style="margin:0">Une petite chose par jour. Un jour sauté ne fait rien perdre : tout reste ouvert.</p>${chemin()}<p class="row" style="margin:26px 0 0;gap:6px 28px"><a class="link" href="#enfant">Ton enfant te demande pourquoi</a><a class="link" href="#moments">Un deuil, une naissance, un mariage</a></p><div style="margin-top:28px">${avis(particularites(c, sh))}${S.origine ? '' : choixOrigine()}</div></div></section>
    <section class="band" style="padding-top:0"><div class="wrap day"><div><h2>Si tu as encore un moment</h2>${n ? `<a class="jour" href="#l-${n.id}"><span class="n">${ic('book')}</span><span><small>${nb() ? 'Ta prochaine leçon' : 'Ta première leçon'}, ${n.d} min</small><b>${esc(n.t)}</b><small>${esc(n.k)}</small></span>${ic('arrow')}</a>` : ''}${progAccueil()}${invitationBilan()}</div>
      <div>${mine.length ? `<h2>Tes gestes</h2><ul class="todo">${mine.map(tickRow).join('')}</ul>` : ''}${f && (f.encours || f.dans < 31) ? `<a class="card fline" href="#f-${f.id}" style="text-decoration:none;color:inherit;min-height:0;margin-top:${mine.length ? 24 : 0}px">${embleme(f.id, f.he, '')}<div><p class="kick">${f.encours ? 'En ce moment' : dans(f.dans).replace(/^./, x => x.toUpperCase())}</p><h2 style="margin-bottom:.2em">${esc(f.n)}</h2><p style="margin:0" class="muted">${esc(f.k)}</p></div></a>` : ''}</div>
    </div></section>`}
    ${carteInstall(true) ? `<section class="band" style="padding-top:10px"><div class="wrap">${carteInstall(true)}</div></section>` : ''}`;
}
const nb = () => Object.keys(S.done).filter(id => LECON[id]).length;
/* La ménorah des parcours et la lumière du jour : affichées dans Apprendre. */
export function voie() {
  const b = ordre().map(id => ({ id, t: PARC[id].t, p: part(id) }));
  return `<section class="band voie"><div class="wrap"><div>${menorah(b)}<p class="cap" id="cap">Chaque parcours allume une branche. Touche-la pour l’ouvrir.</p></div><ol>${b.map(x => `<li><a href="#p-${x.id}"><b>${esc(x.t)}</b><span>${faites(x.id)} sur ${leconsDe(x.id).length}</span></a></li>`).join('')}</ol></div></section>`;
}
export function bandeLumiere() {
  const l = lumiere();
  return `<section class="band lum"><div class="wrap quote"><p class="kick" style="justify-content:center">Lumière du jour</p><blockquote>${esc(l[0])}</blockquote><p><cite>${esc(l[1])}</cite></p><button class="btn ghost sm" data-a="partager" data-id="jour">${ic('share')}Partager en image</button></div></section>`;
}
export const couverture = id => { const p = PARC[id], d = faites(id), n = leconsDe(id).length; return `<a class="cover" href="#p-${id}">${scene(id, 'petit')}<div class="b"><h3>${esc(p.t)}</h3><p>${esc(p.s)}</p>${d ? `<span class="small muted" style="margin-top:auto;padding-bottom:5px">${d === n ? 'Terminé' : `${d} sur ${n}`}</span>${barre(d / n)}` : `<span class="small muted" style="margin-top:auto">${n} leçons</span>`}</div></a>`; };
export function bandeParacha(p, titre = 'La paracha de la semaine') {
  const xs = p.n.map(i => PARACHIOT[i - 1]);
  return `<section class="par"><div class="art">${scene('torah')}</div><div class="wrap"><div class="txt"><p class="kick">${p.fete ? 'Chabbat de fête cette semaine. Prochaine paracha' : titre}</p><h2>${xs.map(x => esc(x.n)).join(' et ')}</h2><p class="he" style="text-align:left">${xs.map(x => esc(x.he)).join(' · ')}</p><p>${esc(xs[0].s)}</p><a class="link" href="#par-${p.n[0]}">Lire l’idée à partager à table</a></div></div></section>`;
}
export const vues = { accueil: { s: 'accueil', t: 'Accueil', v: accueil } };
export const actions = {
  branche: (el, e, app) => { const id = el.dataset.id, cap = $('#cap'); if (el.dataset.vu || e.detail === 0) return app.go('p-' + id); document.querySelectorAll('.br').forEach(b => delete b.dataset.vu); el.dataset.vu = 1; cap.innerHTML = `<b>${esc(PARC[id].t)}</b>, ${faites(id)} sur ${leconsDe(id).length}. <a href="#p-${id}">Ouvrir le parcours</a>`; }
};
