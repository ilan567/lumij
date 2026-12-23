/* Génère content/calendrier.js : fêtes et parachiot de 2026 à 2032, calculées par Hebcal.
   À relancer seulement pour prolonger le calendrier :
     npm i --no-save @hebcal/core && node tools/calendrier.mjs > content/calendrier.js   */
import { HebrewCalendar, getSedra, HDate, flags } from '@hebcal/core';
const A = new Date(2026, 8, 1), B = new Date(2032, 11, 31);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const NAMES = ['Bereshit','Noach','Lech-Lecha','Vayera','Chayei Sara','Toldot','Vayetzei','Vayishlach','Vayeshev','Miketz','Vayigash','Vayechi','Shemot','Vaera','Bo','Beshalach','Yitro','Mishpatim','Terumah','Tetzaveh','Ki Tisa','Vayakhel','Pekudei','Vayikra','Tzav','Shmini','Tazria','Metzora','Achrei Mot','Kedoshim','Emor','Behar','Bechukotai','Bamidbar','Nasso',"Beha'alotcha","Sh'lach",'Korach','Chukat','Balak','Pinchas','Matot','Masei','Devarim','Vaetchanan','Eikev',"Re'eh",'Shoftim','Ki Teitzei','Ki Tavo','Nitzavim','Vayeilech',"Ha'azinu","Vezot Haberakhah"];
const par = il => {
  const out = {};
  for (let d = new Date(A); d <= B; d.setDate(d.getDate() + 1)) {
    if (d.getDay() !== 6) continue;
    const hd = new HDate(d), r = getSedra(hd.getFullYear(), il).lookup(hd);
    if (r.chag) continue;
    out[iso(d)] = r.parsha.map(n => { const i = NAMES.indexOf(n); if (i < 0) throw Error('paracha inconnue ' + n); return i + 1; });
  }
  return out;
};
const D = par(false), I = par(true);
const diff = {}; for (const k of new Set([...Object.keys(D), ...Object.keys(I)])) if (JSON.stringify(D[k]) !== JSON.stringify(I[k])) diff[k] = I[k] || 0;
/* premier jour civil de chaque fête ; mois numérotés à partir de Nissan = 1 */
const FEST = { roch: [7, 1], kippour: [7, 10], souccot: [7, 15], simhat: [7, 23], hanouka: [9, 25], tevet: [10, 10], chevat: [11, 15], pourim: ['A', 14], pessah: [1, 15], omer: [2, 18], chavouot: [3, 6], av: [5, 9] };
const F = [];
for (let y = 5787; y <= 5793; y++) for (const [id, [m, day]] of Object.entries(FEST)) {
  const mm = m === 'A' ? (HDate.isLeapYear(y) ? 13 : 12) : m;
  let g = new HDate(day, mm, y).greg();
  if (id === 'av' && g.getDay() === 6) g.setDate(g.getDate() + 1); // jeûne repoussé
  F.push([id, iso(g), y]);
}
F.sort((a, b) => a[1] < b[1] ? -1 : 1);
const line = o => Object.entries(o).map(([k, v]) => `'${k}':${JSON.stringify(v)}`).join(',');
console.log(`/* Fichier généré par tools/calendrier.mjs (calculs Hebcal). Ne pas modifier à la main. */
export const FIN = '${iso(B)}';
/* [fête, premier jour civil, année hébraïque] */
export const DATES_FETES = ${JSON.stringify(F)};
/* Chabbat → numéros de paracha (diaspora) */
export const PARACHA_DATES = {${line(D)}};
/* Uniquement les Chabbatot où Israël diffère (0 = lecture de fête) */
export const PARACHA_ISRAEL = {${line(diff)}};`);
