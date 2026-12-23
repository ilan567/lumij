/* Réunit deux versions de la progression (cet appareil, le compte) à partir de leur dernière version commune.
   Ce qui a été ajouté des deux côtés est gardé ; ce qui a été supprimé d’un côté le reste. */
const objet = x => x && typeof x === 'object' && !Array.isArray(x);
export const pareil = (a, b) => a === b || JSON.stringify(trier(a)) === JSON.stringify(trier(b));
const trier = x => Array.isArray(x) ? x.map(trier) : objet(x) ? Object.fromEntries(Object.keys(x).sort().map(k => [k, trier(x[k])])) : x;
const listes = ['journal', 'bilans'];
const parId = a => Object.fromEntries((a || []).map(x => [x.id, x]));

/* base : dernière version commune (ou null) · ici : cet appareil · la : le compte */
export function fusion(base, ici, la, cle) {
  if (listes.includes(cle)) return Object.values(fusion(parId(base), parId(ici), parId(la))).sort((a, b) => b.id - a.id);
  if (objet(ici) && objet(la)) {
    const b = objet(base) ? base : {}, out = {};
    for (const k of new Set([...Object.keys(la), ...Object.keys(ici)])) {
      const B = k in b, I = k in ici, L = k in la;
      if (I && L) out[k] = k === 'created' ? (ici[k] < la[k] ? ici[k] : la[k]) : fusion(b[k], ici[k], la[k], k);
      else if (I ? !B || !pareil(b[k], ici[k]) : !B || !pareil(b[k], la[k])) out[k] = I ? ici[k] : la[k];
    }
    return out;
  }
  if (pareil(ici, la) || base === undefined || base === null) return la ?? ici;
  return pareil(ici, base) ? la : ici;
}
