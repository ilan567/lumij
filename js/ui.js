/* Petits éléments d’interface partagés par toutes les vues. */
import { $, esc, typo } from './lib.js';
import { S, save, fait, total, GESTE } from './store.js';

const IC = {
  home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
  book: '<path d="M12 6.5C10 5 7 4.4 3.5 4.6v13.6C7 18 10 18.6 12 20c2-1.4 5-2 8.5-1.8V4.6C17 4.4 14 5 12 6.5zM12 6.5V20"/>',
  vivre: '<path d="M12 9.5c-2.4 0-3.6-1.6-3.6-3.4C8.4 4 10.6 3 11.4 1.2c2.6 1.4 4.2 3 4.2 5 0 1.8-1.2 3.3-3.6 3.3zM9.5 12.5h5V22h-5zM6 22h12"/>',
  chat: '<path d="M4 5h16v11.5H10L5.5 20v-3.5H4z"/><path d="M8 9.2h8M8 12.4h5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4.2 4.2-6 8-6s6.8 1.8 8 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  heart: '<path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 8 1.8C20 15 12 20 12 20z"/>',
  share: '<path d="M12 15V4M8 7.5L12 3.5l4 4M6 11.5H5V20h14v-8.5h-1"/>', cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>', gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.3l3.5 2"/>', dl: '<path d="M12 4v11M8 11.5l4 4 4-4M5 20h14"/>', redo: '<path d="M5 12a7 7 0 1 0 2.3-5.2M5 4v4h4"/>', cible: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>', oeil: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', drapeau: '<path d="M6 21V4M6 4.5h11.5l-2.5 4 2.5 4H6"/>', nuage: '<path d="M7 18.5a4 4 0 0 1-.6-7.9 5.6 5.6 0 0 1 10.8-.8A4.4 4.4 0 0 1 17 18.5z"/>', wine: '<path d="M7 3h10c.5 5-1 9-5 9S6.5 8 7 3zM12 12v8M8.5 20.5h7M7 7h10"/>'
};
export const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

let toastT;
export function toast(msg, act, fn) {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg; t.hidden = false;
  if (act) { const b = document.createElement('button'); b.className = 'link'; b.textContent = act; b.onclick = () => { t.hidden = true; fn(); }; t.append(b); }
  clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, act ? 6000 : 2800);
}
/* Fenêtre : une seule à la fois, fermée par Échap, le fond ou la croix. */
export function open(html, cls = '') {
  close();
  const d = document.createElement('dialog'); d.className = cls; d.innerHTML = typo(html);
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => d.remove());
  document.body.append(d); d.showModal(); return d;
}
export const close = () => $('dialog')?.close();
export const closeBtn = `<button class="round x" data-a="fermer" aria-label="Fermer">${ic('x')}</button>`;

export const favBtn = r => { const on = !!S.fav[r]; return `<button class="btn ghost sm" data-a="fav" data-id="${r}" aria-pressed="${on}"${on ? ' style="background:var(--goldbg)"' : ''}>${ic('heart')}${on ? 'Dans tes favoris' : 'Garder'}</button>`; };
export const freq = p => p.f === 'd' ? 'chaque jour' : p.f === 'w' ? 'chaque semaine' : 'une fois';
export const compte = p => { const n = total(p); return p.f === 'o' ? (n ? 'Accompli' : 'À faire une fois') : n ? `${n} fois depuis le début` : p.f === 'w' ? 'Cette semaine' : 'Aujourd’hui'; };
export const tickRow = p => `<li><button class="tick" data-a="tick" data-id="${p.id}" aria-pressed="${fait(p)}" aria-label="${esc(p.t)}">${ic('check')}</button><div class="t"><a href="#g-${p.id}">${esc(p.t)}</a><small>${compte(p)}</small></div></li>`;
export const barre = v => `<div class="bar" role="img" aria-label="${Math.round(v * 100)} %"><i style="width:${v * 100}%"></i></div>`;

/* Bloc de texte hébreu avec phonétique et traduction masquables. */
export const hebreu = ({ he, ph, fr }) => `<div class="hebrew"><p class="he" lang="he">${esc(he)}</p><p class="ph">${esc(ph)}</p><p class="tr">${esc(fr)}</p></div>`;
export const optHebreu = () => `<div class="chips"><button class="chip" data-a="vue-he" data-id="nph" aria-pressed="${!S.ui.nph}">Phonétique</button><button class="chip" data-a="vue-he" data-id="ntr" aria-pressed="${!S.ui.ntr}">Traduction</button></div>`;
export const clsHebreu = () => `${S.ui.nph ? 'nph ' : ''}${S.ui.ntr ? 'ntr' : ''}`;

/* Confort de lecture */
export const ZOOMS = [[.92, 'Petit'], [1, 'Normal'], [1.12, 'Grand'], [1.26, 'Très grand']];
export const confort = () => `<p class="lab" id="lz">Taille du texte</p><div class="seg" role="group" aria-labelledby="lz" style="grid-template-columns:repeat(4,minmax(0,1fr))">${ZOOMS.map(([v, n], i) => `<button data-a="zoom" data-id="${v}" aria-label="${n}" aria-pressed="${(S.ui.zoom || 1) === v}" style="font-family:var(--serif);font-size:${15 + i * 4}px">A</button>`).join('')}</div>
  <p class="lab" id="lt">Ambiance</p><div class="seg" role="group" aria-labelledby="lt" style="margin:0">${[['', 'Auto'], ['clair', 'Clair'], ['nuit', 'Nuit']].map(([v, n]) => `<button data-a="ambiance" data-id="${v}" aria-pressed="${(S.ui.mode || '') === v}">${n}</button>`).join('')}</div>`;
export function applyUi() { const r = document.documentElement; r.style.setProperty('--zoom', S.ui.zoom || 1); if (S.ui.mode) r.dataset.mode = S.ui.mode; else delete r.dataset.mode; }

/* ── Installation ── */
export const inFrame = (() => { try { return window.top !== window; } catch (e) { return true; } })();
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let evt = null; export const setInstall = e => { evt = e; };
export async function installer() { if (!evt) return; evt.prompt(); try { await evt.userChoice; } catch (e) {} evt = null; }
export function carteInstall(discret) {
  if (inFrame || standalone() || (discret && (S.instLater || !evt))) return '';
  if (evt) return `<div class="card tint row between"><div style="flex:1 1 300px"><h3>LumiJ sur ton écran d’accueil</h3><p style="margin:0">Une icône, le plein écran, et tout fonctionne même sans connexion.</p></div><div class="row"><button class="btn" data-a="install">Installer LumiJ</button>${discret ? '<button class="link" data-a="install-later">Plus tard</button>' : ''}</div></div>`;
  return `<div class="card"><h3>Installer LumiJ sur ton ${isIOS ? 'iPhone ou iPad' : 'appareil'}</h3>${isIOS ? '<ol class="how"><li><span>Ouvre cette page dans Safari.</span></li><li><span>Touche le bouton Partager, le carré avec une flèche vers le haut.</span></li><li><span>Choisis « Sur l’écran d’accueil », puis « Ajouter ».</span></li></ol>' : '<p style="margin:0">Dans le menu de ton navigateur, choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».</p>'}</div>`;
}

/* Lien vers une page à partir de sa route : sert aux favoris. */
const TITRES = []; export const titres = f => TITRES.push(f);
export const titreDe = r => { for (const f of TITRES) { const t = f(r); if (t) return t; } return null; };
titres(r => r.startsWith('g-') && GESTE[r.slice(2)] && [GESTE[r.slice(2)].t, 'Geste']);

export const actionsUi = {
  fermer: close,
  fav: (el, e, app) => { const r = el.dataset.id; if (S.fav[r]) delete S.fav[r]; else S.fav[r] = Date.now(); save(); app.render(); toast(S.fav[r] ? 'Ajouté à tes favoris.' : 'Retiré de tes favoris.'); },
  'vue-he': (el, e, app) => { const k = el.dataset.id; S.ui[k] = S.ui[k] ? 0 : 1; save(); app.render(); },
  zoom: (el, e, app) => { S.ui.zoom = +el.dataset.id; save(); applyUi(); app.refreshConfort(el); },
  ambiance: (el, e, app) => { S.ui.mode = el.dataset.id; save(); applyUi(); app.refreshConfort(el); },
  confort: () => open(`<div class="in">${closeBtn}<h2>Confort de lecture</h2><p class="muted">Choisis ce qui repose tes yeux.</p>${confort()}</div>`, 'low'),
  install: async (el, e, app) => { await installer(); app.render(); },
  'install-later': (el, e, app) => { S.instLater = 1; save(); app.render(); }
};
