# LumiJ

Un chemin personnel pour comprendre, vivre et aimer le judaïsme.

En ligne : https://ilan567.github.io/lumij/

LumiJ est une application web installable. Elle fonctionne sans connexion une fois ouverte. Les comptes sont prêts et s'activent en suivant [COMPTES.md](COMPTES.md) ; d'ici là, tout est gardé sur l'appareil. Tout ce qui arrive sur la branche `main` est mis en ligne automatiquement en une à deux minutes.

## Où se trouve quoi

| Dossier | Contenu |
| --- | --- |
| `content/` | **Tous les textes.** C'est ici qu'on ajoute ou corrige du contenu |
| `content/enfants.js`, `content/moments.js` | « Ton enfant te demande » et les moments de la vie (deuil, naissance, bar et bat mitsva, mariage), avec le Kaddich |
| `content/semaine.js`, `content/table.js` | La chose du jour (pourquoi, phrases, souvenirs), la table du vendredi soir et les usages de chaque tradition |
| `css/base.css` | Couleurs, polices, tailles. Une valeur changée ici change partout |
| `css/app.css` | Mise en page des écrans |
| `js/photos.js`, `images/` | Photographies, avec auteur, licence et source (affichés sur la page Crédits). Préparation : `tools/photos.py` |
| `js/art.js` | Le signe, la ménorah, les flammes et le choix des photos |
| `js/vues/` | Un fichier par espace : accueil, apprendre, programmes, alphabet, vivre, questions, moi, compte |
| `js/store.js` | Ce qui est enregistré sur l'appareil |
| `js/config.js` | Réglages des comptes (Firebase, compte obligatoire ou non, contact) |
| `js/compte.js`, `js/fusion.js` | Connexion et synchronisation entre appareils |
| `js/main.js` | Navigation |
| `fonts/` | Polices, incluses pour fonctionner hors ligne |
| `tools/` | Contrôle du contenu et calcul du calendrier |

## Ajouter du contenu

**Une leçon** : copier un bloc de `content/lecons.js`, lui donner un identifiant unique (`id`) et le parcours (`p`). Elle apparaît partout toute seule : parcours, recherche, révision, ménorah.

| Champ | Rôle |
| --- | --- |
| `t`, `d`, `k` | titre, durée en minutes, idée clé |
| `e` | paragraphes de la leçon |
| `a.r`, `a.c`, `a.p` | les trois angles : Comprendre, Ressentir, Pratiquer (un ou plusieurs paragraphes) |
| `h` | un récit : titre (`t`), texte (`x`), source (`s`). Facultatif |
| `loin` | pour aller plus loin |
| `src` | citation et référence |
| `v` | la forme vécue, affichée en premier et obligatoire : scène (`sc`), pourquoi (`pq`), à essayer (`ess`), lien (`go`, facultatif), phrase à garder (`m`). `e`, `a` et `loin` sont dans un volet |
| `defi`, `q` | défi concret (n'est plus affiché, remplacé par `v.ess`), question à méditer |
| `quiz` | posé dans Réviser, une fois la leçon lue : question, choix (`o`), numéro de la bonne réponse en partant de 0 (`r`), explication (`x`) |

**Une lumière du jour** : une ligne `['Citation', 'Source']` dans `content/lumieres.js`.

**Un mot du lexique** : une ligne `['Mot', 'Définition']` dans `content/lexique.js`. Il sera expliqué d'un toucher dans les leçons.

**Un pourquoi, une phrase ou un souvenir de la semaine** : ajouter un bloc à la fin de la liste dans `content/semaine.js`. Ils tournent d’une semaine à l’autre.

**Une question fréquente, un geste, une bénédiction, une ville** : même principe dans le fichier du même nom.

**Une question d’enfant** : un bloc dans `content/enfants.js` : la réponse en trois phrases (`r`), ce qui aide le parent (`toi`), la source (`s`, vide s’il n’y en a pas).

**Un programme** (une étape par jour) : un bloc dans `content/programmes.js`. Chaque étape : titre, texte, action, puis `l` (leçon liée), `g` (geste lié), `r` (page) ou `j: 1` (écrire dans le journal). Ajouter des étapes à la fin, sans changer l'ordre des anciennes.

**Un parcours** : une ligne dans `content/parcours.js`, au moins une leçon, et une photo du même nom dans `js/photos.js`. Sans photo, une image par défaut est utilisée.

**Une page** : un fichier dans `js/vues/` qui exporte `vues` et `actions`, ajouté à `MODULES` dans `js/main.js`.

## Avant de mettre en ligne

```bash
node tools/verifier.mjs
```

Le script signale un identifiant en double, un lien cassé, un champ oublié ou un fichier absent du mode hors ligne.

Pour voir le site sur son ordinateur :

```bash
python3 -m http.server 8080
```

## Deux règles à garder

1. **Ne jamais renommer un identifiant** de leçon, de parcours, de programme ou de geste : la progression des personnes y est attachée. Le titre, lui, peut changer librement.
2. **Faire relire les textes par un rav** avant une large diffusion.

## Calendrier

Les dates des fêtes et des parachiot vont jusqu'à fin 2032. Elles sont calculées par Hebcal avec `tools/calendrier.mjs` (mode d'emploi en tête du fichier).
