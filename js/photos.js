/* Photographies. Chaque image a un auteur, une licence et une source : ils s’affichent sur la page Crédits.
   Ajouter une photo : images/<id>.webp (1600 px) et images/<id>-p.webp (800 px), puis une ligne ici et dans sw.js. */
export const PHOTOS = {
};
/* Photo, ou aplat bleu si elle n’existe pas encore. o : où regarder dans l’image (object-position). */
export function photo(id, cls = '', eager = false) {
  const p = PHOTOS[id];
  if (!p) return `<span class="scene ${cls}" aria-hidden="true"></span>`;
  return `<img class="scene ${cls}" src="images/${id}-p.webp" srcset="images/${id}-p.webp 800w, images/${id}.webp 1600w" sizes="${cls.includes('petit') ? '(max-width:820px) 60vw, 300px' : '100vw'}" alt="${p.alt}"${p.o ? ` style="object-position:${p.o}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
