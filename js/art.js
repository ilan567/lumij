/* Images et dessins de LumiJ. Les photos sont dans js/photos.js ; ici, le signe, la ménorah et les flammes. */
import { photo, PHOTOS } from './photos.js';

/* Pages qui partagent une photo. */
const PAREIL = { temps: 'chabbat', alphabet: 'torah', histoire: 'jour', priere: 'soir', pensee: 'accueil' };
/* Couverture d’un parcours, d’un programme ou d’une page : la photo du même nom. */
export const scene = (id, cls = '', eager = false) => photo(PHOTOS[id] ? id : PAREIL[id] || 'fond', cls, eager);
/* La photo d’accueil suit l’heure du lieu, puis le vendredi (les ‘hallot) et Chabbat (les bougies). */
export const vueDuMoment = (phase, chabbat, vendredi) => photo(chabbat ? 'chabbat' : vendredi ? 'vivre' : phase === 'soir' || phase === 'nuit' ? 'soir' : PHOTOS[phase] ? phase : 'jour', '', true);

/* Le signe de LumiJ : un lamed, la plus haute des lettres, celle qui veut dire apprendre. */
export const signe = () => '<span class="signe" aria-hidden="true">ל</span>';
export const flamme = () => '<svg viewBox="0 0 20 32" class="solo" aria-hidden="true"><path d="M10 0C15 9 20 14 20 21A10 11 0 0 1 0 21C0 14 7 10 10 0Z" fill="currentColor"/></svg>';

/* Ménorah aux branches droites, d’après le croquis de Maïmonide dans son commentaire de la Michna. Une branche par parcours. */
export function menorah(branches, { pick = true } = {}) {
  const cx = 220, top = 104, pas = 60, pied = 306;
  const trait = k => { const y = top + Math.abs(k) * 56; return k ? `<path d="M${cx + k * pas} ${top}L${cx} ${y}"/>` : `<path d="M${cx} ${top}V${pied}"/>`; };
  return `<svg class="menorah" viewBox="0 0 440 340" role="${pick ? 'group' : 'img'}" aria-label="Ménorah : chaque branche s’allume avec un parcours">
    <g stroke="currentColor" stroke-width="9" fill="none">${[-3, -2, -1, 0, 1, 2, 3].map(trait).join('')}<path d="M150 ${pied + 26}L${cx} ${pied - 14}L290 ${pied + 26}" stroke-linejoin="bevel"/></g>
    ${branches.map((b, i) => { const x = cx + (i - 3) * pas, f = b.p > 0 ? .62 + b.p * .38 : 0; return `<g class="br"${pick ? ` tabindex="0" role="button" data-a="branche" data-id="${b.id}"` : ''} aria-label="${b.t} : ${Math.round(b.p * 100)} %"><rect x="${x - 29}" y="0" width="58" height="150" fill="transparent"/><path class="cup" d="M${x - 17} ${top - 10}H${x + 17}" stroke="currentColor" stroke-width="7"/>${f ? `<g transform="translate(${x} ${top - 18}) scale(${f})"><path class="flame" d="M0-74C10-52 21-42 21-22A21 22 0 0 1-21-22C-21-40-6-50 0-74Z" fill="var(--flamme)"/></g>` : `<path d="M${x} ${top - 14}V${top - 28}" stroke="currentColor" stroke-width="3" opacity=".55"/>`}</g>`; }).join('')}</svg>`;
}

export const lettre = he => [...he].find(c => /[א-ת]/.test(c)) || 'ל';
/* Vignette d’une fête : sa photo, ou la première lettre de son nom. */
export const embleme = (id, he = '', cls = 'petit') => PHOTOS['f-' + id] ? photo('f-' + id, 'emb ' + cls) : `<span class="emb lettre" aria-hidden="true">${lettre(he)}</span>`;
