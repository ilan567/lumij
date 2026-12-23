import { LETTRES, VOYELLES, MOTS } from '../../content/index.js';
import { esc, pl } from '../lib.js';
import { S, save, touch } from '../store.js';
import { ic, barre } from '../ui.js';
import { scene } from '../art.js';

let sel = null, jeu = null;
const niv = l => Math.min(3, S.alpha[l] || 0);
const sues = () => LETTRES.filter(x => niv(x.l) >= 3).length;
const hasard = a => a[Math.floor(Math.random() * a.length)];
/* La lettre suivante du jeu : on reste dans le groupe en cours, en privilégiant les moins sues. */
function poser() {
  const g = LETTRES.find(x => niv(x.l) < 3)?.g || 5, pool = LETTRES.filter(x => x.g <= g), min = Math.min(...pool.map(x => niv(x.l)));
  let c = pool.filter(x => niv(x.l) === min && x !== jeu?.q); if (!c.length) c = pool.filter(x => x !== jeu?.q);
  const q = hasard(c), autres = LETTRES.filter(x => x !== q).sort(() => Math.random() - .5).slice(0, 3);
  jeu = { q, o: [q, ...autres].sort(() => Math.random() - .5), rep: null, n: (jeu?.n || 0) + 1, ok: jeu?.ok || 0 };
}
function alphabet() {
  if (jeu) {
    const q = jeu.q, bon = jeu.rep === q.l;
    return `<section class="band"><div class="wrap narrow"><div class="row between"><button class="link" data-a="al-stop">${ic('back')}Les lettres</button><span class="muted">${jeu.ok} sur ${jeu.n - (jeu.rep == null)}</span></div><h1 class="sr">Quelle est cette lettre ?</h1><div class="bigl" lang="he">${q.l}</div><p class="big" style="text-align:center">Quelle est cette lettre ?</p>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 10px">${jeu.o.map(o => `<button class="opt${jeu.rep ? (o === q ? ' ok' : o.l === jeu.rep ? ' no' : '') : ''}" data-a="al-rep" data-id="${o.l}"${jeu.rep ? ' disabled' : ''}><span><b>${esc(o.n)}</b><br><small class="muted">${esc(o.s)}</small></span></button>`).join('')}</div>
      ${jeu.rep ? `<p class="after" role="status"><b>${bon ? 'Exact.' : `C’est ${esc(q.n)}.`}</b> ${esc(q.a)}</p><button class="btn gold" data-a="al-suite" style="margin-top:8px">Suivante ${ic('arrow')}</button>` : ''}</div></section>`;
  }
  const s = LETTRES.find(x => x.l === sel), n = sues();
  return `<section class="band"><div class="wrap"><div class="feat">${scene('alphabet')}<div class="b"><h1>L’alphabet hébreu</h1><p class="muted">Vingt-deux lettres, qui se lisent de droite à gauche. Par petits groupes, en quelques minutes par jour, tu sauras les reconnaître.</p><p class="small muted" style="margin-bottom:6px">${n ? `${pl(n, 'lettre sue', 'lettres sues')} sur 22` : 'On commence par cinq lettres.'}</p>${barre(n / 22)}<p style="margin:20px 0 0"><button class="btn gold" data-a="al-jeu">${n || Object.keys(S.alpha).length ? 'Continuer à m’entraîner' : 'M’entraîner'} ${ic('arrow')}</button></p></div></div>
    <h2 style="margin-top:44px">Les lettres</h2><p class="muted">Touche une lettre pour la découvrir. Les points montrent ce que tu sais déjà.</p>
    <div class="letters">${LETTRES.map(x => `<button class="let" data-a="al-voir" data-id="${x.l}" aria-pressed="${sel === x.l}"><span class="he" lang="he">${x.l}</span><small>${esc(x.n)}</small><span class="dots">${[1, 2, 3].map(k => `<i class="${niv(x.l) >= k ? 'on' : ''}"></i>`).join('')}</span></button>${s === x ? `<div class="card" style="grid-column:1/-1;direction:ltr;display:flex;flex-wrap:wrap;gap:8px 30px;align-items:center" id="fiche"><span class="he" style="font-size:5.6rem;line-height:1.1">${s.l}</span><div style="flex:1 1 240px"><h3>${esc(s.n)}</h3><p style="margin:0 0 6px"><b>Son :</b> ${esc(s.s)}. <b>Valeur :</b> ${s.v}.${s.f ? ` <b>En fin de mot :</b> <span class="he" style="font-size:1.5rem">${s.f}</span>` : ''}</p><p class="muted" style="margin:0">${esc(s.a)}</p></div></div>` : ''}`).join('')}</div>
    <h2 style="margin-top:48px">Les voyelles</h2><p class="muted">De petits signes, sous ou au-dessus de la lettre. Ici, elles sont posées sur un Alef.</p>
    <div class="letters">${VOYELLES.map(v => `<div class="let"><span class="he" lang="he">${v.l}</span><b>${esc(v.s)}</b><small>${esc(v.n)}</small></div>`).join('')}</div>
    <h2 style="margin-top:48px">Tes premiers mots</h2><p class="muted">Lis à voix haute, puis touche pour vérifier.</p>
    <div class="letters" style="direction:ltr;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${MOTS.map(m => `<button class="word" data-a="al-mot"><span class="he" lang="he">${m[0]}</span><span hidden><b>${esc(m[1])}</b><br><small class="muted">${esc(m[2])}</small></span></button>`).join('')}</div>
  </div></section>`;
}
export const vues = { alphabet: { s: 'apprendre', t: 'Alphabet', v: alphabet, sub: 1, quitter: () => { jeu = null; } } };
export const actions = {
  'al-voir': (el, e, app) => { sel = sel === el.dataset.id ? null : el.dataset.id; app.render(); document.querySelector('#fiche')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); },
  'al-jeu': (el, e, app) => { jeu = null; poser(); app.render(); scrollTo(0, 0); }, 'al-stop': (el, e, app) => { jeu = null; app.render(); }, 'al-suite': (el, e, app) => { poser(); app.render(); },
  'al-rep': (el, e, app) => { const l = jeu.q.l; jeu.rep = el.dataset.id; if (jeu.rep === l) { jeu.ok++; S.alpha[l] = niv(l) + 1; } else S.alpha[l] = Math.max(0, niv(l) - 1); touch(); save(); app.render(); },
  'al-mot': el => { const s = el.lastElementChild; s.hidden = !s.hidden; }
};
