/* Ta semaine vers Chabbat : une seule chose par jour, du dimanche (0) au samedi soir (6).
   Les listes tournent de semaine en semaine : on peut ajouter des éléments à la fin. */
export const JOURS_SEMAINE = [
  { t: 'L’histoire de la semaine', c: 'L’histoire', d: 3, x: 'Partout dans le monde, on lit cette semaine le même passage. Commence par savoir ce qu’il raconte.' },
  { t: 'Un pourquoi', c: 'Un pourquoi', d: 2, x: 'Un geste que tu as peut-être vu faire cent fois, et sa raison.' },
  { t: 'Une phrase à apprivoiser', c: 'Une phrase', d: 2, x: 'Dis-la à voix basse, là où personne ne t’entend. Vendredi, elle te sera familière.' },
  { t: 'Un souvenir de famille', c: 'Un souvenir', d: 3, x: 'Quelques lignes suffisent. Elles rejoignent ton carnet de famille.' },
  { t: 'La liste pour demain', c: 'La liste', d: 5, x: 'Ce qui est prêt ce soir ne pèsera plus demain.' },
  { t: 'Ta table du vendredi soir', c: 'Ta table', d: 5, x: 'L’heure chez toi, puis les gestes dans l’ordre. Ensuite, on éteint.' },
  { t: 'Raccompagner Chabbat', c: 'La Havdala', d: 5, x: 'Du vin, des épices, une flamme. Et une seule question.' }
];

/* Lundi. q question · x réponse · m la phrase à garder · enf pour un enfant · s sources (vérifiées) */
export const POURQUOI = [
  { q: 'Pourquoi couvre-t-on ses yeux devant les bougies ?', x: ['D’habitude, on dit la brakha avant de faire le geste. Ici, c’est délicat : pour beaucoup, dire la bénédiction, c’est déjà faire entrer Chabbat, et l’on n’allume plus de feu une fois Chabbat entré.', 'Alors on allume, on cache la lumière, on dit la brakha, et l’on découvre ses yeux. La lumière arrive ainsi après les mots, comme si l’on venait de l’allumer.'], m: 'On ferme les yeux pour que la lumière soit neuve quand on les rouvre.', enf: 'On cache la lumière pendant qu’on dit merci. Quand on ouvre les yeux, c’est Chabbat. C’est comme une surprise que l’on se fait à soi-même.', s: 'Rema sur Choul’han Aroukh, Ora’h ‘Haïm 263:5' },
  { q: 'Pourquoi deux bougies ?', x: ['La Torah donne deux fois les Dix Paroles. Dans la première, on lit « Souviens-toi du jour du Chabbat » (Chemot 20:8). Dans la seconde, « Garde le jour du Chabbat » (Devarim 5:12). Une flamme pour chaque mot.', 'Se souvenir, c’est ce que l’on fait : la coupe, le repas, les chants. Garder, c’est ce que l’on s’abstient de faire. Certaines familles en allument davantage : on peut ajouter, sans descendre en dessous de son habitude.'], m: 'Une flamme pour se souvenir, une flamme pour garder.', enf: 'Il y a deux mots dans la Torah pour Chabbat : souviens-toi, et garde. On allume une bougie pour chacun, pour n’en oublier aucun.', s: 'Choul’han Aroukh et Rema, Ora’h ‘Haïm 263:1' },
  { q: 'Pourquoi deux pains sur la table ?', x: ['Dans le désert, la manne tombait chaque matin, juste assez pour la journée. Le vendredi, il en tombait le double, et rien le lendemain (Chemot 16:22). Les deux pains rappellent cette double part.', 'Ils disent aussi quelque chose à ceux qui travaillent beaucoup : s’arrêter un jour ne t’a rien enlevé.'], m: 'Le vendredi, il y en avait déjà assez pour deux jours.', enf: 'Dans le désert, le pain tombait du ciel. Le vendredi, il en tombait deux fois plus, pour pouvoir se reposer le lendemain. Nos deux pains s’en souviennent.', s: 'Talmud, Chabbat 117b' },
  { q: 'Pourquoi du vin pour le Kiddouch ?', x: ['La Torah demande de se souvenir du Chabbat. Les Sages précisent comment : à voix haute, sur une coupe, au moment où il entre.', 'Une pensée passe vite. Une coupe que l’on lève, tout le monde la voit, et tout le monde se tait. Si tu ne bois pas d’alcool, le jus de raisin convient.'], m: 'On ne garde pas ce jour en tête, on le dit à voix haute.', enf: 'Pour les grands moments, on lève un verre. Chabbat est un grand moment, et il revient chaque semaine. Toi, tu peux avoir du jus de raisin.', s: 'Talmud, Pessa’him 106a' },
  { q: 'Pourquoi bénir ses enfants le vendredi soir ?', x: ['À la fin de sa vie, Jacob pose les mains sur ses deux petits-fils, Éphraïm et Ménaché, nés en Égypte, loin de la terre de leurs ancêtres. Il annonce que l’on bénira ses enfants en citant leurs noms (Béréchit 48:20).', 'Pour les filles, on cite Sara, Rivka, Ra’hel et Léa. Ce n’est pas une récompense pour une bonne semaine. On bénit aussi l’enfant avec qui l’on vient de se disputer.'], m: 'Une bénédiction ne se mérite pas, elle se reçoit.', enf: 'Je mets mes mains sur ta tête et je demande que tu sois protégé. Quelqu’un l’a peut-être fait pour moi, et quelqu’un l’avait fait pour lui.', s: 'Béréchit 48:20 ; Bamidbar 6:24-26' },
  { q: 'Pourquoi trempe-t-on le pain dans le sel ?', x: ['Au Temple, chaque offrande était accompagnée de sel (Vayikra 2:13). Le Temple n’est plus là. Rabbi Yo’hanan et Rabbi Elazar disent qu’aujourd’hui, c’est la table de chacun qui en tient lieu.', 'Voilà pourquoi l’on fait attention à la façon dont on s’y assied, à ce que l’on y dit et à qui l’on y invite.'], m: 'Ta table de cuisine est un petit autel.', enf: 'Il y a très longtemps, au Temple, on mettait du sel sur chaque cadeau offert à D.ieu. Notre table lui ressemble un peu, alors nous mettons du sel aussi.', s: 'Talmud, Berakhot 55a ; Rema, Ora’h ‘Haïm 167:5' },
  { q: 'Pourquoi couvre-t-on le pain pendant le Kiddouch ?', x: ['Le pain est d’ordinaire le premier béni. Ce soir, le vin passe devant lui. Une explication bien connue dit que l’on couvre le pain pour ne pas lui faire honte.', 'Un pain n’a pas de sentiments. C’est pour nous : qui apprend à ne pas vexer un pain apprend à regarder celui que l’on sert en dernier, ou que l’on oublie de présenter.'], m: 'Si l’on ménage un pain, combien plus une personne.', enf: 'D’habitude, le pain est le premier. Ce soir, c’est le vin. On met un tissu sur le pain pour qu’il ne soit pas triste, et pour penser à ne rendre personne triste.', s: 'Usage du linge : Choul’han Aroukh, Ora’h ‘Haïm 271:9' },
  { q: 'Pourquoi sent-on des épices quand Chabbat s’en va ?', x: ['Rabbi Chimon ben Lakich enseigne que chacun reçoit une âme supplémentaire la veille de Chabbat, et qu’elle repart quand il se termine (Beitsa 16a).', 'Maïmonide en tire une idée très tendre : l’âme a mal au moment du départ, alors on la console avec une bonne odeur.'], m: 'On console l’âme avec une bonne odeur.', enf: 'Quand Chabbat s’en va, on est un peu triste, comme après une fête. Alors on respire quelque chose qui sent très bon, et ça va mieux.', s: 'Maïmonide, Lois du Chabbat 29:29' }
];

/* Mardi. k : texte de content/table.js d’où vient la phrase · he, ph, fr · n : un repère. Mêmes mots dans tous les rites. */
export const PHRASES = [
  { k: 'Le Kiddouch, l’ouverture', he: 'וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל־צְבָאָם', ph: 'Vaykhoulou hachamaïm vehaarets vekhol tsevaam', fr: 'Le ciel et la terre furent achevés, avec tout ce qu’ils contiennent.', n: 'Si tu connais l’air, il t’a peut-être appris ces mots sans que tu le saches. Repère hachamaïm, le ciel, et haarets, la terre.' },
  { k: 'Le début de presque toutes les bénédictions', he: 'בָּרוּךְ אַתָּה ה׳ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם', ph: 'Baroukh ata Ado-naï, Elo-hénou Mélekh haolam', fr: 'Béni sois-Tu, Éternel notre D.ieu, Roi du monde', n: 'Apprends celle-ci et tu connais déjà la moitié de chaque bénédiction. Pour t’exercer, beaucoup disent « Hachem » à la place du Nom et « Elokénou » à la place d’Elo-hénou.' },
  { k: 'Le Kiddouch, le cœur', he: 'זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית', ph: 'zikarone lemaassé veréchit', fr: 'souvenir de l’œuvre de la création', n: 'Zikarone, le souvenir : le même mot que dans « souviens-toi ». Veréchit, c’est Béréchit, le premier mot de la Torah.' },
  { k: 'Le Kiddouch, la liberté', he: 'זֵכֶר לִיצִיאַת מִצְרָיִם', ph: 'zékher litsiat Mitsraïm', fr: 'en souvenir de la sortie d’Égypte', n: 'Mitsraïm, l’Égypte. Un esclave ne choisit pas son jour de repos. Toi, si.' },
  { k: 'Le Kiddouch, la fin', he: 'מְקַדֵּשׁ הַשַּׁבָּת', ph: 'mekadech haChabbat', fr: 'qui sanctifies le Chabbat', n: 'Après ces deux mots, tout le monde répond amen. Kiddouch et mekadech ont la même racine : rendre saint, mettre à part.' },
  { k: 'La bénédiction du pain', he: 'הַמּוֹצִיא לֶחֶם מִן הָאָרֶץ', ph: 'hamotsi lé’hem mine haarets', fr: 'qui fais sortir le pain de la terre', n: 'Lé’hem, le pain. Tu l’entends dans Beth Lé’hem, la maison du pain.' },
  { k: 'Les bougies', he: 'לְהַדְלִיק נֵר שֶׁל שַׁבָּת', ph: 'lehadlik nèr chel Chabbat', fr: 'd’allumer la lumière de Chabbat', n: 'Nèr, la lumière d’une bougie ou d’une lampe. Quatre mots, et la semaine s’arrête.' },
  { k: 'Chalom Aleikhem', he: 'שָׁלוֹם עֲלֵיכֶם מַלְאֲכֵי הַשָּׁרֵת', ph: 'Chalom aleikhem, malakhé hacharet', fr: 'Paix sur vous, anges de service', n: 'Chalom aleikhem, c’est aussi la façon dont on se salue. On accueille les anges comme des invités.' }
];

/* Mercredi. Ces questions sont enregistrées avec les réponses. */
export const SOUVENIRS = [
  'Quel plat annonçait Chabbat ou les fêtes chez toi ? Qui le préparait ?',
  'Qui allumait les bougies dans ta famille ? Que voyais-tu ?',
  'D’où viennent tes grands-parents ? Quelle ville, quelle rue, quel métier ?',
  'Quel air as-tu dans l’oreille sans en connaître les paroles ?',
  'De qui portes-tu le prénom, ou le prénom hébreu ? Que sais-tu de cette personne ?',
  'Quelle expression revenait sans cesse à la maison ? Dans quelle langue ?',
  'Quel objet de famille voudrais-tu garder ? D’où vient-il ?',
  'Raconte un Kippour, un Pessa’h ou une fête de ton enfance.',
  'Quelle question n’as-tu jamais posée à tes parents ou à tes grands-parents ?',
  'Que voudrais-tu qu’un enfant de ta famille se rappelle de ta table ?'
];
/* À poser à un aîné, au téléphone ou à table. */
export const AINES = ['Comment s’appelaient tes grands-parents ?', 'Le vendredi, à quoi ressemblait la maison ?', 'Quel plat ta mère réussissait-elle mieux que tout le monde ?', 'Comment avez-vous quitté votre pays, ou votre ville ?', 'Quelle coutume regrettes-tu de ne plus voir ?'];

/* L’arrivée : ce qui amène la personne. sit, goals, lvl : valeurs de js/store.js, pour ordonner les parcours. */
export const RAISONS = [
  { id: 'table', t: 'Je veux faire vivre le vendredi soir chez moi', x: 'Allumer, bénir, poser la table, sans avoir peur de me tromper.', sit: 'base', goals: ['fetes', 'pratiquer'], lvl: '2' },
  { id: 'transmettre', t: 'Je veux savoir expliquer et transmettre', x: 'Avoir une vraie réponse quand on me demande pourquoi.', sit: 'base', goals: ['questions', 'fetes'], lvl: '2' },
  { id: 'renouer', t: 'J’ai grandi loin de tout ça, je veux renouer', x: 'Je pars de presque rien, et j’en ai envie.', sit: 'loin', goals: ['identite', 'fetes'], lvl: '1' },
  { id: 'racines', t: 'Je découvre des racines juives', x: 'Une histoire familiale que je veux comprendre.', sit: 'racines', goals: ['histoire', 'identite'], lvl: '1' },
  { id: 'approfondir', t: 'Je pratique déjà, je veux aller plus loin', x: 'Du sens et des sources derrière ce que je fais.', sit: 'pratiquant', goals: ['torah', 'spirituel'], lvl: '3' },
  { id: 'exterieur', t: 'Je ne suis pas juif·ve, je veux comprendre', x: 'Pour un proche, ou par curiosité.', sit: 'exterieur', goals: ['torah', 'questions'], lvl: '1' }
];
