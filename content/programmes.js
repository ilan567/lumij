/* Programmes : une petite étape par jour. id à ne jamais renommer. l = leçon liée, g = geste lié, j = écrire dans le journal */
export const PROGRAMMES = [
{ id: 'renouer', t: '21 jours pour renouer', s: 'Trois semaines pour retrouver un lien vivant, quelques minutes par jour.', u: 'Jour', art: 'fond', pour: 'Pour toi si tu reviens de loin, ou si tu ne sais pas par où commencer.',
  e: [
  ['Pourquoi maintenant ?', 'Tu es ici pour une raison, même si elle est encore floue. Avant d’apprendre quoi que ce soit, prends le temps de l’entendre.', 'Écris en trois lignes ce qui t’a amené ici, et ce que tu aimerais trouver.', { j: 1 }],
  ['De quoi parle-t-on ?', 'Une religion, un peuple, une culture, une famille ? Commence par remettre les mots à leur place.', 'Lis la leçon, puis explique à quelqu’un, en une phrase, ce qu’est le judaïsme.', { l: 'cest-quoi' }],
  ['Un merci au réveil', 'Les premières secondes du matin colorent le reste. Aujourd’hui, donne-leur un mot très ancien.', 'Dis Modé Ani avant de prendre ton téléphone.', { g: 'mode-ani' }],
  ['Un visage de ta famille', 'Il y a quelqu’un, avant toi, sans qui tu ne serais pas en train de lire ceci.', 'Regarde une photo ancienne, ou appelle un aîné et pose-lui une question sur son enfance.', { l: 'exils' }],
  ['Chaque être est unique', 'Un homme frappe cent pièces avec un même moule, et toutes se ressemblent. D.ieu, dit la Michna, ne fait jamais deux fois le même visage.', 'Salue une personne que tu croises d’habitude sans la voir.', { l: 'image' }],
  ['Une lumière', 'Quel que soit le jour de la semaine, prépare ton prochain vendredi soir. Il suffit de deux bougies.', 'Trouve deux bougies et note l’heure d’allumage de ta ville.', { l: 'chabbat', g: 'bougies' }],
  ['Faire le point', 'Une semaine est passée. Rien n’a besoin d’être spectaculaire.', 'Écris ce qui t’a touché, ce qui t’a résisté, et la question qui reste.', { j: 1 }],
  ['Écoute', 'Six mots hébreux que l’on apprend aux enfants et que l’on garde jusqu’au bout.', 'Ce soir, couvre tes yeux et dis le premier verset du Chema.', { l: 'chema', g: 'chema-soir' }],
  ['Un livre de famille', 'La Torah ne cache ni les jalousies ni les peurs de ses personnages. C’est ce qui la rend proche.', 'Lis la leçon, puis choisis le personnage qui te ressemble le plus.', { l: 'cinq-livres' }],
  ['La semaine a un nom', 'Partout dans le monde, on lit cette semaine le même passage. Entre dans la conversation.', 'Lis le résumé de la paracha et pose sa question à quelqu’un.', { r: 'paracha', l: 'paracha' }],
  ['Goûter pour de vrai', 'Manger est l’acte le plus quotidien qui soit. Deux secondes suffisent pour en faire un moment.', 'Dis une brakha avant une seule chose que tu manges ou que tu bois aujourd’hui.', { l: 'brakhot', g: 'bracha' }],
  ['Rendre ce qui est dû', 'Le mot tsedaka vient de « justice ». Donner remet quelque chose à sa place.', 'Donne aujourd’hui : une pièce, une heure, un coup de main.', { l: 'tsedaka', g: 'tsedaka' }],
  ['Les mots qui restent', 'Tu te souviens d’une phrase qui t’a blessé, et d’une autre qui t’a relevé.', 'Dis à quelqu’un une chose vraie et précise que tu apprécies chez lui.', { l: 'parole' }],
  ['Deux semaines', 'Relis ce que tu as écrit le premier jour.', 'Écris ce qui a déjà bougé, même un peu. Et ce que tu voudrais garder.', { j: 1 }],
  ['Parler avec ses mots', 'On peut prier sans hébreu et sans certitude. Les Psaumes sont pleins de cris et de doutes.', 'Prends trois minutes : un merci, une demande, un engagement.', { l: 'pourquoi-prier' }],
  ['Choisir', 'Entre ce qui t’arrive et ta réponse, il y a un petit espace. C’est là que tu es libre.', 'Repère un moment où tu réagis toujours de la même façon, et fais autrement une fois.', { l: 'libre-arbitre' }],
  ['Faire d’abord', 'Certaines choses ne se comprennent que de l’intérieur.', 'Choisis un geste que tu ne comprends pas encore et adopte-le jusqu’à la fin du programme.', { l: 'naasse', r: 'vivre' }],
  ['Revenir', 'Le mot hébreu pour « repentir » veut dire « retour ». La porte n’est pas verrouillée.', 'Répare une petite chose : un message, une excuse, une promesse oubliée.', { l: 'techouva' }],
  ['Ne pas rester seul', '« Acquiers-toi un ami », disent les sages. On va plus loin à deux.', 'Envoie une leçon qui t’a plu à une personne, et propose-lui d’en parler.', { l: 'havrouta' }],
  ['Franchir une porte', 'Une synagogue, un cours, une table de Chabbat : à un moment, le chemin passe par des visages.', 'Repère un lieu près de chez toi et note l’heure d’un office ou d’un cours.', { l: 'synagogue' }],
  ['Et maintenant ?', 'Vingt et un jours. Tu as posé des bases qui t’appartiennent.', 'Écris les deux choses que tu gardes, et refais le point dans l’espace Moi.', { j: 1, r: 'bilan' }]
  ] },
{ id: 'chabbat', t: 'Mon premier Chabbat', s: 'Quatre semaines pour faire entrer le vendredi soir dans ta vie, sans tout bouleverser.', u: 'Étape', art: 'temps', pour: 'Pour toi si tu veux passer de l’idée au geste, seul ou en famille.',
  e: [
  ['Comprendre ce que l’on s’offre', 'Chabbat n’est pas d’abord une liste d’interdits. C’est un jour où tu n’as rien à prouver.', 'Lis la leçon et note ce qui te fait envie, et ce qui t’inquiète.', { l: 'chabbat' }],
  ['Semaine 1 : la lumière', 'Une seule chose cette semaine : deux bougies, à l’heure. Le reste viendra.', 'Vendredi, allume les bougies avant le coucher du soleil et reste une minute devant.', { g: 'bougies' }],
  ['Raconter', 'Un geste nouveau a besoin d’être dit pour s’installer.', 'Écris ce que tu as ressenti devant les flammes, même si c’est « rien de spécial ».', { j: 1 }],
  ['Semaine 2 : la table', 'Ajoute un repas. Du pain, une coupe de vin ou de jus de raisin, un plat simple.', 'Invite quelqu’un, ou dresse une belle table pour toi. Pas de téléphone pendant le repas.', { g: 'repas', l: 'vendredi-soir' }],
  ['Apprendre les mots', 'Le Kiddouch et la brakha du pain se lisent. Personne ne te demande de les savoir par cœur.', 'Ouvre le carnet et lis à voix haute les bénédictions du vin et du pain.', { r: 'benedictions' }],
  ['Semaine 3 : une idée', 'Une table a besoin d’une parole. Tu n’as pas à faire un discours : une question suffit.', 'Lis la paracha de la semaine et pose sa question à table.', { r: 'paracha' }],
  ['Penser à l’autre', 'On entre mieux dans le repos quand on a pensé à celui qui n’en a pas les moyens.', 'Avant d’allumer, mets une pièce de côté ou fais un petit don.', { g: 'tsedaka' }],
  ['Semaine 4 : le silence', 'Allonge le temps sans écran : tout le vendredi soir, si tu peux jusqu’au samedi midi.', 'Éteins ton téléphone à l’allumage et choisis d’avance l’heure où tu le rallumes.', { g: 'deconnexion' }],
  ['Raccompagner le jour', 'On accueille Chabbat, et on le raccompagne aussi : du vin, des épices, une flamme.', 'Samedi soir, dis les bénédictions de la Havdala, ou assiste à celle d’une famille.', { r: 'benedictions' }],
  ['Le tien', 'Tu as maintenant de quoi composer ton propre Chabbat.', 'Écris les trois éléments que tu veux garder chaque semaine, et pourquoi.', { j: 1 }]
  ] },
{ id: 'clarte', t: '7 jours pour y voir clair', s: 'Une semaine pour te poser les vraies questions, avec les textes comme compagnons.', u: 'Jour', art: 'pensee', pour: 'Pour toi si tu traverses une période de flou, de décision ou de fatigue.',
  e: [
  ['Où es-tu ?', 'C’est la première question posée à un être humain dans la Torah (Béréchit 3:9). Elle ne demande pas une adresse.', 'Écris où tu en es aujourd’hui : dans ton travail, tes liens, ton cœur. Sans enjoliver.', { j: 1 }],
  ['Ce qui pèse', '« Je ne peux pas porter seul », dit Moïse (Bamidbar 11:14). Il l’a dit, et on lui a donné de l’aide.', 'Note ce que tu portes en ce moment. Entoure une seule chose que tu pourrais partager ou déposer.', { j: 1 }],
  ['Ce qui dépend de toi', '« Tout est entre les mains du Ciel, sauf la crainte du Ciel » (Berakhot 33b). Tout ne dépend pas de toi. Une part, si.', 'Fais deux colonnes : ce que je peux changer, ce que je ne peux pas. Agis sur une ligne de la première.', { l: 'libre-arbitre' }],
  ['Ce qui compte', 'Le Talmud raconte comment les prophètes ont ramené 613 mitsvot à quelques principes. À ton tour.', 'Écris les trois valeurs que tu ne veux pas trahir. Regarde ton agenda : y sont-elles ?', { l: 'mitsvot', j: 1 }],
  ['Un lien à réparer', 'On y voit rarement clair avec une dispute au fond de la tête.', 'Fais un pas vers une personne, même petit. Tu n’es responsable que de ta moitié du chemin.', { l: 'techouva' }],
  ['Un temps d’arrêt', 'La clarté vient souvent quand on cesse de la chercher.', 'Prends deux heures sans écran : marche, lis, repose-toi. Si c’est vendredi soir, allume deux bougies.', { l: 'chabbat' }],
  ['Un pas', '« Si pas maintenant, quand ? » demande Hillel (Pirké Avot 1:14).', 'Relis tes pages de la semaine et choisis une seule décision, avec une date.', { j: 1, r: 'bilan' }]
  ] }
];
/* Les cinq repères du bilan. Ne pas changer leur ordre : les réponses passées y sont liées. */
export const REPERES = [
  ['Comprendre', 'Je sais expliquer simplement ce qu’est le judaïsme.'],
  ['Me sentir relié·e', 'Je me sens faire partie de cette histoire et de ce peuple.'],
  ['Vivre', 'Le judaïsme a une place concrète dans mon quotidien.'],
  ['Partager', 'J’ai quelqu’un avec qui en parler vraiment.'],
  ['Avancer', 'Je vois clairement mon prochain pas.']
];
