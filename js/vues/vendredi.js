/* Ta table du vendredi soir : tradition de la famille, gestes dans l’ordre, textes, feuille à imprimer. Textes dans content/table.js */
import { ORIGINES, BOUGIES, SOIREE, TEXTES, HAVDALA, BENEDICTIONS, PARACHIOT } from '../../content/index.js';
import { $, esc, typo, fmtDay, fmtTime, chabbat, hebrewDate, addDays, paracha, enIsrael } from '../lib.js';
import { S, save, ville } from '../store.js';
import { ic, hebreu, optHebreu, clsHebreu, toast, titres, inFrame } from '../ui.js';
import { scene } from '../art.js';
import { texteBen } from './vivre.js';

titres(r => r === 'vendredi' && ['Ta table du vendredi soir', 'Chabbat']);
export const origine = () => ORIGINES.find(o => o.id === S.origine) || ORIGINES.find(o => o.id === 'nsp');
const selon = (x, rite) => x && typeof x === 'object' ? x[rite] : x;
/* Une clé de SOIREE vers un texte affichable, dans la version de la famille. */
const texte = (k, rite) => {
  if (k.startsWith('b:')) { const b = BENEDICTIONS.find(x => x.id === k.slice(2)); return { t: b.t, ...texteBen(b) }; }
  const x = TEXTES[k]; return { t: x.t, avant: selon(x.avant, rite), he: selon(x.he, rite), ph: selon(x.ph, rite), fr: selon(x.fr, rite) };
};
const consigne = (e, o) => e.id === 'bougies' ? BOUGIES[o.bougies] : e.x;

/* ── Les semaines particulières ── */
const yomTov = (h, il) => { const { m, d } = h; return m === 'Tishri' && (d < 3 || d === 15 || d === 22 || (!il && (d === 16 || d === 23))) || m === 'Nisan' && (d === 15 || d === 21 || (!il && (d === 16 || d === 22))) || m === 'Sivan' && (d === 6 || (!il && d === 7)); };
/* Ce qui change cette semaine. sans : le Kiddouch habituel ne convient pas · jeune : pas de repas. */
export function particularites(c, sh) {
  const il = enIsrael(c), v = hebrewDate(sh.fri), s = hebrewDate(sh.sat), dim = hebrewDate(addDays(sh.sat, 1)), n = [];
  if (!v || !s) return { n };
  const kip = s.m === 'Tishri' && s.d === 10, yt = yomTov(s, il), r = { n, jeune: kip, sans: kip || yt };
  if (kip) n.push(['Cette semaine, Chabbat est aussi Yom Kippour. Il n’y a ni Kiddouch ni repas vendredi soir : on mange avant le coucher du soleil.', 'f-kippour']);
  else if (yt) n.push(['Cette semaine, Chabbat est aussi un jour de fête. La bénédiction des bougies et le Kiddouch changent : prends ceux de la fête dans un siddour.', 'calendrier']);
  if (yomTov(v, il)) n.push(['Vendredi est un jour de fête : on allume à partir d’une flamme déjà allumée, et l’on prépare le repas de Chabbat selon des règles particulières. Demande à un rav avant la fête.', 'calendrier']);
  if (s.m === 'Nisan' && s.d === 14) n.push(['Pessa’h commence samedi soir : le pain et le ‘hamets suivent des règles précises ce Chabbat-là. Demande à un rav cette semaine.', 'f-pessah']);
  if (s.m === 'Nisan' && s.d > 14 && s.d < 23) n.push(['C’est Pessa’h : des matsot remplacent les ‘hallot, et tout est sans ‘hamets.', 'f-pessah']);
  if (s.m === 'Tishri' && s.d > 14 && s.d < 22) n.push(['C’est Soukkot : on mange dans la soucca, avec une bénédiction de plus.', 'f-souccot']);
  if (s.m === 'Kislev' && s.d > 24 || s.m === 'Tevet' && s.d < 3 && (s.d < 2 || dansHanouka(sh.sat))) n.push(['C’est ‘Hanouka : vendredi, on allume d’abord les lumières de ‘Hanouka, puis les bougies de Chabbat.', 'f-hanouka']);
  if (v.m === 'Tevet' && v.d === 10) n.push(['Vendredi est le jeûne du 10 Tévet. Il s’achève à la nuit, avec le Kiddouch.', 'f-tevet']);
  if (dim && dim.m === 'Av' && (dim.d === 9 || dim.d === 10)) n.push(['Ticha Beav commence samedi soir : la Havdala est différente. Regarde les indications de ta communauté.', 'f-av']);
  else if (dim && yomTov(dim, il)) n.push(['Une fête commence samedi soir : la Havdala se dit avec le Kiddouch de la fête, dans un autre ordre.', 'calendrier']);
  return r;
}
/* Le 2 et le 3 Tévet sont à ‘Hanouka selon la longueur de Kislev : on compte huit jours depuis le 25. */
function dansHanouka(d) { for (let i = 0; i < 8; i++) { const h = hebrewDate(addDays(d, -i)); if (h?.m === 'Kislev' && h.d === 25) return true; } return false; }
export const avis = p => p.n.map(([t, r]) => `<div class="avis"><p>${esc(t)}</p><a class="link" href="#${r}">En savoir plus</a></div>`).join('');

export const choixOrigine = (titre = 'D’où vient ta famille ?') => `<div class="ori"><h2>${titre}</h2><p class="muted">Les gestes et les textes suivront les usages de chez toi. Ta réponse reste sur cet appareil, et tu peux en changer.</p><div class="chips">${ORIGINES.map(o => `<button class="chip" data-a="origine" data-id="${o.id}" aria-pressed="${S.origine === o.id}">${esc(o.t)}</button>`).join('')}</div></div>`;
export const blocTexte = (k, o) => { const x = texte(k, o.rite); return `<div class="tx"><h3>${esc(x.t)}</h3>${x.avant ? `<p class="muted">${esc(x.avant)}</p>` : ''}${hebreu(x)}</div>`; };
const question = c => { const p = paracha(c), x = p && !p.fete && PARACHIOT[p.n[0] - 1]; return x ? { n: x.n, q: x.q, i: p.n[0] } : null; };
/* Quand le Kiddouch habituel ne convient pas, on n’affiche aucun texte qui induirait en erreur. */
const etapes = p => SOIREE.filter(e => !(p.jeune && !['avant', 'enfants'].includes(e.id))).map(e => p.sans && ['kiddouch', 'bougies'].includes(e.id) ? { ...e, fete: 1, tx: [] } : e);

function vendredi() {
  const c = ville(), sh = chabbat(c), o = origine(), p = particularites(c, sh), q = question(c);
  return `<div class="top-art">${scene('table', '', true)}<div class="wrap"><h1>Ta table du vendredi soir</h1><p class="big">${sh.now ? 'Chabbat chalom. Tout peut attendre demain soir.' : `Bougies ${fmtDay(sh.fri)} à ${fmtTime(sh.light, c.tz)}, à ${esc(c.n)}.`}</p></div></div><div class="raies"></div>
    <section class="sheet"><div class="wrap narrow vend ${clsHebreu()}" style="padding-bottom:60px">
    ${avis(p)}${S.origine ? '' : choixOrigine()}
    <p class="big">Tu n’as rien à savoir par cœur. Lis tout une fois avant, imprime la feuille, et laisse le téléphone dans une autre pièce.</p>
    <div class="row" style="margin-bottom:30px"><button class="btn fort" data-a="imprimer">Imprimer la feuille de table</button><a class="btn ghost" href="#j-4">La liste des courses</a></div>
    <div class="row between"><h2 style="margin:0">La soirée, dans l’ordre</h2>${optHebreu()}</div>
    <ol class="soiree">${etapes(p).map(e => `<li id="s-${e.id}"><h3>${esc(e.q)}</h3><p>${e.fete ? 'Cette semaine, suis le texte de la fête dans un siddour, ou demande à ta communauté.' : esc(consigne(e, o))}</p>${e.id === 'repas' ? `<p>${esc(o.plat)}</p>${q ? `<p class="faire"><b>La question de la semaine.</b> ${esc(q.q)} <a href="#par-${q.i}">Paracha ${esc(q.n)}</a></p>` : ''}` : ''}<p class="muted">${esc(e.p)}</p>${e.tx.length ? `<details class="more"${e.id === 'kiddouch' ? ' open' : ''}><summary>${e.tx.length > 1 ? 'Les mots à dire' : 'Les mots'}</summary>${e.tx.map(k => blocTexte(k, o)).join('')}</details>` : ''}</li>`).join('')}</ol>
    <p class="small muted">Textes donnés dans la version ${o.rite === 'a' ? 'ashkénaze' : 'séfarade'}. D’une famille à l’autre, un mot ou un air change : celui de chez toi a raison. Le Nom divin est abrégé en ה׳ ; en priant, on le prononce Ado-naï.</p>
    ${S.origine ? `<details class="more"><summary>Tradition : ${esc(o.t)}</summary>${choixOrigine('Changer de tradition')}</details>` : ''}
    <p style="margin-top:26px"><a class="link" href="#l-vendredi-soir">Comprendre la soirée en profondeur</a><br><a class="link" href="#j-6">Samedi soir : la Havdala</a></p>
  </div></section>`;
}
export const havdala = o => `<ol class="soiree">${HAVDALA.map(([t, x, k]) => `<li><h3>${esc(t)}</h3><p>${esc(x)}</p>${k.map(y => blocTexte(y, o)).join('')}</li>`).join('')}</ol>`;

/* ── Feuille de table : une page à poser près de la coupe ── */
function feuille() {
  const c = ville(), sh = chabbat(c), o = origine(), p = particularites(c, sh), q = question(c);
  const bloc = (k, seul) => { const x = texte(k, o.rite); return `<div class="ft">${seul ? '' : `<h3>${esc(x.t)}</h3>`}${x.avant ? `<p class="fa">${esc(x.avant)}</p>` : ''}<p class="he" lang="he">${esc(x.he)}</p><p class="ph">${esc(x.ph)}</p><p class="tr">${esc(x.fr)}</p></div>`; };
  return `<header><h1>Vendredi soir</h1><p>${fmtDay(sh.fri)}, ${esc(c.n)}. Bougies à ${fmtTime(sh.light, c.tz)}. Fin de Chabbat samedi vers ${fmtTime(sh.end, c.tz)}.</p></header>${p.n.map(([t]) => `<p class="fn">${esc(t)}</p>`).join('')}
    ${etapes(p).filter(e => !['avant', 'apres'].includes(e.id)).map(e => `<section><h2>${esc(e.q)}</h2>${e.id === 'repas' ? (q ? `<p>À poser à table (paracha ${esc(q.n)}) : ${esc(q.q)}</p>` : '<p>Et maintenant, on mange.</p>') : `<p>${e.fete ? 'Texte de la fête, dans un siddour.' : esc(consigne(e, o))}</p>`}${e.tx.map(k => bloc(k, e.tx.length === 1)).join('')}</section>`).join('')}
    <footer>Cette feuille porte des paroles de Torah : garde-la avec tes livres pour la semaine prochaine, ou dépose-la à la gueniza d’une synagogue. LumiJ</footer>`;
}
function imprimer() {
  if (inFrame) return toast('L’impression marche sur le site en ligne, pas dans cet aperçu.');
  $('#feuille')?.remove();
  const d = document.createElement('div'); d.id = 'feuille'; d.innerHTML = typo(feuille()); document.body.append(d);
  addEventListener('afterprint', () => d.remove(), { once: true });
  document.fonts.ready.then(() => { try { window.print(); } catch (e) { toast('L’impression n’est pas possible ici. Ouvre LumiJ dans ton navigateur.'); } });
}

export const vues = { vendredi: { s: 'vivre', t: 'Ta table', v: vendredi, sub: 1 } };
export const actions = {
  origine: (el, e, app) => { S.origine = el.dataset.id; save(); app.render(); toast('C’est noté. Les usages suivent.'); },
  imprimer
};
