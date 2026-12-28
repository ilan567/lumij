/* Crédits des photographies : auteur, licence et source de chaque image. Rempli depuis js/photos.js. */
import { esc } from '../lib.js';
import { PHOTOS } from '../photos.js';

const credits = () => `<section class="band"><div class="wrap"><h1>Crédits des images</h1><p class="big muted" style="max-width:38em">Merci à celles et ceux qui partagent leur regard. Les photos ont été recadrées et réduites, parfois assombries pour la lecture.</p>
  <ul class="credits">${Object.entries(PHOTOS).map(([id, p]) => `<li><img src="images/${id}-p.webp" alt="" loading="lazy"><span><b>${esc(p.titre)}</b><br>${esc(p.auteur)}<br><a href="${p.source}" target="_blank" rel="noopener">Source</a>, ${p.lien ? `<a href="${p.lien}" target="_blank" rel="noopener">${esc(p.licence)}</a>` : esc(p.licence)}</span></li>`).join('')}</ul>
  <p class="muted">Écritures : Suez One, David Libre et Assistant, sous licence SIL Open Font License.</p></div></section>`;
export const vues = { credits: { s: 'moi', t: 'Crédits des images', v: credits } };
export const actions = {};
