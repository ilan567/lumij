import { GESTES, BENEDICTIONS, OUVERTURE, MITSVA, FETES, VILLES } from '../../content/index.js';
import { $, esc, fmtDay, fmtFull, fmtTime, dans, chabbat, hebrewNow, hebrewDate, nextBirthday, omer, prochaines, parseKey, addDays, keyOf, today, sunTime } from '../lib.js';
import { S, save, touch, GESTE, LECON, mesGestes, visible, fait, genre, cleGeste, ville } from '../store.js';
import { ic, freq, tickRow, favBtn, hebreu, optHebreu, clsHebreu, toast, titres, inFrame } from '../ui.js';
import { embleme, lettre, scene } from '../art.js';
import { PHOTOS } from '../photos.js';
import { carteChabbat } from './accueil.js';

titres(r => { const f = r.startsWith('f-') && FETES.find(x => x.id === r.slice(2)); return f && [f.n, 'Fête']; });

function vivre() {
  const mine = mesGestes(), reste = GESTES.filter(p => visible(p) && !S.prac[p.id]).sort((a, b) => a.lvl - b.lvl);
  const cats = [[1, 'Pour commencer', 'Quelques secondes ou quelques minutes. Commence par un seul.'], [2, 'Quand tu te sens prêt', 'Des gestes qui demandent un peu d’organisation.'], [3, 'Pour aller plus loin', 'À construire par étapes.']];
  if (genre() === 'f') cats[1][1] = 'Quand tu te sens prête';
  return `<section class="band"><div class="wrap"><h1>Vivre</h1><p class="big muted" style="max-width:36em">Le judaïsme se comprend aussi avec les mains. Choisis un geste, garde-le, puis ajoutes-en un autre quand il est devenu naturel.</p>
    ${mine.length ? `<div class="card" style="margin:24px 0 8px"><h2 style="margin:0">Mes gestes</h2><ul class="todo">${mine.map(tickRow).join('')}</ul></div>` : ''}
    ${cats.map(([n, t, s]) => { const l = reste.filter(p => p.lvl === n); return l.length ? `<h2 style="margin:36px 0 2px">${t}</h2><p class="muted">${s}</p><div class="ges">${l.map(p => `<a class="gest" href="#g-${p.id}"><b>${esc(p.t)}</b><span>${esc(p.why)}</span><span class="small" style="margin-top:auto;padding-top:8px">${p.cat}, ${freq(p)}, ${esc(p.min)}</span></a>`).join('')}</div>` : ''; }).join('')}
  </div></section>`;
}
const texteGeste = t => { const f = genre() === 'f'; return { he: f && t.heF || t.he, ph: f && t.phF || t.ph, fr: t.fr }; };
function geste(id) {
  const p = GESTE[id]; if (!p) return vivre();
  const mien = S.prac[id], on = fait(p);
  return `<section class="band"><div class="wrap"><article class="read"><a class="link" href="#vivre">${ic('back')}Tous les gestes</a><h1>${esc(p.t)}</h1><p class="key" style="margin-bottom:20px">${esc(p.why)}</p>
    <p class="muted">${p.cat}, ${freq(p)}, ${esc(p.min)}</p>
    <div class="row" style="margin-bottom:34px">${mien ? `<button class="btn ${on ? 'ghost' : 'fort'}" data-a="tick" data-id="${id}" aria-pressed="${on}">${ic('check')}${on ? 'Fait, annuler' : p.f === 'd' ? 'Fait aujourd’hui' : p.f === 'w' ? 'Fait cette semaine' : 'C’est fait'}</button><button class="link" data-a="poser" data-id="${id}">Mettre en pause</button>` : `<button class="btn fort" data-a="adopter" data-id="${id}">J’adopte ce geste</button>`}${favBtn('g-' + id)}</div>
    ${p.plus ? `<div class="prose" style="margin-bottom:34px"><p>${p.plus}</p></div>` : ''}<h2>Comment faire</h2><ol class="how prose" style="font-size:1.08rem;line-height:1.6">${p.how.map(h => `<li><span>${esc(h)}</span></li>`).join('')}</ol>
    ${p.txt ? `<div class="sect ${clsHebreu()}"><div class="row between" style="margin-bottom:14px"><h2 style="margin:0">Le texte</h2>${optHebreu()}</div>${hebreu(texteGeste(p.txt))}<p class="small muted" style="margin-top:12px">Le Nom divin est abrégé ici en ה׳. En priant, on le prononce Ado-naï.</p></div>` : ''}
    ${p.l && LECON[p.l] ? `<div class="sect card tint"><p class="kick">Pour comprendre</p><h3>${esc(LECON[p.l].t)}</h3><p>${esc(LECON[p.l].k)}</p><a class="link" href="#l-${p.l}">Lire la leçon</a></div>` : ''}
  </article></div></section>`;
}
export const texteBen = b => { if (b.geste) return texteGeste(GESTE[b.geste].txt); if (!b.deb) return b; const m = b.deb === 'm'; const j = k => OUVERTURE[k] + ' ' + (m ? MITSVA[k] + ' ' : '') + b[k]; return { he: j('he'), ph: j('ph'), fr: j('fr') }; };
function benedictions() {
  const cats = [...new Set(BENEDICTIONS.map(b => b.c))];
  return `<section class="band"><div class="wrap narrow ${clsHebreu()}"><h1>Bénédictions</h1><p class="big muted">Une brakha dit merci avant de recevoir. Garde ce carnet à portée de main.</p><div style="margin:18px 0 8px">${optHebreu()}</div>
    ${cats.map(c => `<h2 style="margin-top:38px">${c}</h2>${BENEDICTIONS.filter(b => b.c === c).map(b => `<details class="more" id="b-${b.id}"><summary>${esc(b.t)}</summary>${hebreu(texteBen(b))}${b.n ? `<p class="muted" style="margin:14px 2px">${esc(b.n)}</p>` : ''}${b.geste ? `<p style="margin:10px 2px"><a class="link" href="#g-${b.geste}">Comment faire</a></p>` : '<div style="height:18px"></div>'}</details>`).join('')}`).join('')}
    <p class="small muted" style="margin-top:28px">Les formules varient un peu selon les communautés. Le Nom divin est abrégé en ה׳ ; en priant, on le prononce Ado-naï.</p></div></section>`;
}

/* ── Calendrier ── */
let anniv = null;
function calendrier() {
  const c = ville(), sh = chabbat(c), h = hebrewNow(c), ss = sunTime(new Date(), c), fs = prochaines(c, FETES).slice(0, 12), om = omer(h);
  const prep = ['Jeudi : penser au repas, aux ‘hallot, au vin ou au jus de raisin.', 'Vendredi : glisser une pièce dans la boîte à tsedaka.', 'Avant l’allumage : table mise, lumières réglées, téléphone posé.', 'Allumer les bougies et dire la brakha.', 'À table : Kiddouch, ablution des mains, Hamotsi, une idée de la paracha.', 'Samedi soir : la Havdala sépare Chabbat de la semaine.'];
  return `<section class="band"><div class="wrap"><h1>Le temps juif</h1><div class="g2" style="align-items:start;margin-top:20px">
      <div class="stack">${carteChabbat(c, sh, false)}<div class="card"><label class="lab" for="ville">Ta ville</label><select id="ville">${VILLES.map(v => `<option value="${v.id}"${v.id === c.id ? ' selected' : ''}>${esc(v.n)}</option>`).join('')}</select><p class="small muted" style="margin:12px 0 0">Bougies ${c.before || 18} minutes avant le coucher du soleil, fin à la sortie des étoiles. Heures indicatives : suis celles de ta communauté.</p></div></div>
      <div class="card"><p class="kick">Aujourd’hui</p>${h ? `<p class="he" lang="he" style="font-size:2.3rem;text-align:left;line-height:1.3;margin:0">${h.he}</p><h2>${h.fr}</h2>` : ''}<p class="muted">La journée juive commence au coucher du soleil, ce soir vers ${fmtTime(ss, c.tz)}.${om ? ` Nous sommes au ${om}ᵉ jour de l’Omer.` : ''}</p>
        <h3 style="margin-top:22px">Préparer Chabbat</h3><ol class="how" style="margin-top:10px">${prep.map(x => `<li><span>${x}</span></li>`).join('')}</ol><a class="link" href="#l-vendredi-soir">Le vendredi soir, pas à pas</a></div></div>
    <div class="row between" style="margin-top:48px"><h2 style="margin:0">Les prochaines fêtes</h2>${inFrame ? '' : `<button class="btn ghost sm" data-a="ics">${ic('dl')}Ajouter à mon agenda</button>`}</div>
    <p class="muted">Chaque fête commence la veille au coucher du soleil, sauf les jeûnes qui débutent à l’aube.</p>
    <div class="feasts">${fs.map(f => `<a href="#f-${f.id}">${embleme(f.id, f.he)}<span><b>${esc(f.n)}</b><small>${fmtFull(f.dt)}</small></span><span class="in">${f.encours ? 'en ce moment' : dans(f.dans)}</span></a>`).join('')}</div>
    <div class="card" style="margin-top:44px"><h2>Ton anniversaire hébraïque</h2><p class="muted">Entre ta date de naissance pour connaître ta date dans le calendrier juif, et quand elle revient.</p>
      <div class="row" style="align-items:end"><div style="flex:1 1 200px"><label class="lab" for="nais">Date de naissance</label><input type="date" id="nais" max="${today()}" value="${anniv?.v || ''}"></div><div class="row" role="group" aria-label="Moment"><button class="chip" data-a="an-soir" data-id="0" aria-pressed="${!anniv?.soir}">En journée</button><button class="chip" data-a="an-soir" data-id="1" aria-pressed="${!!anniv?.soir}">Après le coucher du soleil</button></div></div>
      <div id="an-res" aria-live="polite">${resAnniv()}</div></div>
  </div></section>`;
}
function resAnniv() {
  if (!anniv?.v) return ''; const d = parseKey(anniv.v); if (isNaN(d) || d.getFullYear() < 1900) return '';
  const h = hebrewDate(anniv.soir ? addDays(d, 1) : d), n = h && nextBirthday(h); if (!n) return '';
  return `<p class="he" lang="he" style="font-size:2rem;text-align:left;margin:22px 0 0;line-height:1.3">${h.he}</p><h3 style="font-size:1.5rem;margin:0 0 6px">${h.fr}</h3><p style="margin:0">Prochain anniversaire hébraïque : <b>${fmtFull(n.date)}</b>, à partir de la veille au soir.</p>`;
}
function fete(id) {
  const f = FETES.find(x => x.id === id); if (!f) return calendrier();
  const ds = prochaines(ville(), FETES).filter(x => x.id === id).slice(0, 3), n = ds[0];
  const quand = n ? n.encours ? 'En ce moment' : f.aube ? `${fmtDay(n.dt)}, dès l’aube` : `À partir du ${fmtDay(addDays(n.dt, -1))} au soir` : '';
  return `<div class="top-art${PHOTOS['f-' + id] ? '' : ' nue'}">${PHOTOS['f-' + id] ? scene('f-' + id, '', true) : `<span class="geante" aria-hidden="true">${lettre(f.he)}</span>`}<div class="wrap"><p class="he grand" lang="he">${esc(f.he)}</p><h1>${esc(f.n)}</h1><p class="big">${quand}</p></div></div><div class="raies"></div>
    <section class="band"><div class="wrap"><article class="read"><a class="link" href="#calendrier">${ic('back')}Calendrier</a><p class="key" style="margin:10px 0 18px;color:var(--ink)">${esc(f.k)}</p><p class="muted">${esc(f.quand[0].toUpperCase() + f.quand.slice(1))}, ${esc(f.duree)}</p><p style="margin-bottom:30px">${favBtn('f-' + id)}</p>
      <div class="prose">${f.s.map(x => `<p>${x}</p>`).join('')}</div>
      <div class="sect"><h2>Ce que l’on fait</h2><ol class="how prose" style="font-size:1.08rem;line-height:1.6">${f.g.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ol></div>
      <div class="sect"><h2>À table</h2><p class="prose">${esc(f.t)}</p></div>
      <div class="sect card tint"><h2 style="font-size:1.35rem">Si c’est ta première fois</h2><p class="big" style="margin:0">${esc(f.d)}</p></div>
      <div class="src"><p>${esc(f.q)}</p><cite>Une question à emporter</cite></div>
      <div class="sect"><h2>Prochaines dates</h2><ul>${ds.map(x => `<li>${fmtFull(x.dt)} (${x.y})</li>`).join('')}</ul>${LECON[f.l] ? `<p>Pour approfondir : <a href="#l-${f.l}">${esc(LECON[f.l].t)}</a>. Les textes à dire sont dans les <a href="#benedictions">bénédictions</a>.</p>` : ''}</div>
    </article></div></section>`;
}
function ics() {
  const c = ville(), e = s => s.replace(/([,;\\])/g, '\\$1'), k = d => keyOf(d).replace(/-/g, '');
  const ev = prochaines(c, FETES).filter(f => f.dans < 380).map(f => ['BEGIN:VEVENT', `UID:${f.id}-${f.y}@lumij`, `DTSTAMP:${k(new Date())}T000000Z`, `DTSTART;VALUE=DATE:${k(f.dt)}`, `DTEND;VALUE=DATE:${k(addDays(f.fin, 1))}`, `SUMMARY:${e(f.n)}`, `DESCRIPTION:${e(f.k + (f.aube ? ' Commence à l’aube.' : ' Commence la veille au coucher du soleil.'))}`, 'TRANSP:TRANSPARENT', 'END:VEVENT'].join('\r\n'));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LumiJ//FR', 'X-WR-CALNAME:Fêtes juives', ...ev, 'END:VCALENDAR'].join('\r\n')], { type: 'text/calendar' })); a.download = 'fetes-juives-lumij.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Ouvre le fichier pour ajouter les fêtes à ton agenda.');
}
document.addEventListener('change', e => { if (e.target.id === 'nais') { anniv = { ...anniv, v: e.target.value }; $('#an-res').innerHTML = resAnniv(); } });

export const vues = {
  vivre: { s: 'vivre', t: 'Gestes', v: vivre, sub: 1 }, benedictions: { s: 'vivre', t: 'Bénédictions', v: benedictions, sub: 1 }, calendrier: { s: 'vivre', t: 'Calendrier et fêtes', v: calendrier, sub: 1 },
  'g-': { s: 'vivre', t: id => GESTE[id]?.t, v: geste }, 'f-': { s: 'vivre', t: id => FETES.find(f => f.id === id)?.n, v: fete }
};
export const actions = {
  tick: (el, e, app) => { const p = GESTE[el.dataset.id], st = S.prac[p.id] ||= { since: today(), log: {} }, k = cleGeste(p); st.log ||= {}; if (st.log[k]) delete st.log[k]; else { st.log[k] = 1; touch(); } save(); app.render(); if (st.log[k] && p.f === 'o') toast('Accompli. Mazal tov.'); },
  adopter: (el, e, app) => { const id = el.dataset.id, n = mesGestes().length; S.prac[id] ||= { since: today(), log: {} }; save(); app.render(); toast(n >= 3 ? 'Ajouté. Deux ou trois gestes à la fois suffisent.' : 'Adopté. Il t’attend sur l’accueil.'); },
  poser: (el, e, app) => { const id = el.dataset.id, old = S.prac[id]; delete S.prac[id]; save(); app.render(); toast('Mis en pause.', 'Annuler', () => { S.prac[id] = old; save(); app.render(); }); },
  'an-soir': (el, e, app) => { anniv = { ...anniv, v: $('#nais').value, soir: +el.dataset.id }; app.render(); },
  ics
};
