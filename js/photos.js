/* Photographies. Chaque image a un auteur, une licence et une source : ils s’affichent sur la page Crédits.
   Ajouter une photo : images/<id>.webp (1600 px) et images/<id>-p.webp (800 px), puis une ligne ici et dans sw.js. */
export const PHOTOS = {
  accueil: { alt: "Une bougie allumée près d’une grenade, sur une nappe blanche", o: "50% 30%", titre: "Jewish Celebration night", auteur: "Ravan", licence: "CC BY-SA 4.0", lien: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Jewish_Celebration_night.jpg" },
  chabbat: { alt: "Deux bougies de Chabbat, une coupe et des ‘hallot sous leur napperon brodé", o: "50% 50%", titre: "Shabbat Candles", auteur: "Olaf.herfurth", licence: "CC BY-SA 3.0", lien: "https://creativecommons.org/licenses/by-sa/3.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Shabbat_Candles.jpg" },
  table: { alt: "Vendredi soir : une femme assise près de la table de Chabbat, tableau d’Isidor Kaufmann", o: "70% 60%", titre: "Isidor Kaufmann - Friday Evening - Google Art Project", auteur: "Isidor Kaufmann", licence: "Domaine public", lien: "", source: "https://commons.wikimedia.org/wiki/File:Isidor_Kaufmann_-_Friday_Evening_-_Google_Art_Project.jpg" },
  jour: { alt: "La synagogue de la Ghriba à Djerba, ses arcs et ses colonnes bleues", o: "50% 60%", titre: "Synagogue de la Ghriba Djerba 11", auteur: "IssamBarhoumi", licence: "CC BY-SA 4.0", lien: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Synagogue_de_la_Ghriba_Djerba_11.jpg" },
  soir: { alt: "Le Kotel, à Jérusalem, à la nuit tombée", o: "30% 70%", titre: "Western Wall at night (20063)", auteur: "Rhododendrites", licence: "CC BY-SA 4.0", lien: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Western_Wall_at_night_(20063).jpg" },
  fond: { alt: "Lever du soleil au sommet du mont Moussa, dans le Sinaï", o: "52% 35%", titre: "Sunrise from the summit of Mount Sinai or Gabal Musa", auteur: "Sara Nabih", licence: "CC BY-SA 4.0", lien: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Sunrise_from_the_summit_of_Mount_Sinai_or_Gabal_Musa.jpg" },
  torah: { alt: "Un rouleau de la Torah ouvert, avec son yad", o: "60% 45%", titre: "Open Torah and pointer", auteur: "Lawrie Cate", licence: "CC BY 2.0", lien: "https://creativecommons.org/licenses/by/2.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Open_Torah_and_pointer.jpg" },
  vivre: { alt: "Des ‘hallot la veille de Chabbat, au marché Ma‘hané Yehouda à Jérusalem", o: "40% 70%", titre: "Baker with challah at Mehane Yehuda Market", auteur: "ProtoplasmaKid", licence: "CC BY-SA 4.0", lien: "https://creativecommons.org/licenses/by-sa/4.0/deed.fr", source: "https://commons.wikimedia.org/wiki/File:Baker_with_challah_at_Mehane_Yehuda_Market.jpg" }
};
/* Photo, ou aplat bleu si elle n’existe pas encore. o : où regarder dans l’image (object-position). */
export function photo(id, cls = '', eager = false) {
  const p = PHOTOS[id];
  if (!p) return `<span class="scene ${cls}" aria-hidden="true"></span>`;
  return `<img class="scene ${cls}" src="images/${id}-p.webp" srcset="images/${id}-p.webp 800w, images/${id}.webp 1600w" sizes="${cls.includes('petit') ? '(max-width:820px) 60vw, 300px' : '100vw'}" alt="${p.alt}"${p.o ? ` style="object-position:${p.o}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
