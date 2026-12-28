/* Recherche dans tout LumiJ. */
import { LECONS, GESTES, FETES, PARACHIOT, BENEDICTIONS, LEXIQUE, FAQ, PARCOURS, PROGRAMMES } from '../content/index.js';
import { $, esc, norm } from './lib.js';
import { PARC, visible } from './store.js';
import { open, closeBtn } from './ui.js';
import { indexFamille } from './vues/famille.js';

let index;
const strip = h => h.replace(/<[^>]+>/g, ' ');
const build = () => index = [
  ['vendredi', 'Ta table du vendredi soir', 'Chabbat', 'kiddouch bougies hamotsi hallot repas imprimer feuille chalom aleikhem enfants'], ['j-6', 'La Havdala, samedi soir', 'Chabbat', 'epices flamme vin hamavdil'], ['j-4', 'La liste pour vendredi', 'Chabbat', 'courses menu invites preparer'], ['carnet', 'Le carnet de famille', 'Moi', 'souvenirs grands-parents prenom plat'],
  ...indexFamille(), ...LECONS.map(l => ['l-' + l.id, l.t, 'Leçon, ' + PARC[l.p].t, strip([l.k, ...(l.v ? [...l.v.sc, ...l.v.pq, l.v.m] : []), ...l.e, l.a.r, l.a.c, l.a.p, l.h?.t, l.h?.x, l.loin].flat().join(' '))]),
  ...PARCOURS.map(p => ['p-' + p.id, p.t, 'Parcours', p.s]), ...PROGRAMMES.map(p => ['pg-' + p.id, p.t, 'Programme', p.s + ' ' + p.e.map(e => e[0]).join(' ')]), ...GESTES.filter(visible).map(g => ['g-' + g.id, g.t, 'Geste', g.why + ' ' + g.plus + ' ' + g.how.join(' ')]),
  ...FETES.map(f => ['f-' + f.id, f.n, 'Fête', [f.k, ...f.s, ...f.g, f.t].join(' ')]), ...PARACHIOT.map((p, i) => ['par-' + (i + 1), p.n, 'Paracha, ' + p.li, [p.s, p.s2, p.i, p.i2].join(' ')]),
  ...BENEDICTIONS.filter(b => !b.geste).map(b => ['benedictions', b.t, 'Bénédiction', (b.ph || '') + ' ' + (b.n || ''), 'b-' + b.id]), ...FAQ.map(f => ['faq', f.q, 'Question', strip(f.a.join(' '))]), ...LEXIQUE.map(([m, d]) => ['lexique', m, d, ''])
].map(x => ({ r: x[0], t: x[1], s: x[2], el: x[4], nt: norm(x[1]), nb: norm(x[2] + ' ' + x[3]) }));
function chercher(q) {
  const ws = norm(q).split(/\s+/).filter(Boolean); if (!ws.length) return [];
  return index.map(x => { let s = 0; for (const w of ws) { const i = x.nt.indexOf(w); if (i === 0) s += 10; else if (i > 0) s += 6; else if (x.nb.includes(w)) s += 1; else return null; } return { ...x, sc: s }; }).filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 14);
}
const IDEES = ['Chabbat', 'Bougies', 'Pessa’h', 'Prier', 'Kaddich', 'Prénom'];
export function recherche() {
  if (!index) build();
  const d = open(`<div class="in" style="min-height:min(520px,70dvh)">${closeBtn}<h2>Rechercher</h2><label class="sr" for="sq">Rechercher</label><input type="search" id="sq" placeholder="Un mot, une fête, une question" autocomplete="off"><div id="sr" aria-live="polite"></div></div>`, 'low');
  const inp = $('#sq', d), out = $('#sr', d);
  const maj = () => { const v = inp.value.trim(), l = chercher(v); out.innerHTML = !v ? `<div class="chips" style="margin-top:16px">${IDEES.map(i => `<button class="chip" type="button">${i}</button>`).join('')}</div>` : l.length ? `<ul class="res">${l.map(x => `<li><a href="#${x.r}" data-a="fermer-lien"${x.el ? ` data-cible="${x.el}"` : ''}><b>${esc(x.t)}</b><small>${esc(x.s)}</small></a></li>`).join('')}</ul>` : '<p class="muted" style="margin-top:18px">Rien trouvé. Essaie un mot plus court ou une autre orthographe.</p>'; };
  inp.oninput = maj; out.onclick = e => { if (e.target.matches('.chip')) { inp.value = e.target.textContent; maj(); inp.focus(); } };
  d.onkeydown = e => { const ls = [...out.querySelectorAll('a')], i = ls.indexOf(document.activeElement); if (e.key === 'ArrowDown' && ls.length) { e.preventDefault(); ls[Math.min(i + 1, ls.length - 1)].focus(); } if (e.key === 'ArrowUp' && i >= 0) { e.preventDefault(); (ls[i - 1] || inp).focus(); } if (e.key === 'Enter' && document.activeElement === inp && ls[0]) { e.preventDefault(); ls[0].click(); } };
  maj(); inp.focus();
}
