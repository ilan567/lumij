/* Une citation transformée en image, prête pour une publication ou une story. */
import { $, esc, moment } from './lib.js';
import { LECON, ville } from './store.js';
import { open, closeBtn, ic, toast, inFrame } from './ui.js';
import { PHOTOS } from './photos.js';
import { lumiere } from './vues/accueil.js';

let cur, blob, url;
const img = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
function lignes(x, t, w) { const out = []; let l = ''; for (const m of t.split(' ')) { const n = l ? l + ' ' + m : m; if (x.measureText(n).width > w && l) { out.push(l); l = m; } else l = n; } out.push(l); return out; }
async function dessiner(H, ph) {
  const W = 1080, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W; c.height = H;
  await Promise.all([document.fonts.load('700 60px "David Libre"'), document.fonts.load('60px "Suez One"'), document.fonts.load('600 30px Assistant')]).catch(() => {});
  const i = PHOTOS[ph] && await img(`images/${ph}.webp`), k = i && Math.max(W / i.width, H / i.height);
  x.fillStyle = '#1d2a80'; x.fillRect(0, 0, W, H); if (i) x.drawImage(i, (W - i.width * k) / 2, (H - i.height * k) / 2, i.width * k, i.height * k);
  x.fillStyle = 'rgba(9,13,45,.62)'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; [[0, 20], [28, 4], [40, 12], [60, 4]].forEach(([y, h]) => x.fillRect(0, H - 170 + y, W, h));
  x.textAlign = 'center'; x.textBaseline = 'middle';
  let s = 78, ls; do { x.font = `700 ${s}px "David Libre", Georgia, serif`; ls = lignes(x, cur[0].replace(/ ([?!:;»])/g, '\u00a0$1'), W - 200); s -= 3; } while (ls.length * s * 1.36 > H * .44 && s > 34);
  const lh = (s + 3) * 1.3, y0 = H * .37 - (ls.length - 1) * lh / 2; ls.forEach((l, k) => x.fillText(l, W / 2, y0 + k * lh));
  x.font = '600 34px Assistant, sans-serif'; x.globalAlpha = .9; x.fillText(cur[1], W / 2, y0 + ls.length * lh + 26);
  x.globalAlpha = 1; x.font = '50px "Suez One", Georgia, serif'; x.fillText('LumiJ', W / 2, H - 48);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
const PH = [['aube', 'Aube'], ['jour', 'Jour'], ['soir', 'Soir'], ['nuit', 'Nuit']]; let fmt = 1350, ph = 'soir';
async function maj() {
  const d = $('dialog'); if (!d) return; d.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.f === fmt)); d.querySelectorAll('[data-p]').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === ph));
  try { blob = await dessiner(fmt, ph); URL.revokeObjectURL(url); url = URL.createObjectURL(blob); const o = $('#pimg'); if (o) { o.src = url; o.hidden = false; } } catch (e) { $('#pimg')?.remove(); }
}
export function partager(el) {
  const l = LECON[el.dataset.id]; cur = l ? [l.src.txt, l.src.ref] : lumiere(); ph = moment(ville()); 
  const f = () => new File([blob], 'lumij.png', { type: 'image/png' }), peut = !inFrame && navigator.canShare?.({ files: [new File([''], 'a.png', { type: 'image/png' })] });
  const d = open(`<div class="in">${closeBtn}<h2>Partager</h2><img id="pimg" hidden alt="${esc(cur[0])}" style="display:block;max-height:min(420px,46dvh);max-width:100%;margin:0 auto 18px;border-radius:3px">
    <div class="chips" style="justify-content:center;margin-bottom:10px">${[[1350, 'Publication'], [1920, 'Story']].map(([v, n]) => `<button class="chip" data-f="${v}">${n}</button>`).join('')}</div><div class="chips" style="justify-content:center;margin-bottom:20px">${PH.map(([v, n]) => `<button class="chip" data-p="${v}">${n}</button>`).join('')}</div>
    <div class="row" style="justify-content:center">${peut ? `<button class="btn fort" id="ps">${ic('share')}Partager</button>` : ''}${inFrame ? '' : `<button class="btn ${peut ? 'ghost' : 'fort'}" id="pd">${ic('dl')}Enregistrer</button>`}<button class="btn ghost" id="pc">Copier le texte</button></div>${inFrame ? '<p class="small muted" style="text-align:center;margin:14px 0 0">Appui long ou clic droit sur l’image pour l’enregistrer.</p>' : ''}</div>`, 'low');
  d.addEventListener('click', e => { const b = e.target.closest('[data-f],[data-p]'); if (b) { if (b.dataset.f) fmt = +b.dataset.f; else ph = b.dataset.p; maj(); } });
  if ($('#ps', d)) $('#ps', d).onclick = () => blob && navigator.share({ files: [f()] }).catch(() => {});
  if ($('#pd', d)) $('#pd', d).onclick = () => { if (!blob) return; const a = document.createElement('a'); a.href = url; a.download = 'lumij.png'; a.click(); };
  $('#pc', d).onclick = async () => { try { await navigator.clipboard.writeText(`« ${cur[0]} »\n${cur[1]}`); toast('Texte copié.'); d.close(); } catch (e) { toast('Copie impossible ici.'); } };
  maj();
}
