/* Outils sans état : textes, dates, soleil, calendrier hébraïque. */
import { DATES_FETES, PARACHA_DATES, PARACHA_ISRAEL } from '../content/index.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05c7‘’'׳-]/g, '').replace(/œ/g, 'oe').toLowerCase();
export const pl = (n, mot, plur) => `${n} ${n > 1 ? plur || mot + 's' : mot}`;
/* Espaces insécables du français, uniquement dans le texte (jamais dans les balises). */
export const typo = html => html.replace(/>[^<]+/g, t => t.replace(/ ([?!;])/g, '\u202f$1').replace(/ ([:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/-(tu|je|il|elle|on|nous|vous|ils|elles|toi|moi|le|la|les|ce|t)(?![\p{L}])/gu, '\u2060-\u2060$1'));

/* Mise en forme légère et sûre des réponses du guide (gras, italique, listes). */
export function md(t) {
  const lines = esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>').split('\n');
  let out = '', ul = false, para = [];
  const flush = () => { if (para.length) { out += '<p>' + para.join('<br>') + '</p>'; para = []; } };
  for (const ln of lines) {
    const m = ln.match(/^\s*(?:[-•*]|\d+[.)])\s+(.*)/);
    if (m) { flush(); if (!ul) { out += '<ul>'; ul = true; } out += '<li>' + m[1] + '</li>'; continue; }
    if (ul) { out += '</ul>'; ul = false; }
    if (!ln.trim()) flush(); else para.push(ln.replace(/^#+\s*/, ''));
  }
  flush(); if (ul) out += '</ul>';
  return out;
}

/* ── Dates civiles ── */
const pad = n => String(n).padStart(2, '0');
export const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
export const keyOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
export const today = () => keyOf(new Date());
export const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const daysBetween = (a, b) => Math.round((parseKey(keyOf(b)) - parseKey(keyOf(a))) / 864e5);
export const weekKey = d => keyOf(addDays(d, -d.getDay()));
const num = d => d.getDate() === 1 ? '1er' : d.getDate();
export const fmtDay = d => `${JOURS[d.getDay()]} ${num(d)} ${MOIS[d.getMonth()]}`;
export const fmtFull = d => `${fmtDay(d)} ${d.getFullYear()}`;
export const fmtTime = (d, tz) => d ? new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(d).replace(':', '\u00a0h\u00a0') : '—';
export const dans = n => n <= 0 ? 'aujourd’hui' : n === 1 ? 'demain' : n < 45 ? `dans ${n} jours` : `dans ${Math.round(n / 30.4)} mois`;

/* ── Soleil (algorithme de l’Almanach nautique) ── */
export function sunTime(day, city, zenith = 90.833, rising = false) {
  const y = day.getFullYear(), m = day.getMonth(), d = day.getDate(), rad = Math.PI / 180;
  const N = Math.floor((Date.UTC(y, m, d) - Date.UTC(y, 0, 0)) / 864e5), lng = city.lon / 15;
  const t = N + ((rising ? 6 : 18) - lng) / 24, M = 0.9856 * t - 3.289;
  const L = (M + 1.916 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 282.634 + 720) % 360;
  let RA = (Math.atan(0.91764 * Math.tan(L * rad)) / rad + 720) % 360;
  RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
  const sinD = 0.39782 * Math.sin(L * rad), cosD = Math.cos(Math.asin(sinD));
  const cosH = (Math.cos(zenith * rad) - sinD * Math.sin(city.lat * rad)) / (cosD * Math.cos(city.lat * rad));
  if (cosH > 1 || cosH < -1) return null;
  let H = Math.acos(cosH) / rad; if (rising) H = 360 - H;
  const UT = ((H / 15 + RA - 0.06571 * t - 6.622 - lng) % 24 + 24) % 24;
  return new Date(Date.UTC(y, m, d) + UT * 3600e3);
}
/* Le Chabbat en cours, ou le prochain. */
export function chabbat(city, now = new Date()) {
  const calc = fri => { const sat = addDays(fri, 1), ss = sunTime(fri, city); return { fri, sat, light: ss && new Date(ss - (city.before || 18) * 60e3), end: sunTime(sat, city, 98.5) }; };
  let fri = addDays(now, now.getDay() === 6 ? -1 : 5 - now.getDay()), r = calc(fri);
  if (r.end && now > r.end) r = calc(addDays(fri, 7));
  r.now = !!(r.light && r.end && now >= r.light && now <= r.end);
  return r;
}
export function moment(city, now = new Date()) {
  const up = sunTime(now, city, 90.833, true), dn = sunTime(now, city);
  if (!up || !dn) { const h = now.getHours(); return h < 6 || h > 21 ? 'nuit' : h < 9 ? 'aube' : h < 18 ? 'jour' : 'soir'; }
  const a = (now - up) / 6e4, b = (now - dn) / 6e4;
  return a < -45 || b > 45 ? 'nuit' : a < 80 ? 'aube' : b > -75 ? 'soir' : 'jour';
}

/* ── Calendrier hébraïque ── */
const HM = { Tishri: ['Tichri', 'תשרי'], Heshvan: ['‘Hechvan', 'חשוון'], Kislev: ['Kislev', 'כסלו'], Tevet: ['Tévet', 'טבת'], Shevat: ['Chevat', 'שבט'], 'Adar I': ['Adar I', 'אדר א׳'], Adar: ['Adar', 'אדר'], 'Adar II': ['Adar II', 'אדר ב׳'], Nisan: ['Nissan', 'ניסן'], Iyar: ['Iyar', 'אייר'], Sivan: ['Sivan', 'סיוון'], Tamuz: ['Tamouz', 'תמוז'], Av: ['Av', 'אב'], Elul: ['Eloul', 'אלול'] };
let hf; try { hf = new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) {}
export function hebrewDate(d) {
  try {
    const p = Object.fromEntries(hf.formatToParts(d).map(x => [x.type, x.value])), m = HM[p.month];
    return m ? { d: +p.day, m: p.month, y: +p.year, fr: `${+p.day === 1 ? '1er' : p.day} ${m[0]} ${p.year}`, he: gem(+p.day) + ' ' + m[1] } : null;
  } catch (e) { return null; }
}
function gem(n) {
  if (n === 15) return 'ט״ו'; if (n === 16) return 'ט״ז';
  const s = ['', 'י', 'כ', 'ל'][Math.floor(n / 10)] + ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'][n % 10];
  return s.length > 1 ? s[0] + '״' + s[1] : s + '׳';
}
/* La journée juive commence au coucher du soleil. */
export function hebrewNow(city, now = new Date()) { const s = sunTime(now, city); return hebrewDate(s && now > s ? addDays(now, 1) : now); }
export function omer(h) { if (!h) return 0; return h.m === 'Nisan' && h.d > 15 ? h.d - 15 : h.m === 'Iyar' ? 15 + h.d : h.m === 'Sivan' && h.d < 6 ? 44 + h.d : 0; }
/* Prochain anniversaire hébraïque : gère les années à deux Adar et les mois sans 30ᵉ jour. */
export function nextBirthday(h, from = new Date()) {
  const same = m => m === h.m || (h.m === 'Adar' && m === 'Adar II') || (h.m.startsWith('Adar ') && m === 'Adar');
  let prev = hebrewDate(addDays(from, -1));
  for (let i = 0; i < 400; i++) {
    const d = addDays(from, i), x = hebrewDate(d);
    if (same(x.m) && x.d === h.d) return { date: d, h: x };
    if (h.d === 30 && x.d === 1 && prev.d === 29 && same(prev.m)) return { date: d, h: x };
    prev = x;
  }
  return null;
}
export const enIsrael = city => city.tz === 'Asia/Jerusalem';
export function paracha(city, now = new Date()) {
  let sat = chabbat(city, now).sat, fete = false;
  for (let i = 0; i < 6; i++, sat = addDays(sat, 7)) {
    const k = keyOf(sat); let p = PARACHA_DATES[k];
    if (enIsrael(city) && k in PARACHA_ISRAEL) p = PARACHA_ISRAEL[k];
    p = [].concat(p || []).filter(Boolean);
    if (p.length) return { n: p, sat, fete };
    fete = true;
  }
  return null;
}
export function prochaines(city, FETES, now = new Date()) {
  const il = enIsrael(city), t = parseKey(keyOf(now));
  return DATES_FETES.map(([id, iso, y]) => {
    const f = FETES.find(x => x.id === id);
    let d = parseKey(iso), n = /jour/.test(f.duree) ? parseInt(f.duree) || 1 : 1;
    if (il) { if (id === 'simhat') d = addDays(d, -1); if (id === 'pessah') n = 7; if (id === 'chavouot') n = 1; }
    return { ...f, dt: d, fin: addDays(d, n - 1), y };
  }).filter(f => f.fin >= t).map(f => ({ ...f, dans: daysBetween(t, f.dt), encours: f.dt <= t }));
}
