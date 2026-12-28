/* Contrôle du contenu avant mise en ligne : node tools/verifier.mjs */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import * as C from '../content/index.js';
import { PHOTOS } from '../js/photos.js';
import { COMPTES, RESPONSABLE } from '../js/config.js';
const err = []; const ko = m => err.push(m);
const uniq = (arr, nom) => { const s = new Set(); arr.forEach(x => { if (s.has(x.id)) ko(`${nom} : identifiant en double « ${x.id} »`); s.add(x.id); if (!/^[a-z0-9-]+$/.test(x.id)) ko(`${nom} : identifiant invalide « ${x.id} »`); }); return s; };
const P = uniq(C.PARCOURS, 'parcours'), L = uniq(C.LECONS, 'leçons'), G = uniq(C.GESTES, 'gestes'), F = uniq(C.FETES, 'fêtes'); uniq(C.BENEDICTIONS, 'bénédictions');
C.LECONS.forEach(l => {
  if (!P.has(l.p)) ko(`leçon ${l.id} : parcours inconnu « ${l.p} »`);
  ['t', 'd', 'k', 'e', 'a', 'loin', 'src', 'defi', 'q', 'quiz'].forEach(c => { if (!l[c]) ko(`leçon ${l.id} : champ « ${c} » manquant`); });
  ['r', 'c', 'p'].forEach(a => { if (!l.a?.[a]) ko(`leçon ${l.id} : angle « ${a} » manquant`); });
  if (l.h && !(l.h.t && l.h.x && l.h.s)) ko(`leçon ${l.id} : le récit doit avoir un titre, un texte et une source`);
  if (!l.quiz?.o?.[l.quiz.r]) ko(`leçon ${l.id} : bonne réponse du quiz introuvable`);
});
P.forEach(p => { if (!C.LECONS.some(l => l.p === p)) ko(`parcours ${p} : aucune leçon`); });
[...C.GESTES, ...C.FAQ, ...C.FETES].forEach(x => { if (x.l && !L.has(x.l)) ko(`lien vers une leçon inconnue « ${x.l} » (${x.id || x.q})`); });
C.BENEDICTIONS.forEach(b => { if (b.geste ? !G.has(b.geste) : !(b.he && b.ph && b.fr)) ko(`bénédiction ${b.id} incomplète`); });
uniq(C.PROGRAMMES, 'programmes');
const pages = new Set(['paracha', 'benedictions', 'vivre', 'bilan']);
C.PROGRAMMES.forEach(p => { if (!P.has(p.art) && !PHOTOS[p.art]) ko(`programme ${p.id} : illustration inconnue « ${p.art} »`); p.e.forEach(([t, x, f, o], i) => { if (!t || !x || !f || !o) ko(`programme ${p.id}, étape ${i + 1} incomplète`); else { if (o.l && !L.has(o.l)) ko(`programme ${p.id}, étape ${i + 1} : leçon inconnue « ${o.l} »`); if (o.g && !G.has(o.g)) ko(`programme ${p.id}, étape ${i + 1} : geste inconnu « ${o.g} »`); if (o.r && !pages.has(o.r)) ko(`programme ${p.id}, étape ${i + 1} : page inconnue « ${o.r} »`); } }); });
if (C.REPERES.length !== 5) ko('il faut 5 repères pour le bilan');
if (COMPTES.firebase && !(RESPONSABLE.nom && RESPONSABLE.contact)) ko('js/config.js : remplir RESPONSABLE (nom et contact) avant d’ouvrir les comptes');
if (C.PARACHIOT.length !== 54) ko('il faut 54 parachiot');
if (C.LETTRES.length !== 22) ko('il faut 22 lettres');
C.DATES_FETES.forEach(([id]) => { if (!F.has(id)) ko(`date sans fiche de fête : ${id}`); });
const base = new URL('../', import.meta.url), sw = readFileSync(new URL('sw.js', base), 'utf8');
for (const d of ['css', 'fonts', 'js', 'js/vues', 'content']) for (const f of readdirSync(new URL(d + '/', base))) if (/\.(js|css|woff2)$/.test(f) && !sw.includes(`'${d}/${f}'`)) ko(`sw.js : ajouter '${d}/${f}' à FICHIERS (sinon absent hors ligne)`);
for (const [id, p] of Object.entries(PHOTOS)) { for (const f of [`images/${id}.webp`, `images/${id}-p.webp`]) if (!existsSync(new URL(f, base))) ko(`photo ${id} : fichier ${f} absent`); if (!sw.includes(`'images/${id}-p.webp'`)) ko(`sw.js : ajouter 'images/${id}-p.webp' à FICHIERS`); if (!(p.alt && p.auteur && p.licence && p.source)) ko(`photo ${id} : alt, auteur, licence et source sont obligatoires`); }
const reste = Math.round((new Date(C.FIN) - Date.now()) / 864e5 / 365);
console.log(`${C.LECONS.length} leçons · ${C.PARACHIOT.length} parachiot · ${C.FETES.length} fêtes · ${C.GESTES.length} gestes · ${C.BENEDICTIONS.length} bénédictions · ${C.LEXIQUE.length} mots · ${C.FAQ.length} questions · ${C.PROGRAMMES.length} programmes · calendrier jusqu’au ${C.FIN} (${reste} ans)`);
if (err.length) { console.error('\n' + err.map(e => '✗ ' + e).join('\n')); process.exit(1); }
console.log('Contenu valide.');
