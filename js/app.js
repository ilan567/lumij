{
const C = window.LUMIJ;
const KEY = 'lumij.v1';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const keyOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => keyOf(new Date());
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const weekKey = d => keyOf(addDays(d, -d.getDay())); // dimanche de la semaine
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const fmtDay = d => JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()];

const LESSON = Object.fromEntries(C.LESSONS.map(l => [l.id, l]));
const PARC = Object.fromEntries(C.PARCOURS.map(p => [p.id, p]));
const PRAC = Object.fromEntries(C.PRACTICES.map(p => [p.id, p]));
const lessonsOf = pid => C.LESSONS.filter(l => l.p === pid);

/* ───────── État ───────── */
const blank = () => ({ v: 1, profile: null, done: {}, quiz: {}, prac: {}, journal: [], chat: [], city: 'paris', days: {}, created: today() });
let S = blank();
let canStore = true;
function load(seed) {
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch (e) { canStore = false; }
  try { if (raw) S = Object.assign(blank(), JSON.parse(raw)); else if (seed && seed.S) S = Object.assign(blank(), seed.S); } catch (e) { S = blank(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { canStore = false; }
}
const touch = () => { S.days[today()] = 1; };

/* ───────── Profil ───────── */
const SIT = [
  ['loin', 'Je suis juif·ve, mais j’ai grandi loin de la tradition', 'Je connais peu de choses et j’ai envie de renouer.'],
  ['racines', 'Je découvre mes racines juives', 'Une histoire familiale, des origines que je veux comprendre.'],
  ['base', 'Je pratique un peu, je veux comprendre en profondeur', 'Je fais certaines choses sans toujours savoir pourquoi.'],
  ['pratiquant', 'Je pratique et je veux approfondir', 'Je cherche plus de sens et plus de profondeur.'],
  ['exterieur', 'Je m’intéresse au judaïsme de l’extérieur', 'Je ne suis pas juif·ve, mais je veux comprendre.']
];
const GOALS = [
  ['torah', 'Comprendre ce qu’est vraiment la Torah'],
  ['identite', 'Retrouver mon identité juive'],
  ['pratiquer', 'Commencer à pratiquer, pas à pas'],
  ['fetes', 'Vivre Chabbat et les fêtes'],
  ['histoire', 'Connaître l’histoire de mon peuple'],
  ['questions', 'Trouver des réponses à mes questions'],
  ['spirituel', 'Me reconnecter spirituellement']
];
const MODES = [
  ['r', 'J’ai besoin de comprendre le pourquoi', 'Arguments, sources, logique.'],
  ['c', 'J’ai besoin de ressentir', 'Le sens, les histoires, ce que ça change en moi.'],
  ['p', 'J’ai besoin de concret', 'Quoi faire, comment, par où commencer.']
];
const LVLS = [
  ['1', 'Je pars de zéro', 'Les mots, les bases, sans rien supposer.'],
  ['2', 'Je connais les bases', 'Chabbat, les fêtes, quelques prières.'],
  ['3', 'Je connais bien, je veux aller loin', 'Sources, débats, profondeur.']
];
const TIMES = [['5', '5 minutes'], ['15', '15 minutes'], ['30', '30 minutes ou plus']];
const ANGLES = { r: 'Comprendre', c: 'Ressentir', p: 'Pratiquer' };
const label = (arr, id) => (arr.find(a => a[0] === id) || [])[1] || '';

function pathOrder(pr) {
  const sc = Object.fromEntries(C.PARCOURS.map((p, i) => [p.id, -i * 0.01]));
  const G = { torah: ['torah', 'fond'], identite: ['histoire', 'fond'], pratiquer: ['priere', 'vivre'], fetes: ['temps'], histoire: ['histoire'], questions: ['pensee', 'fond'], spirituel: ['priere', 'pensee'] };
  (pr.goals || []).forEach(g => (G[g] || []).forEach((p, i) => sc[p] += i ? 1 : 2));
  const SB = { loin: { fond: 2 }, racines: { histoire: 2, fond: 1 }, base: { torah: 1, pensee: 1 }, pratiquant: { torah: 1, pensee: 2 }, exterieur: { fond: 3, histoire: 1 } }[pr.sit] || {};
  for (const k in SB) sc[k] += SB[k];
  let ids = C.PARCOURS.map(p => p.id).sort((a, b) => sc[b] - sc[a]);
  if (pr.lvl !== '3') ids = ['fond', ...ids.filter(i => i !== 'fond')];
  return ids;
}
const order = () => S.profile?.order || C.PARCOURS.map(p => p.id);
const allOrdered = () => order().flatMap(lessonsOf);
const nextLesson = () => allOrdered().find(l => !S.done[l.id]);
const pctOf = pid => { const ls = lessonsOf(pid); return ls.filter(l => S.done[l.id]).length / ls.length; };
const g = () => S.profile?.g || 'm';
const acc = (m, f, n) => g() === 'f' ? f : g() === 'n' ? (n ?? m) : m;

function streak() {
  let d = new Date(), n = 0;
  if (!S.days[keyOf(d)]) d = addDays(d, -1);
  while (S.days[keyOf(d)]) { n++; d = addDays(d, -1); }
  return n;
}
function pracStreak(p) {
  const st = S.prac[p.id]; if (!st) return 0;
  if (p.f === 'o') return st.log && Object.keys(st.log).length ? 1 : 0;
  let n = 0, d = new Date();
  if (p.f === 'd') { if (!st.log[keyOf(d)]) d = addDays(d, -1); while (st.log[keyOf(d)]) { n++; d = addDays(d, -1); } }
  else { if (!st.log[weekKey(d)]) d = addDays(d, -7); while (st.log[weekKey(d)]) { n++; d = addDays(d, -7); } }
  return n;
}
const pracKey = p => p.f === 'w' ? weekKey(new Date()) : p.f === 'o' ? 'fait' : today();
const pracVisible = p => !(p.who === 'm' && g() === 'f');

/* ───────── Icônes ───────── */
const IC = {
  home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
  path: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  hand: '<path d="M12 21c4 0 7-3 7-7V8a1.5 1.5 0 0 0-3 0v4M16 11V5.5a1.5 1.5 0 0 0-3 0V11M13 10V4.5a1.5 1.5 0 0 0-3 0V11M10 11V6.5a1.5 1.5 0 0 0-3 0V14l-1.6-1.6a1.6 1.6 0 0 0-2.3 2.2L7 19c1.4 1.4 3 2 5 2"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  more: '<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  flame: '<path d="M12 21c-3.5 0-6-2.4-6-5.6 0-3.3 2.6-5 3.5-8.4 2 1.3 2.4 3.4 2.4 3.4s1.6-1.4 1.4-4.4c3 2 4.7 5.6 4.7 9.4 0 3.2-2.5 5.6-6 5.6z"/>'
};
const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ───────── Ménorah ───────── */
function menorah() {
  const ids = order();
  const W = 440, cx = 220, top = 104, step = 52;
  let arms = '', cups = '', flames = '';
  for (let k = 3; k >= 1; k--) {
    const r = step * k;
    arms += `<path d="M${cx - r} ${top} A ${r} ${r * 0.92} 0 0 0 ${cx + r} ${top}" fill="none" stroke="url(#gm)" stroke-width="9" stroke-linecap="round"/>`;
  }
  ids.forEach((pid, i) => {
    const x = cx + (i - 3) * step, p = pctOf(pid), lit = p > 0;
    const s = lit ? 0.45 + 0.75 * p : 0;
    cups += `<g class="br" tabindex="0" role="button" data-a="branch" data-p="${pid}" aria-label="${esc(PARC[pid].t)} : ${Math.round(p * 100)} %">
      <rect x="${x - 26}" y="${top - 70}" width="52" height="84" fill="transparent"/>
      <path class="cup" d="M${x - 13} ${top - 10} L${x + 13} ${top - 10} L${x + 8} ${top + 2} L${x - 8} ${top + 2} Z" fill="url(#gm)" stroke="#e8c27a" stroke-width="1"/>
      ${lit ? `<circle cx="${x}" cy="${top - 30}" r="${18 + 22 * p}" fill="url(#glow)" opacity="${0.35 + 0.5 * p}"/>
      <g transform="translate(${x} ${top - 11}) scale(${s})"><path class="flame" style="animation-delay:-${i * 0.45}s" d="M0 0 C-11 -9 -10 -27 0 -44 C10 -27 11 -9 0 0Z" fill="url(#gf)"/><path d="M0 -2 C-5 -7 -4 -16 0 -24 C4 -16 5 -7 0 -2Z" fill="#fff6dc"/></g>`
      : `<line x1="${x}" y1="${top - 10}" x2="${x}" y2="${top - 17}" stroke="#7a6545" stroke-width="2" stroke-linecap="round"/>`}
    </g>`;
  });
  return `<svg class="menorah" viewBox="0 0 ${W} 370" role="img" aria-label="Ménorah de ta progression : chaque branche s’allume avec un parcours">
    <defs>
      <linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0cf86"/><stop offset="1" stop-color="#a8792c"/></linearGradient>
      <linearGradient id="gf" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9a2e"/><stop offset=".6" stop-color="#ffc857"/><stop offset="1" stop-color="#ffe9a8"/></linearGradient>
      <radialGradient id="glow"><stop offset="0" stop-color="#ffcf73" stop-opacity=".9"/><stop offset="1" stop-color="#ffcf73" stop-opacity="0"/></radialGradient>
    </defs>
    ${arms}
    <path d="M${cx} ${top} V300" stroke="url(#gm)" stroke-width="11" stroke-linecap="round"/>
    <path d="M${cx - 18} 296 H${cx + 18} L${cx + 46} 336 H${cx - 46} Z" fill="url(#gm)"/>
    <rect x="${cx - 72}" y="334" width="144" height="12" rx="4" fill="#8a6424"/>
    <ellipse cx="${cx}" cy="356" rx="120" ry="7" fill="#000" opacity=".25"/>
    ${cups}${flames}
  </svg>`;
}

/* ───────── Coucher du soleil (algorithme de l’Almanach nautique) ───────── */
function sunTime(y, m, d, lat, lon, zenith, rising) {
  const rad = Math.PI / 180, N = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 864e5);
  const lngH = lon / 15, t = N + ((rising ? 6 : 18) - lngH) / 24;
  const M = 0.9856 * t - 3.289;
  let L = (M + 1.916 * Math.sin(M * rad) + 0.020 * Math.sin(2 * M * rad) + 282.634 + 720) % 360;
  let RA = (Math.atan(0.91764 * Math.tan(L * rad)) / rad + 720) % 360;
  RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
  const sinD = 0.39782 * Math.sin(L * rad), cosD = Math.cos(Math.asin(sinD));
  const cosH = (Math.cos(zenith * rad) - sinD * Math.sin(lat * rad)) / (cosD * Math.cos(lat * rad));
  if (cosH > 1 || cosH < -1) return null;
  let H = Math.acos(cosH) / rad; if (rising) H = 360 - H; H /= 15;
  const T = H + RA - 0.06571 * t - 6.622;
  const UT = ((T - lngH) % 24 + 24) % 24;
  return new Date(Date.UTC(y, m - 1, d) + UT * 3600e3);
}
function shabbatTimes(city) {
  const now = new Date();
  let fri = addDays(now, (5 - now.getDay() + 7) % 7);
  if (now.getDay() === 6) fri = addDays(now, -1);
  const sat = addDays(fri, 1);
  const ss = sunTime(fri.getFullYear(), fri.getMonth() + 1, fri.getDate(), city.lat, city.lon, 90.833);
  const end = sunTime(sat.getFullYear(), sat.getMonth() + 1, sat.getDate(), city.lat, city.lon, 98.5);
  const light = ss && new Date(ss.getTime() - (city.before || 18) * 60e3);
  if (now.getDay() === 5 && end && now > end) return shabbatTimesFrom(addDays(fri, 7), city);
  return { fri, sat, light, end };
}
function shabbatTimesFrom(fri, city) {
  const sat = addDays(fri, 1);
  const ss = sunTime(fri.getFullYear(), fri.getMonth() + 1, fri.getDate(), city.lat, city.lon, 90.833);
  const end = sunTime(sat.getFullYear(), sat.getMonth() + 1, sat.getDate(), city.lat, city.lon, 98.5);
  return { fri, sat, light: ss && new Date(ss.getTime() - (city.before || 18) * 60e3), end };
}
const fmtTime = (d, tz) => d ? new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(d).replace(':', ' h ') : '—';
const cityOf = () => C.VILLES.find(v => v.id === S.city) || C.VILLES[0];

/* ───────── Vues ───────── */
const NAV = [['accueil', 'Accueil', 'home'], ['parcours', 'Parcours', 'path'], ['pratique', 'Pratique', 'hand'], ['guide', 'Guide', 'chat'], ['calendrier', 'Calendrier', 'cal'], ['journal', 'Journal', 'pen'], ['lexique', 'Lexique', 'book']];
const TABS = [['accueil', 'Accueil', 'home'], ['parcours', 'Parcours', 'path'], ['pratique', 'Pratique', 'hand'], ['guide', 'Guide', 'chat'], ['plus', 'Plus', 'more']];

function shell(route, inner) {
  const sect = route.startsWith('l-') ? 'parcours' : route;
  const tabSect = ['journal', 'calendrier', 'lexique', 'faq', 'profil'].includes(sect) ? 'plus' : sect;
  const ini = (S.profile?.name || '?').trim().charAt(0).toUpperCase() || '?';
  return `<header class="top"><div class="wrap">
      <a class="logo" href="#accueil" aria-label="LumiJ, accueil"><svg viewBox="0 0 22 28" aria-hidden="true"><path d="M11 27c-5 0-9-3.4-9-8 0-4.8 3.8-7.2 5-12 2.8 1.9 3.4 4.9 3.4 4.9s2.3-2 2-6.4C16.8 8.4 20 13.4 20 19c0 4.6-4 8-9 8z" fill="#d9a441"/><path d="M11 25c-2.3 0-4-1.5-4-3.6 0-2.2 1.7-3.2 2.3-5.3 1.4 1 1.7 2.3 1.7 2.3s1-1 .9-2.9c1.6 1.2 3.1 3.4 3.1 5.9 0 2.1-1.7 3.6-4 3.6z" fill="#ffe3a1"/></svg><span>Lumi<b>J</b></span></a>
      <nav class="main" aria-label="Navigation principale">${NAV.map(([h, t]) => `<a href="#${h}"${sect === h ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <claude-share></claude-share>
      <a class="me" href="#profil" aria-label="Mon profil"${sect === 'profil' ? ' aria-current="page"' : ''}>${esc(ini)}</a>
    </div></header>
    <main id="main">${inner}</main>
    <footer class="foot"><div class="wrap"><span>LumiJ · un chemin personnel dans le judaïsme</span><span>Pour toute question de halakha personnelle, parle à un rav de confiance.</span></div></footer>
    <nav class="tabs" aria-label="Navigation">${TABS.map(([h, t, i]) => `<a href="#${h}"${tabSect === h ? ' aria-current="page"' : ''}>${ic(i)}<span>${t}</span></a>`).join('')}</nav>`;
}

function vHome() {
  const n = nextLesson(), pr = S.profile;
  const done = Object.keys(S.done).length, total = C.LESSONS.length;
  const light = C.LIGHTS[Math.floor(parseKey(today()) / 864e5) % C.LIGHTS.length];
  const hour = new Date().getHours();
  const hello = hour < 5 || hour >= 18 ? 'Bonsoir' : 'Chalom';
  const mine = C.PRACTICES.filter(p => S.prac[p.id] && pracVisible(p) && p.f !== 'o');
  const city = cityOf(), sh = shabbatTimes(city);
  const rythme = { '5': 'une courte leçon ou une pratique par jour', '15': 'une leçon par jour', '30': 'une leçon, une pratique et un mot dans ton journal chaque jour' }[pr.time] || 'une leçon par jour';
  return `<section class="hero"><div class="wrap">
      <div>
        <h1>${hello}, ${esc(pr.name)}.</h1>
        <p class="lead">${done === 0 ? `Ton chemin est prêt. Il commence par le parcours « ${esc(PARC[order()[0]].t)} », choisi pour toi.` : done === total ? 'Tu as allumé les sept branches. Continue avec le guide, la pratique et ton journal : l’étude ne s’arrête jamais.' : `Tu as allumé ${done} leçon${done > 1 ? 's' : ''} sur ${total}. Ton rythme : ${rythme}.`}</p>
        ${n ? `<div class="next">
          <div class="kicker">${ic('spark')}Ton prochain pas · ${esc(PARC[n.p].t)} · ${n.d} min</div>
          <h3>${esc(n.t)}</h3>
          <p>${esc(n.k)}</p>
          <a class="btn gold" href="#l-${n.id}">${done ? 'Continuer' : 'Commencer'} ${ic('arrow')}</a>
        </div>` : `<div class="next"><h3>Toutes les leçons sont terminées</h3><p>Pose tes questions au guide ou relis une leçon.</p><a class="btn gold" href="#guide">Ouvrir le guide</a></div>`}
      </div>
      <div>${menorah()}<p class="mcap" id="mcap">Chaque branche s’allume avec un parcours. Touche une branche.</p></div>
    </div></section>
    <section class="band"><div class="wrap grid" style="gap:20px">
      ${S.instLater ? '' : installCard(true)}
      <div class="stats">
        <div class="stat"><b>${done}</b><span>leçon${done > 1 ? 's' : ''} terminée${done > 1 ? 's' : ''}</span></div>
        <div class="stat"><b>${streak()}</b><span>jour${streak() > 1 ? 's' : ''} d’affilée</span></div>
        <div class="stat"><b>${mine.length}</b><span>pratique${mine.length > 1 ? 's' : ''} en cours</span></div>
        <div class="stat"><b>${S.journal.length}</b><span>note${S.journal.length > 1 ? 's' : ''} au journal</span></div>
      </div>
      <div class="grid g3">
        <div class="card">
          <div class="kicker">${ic('flame')}Lumière du jour</div>
          <p class="quote">${esc(light[0])}</p><cite>${esc(light[1])}</cite>
        </div>
        <div class="card">
          <div class="kicker">${ic('hand')}Aujourd’hui</div>
          ${mine.length ? mine.map(checkRow).join('') : `<p>Tu n’as pas encore de pratique. Commence par un seul geste, simple et régulier.</p><a class="btn ghost sm" href="#pratique">Choisir un premier geste</a>`}
        </div>
        <div class="card">
          <div class="kicker">${ic('cal')}Chabbat · ${esc(city.n)}</div>
          <p style="font-family:var(--serif);font-size:30px;font-weight:700;line-height:1.1;margin-bottom:6px">${fmtTime(sh.light, city.tz)}</p>
          <p class="muted">Allumage des bougies, ${fmtDay(sh.fri)}. Fin de Chabbat ${fmtDay(sh.sat)} vers ${fmtTime(sh.end, city.tz)}.</p>
          <a class="link" href="#calendrier">Calendrier et fêtes</a>
        </div>
      </div>
    </div></section>`;
}
function checkRow(p) {
  const on = !!S.prac[p.id]?.log?.[pracKey(p)], st = pracStreak(p);
  return `<div class="check"><button class="tick" data-a="tick" data-id="${p.id}" aria-pressed="${on}" aria-label="${esc(p.t)} : ${on ? 'fait' : 'à faire'}">${ic('check')}</button>
    <div class="t">${esc(p.t)}<small>${p.f === 'w' ? 'Cette semaine' : 'Aujourd’hui'} · ${esc(p.min)}</small></div>
    ${st ? `<span class="streak">${st} ${p.f === 'w' ? 'sem.' : 'j'}</span>` : ''}</div>`;
}

function vParcours() {
  const ids = order();
  return `<section class="band"><div class="wrap">
    <h1>Ton chemin</h1>
    <p class="muted" style="max-width:40em">Sept parcours, ordonnés selon ce que tu cherches${S.profile.lvl === '3' ? '' : ', en commençant par les fondations'}. Tu peux en ouvrir un autre à tout moment.</p>
    <div class="grid g2" style="margin-top:18px">
    ${ids.map((pid, i) => { const p = PARC[pid], ls = lessonsOf(pid), d = ls.filter(l => S.done[l.id]).length; return `<div class="card pc" id="p-${pid}">
      <div class="num${d === ls.length ? ' full' : ''}">${i + 1}</div>
      <div>
        <h2 style="font-size:28px;margin-bottom:4px">${esc(p.t)} ${i === 0 ? '<span class="tag">Pour toi en premier</span>' : ''}</h2>
        <p class="muted" style="margin-bottom:10px">${esc(p.s)}</p>
        <div class="bar" aria-label="${d} sur ${ls.length}"><i style="width:${(d / ls.length) * 100}%"></i></div>
        <ul class="lessons">${ls.map(l => `<li><a href="#l-${l.id}"><span class="dot${S.done[l.id] ? ' done' : ''}">${S.done[l.id] ? ic('check') : ''}</span><span class="lt">${esc(l.t)}</span><span class="lm">${l.d} min</span></a></li>`).join('')}</ul>
      </div></div>`; }).join('')}
    </div></div></section>`;
}

function vLesson(id) {
  const l = LESSON[id]; if (!l) return vParcours();
  const list = allOrdered(), i = list.indexOf(l), nx = list.slice(i + 1).find(x => !S.done[x.id]) || list[i + 1];
  const mode = S.profile.mode || 'r', angs = [mode, ...['r', 'c', 'p'].filter(a => a !== mode)];
  const qa = S.quiz[l.id];
  const deep = S.profile.lvl === '3';
  return `<section class="band"><div class="wrap"><article class="lesson">
    <div class="crumb"><a href="#parcours">Parcours</a><span>›</span><a href="#parcours" data-a="goto-p" data-p="${l.p}">${esc(PARC[l.p].t)}</a><span>›</span><span>${l.d} min de lecture</span></div>
    <h1>${esc(l.t)}</h1>
    <p class="key">${esc(l.k)}</p>
    <div class="reading">${l.e.map(p => `<p>${p}</p>`).join('')}</div>

    <div class="sect">
      <h3>Selon ta façon de penser</h3>
      <div class="tabs2" role="tablist">${angs.map((a, k) => `<button role="tab" id="tab-${a}" aria-selected="${k === 0}" data-a="angle" data-k="${a}">${ANGLES[a]}${a === mode ? ' · pour toi' : ''}</button>`).join('')}</div>
      <div class="angle" id="angle" role="tabpanel">${l.a[mode]}</div>
    </div>

    <div class="sect"><details class="more"${deep ? ' open' : ''}><summary>Pour aller plus loin</summary><div class="reading">${l.loin}</div></details></div>

    <div class="sect src"><div class="kicker">Source</div><p>${esc(l.src.txt)}</p><cite>${esc(l.src.ref)}</cite></div>

    <div class="sect card"><div class="kicker">${ic('spark')}Ton défi</div><p style="font-size:18px;margin:0">${esc(l.defi)}</p></div>

    <div class="sect quiz" id="quiz"><h3>Vérifie ta compréhension</h3><p style="font-weight:600">${esc(l.quiz.q)}</p>
      ${l.quiz.o.map((o, k) => `<button class="opt${qa != null ? (k === l.quiz.r ? ' ok' : k === qa ? ' no' : '') : ''}" data-a="quiz" data-id="${l.id}" data-k="${k}"${qa != null ? ' disabled' : ''}>${esc(o)}</button>`).join('')}
      ${qa != null ? `<p class="feedback">${qa === l.quiz.r ? 'Exact. ' : 'Pas tout à fait. '}<span class="muted">${esc(l.quiz.x)}</span></p>` : ''}
    </div>

    <div class="sect"><h3>À méditer</h3><p style="font-family:var(--read);font-size:18px">${esc(l.q)}</p>
      <label class="sr" for="j-${l.id}">Ta réflexion</label>
      <textarea id="j-${l.id}" placeholder="Écris librement. Personne d’autre ne le lit."></textarea>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn ghost sm" data-a="jsave" data-id="${l.id}">Enregistrer dans mon journal</button><button class="btn ghost sm" data-a="ask" data-id="${l.id}">${ic('chat')}Poser une question au guide</button></div>
    </div>

    <div class="done-bar">
      ${S.done[l.id] ? `<span>Leçon terminée le ${fmtDay(parseKey(S.done[l.id]))}.</span>` : `<button class="btn gold" data-a="done" data-id="${l.id}">${ic('check')}J’ai terminé cette leçon</button>`}
      ${nx && nx !== l ? `<a class="btn ghost" href="#l-${nx.id}">Suivante : ${esc(nx.t)} ${ic('arrow')}</a>` : ''}
    </div>
  </article></div></section>`;
}

function vPratique() {
  const vis = C.PRACTICES.filter(pracVisible);
  const mine = vis.filter(p => S.prac[p.id]), others = vis.filter(p => !S.prac[p.id]).sort((a, b) => a.lvl - b.lvl);
  return `<section class="band"><div class="wrap">
    <h1>Un pas à la fois</h1>
    <p class="muted" style="max-width:42em">Choisis un geste, fais-le régulièrement, puis ajoutes-en un autre quand il est devenu naturel. Deux ou trois engagements à la fois suffisent. Chaque geste compte, même s’il est seul.</p>
    ${mine.length ? `<h2 style="margin-top:24px">Mes engagements</h2><div class="grid g2">${mine.map(p => pracCard(p, true)).join('')}</div>` : ''}
    <h2 style="margin-top:28px">${mine.length ? 'Ajouter un geste' : 'Choisis ton premier geste'}</h2>
    <div class="grid g2">${others.map(p => pracCard(p, false)).join('')}</div>
  </div></section>`;
}
function pracCard(p, mine) {
  const on = !!S.prac[p.id]?.log?.[pracKey(p)], st = pracStreak(p);
  const t = p.txt, fem = g() === 'f';
  return `<div class="card pr">
    <div class="head"><div><div class="kicker">${esc(p.cat)} · ${p.f === 'd' ? 'chaque jour' : p.f === 'w' ? 'chaque semaine' : 'une fois'} · ${esc(p.min)}</div><h3>${esc(p.t)}</h3></div>
      <span class="lvl" aria-label="Niveau ${p.lvl} sur 3">${[1, 2, 3].map(k => `<i class="${k <= p.lvl ? 'on' : ''}"></i>`).join('')}</span></div>
    <p class="muted" style="margin:0">${esc(p.why)}</p>
    ${mine ? `<div class="check" style="border:0"><button class="tick" data-a="tick" data-id="${p.id}" aria-pressed="${on}" aria-label="Marquer comme fait">${ic('check')}</button><div class="t">${on ? 'Fait' : p.f === 'w' ? 'À faire cette semaine' : p.f === 'o' ? 'À faire' : 'À faire aujourd’hui'}<small>${st ? (p.f === 'o' ? 'Accompli' : `${st} ${p.f === 'w' ? 'semaine' : 'jour'}${st > 1 ? 's' : ''} d’affilée`) : 'Commence aujourd’hui'}</small></div></div>` : ''}
    <details class="more"${mine ? '' : ''}><summary>Comment faire${t ? ' · texte' : ''}</summary>
      <ol class="how">${p.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>
      ${t ? `<div class="text"><span class="he" lang="he">${esc(fem && t.heF ? t.heF : t.he)}</span><p class="ph">${esc(fem && t.phF ? t.phF : t.ph)}</p><p class="muted" style="margin:0">${esc(t.fr)}</p></div><p class="small muted">Le Nom divin est écrit ici ה׳ ; dans la prière, on le prononce Ado-naï.</p>` : ''}
      ${p.l ? `<p><a class="link" href="#l-${p.l}">Lire la leçon liée</a></p>` : ''}
    </details>
    <div>${mine ? `<button class="link" data-a="unadopt" data-id="${p.id}">Mettre en pause</button>` : `<button class="btn sm" data-a="adopt" data-id="${p.id}">J’adopte ce geste</button>`}</div>
  </div>`;
}

const SUGG = ['Pourquoi les juifs ne mangent-ils pas de porc ?', 'Comment commencer à faire Chabbat seul·e ?', 'Ma mère n’est pas juive mais mon père l’est : où j’en suis ?', 'Que dire quand on a l’impression de ne pas être « assez juif » ?', 'Quelle est la différence entre la Torah et le Talmud ?', 'Pourquoi D.ieu a-t-il besoin de nos prières ?'];
function vGuide() {
  const msgs = S.chat;
  return `<section class="band" style="padding-bottom:0"><div class="wrap">
    <div class="chat">
      <div><h1>Le guide</h1><p class="muted" id="guide-intro">Pose tes questions, même celles que tu n’oses pas poser ailleurs. Le guide répond à partir de la tradition, sans jugement, en citant ses sources. Pour une décision personnelle de halakha, il t’orientera vers un rav.</p></div>
      <div id="guide-off" hidden class="card"><p style="margin:0"><b>Le guide qui répond à tes questions n’est pas disponible ici.</b> Voici les réponses aux questions les plus fréquentes. Pour une question personnelle de halakha, un rav de confiance reste la meilleure réponse.</p></div>
      ${msgs.length ? '' : `<div class="chips" id="sugg">${SUGG.map(s => `<button class="chip" data-a="sugg">${esc(s)}</button>`).join('')}</div>`}
      <div id="thread" class="chat" style="margin:0">${msgs.map(m => `<div class="msg ${m.r}">${m.r === 'a' ? md(m.c) : esc(m.c)}</div>`).join('')}</div>
      <div id="guide-faq"${msgs.length ? ' hidden' : ''}><h2 style="margin-top:12px">Questions fréquentes</h2>${faqList()}</div>
    </div>
  </div></section>
  <div class="composer" id="composer"><div class="wrap">
    <form id="ask"><label class="sr" for="q">Ta question</label><textarea id="q" rows="1" placeholder="Pose ta question…"></textarea><button class="btn gold" id="send" type="submit">Envoyer</button></form>
    <p class="note">Le guide est une aide à la compréhension, pas un rabbin. ${msgs.length ? '<button class="link" data-a="clearchat" type="button">Nouvelle conversation</button>' : ''}</p>
  </div></div>`;
}
function md(t) {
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

function vCalendrier() {
  const city = cityOf(), sh = shabbatTimes(city);
  const now = parseKey(today());
  const up = C.FETES.map(f => ({ ...f, dt: parseKey(f.d) })).filter(f => f.dt >= now);
  return `<section class="band"><div class="wrap">
    <h1>Le temps juif</h1>
    <div class="shab" style="margin-top:16px">
      <div><div class="lab">Allumage des bougies · ${fmtDay(sh.fri)}</div><div class="big">${fmtTime(sh.light, city.tz)}</div></div>
      <div><div class="lab">Fin de Chabbat · ${fmtDay(sh.sat)}</div><div class="big">${fmtTime(sh.end, city.tz)}</div></div>
      <div><label class="lab" for="city">Ville</label><select id="city" data-a="city">${C.VILLES.map(v => `<option value="${v.id}"${v.id === city.id ? ' selected' : ''}>${esc(v.n)}</option>`).join('')}</select></div>
    </div>
    <p class="small muted" style="margin-top:10px">Heures calculées pour ${esc(city.n)} (${city.before || 18} min avant le coucher du soleil ; fin à la sortie des étoiles). Elles sont indicatives : les usages varient d’une communauté à l’autre, vérifie auprès de ta synagogue.</p>
    <div class="grid g2" style="margin-top:28px;align-items:start">
      <div class="card"><h2>Prochaines fêtes</h2>
        ${up.length ? up.map((f, i) => { const days = Math.round((f.dt - now) / 864e5); return `<div class="fete"><div class="dt${i === 0 ? ' soon' : ''}">${f.dt.getDate()} ${MOIS[f.dt.getMonth()].slice(0, 4)}.<small>${days === 0 ? 'aujourd’hui' : days === 1 ? 'demain' : 'dans ' + days + ' j'}</small></div><div><b style="font-size:18px">${esc(f.n)}</b><p class="muted" style="margin:2px 0 4px">${esc(f.s)}</p><a class="link" href="#l-${f.l}">Comprendre</a></div></div>`; }).join('') : '<p>Le calendrier sera mis à jour prochainement.</p>'}
        <p class="small muted" style="margin-top:10px">Dates du premier jour ; chaque fête commence la veille au coucher du soleil.</p>
      </div>
      <div class="card"><h2>Préparer Chabbat</h2>
        <ol class="how" style="font-size:17px">
          <li>Jeudi : prévoir le repas, acheter les ‘hallot, le vin ou le jus de raisin.</li>
          <li>Vendredi : mettre une pièce dans la boîte à tsedaka.</li>
          <li>Avant l’heure d’allumage : table mise, lumières réglées, téléphone posé.</li>
          <li>Allumer les bougies et dire la brakha.</li>
          <li>Au repas : Kiddouch, ablution des mains, Hamotsi, une idée de la paracha.</li>
          <li>Samedi soir : Havdala pour séparer Chabbat de la semaine.</li>
        </ol>
        <p style="margin-top:12px"><a class="link" href="#l-chabbat">La leçon sur Chabbat</a> · <a class="link" href="#pratique">Les gestes de Chabbat</a></p>
      </div>
    </div>
  </div></section>`;
}

function vJournal() {
  const prompts = ['De quoi suis-je reconnaissant·e aujourd’hui ?', 'Qu’ai-je appris cette semaine ?', 'Quelle question me travaille en ce moment ?', 'Qu’est-ce que je veux transmettre un jour ?'];
  return `<section class="band"><div class="wrap" style="max-width:820px">
    <h1>Mon journal</h1>
    <p class="muted">Ce que tu écris ici reste sur ton appareil. Relis-toi dans quelques mois : tu verras le chemin parcouru.</p>
    <div class="card" style="margin-top:16px">
      <div class="chips" style="margin-bottom:10px">${prompts.map(p => `<button class="chip" data-a="prompt">${esc(p)}</button>`).join('')}</div>
      <label class="sr" for="jnew">Nouvelle note</label>
      <textarea id="jnew" placeholder="Écris librement…"></textarea>
      <div style="margin-top:10px"><button class="btn" data-a="jnew">Enregistrer</button></div>
    </div>
    <div style="margin-top:20px">${S.journal.length ? S.journal.map(e => `<div class="entry"><div class="when">${new Date(e.d).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}${e.l && LESSON[e.l] ? ` · <a href="#l-${e.l}">${esc(LESSON[e.l].t)}</a>` : ''}</div>${e.p ? `<div class="p">${esc(e.p)}</div>` : ''}<div class="tx">${esc(e.t)}</div><button class="link small" data-a="jdel" data-id="${e.id}">Supprimer</button></div>`).join('') : '<p class="muted">Pas encore de note. La première est souvent la plus précieuse.</p>'}</div>
  </div></section>`;
}

function vLexique() {
  return `<section class="band"><div class="wrap" style="max-width:900px">
    <h1>Lexique</h1>
    <label class="sr" for="lexq">Chercher un mot</label>
    <input type="search" id="lexq" placeholder="Chercher un mot (ex. : Kiddouch)" data-a="lexq" style="margin:10px 0 16px">
    <dl class="lex" id="lex">${C.LEXIQUE.map(([w, d]) => `<div data-w="${esc((w + ' ' + d).toLowerCase())}"><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
    <p class="muted" id="lexnone" hidden>Aucun mot trouvé. Pose la question au <a href="#guide">guide</a>.</p>
  </div></section>`;
}

function vPlus() {
  const items = [['calendrier', 'Calendrier', 'Chabbat et les prochaines fêtes', 'cal'], ['journal', 'Journal', 'Tes réflexions, gardées sur ton appareil', 'pen'], ['lexique', 'Lexique', 'Les mots du judaïsme, expliqués', 'book'], ['faq', 'Questions fréquentes', 'Les réponses aux questions qu’on n’ose pas poser', 'chat'], ['profil', 'Mon profil', 'Ton chemin, tes réponses, ta sauvegarde', 'user']];
  return `<section class="band"><div class="wrap"><h1>Plus</h1><div class="grid g2 hub">${items.map(([h, t, s, i]) => `<a class="card" href="#${h}">${ic(i)}<div><b>${t}</b><span>${s}</span></div></a>`).join('')}</div><div style="margin-top:16px">${installCard(false)}</div></div></section>`;
}

function vProfil() {
  const pr = S.profile;
  return `<section class="band"><div class="wrap" style="max-width:860px">
    <h1>${esc(pr.name)}</h1>
    <div class="card"><h3>Ton profil</h3>
      <p><b>Situation :</b> ${esc(label(SIT, pr.sit))}<br><b>Tu cherches :</b> ${esc(pr.goals.map(x => label(GOALS, x)).join(', ') || '—')}<br><b>Ta façon de penser :</b> ${esc(label(MODES, pr.mode))}<br><b>Niveau :</b> ${esc(label(LVLS, pr.lvl))}<br><b>Temps par jour :</b> ${esc(label(TIMES, pr.time))}</p>
      <button class="btn ghost sm" data-a="redo">Refaire le questionnaire</button>
    </div>
    <div class="card" style="margin-top:16px"><h3>Ton chemin</h3><ol class="path">${order().map(id => `<li><span><b>${esc(PARC[id].t)}</b> <span class="muted">· ${Math.round(pctOf(id) * 100)} %</span></span></li>`).join('')}</ol></div>
    ${installCard(false) ? `<div style="margin-top:16px">${installCard(false)}</div>` : ''}
    <div class="card" style="margin-top:16px"><h3>Sauvegarde</h3>
      <p class="muted">Ta progression est enregistrée sur cet appareil, sans compte. ${canStore ? '' : '<b>Ton navigateur bloque l’enregistrement : pense à copier ton code.</b> '}Pour la retrouver ailleurs, copie ton code de sauvegarde et colle-le sur l’autre appareil.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn sm" data-a="backup">Copier mon code</button></div>
      <label for="restore" style="display:block;margin-top:14px;font-weight:600">Restaurer depuis un code</label>
      <textarea id="restore" placeholder="Colle ton code ici" style="min-height:70px"></textarea>
      <div style="margin-top:8px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost sm" data-a="restore">Restaurer</button><button class="link" data-a="reset" style="color:#b3412f">Tout effacer</button></div>
    </div>
  </div></section>`;
}

function faqList() {
  return `<div class="faq">${C.FAQ.map((f, i) => `<details class="more" id="faq-${i}"><summary>${esc(f.q)}</summary><div class="reading">${f.a.map(p => `<p>${p}</p>`).join('')}${f.l ? `<p><a class="link" href="#l-${f.l}">Lire la leçon liée</a></p>` : ''}</div></details>`).join('')}</div>`;
}
function vFaq() {
  return `<section class="band"><div class="wrap" style="max-width:860px"><h1>Questions fréquentes</h1><p class="muted">Les questions que beaucoup se posent en silence, avec des réponses tirées de la tradition.</p>${faqList()}</div></section>`;
}

/* Installation (quand LumiJ est ouvert depuis sa propre adresse web) */
let installEvt = null;
const inFrame = (() => { try { return window.top !== window; } catch (e) { return true; } })();
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function installCard(compact) {
  if (inFrame || standalone()) return '';
  if (installEvt) return `<div class="card install"><div class="kicker">${ic('spark')}Application</div><h3>Installe LumiJ sur ton téléphone</h3><p class="muted">Une icône sur ton écran d’accueil, une app qui s’ouvre en plein écran et fonctionne même sans connexion.</p><button class="btn gold" data-a="install">Installer LumiJ</button>${compact ? ` <button class="link" data-a="install-later">Plus tard</button>` : ''}</div>`;
  if (compact) return '';
  if (isIOS) return `<div class="card install"><div class="kicker">${ic('spark')}Application</div><h3>Installe LumiJ sur ton iPhone</h3><ol class="how"><li>Ouvre cette page dans Safari.</li><li>Touche le bouton Partager (le carré avec une flèche vers le haut).</li><li>Choisis « Sur l’écran d’accueil », puis « Ajouter ».</li></ol></div>`;
  return `<div class="card install"><div class="kicker">${ic('spark')}Application</div><h3>Installe LumiJ</h3><p class="muted">Dans le menu de ton navigateur, choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ». Sur Android, utilise Chrome ; sur iPhone, Safari.</p></div>`;
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (S.profile && ['accueil', 'plus', 'profil'].includes(route)) render(); });
addEventListener('appinstalled', () => { installEvt = null; toast('LumiJ est installée. Tu la retrouves sur ton écran d’accueil.'); if (S.profile) render(); });

/* ───────── Onboarding ───────── */
let ob = null;
const OB_STEPS = 7;
function vOnboard() {
  const d = ob.d, st = ob.step;
  if (st === 0) return `<div class="welcome"><div>
      <svg viewBox="0 0 22 28" width="54" height="68" aria-hidden="true" style="margin-bottom:12px"><path d="M11 27c-5 0-9-3.4-9-8 0-4.8 3.8-7.2 5-12 2.8 1.9 3.4 4.9 3.4 4.9s2.3-2 2-6.4C16.8 8.4 20 13.4 20 19c0 4.6-4 8-9 8z" fill="#d9a441"/><path d="M11 25c-2.3 0-4-1.5-4-3.6 0-2.2 1.7-3.2 2.3-5.3 1.4 1 1.7 2.3 1.7 2.3s1-1 .9-2.9c1.6 1.2 3.1 3.4 3.1 5.9 0 2.1-1.7 3.6-4 3.6z" fill="#ffe3a1"/></svg>
      <h1>LumiJ</h1>
      <p>Un chemin personnel pour comprendre, vivre et aimer le judaïsme. À ton rythme, depuis là où tu en es.</p>
      <p style="font-size:16px;color:#bfae92">Six questions pour construire ton parcours. Deux minutes, sans inscription.</p>
      <p style="margin-top:26px"><button class="btn gold" data-a="ob-next" style="min-width:220px">Commencer ${ic('arrow')}</button></p>
      <p><button class="link" data-a="ob-restore">J’ai déjà un code de sauvegarde</button></p>
      <div id="ob-restore" hidden style="margin-top:10px;text-align:left"><label for="restore0" class="sr">Code de sauvegarde</label><textarea id="restore0" placeholder="Colle ton code ici" style="min-height:70px;background:#241d15;color:#f3e9d6;border-color:#4a3c2c"></textarea><button class="btn gold sm" data-a="restore0" style="margin-top:8px">Restaurer</button></div>
    </div></div>`;
  const one = (arr, k, multi) => `<div class="opts">${arr.map(([id, t, s]) => { const on = multi ? d[k].includes(id) : d[k] === id; return `<button class="opt2" data-a="ob-pick" data-k="${k}" data-v="${id}" data-m="${multi ? 1 : ''}" aria-pressed="${on}"><span class="rad"></span><span><b>${esc(t)}</b>${s ? `<span>${esc(s)}</span>` : ''}</span></button>`; }).join('')}</div>`;
  const body = [null,
    `<h1>Comment t’appelles-tu ?</h1><p class="muted">Pour que LumiJ s’adresse à toi.</p>
      <label for="ob-name" class="sr">Prénom</label><input type="text" id="ob-name" value="${esc(d.name)}" placeholder="Ton prénom" autocomplete="given-name" style="margin-top:14px;font-size:20px">
      <p style="margin:22px 0 4px;font-weight:600">On s’adresse à toi…</p>
      ${one([['m', 'Au masculin'], ['f', 'Au féminin'], ['n', 'Peu importe']], 'g')}
      <p class="small muted" style="margin-top:10px">Cela sert aussi pour certaines prières (Modé ani / Moda ani) et certaines pratiques.</p>`,
    `<h1>Où en es-tu aujourd’hui ?</h1><p class="muted">Il n’y a pas de mauvaise réponse. Chacun part de quelque part.</p>${one(SIT, 'sit')}`,
    `<h1>Qu’est-ce que tu cherches ?</h1><p class="muted">Choisis jusqu’à trois réponses.</p>${one(GOALS.map(x => [x[0], x[1]]), 'goals', true)}`,
    `<h1>Comment comprends-tu le mieux ?</h1><p class="muted">Chaque leçon s’ouvrira sur l’angle qui te correspond.</p>${one(MODES, 'mode')}`,
    `<h1>Ton niveau de connaissances</h1><p class="muted">Sois honnête : on adapte la profondeur, pas la qualité.</p>${one(LVLS, 'lvl')}`,
    `<h1>Combien de temps par jour ?</h1><p class="muted">Mieux vaut cinq minutes chaque jour qu’une heure une fois par mois.</p>${one(TIMES, 'time')}`,
    resultStep()
  ][st];
  const ok = [true, d.name.trim().length > 0 && !!d.g, !!d.sit, d.goals.length > 0, !!d.mode, !!d.lvl, !!d.time, true][st];
  return `<div class="ob">
    <div class="stepbar" aria-hidden="true">${Array.from({ length: OB_STEPS }, (_, i) => `<i class="${i < st ? 'on' : ''}"></i>`).join('')}</div>
    <div class="body">${body}</div>
    <div class="foot"><button class="btn ghost" data-a="ob-back">${ic('back')}Retour</button>
      ${st === OB_STEPS ? `<button class="btn gold" data-a="ob-finish">Commencer mon chemin ${ic('arrow')}</button>` : `<button class="btn" data-a="ob-next" id="ob-next"${ok ? '' : ' disabled'}>Continuer ${ic('arrow')}</button>`}</div>
  </div>`;
}
function resultStep() {
  const d = ob.d, ids = pathOrder(d);
  const first = lessonsOf(ids[0])[0];
  const angle = { r: 'les raisons et les sources', c: 'le sens et ce que ça change en toi', p: 'le concret : quoi faire et comment' }[d.mode];
  return `<h1>Ton chemin est prêt, ${esc(d.name.trim())}.</h1>
    <p style="font-size:18px">Chaque leçon s’ouvrira d’abord sur ${angle}. ${d.lvl === '3' ? 'Les approfondissements et les sources seront ouverts par défaut.' : d.lvl === '1' ? 'On commence par les bases, sans rien supposer.' : 'On part des bases que tu connais pour aller plus loin.'}</p>
    <ol class="path">${ids.map(id => `<li><span><b>${esc(PARC[id].t)}</b><br><span class="muted small">${esc(PARC[id].s)}</span></span></li>`).join('')}</ol>
    <p class="muted" style="margin-top:14px">Première leçon : « ${esc(first.t)} ». Tu pourras modifier tes réponses à tout moment dans ton profil.</p>`;
}

/* ───────── Rendu et routage ───────── */
const app = $('#app');
let route = 'accueil';
function render() {
  if (!S.profile) {
    if (!ob) ob = { step: 0, d: { name: '', g: '', sit: '', goals: [], mode: '', lvl: '', time: '' } };
    app.innerHTML = vOnboard();
    document.title = 'LumiJ';
    return;
  }
  const h = (location.hash || '#accueil').slice(1);
  route = h || 'accueil';
  let v;
  if (route.startsWith('l-')) v = vLesson(route.slice(2));
  else v = ({ accueil: vHome, parcours: vParcours, pratique: vPratique, guide: vGuide, calendrier: vCalendrier, journal: vJournal, lexique: vLexique, faq: vFaq, plus: vPlus, profil: vProfil }[route] || vHome)();
  app.innerHTML = shell(route, v);
  if (route === 'guide') afterGuide();
}
function go(h) { if (location.hash === '#' + h) { render(); } else location.hash = h; }
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });

let toastT;
function toast(msg) {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600);
}

/* ───────── Guide (Claude) ───────── */
let sampleP = null, busy = false, draft = '';
function getSample() {
  if (!sampleP) sampleP = (window.claude?.use ? window.claude.use('sample') : Promise.resolve(null)).catch(() => null);
  return sampleP;
}
function afterGuide() {
  const q = $('#q');
  if (draft) { q.value = draft; draft = ''; q.focus(); }
  q.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#ask').requestSubmit(); } });
  q.addEventListener('input', () => { q.style.height = 'auto'; q.style.height = Math.min(q.scrollHeight, 180) + 'px'; });
  $('#ask').addEventListener('submit', e => { e.preventDefault(); askGuide(q.value.trim()); });
  getSample().then(s => { if (!s && $('#guide-off')) { $('#guide-off').hidden = false; $('#guide-intro').hidden = true; $('#composer').hidden = true; $('#sugg')?.remove(); $('#guide-faq').hidden = false; $('#thread').hidden = true; } });
  const th = $('#thread'); if (S.chat.length) th.lastElementChild?.scrollIntoView({ block: 'nearest' });
}
function sysPrompt() {
  const p = S.profile;
  return `Tu es le guide de LumiJ, une application francophone qui accompagne des personnes dans la (re)découverte du judaïsme : comprendre la Torah, retrouver son identité juive, avancer dans la pratique.

APPROCHE
- La Torah écrite et orale et la halakha sont ta référence. Tu les présentes avec chaleur, sans jamais juger, culpabiliser ni faire la morale. Chacun avance à son rythme et chaque pas compte.
- Sois exact. Cite tes sources (livre et verset, traité du Talmud et page, Maïmonide, Choulhan Aroukh…) seulement quand tu en es sûr ; sinon écris « selon la tradition », sans inventer de référence.
- Quand les usages diffèrent (séfarades, ashkénazes, hassidiques…), dis-le simplement.
- Pour toute décision personnelle de halakha (ce que cette personne doit faire dans sa situation) ou pour un sujet sensible (statut juif, conversion, mariage, deuil, santé), explique les principes généraux puis invite à en parler à un rav de confiance. Si la personne semble en détresse, réponds avec douceur et oriente-la vers une personne de confiance ou un professionnel.
- Ne prétends jamais être un rabbin. Reste dans le judaïsme et ce qui s’y rattache.
- Écris le nom divin « D.ieu » ; en translittération, écris « Hachem » ou « Ado-naï ».

PERSONNE
Prénom : ${p.name}. On s’adresse à elle ${p.g === 'f' ? 'au féminin' : p.g === 'm' ? 'au masculin' : 'de façon neutre'}, en la tutoyant.
Situation : ${label(SIT, p.sit)}. Elle cherche : ${p.goals.map(x => label(GOALS, x)).join(', ')}.
Niveau : ${label(LVLS, p.lvl)}. ${p.lvl === '1' ? 'Explique chaque mot hébreu.' : p.lvl === '3' ? 'Tu peux aller en profondeur et citer davantage de sources.' : ''}
Façon de penser : ${label(MODES, p.mode)}. ${{ r: 'Privilégie les raisons, la logique et les sources.', c: 'Privilégie le sens, les récits et ce que cela change intérieurement.', p: 'Privilégie les étapes concrètes et simples.' }[p.mode]}

FORME
Réponds en français, en 120 à 250 mots, en paragraphes courts, avec quelques puces si utile et **gras** pour l’idée clé. Pas de titres. Termine par un petit pas concret ou une question de réflexion.`;
}
async function askGuide(text) {
  if (!text || busy) return;
  const sample = await getSample();
  if (!sample) { $('#guide-off').hidden = false; return; }
  busy = true;
  S.chat.push({ r: 'u', c: text }); touch(); save();
  $('#sugg')?.remove(); if ($('#guide-faq')) $('#guide-faq').hidden = true;
  const th = $('#thread'), q = $('#q'), send = $('#send');
  q.value = ''; q.style.height = '';
  th.insertAdjacentHTML('beforeend', `<div class="msg u">${esc(text)}</div><div class="msg a" id="pending"><p class="muted">Le guide réfléchit…</p></div>`);
  const pend = $('#pending'); pend.scrollIntoView({ block: 'nearest' });
  send.disabled = true;
  const hist = S.chat.slice(-12);
  const msgs = hist.map((m, i) => ({ role: m.r === 'u' ? 'user' : 'assistant', content: i === 0 && m.r === 'u' ? sysPrompt() + '\n\nQUESTION\n' + m.c : m.c }));
  if (msgs[0].role !== 'user') msgs.shift();
  if (msgs[0] && !msgs[0].content.startsWith('Tu es le guide')) msgs[0].content = sysPrompt() + '\n\nQUESTION\n' + msgs[0].content;
  try {
    const res = await sample(msgs, { modelTier: 'default', cache: false, onText: ({ text: t }) => { if (t && pend.isConnected) pend.innerHTML = md(t); } });
    const out = (res.text || '').trim();
    S.chat.push({ r: 'a', c: out }); save();
    if (pend.isConnected) { pend.innerHTML = md(out); pend.removeAttribute('id'); }
  } catch (e) {
    S.chat.pop(); save();
    const msg = e?.code === 'not_granted' ? 'Le guide a besoin de ton accord pour répondre. Tu peux réessayer et accepter.' : e?.code === 'rate_limited' ? 'Le guide reçoit beaucoup de questions. Réessaie dans un moment.' : 'La réponse n’a pas pu arriver. Réessaie dans un instant.';
    if (pend.isConnected) pend.innerHTML = `<p>${esc(msg)}</p>`;
    if (pend.isConnected) pend.removeAttribute('id');
    q.value = text;
  } finally { busy = false; if (send.isConnected) send.disabled = false; }
}

/* ───────── Actions ───────── */
function obPick(k, v, multi) {
  const d = ob.d;
  if (multi) { const a = d[k]; const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else if (a.length < 3) a.push(v); else { toast('Trois choix au maximum.'); return; } }
  else d[k] = v;
  if (ob.step === 1) d.name = $('#ob-name')?.value || d.name;
  render();
  if (!multi && ob.step > 1 && ob.step < OB_STEPS) setTimeout(() => { ob.step++; render(); scrollTo(0, 0); }, 220);
}
function restoreFrom(code) {
  try {
    const data = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    if (!data || data.v !== 1) throw 0;
    S = Object.assign(blank(), data); save(); ob = null; toast('Progression restaurée.'); go('accueil'); render();
  } catch (e) { toast('Ce code n’est pas valide.'); }
}

document.addEventListener('click', async e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, id = el.dataset.id;
  switch (a) {
    case 'ob-next': if (ob.step === 1) ob.d.name = $('#ob-name').value; ob.step++; render(); scrollTo(0, 0); break;
    case 'ob-back': if (S._redo && ob.step <= 1) { S.profile = S._redo; delete S._redo; ob = null; go('profil'); break; } ob.step = Math.max(0, ob.step - 1); render(); break;
    case 'ob-pick': obPick(el.dataset.k, el.dataset.v, !!el.dataset.m); break;
    case 'ob-restore': $('#ob-restore').hidden = false; $('#restore0').focus(); break;
    case 'restore0': restoreFrom($('#restore0').value); break;
    case 'ob-finish': {
      const d = ob.d;
      const keep = S.profile ? { done: S.done, quiz: S.quiz, prac: S.prac, journal: S.journal, chat: S.chat, days: S.days, city: S.city } : {};
      S = Object.assign(blank(), keep, { profile: { name: d.name.trim(), g: d.g, sit: d.sit, goals: d.goals, mode: d.mode, lvl: d.lvl, time: d.time, order: pathOrder(d) } });
      touch(); save(); ob = null; location.hash = 'accueil'; render(); scrollTo(0, 0);
      break;
    }
    case 'redo': ob = { step: 1, d: { ...S.profile, goals: [...S.profile.goals] } }; S._redo = S.profile; S.profile = null; render(); scrollTo(0, 0); break;
    case 'branch': {
      const pid = el.dataset.p, ls = lessonsOf(pid), d = ls.filter(l => S.done[l.id]).length;
      const cap = $('#mcap'); if (cap) cap.innerHTML = `<b>${esc(PARC[pid].t)}</b> · ${d}/${ls.length} leçons · <a href="#parcours" data-a="goto-p" data-p="${pid}" style="color:#e8c27a">ouvrir</a>`;
      break;
    }
    case 'goto-p': { e.preventDefault(); const pid = el.dataset.p; go('parcours'); setTimeout(() => document.getElementById('p-' + pid)?.scrollIntoView({ block: 'start' }), 30); break; }
    case 'angle': {
      const l = LESSON[route.slice(2)]; if (!l) break;
      document.querySelectorAll('.tabs2 button').forEach(b => b.setAttribute('aria-selected', b === el));
      $('#angle').innerHTML = l.a[el.dataset.k];
      break;
    }
    case 'quiz': { S.quiz[id] = +el.dataset.k; touch(); save(); render(); $('#quiz')?.scrollIntoView({ block: 'center' }); break; }
    case 'done': {
      S.done[id] = today(); touch(); save();
      const l = LESSON[id], p = pctOf(l.p);
      toast(p === 1 ? `Branche « ${PARC[l.p].t} » entièrement allumée !` : 'Leçon terminée. Une lumière de plus.');
      render(); break;
    }
    case 'jsave': {
      const ta = $('#j-' + id), t = ta.value.trim(); if (!t) { toast('Écris quelques mots d’abord.'); ta.focus(); break; }
      S.journal.unshift({ id: Date.now(), d: new Date().toISOString(), p: LESSON[id].q, t, l: id }); touch(); save(); ta.value = ''; toast('Enregistré dans ton journal.'); break;
    }
    case 'ask': draft = `À propos de la leçon « ${LESSON[id].t} » : `; go('guide'); break;
    case 'sugg': askGuide(el.textContent); break;
    case 'clearchat': S.chat = []; save(); render(); break;
    case 'tick': {
      const p = PRAC[id]; const st = S.prac[id] || (S.prac[id] = { since: today(), log: {} }); const k = pracKey(p);
      if (st.log[k]) delete st.log[k]; else { st.log[k] = 1; touch(); }
      save(); render(); break;
    }
    case 'adopt': {
      const n = Object.keys(S.prac).length;
      S.prac[id] = S.prac[id] || { since: today(), log: {} }; save(); render();
      toast(n >= 3 ? 'Ajouté. Attention à ne pas trop en prendre d’un coup.' : 'Adopté. Il apparaît sur ton accueil.'); break;
    }
    case 'unadopt': delete S.prac[id]; save(); render(); toast('Mis en pause. Tu pourras le reprendre.'); break;
    case 'prompt': { const ta = $('#jnew'); ta.dataset.p = el.textContent; ta.placeholder = el.textContent; ta.focus(); break; }
    case 'jnew': {
      const ta = $('#jnew'), t = ta.value.trim(); if (!t) { ta.focus(); break; }
      S.journal.unshift({ id: Date.now(), d: new Date().toISOString(), p: ta.dataset.p || '', t }); touch(); save(); render(); toast('Enregistré.'); break;
    }
    case 'jdel': { const i = S.journal.findIndex(x => String(x.id) === id); if (i < 0) break; const [old] = S.journal.splice(i, 1); save(); render(); undoToast(() => { S.journal.splice(i, 0, old); save(); render(); }); break; }
    case 'backup': {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      try { await navigator.clipboard.writeText(code); toast('Code copié. Garde-le précieusement.'); }
      catch (err) { const ta = $('#restore'); ta.value = code; ta.select(); toast('Copie bloquée : le code est sélectionné ci-dessous.'); }
      break;
    }
    case 'restore': restoreFrom($('#restore').value); break;
    case 'install': {
      if (!installEvt) break;
      installEvt.prompt();
      try { await installEvt.userChoice; } catch (err) {}
      installEvt = null; render(); break;
    }
    case 'install-later': S.instLater = 1; save(); render(); break;
    case 'reset': {
      if (el.dataset.sure) { try { localStorage.removeItem(KEY); } catch (err) {} S = blank(); ob = null; render(); break; }
      el.dataset.sure = 1; el.textContent = 'Confirmer : tout effacer définitivement'; break;
    }
  }
});
function undoToast(fn) {
  toast('Note supprimée.');
  const t = $('.toast'); const b = document.createElement('button'); b.className = 'link'; b.style.cssText = 'color:inherit;margin-left:12px'; b.textContent = 'Annuler';
  b.onclick = () => { fn(); t.hidden = true; }; t.appendChild(b);
}
document.addEventListener('keydown', e => {
  const el = e.target.closest?.('.br'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); el.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'ob-name') { ob.d.name = t.value; const b = $('#ob-next'); if (b) b.disabled = !(t.value.trim() && ob.d.g); }
  if (t.id === 'lexq') {
    const q = t.value.trim().toLowerCase(); let n = 0;
    document.querySelectorAll('#lex>div').forEach(d => { const on = !q || d.dataset.w.includes(q); d.hidden = !on; n += on; });
    $('#lexnone').hidden = n > 0;
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'city') { S.city = e.target.value; save(); render(); }
});

/* ───────── Démarrage ───────── */
function start(seed) {
  load(seed);
  if (!S.profile && S._redo) { S.profile = S._redo; }
  delete S._redo;
  render();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S }));
if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});

/* App installable (quand LumiJ est hébergé sur son propre domaine) */
try { if ('serviceWorker' in navigator && !inFrame && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
