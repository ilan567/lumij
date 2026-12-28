# Activer les comptes

Tout est déjà dans le site : création de compte (Google, ou adresse et mot de passe), synchronisation entre appareils, mot de passe oublié, téléchargement et suppression des données. Il manque seulement le service qui garde les comptes : **Firebase**, de Google, dans sa formule gratuite. Compter une dizaine de minutes.

Tant que ce n'est pas fait, LumiJ continue de fonctionner sans compte, comme avant.

## 1. Créer le projet

1. Ouvrir https://console.firebase.google.com et se connecter avec un compte Google.
2. **Créer un projet**, nom : `LumiJ`. Désactiver Gemini et Google Analytics s'ils sont proposés : LumiJ ne s'en sert pas.

## 2. Autoriser les connexions

1. Menu **Sécurité** (Security) > **Authentication**, puis **Commencer**.
2. Onglet **Mode de connexion** : activer **Adresse e-mail/Mot de passe** (laisser « lien envoyé par e-mail » désactivé), puis **Google** (choisir une adresse d'assistance : elle est visible par les personnes qui se connectent).
3. Onglet **Paramètres**, **Domaines autorisés** : ajouter `ilan567.github.io`.

## 3. Créer la base

1. Menu **Bases de données et stockage** (Databases & Storage) > **Firestore**, puis **Créer une base de données**. Si une édition est demandée : **Standard**. Si un identifiant est demandé : garder `(default)`, LumiJ ne cherche que celui-là.
2. Emplacement : **eur3 (Europe)**. Ce choix est définitif. La page Confidentialité annonce une fiche gardée en Europe : avec un autre emplacement, il faudrait corriger ce texte.
3. Choisir le **mode production**.
4. Onglet **Règles** : tout remplacer par le contenu du fichier [`firestore.rules`](firestore.rules), puis **Publier**. Ce sont elles qui empêchent quiconque d'ouvrir la fiche d'un autre : ne pas sauter cette étape.

## 4. Relier LumiJ

1. Roue dentée, **Paramètres du projet**, section **Vos applications** : cliquer sur l'icône Web `</>`, nom `LumiJ`, sans cocher Hosting, **Enregistrer**.
2. Copier le bloc `firebaseConfig = { … }`. Ce ne sont pas des mots de passe, il est fait pour être public.
3. Dans `js/config.js`, remplacer `firebase: null` par `firebase: { … }`, et remplir `RESPONSABLE` (un nom et une adresse de contact, affichés sur la page Confidentialité ; la loi l'exige).
4. `node tools/verifier.mjs`, puis mise en ligne.

## Bon à savoir

- **E-mails** : la formule gratuite envoie au plus 1000 e-mails de confirmation et 150 e-mails de mot de passe oublié par jour.
- **Compte obligatoire ou proposé** : `obligatoire` dans `js/config.js`. Dans les deux cas, une leçon reçue par lien reste lisible sans compte.
- **À l’arrivée** : deux questions, un premier geste, le prénom, puis le compte, demandé pour garder. Avant cela, tout reste sur l’appareil. L’origine de la famille n’est jamais envoyée au compte.
- **Coût** : formule gratuite « Spark ». Elle limite le nombre de lectures et d'écritures par jour. Si LumiJ grandit beaucoup, la console l'indique ; au-delà de la limite, les changements restent sur l'appareil et partent plus tard.
- **Ce qui est stocké** : une fiche par personne dans `utilisateurs`. Elle dit quelque chose des convictions religieuses, donc c'est une donnée sensible au sens du RGPD. Ne jamais la copier, l'exporter ni la partager. Protéger le compte Google administrateur par la validation en deux étapes.
- **Demande d'effacement par e-mail** : supprimer la personne dans Authentication et sa fiche, du même identifiant, dans Firestore.
- **Page Confidentialité** : `js/vues/compte.js`. À faire relire avant un lancement large.
