/* Réglages des comptes. Tout est expliqué dans COMPTES.md.
   Tant que « firebase » vaut null, LumiJ fonctionne sans compte et rien ne quitte l’appareil. */
export const COMPTES = {
  /* Le bloc fourni par Firebase (Paramètres du projet > Vos applications). Ce ne sont pas des mots de passe : il peut rester public. */
  firebase: null,
  /* true : l’espace personnel demande un compte. false : le compte est proposé, avec un bouton « Plus tard ».
     Dans les deux cas, une leçon ou une fête reçue par lien reste lisible sans compte. */
  obligatoire: true
};
/* Affiché sur la page Confidentialité. À remplir avant d’ouvrir les comptes. */
export const RESPONSABLE = { nom: '', contact: '' };
