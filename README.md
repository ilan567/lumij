# LumiJ

Un chemin personnel pour comprendre, vivre et aimer le judaïsme, à son rythme.

Application web installable (PWA) : parcours personnalisé, 22 leçons en 7 parcours, pratiques pas à pas, calendrier de Chabbat, journal, lexique et questions fréquentes. Fonctionne hors connexion une fois installée. La progression est enregistrée sur l'appareil, sans compte.

## Structure

- `index.html` : la page
- `css/app.css` : le style
- `js/content.js` : tout le contenu (leçons, pratiques, questions fréquentes, lexique, fêtes, villes)
- `js/app.js` : l'application
- `sw.js` et `manifest.webmanifest` : installation et mode hors ligne

Pour ajouter une leçon, ajouter un objet dans `LESSONS` (`js/content.js`). Après une modification, changer la version `V` dans `sw.js` pour que les appareils déjà installés récupèrent la mise à jour.
