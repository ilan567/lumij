/* LumiJ — contenu pédagogique.
   Pour ajouter une leçon : ajouter un objet dans LESSONS avec un id unique (lettres, chiffres, tirets)
   et le parcours (p) auquel elle appartient. Tout le reste de l'app s'adapte automatiquement. */

window.LUMIJ = (() => {

const PARCOURS = [
  { id: 'fond', t: 'Fondations', s: 'Ce qu’est vraiment le judaïsme : un peuple, une alliance, une Torah.' },
  { id: 'torah', t: 'La Torah', s: 'Ce qu’elle contient, comment on la lit, qui l’explique.' },
  { id: 'temps', t: 'Le temps juif', s: 'Chabbat, le calendrier et les fêtes : vivre au rythme de la Torah.' },
  { id: 'priere', t: 'Prier et bénir', s: 'Parler à D.ieu, dire merci, commencer et finir sa journée.' },
  { id: 'vivre', t: 'Vivre la Torah', s: 'Les mitsvot au quotidien : la table, la parole, le partage.' },
  { id: 'histoire', t: 'Histoire et identité', s: 'D’Abraham à aujourd’hui : d’où tu viens, ce que tu portes.' },
  { id: 'pensee', t: 'Les grandes questions', s: 'Liberté, retour, sens : ce que la Torah répond à l’esprit qui cherche.' }
];

/* a.r = angle raison · a.c = angle cœur · a.p = angle pratique */
const LESSONS = [
/* ───────── FONDATIONS ───────── */
{ id: 'cest-quoi', p: 'fond', t: 'Le judaïsme, c’est quoi au juste ?', d: 7,
  k: 'Le judaïsme n’est pas seulement une croyance : c’est un peuple qui a reçu une Torah et qui la vit.',
  e: [
    `On présente souvent le judaïsme comme « une religion ». C’est vrai, mais incomplet. Le judaïsme est d’abord l’histoire d’une alliance (<i>brit</i>) entre D.ieu et un peuple, commencée avec Abraham et scellée au mont Sinaï, quand le peuple reçoit la Torah.`,
    `Trois mots tiennent tout ensemble : <b>D.ieu</b>, <b>la Torah</b> et <b>Israël</b> (le peuple). On ne devient pas juif en adhérant à une idée ; on naît dans ce peuple ou on le rejoint, et on reçoit avec lui un héritage à vivre.`,
    `Le mot qui désigne la loi juive est <i>halakha</i>, de la racine « marcher ». La Torah n’est pas un code figé posé sur une étagère : c’est une manière d’avancer dans la vie, pas après pas, du réveil au coucher, de la naissance à la vieillesse.`
  ],
  a: {
    r: `Le judaïsme met l’accent sur l’action et l’étude plus que sur le credo. Il existe des principes de foi (Maïmonide en a formulé treize au XIIᵉ siècle), mais la question centrale reste « que dois-je faire, et pourquoi ? ». C’est une tradition qui argumente : le Talmud conserve même les avis qu’il ne retient pas.`,
    c: `Tu es un maillon d’une chaîne de près de quatre mille ans. Avant toi, des générations ont allumé les mêmes bougies, dit les mêmes mots, posé les mêmes questions. Redécouvrir le judaïsme, ce n’est pas devenir quelqu’un d’autre : c’est retrouver une part de toi qui t’attendait.`,
    p: `Concrètement, le judaïsme se vit dans le temps (Chabbat, les fêtes), dans la parole (les bénédictions, la prière), à table (la cacherout), dans les relations (la bonté, la justice) et dans l’étude. Personne ne fait tout d’un coup : on commence par un geste, puis un autre.`
  },
  loin: `Le mot « Yahadout » (judaïsme) vient de Yehouda, la tribu de Juda, qui a survécu à l’exil assyrien. Le peuple est aussi appelé « Israël », le nom reçu par Jacob après sa lutte avec l’ange (Béréchit 32:29) : « celui qui lutte avec D.ieu ». Questionner fait partie de l’identité juive.`,
  src: { ref: 'Chemot (Exode) 19:6', txt: 'Vous serez pour moi un royaume de prêtres et une nation sainte.' },
  defi: 'Écris en une phrase ce que « être juif » veut dire pour toi aujourd’hui. Tu la reliras dans quelques mois.',
  q: 'Qu’est-ce qui t’a donné envie de (re)découvrir le judaïsme maintenant ?',
  quiz: { q: 'Que signifie littéralement le mot « halakha » ?', o: ['La loi', 'La marche, la voie', 'La prière'], r: 1, x: 'Halakha vient de la racine « halakh », marcher : la loi juive est une manière d’avancer.' }
},
{ id: 'torah-ecrite-orale', p: 'fond', t: 'Torah écrite, Torah orale', d: 8,
  k: 'La Torah écrite ne se comprend pas sans la Torah orale, transmise avec elle depuis le Sinaï.',
  e: [
    `« Torah » signifie <b>enseignement</b>. Au sens strict, ce sont les cinq livres de Moïse. Au sens large, c’est toute la sagesse juive.`,
    `Selon la tradition, Moïse a reçu au Sinaï deux Torah : la <b>Torah écrite</b> (les cinq livres) et la <b>Torah orale</b>, qui l’explique. Exemple : la Torah écrite dit « tu les lieras en signe sur ta main » (Devarim 6:8). Quoi ? Comment ? Où ? Les réponses, qui donnent les téfilines, viennent de la Torah orale.`,
    `Après la destruction du Second Temple, de peur que cet enseignement ne se perde, Rabbi Yehouda HaNassi a mis par écrit l’essentiel de la Torah orale vers l’an 200 : c’est la <b>Michna</b>. Les discussions des générations suivantes sur la Michna forment la <b>Guemara</b>. Les deux ensemble constituent le <b>Talmud</b>.`
  ],
  a: {
    r: `Un texte de loi a toujours besoin d’interprétation : la Torah orale est ce qui rend la Torah écrite applicable. Sans elle, des milliers de questions resteraient sans réponse (que veut dire « travailler » le Chabbat ? qu’est-ce qu’un « signe sur la main » ?). La tradition rabbinique est le fil qui relie le texte à la vie.`,
    c: `La Torah orale, c’est la voix des maîtres qui ont porté le texte jusqu’à toi. Elle ressemble à une conversation qui dure depuis trois mille ans, et à laquelle tu es invité à prendre part.`,
    p: `Pour entrer dans la Torah orale, commence par les Pirké Avot (« Maximes des Pères ») : un petit traité de la Michna, très accessible, sur l’éthique et la sagesse. Un chapitre par semaine suffit.`
  },
  loin: `Le Talmud de Babylone a été clôturé vers 500 de l’ère commune ; il existe aussi un Talmud de Jérusalem, plus ancien et plus court. Au XIIᵉ siècle, Maïmonide a résumé toute la loi dans le Michné Torah ; au XVIᵉ siècle, Rabbi Yossef Karo a rédigé le Choulhan Aroukh, encore référence aujourd’hui.`,
  src: { ref: 'Pirké Avot 1:1', txt: 'Moïse reçut la Torah au Sinaï et la transmit à Josué, Josué aux Anciens, les Anciens aux Prophètes, et les Prophètes la transmirent aux hommes de la Grande Assemblée.' },
  defi: 'Lis le premier chapitre des Pirké Avot (environ 18 maximes). Note celle qui te parle le plus.',
  q: 'Quelle image avais-tu de la Torah avant cette leçon ? Qu’est-ce qui a changé ?',
  quiz: { q: 'Qui a mis par écrit la Michna, vers l’an 200 ?', o: ['Maïmonide', 'Rabbi Yehouda HaNassi', 'Rachi'], r: 1, x: 'Rabbi Yehouda HaNassi a compilé la Michna pour que la Torah orale ne se perde pas pendant l’exil.' }
},
{ id: 'chema', p: 'fond', t: 'Un D.ieu un : le Chema', d: 6,
  k: '« Écoute, Israël » : le cœur de la foi juive tient en six mots.',
  e: [
    `<span class="he">שְׁמַע יִשְׂרָאֵל ה' אֱלֹהֵינוּ ה' אֶחָד</span> — « Écoute, Israël : l’Éternel est notre D.ieu, l’Éternel est Un » (Devarim 6:4). C’est le premier verset qu’on apprend aux enfants, et le dernier qu’on dit dans sa vie.`,
    `Le Chema affirme que D.ieu est <b>un</b> : pas de dieux multiples, pas de forces rivales. Et il commence par <b>écouter</b>, pas par voir. Le judaïsme est une religion de la parole et de l’écoute plus que de l’image.`,
    `On le récite matin et soir, comme le demande le texte lui-même : « quand tu te couches et quand tu te lèves ».`
  ],
  a: {
    r: `Pour Maïmonide, D.ieu n’a ni corps ni forme : les expressions comme « la main de D.ieu » sont des images. L’unité de D.ieu signifie aussi que la réalité entière a une seule source : il n’y a pas un domaine « religieux » et un domaine « profane » séparés.`,
    c: `On couvre ses yeux en disant le premier verset. Pendant quelques secondes, on se coupe du monde pour se rappeler qu’on n’est pas seul. Beaucoup de juifs éloignés de la pratique ont gardé ce geste : c’est souvent le dernier fil, et il suffit à renouer.`,
    p: `Ce soir, avant de dormir, couvre tes yeux avec ta main droite et dis lentement : « Chéma Israël, Ado-naï Elo-hénou, Ado-naï É’had », puis à voix basse : « Baroukh chem kevod malkhouto leolam vaèd ».`
  },
  loin: `Le Chema complet comprend trois passages : Devarim 6:4-9, Devarim 11:13-21 et Bamidbar 15:37-41. Ils parlent de l’amour de D.ieu, de la responsabilité de nos actes, et du souvenir (les tsitsit). Ces mêmes passages sont écrits dans les téfilines et la mezouza.`,
  src: { ref: 'Devarim (Deutéronome) 6:5', txt: 'Tu aimeras l’Éternel ton D.ieu de tout ton cœur, de toute ton âme et de tout ton pouvoir.' },
  defi: 'Dis le premier verset du Chema ce soir avant de dormir. Tu trouveras le texte dans l’onglet Pratique.',
  q: 'Qu’est-ce que « écouter » change par rapport à « croire » ?',
  quiz: { q: 'Où se trouve le verset « Chema Israël » ?', o: ['Béréchit 1:1', 'Devarim 6:4', 'Tehilim 23:1'], r: 1, x: 'Devarim (Deutéronome) 6:4, dans le discours de Moïse au peuple.' }
},
{ id: 'qui-est-juif', p: 'fond', t: 'Qui est juif ?', d: 7,
  k: 'Selon la halakha, est juif celui qui est né d’une mère juive ou qui s’est converti selon la loi juive. Et on ne cesse jamais de l’être.',
  e: [
    `C’est une question que beaucoup se posent en silence. La réponse de la halakha est claire : est juif <b>celui qui est né d’une mère juive</b>, ou <b>celui qui s’est converti</b> selon la loi juive, devant un tribunal rabbinique.`,
    `Le niveau de pratique ne change rien au statut. Le Talmud l’énonce : un juif, même s’il s’est éloigné, reste juif. Tu n’as pas à « mériter » ton identité : elle est là. Ce que tu en fais, en revanche, t’appartient.`,
    `Si ton père est juif mais pas ta mère, la halakha ne te considère pas comme juif, mais ton lien avec ce peuple est réel et tes questions sont légitimes. Une conversion est possible ; c’est un chemin sérieux, qui se fait avec un rabbin. Dans tous les cas, LumiJ t’accompagne pour comprendre.`
  ],
  a: {
    r: `La transmission par la mère est rapportée par la Michna (Kiddouchin 3:12) et s’appuie sur l’interprétation de Devarim 7:3-4. Le judaïsme n’est donc pas seulement une foi qu’on adopte ou qu’on quitte : c’est l’appartenance à un peuple, comme une famille.`,
    c: `Beaucoup de gens ont reçu peu de choses : un nom, une recette, une bougie allumée par une grand-mère. Ce n’est pas « rien ». C’est une braise. Et une braise suffit pour rallumer une flamme.`,
    p: `Si tu as un doute sur ton statut (histoire familiale complexe, documents perdus), parle-en à un rabbin ou au consistoire de ta ville : il existe des démarches pour retrouver les preuves (ketouba des parents, actes, témoignages).`
  },
  loin: `Sanhédrin 44a : « Israël, même s’il a fauté, reste Israël. » La conversion (guiour) suppose l’acceptation des mitsvot, l’étude, la circoncision pour les hommes et l’immersion au mikvé. Le converti est pleinement juif : Ruth, ancêtre du roi David, en est le modèle.`,
  src: { ref: 'Ruth 1:16', txt: 'Ton peuple sera mon peuple, et ton D.ieu sera mon D.ieu.' },
  defi: 'Demande à un parent ou grand-parent ce qu’il sait de l’histoire juive de ta famille. Note ce que tu apprends dans ton journal.',
  q: 'Qu’as-tu reçu de ta famille, même de petit, en lien avec le judaïsme ?',
  quiz: { q: 'Selon la halakha, un juif qui ne pratique pas…', o: ['n’est plus juif', 'reste juif', 'doit se reconvertir'], r: 1, x: '« Israël, même s’il a fauté, reste Israël » (Sanhédrin 44a). Le statut ne dépend pas de la pratique.' }
},

/* ───────── LA TORAH ───────── */
{ id: 'cinq-livres', p: 'torah', t: 'Les cinq livres en un regard', d: 8,
  k: 'De la création du monde à l’entrée en terre promise : le grand récit en cinq livres.',
  e: [
    `<b>Béréchit</b> (la Genèse) : la création, Adam et Ève, le déluge, puis les patriarches Abraham, Isaac et Jacob, et Joseph en Égypte. C’est le livre des familles.`,
    `<b>Chemot</b> (l’Exode) : l’esclavage en Égypte, Moïse, la sortie d’Égypte, le don de la Torah au Sinaï, le Michkan (sanctuaire). C’est le livre de la naissance d’un peuple.`,
    `<b>Vayikra</b> (le Lévitique) : la sainteté, le service, les lois de pureté, et le verset « Aime ton prochain comme toi-même ». <b>Bamidbar</b> (les Nombres) : quarante ans dans le désert, les crises et les recommencements. <b>Devarim</b> (le Deutéronome) : les derniers discours de Moïse avant sa mort.`
  ],
  a: {
    r: `Les noms hébreux viennent d’un mot du premier verset de chaque livre : Béréchit = « Au commencement », Chemot = « Les noms », Vayikra = « Il appela », Bamidbar = « Dans le désert », Devarim = « Les paroles ». Avec les Prophètes (Neviim) et les Écrits (Ketouvim), ils forment le Tanakh, la Bible hébraïque.`,
    c: `Lis la Torah comme ton histoire de famille. Abraham qui quitte tout, Jacob qui lutte, Joseph trahi par ses frères puis qui pardonne, Moïse qui doute de lui-même : ce sont des êtres humains, pas des statues. Tu y trouveras tes propres questions.`,
    p: `Ne commence pas par lire tout d’un coup. Prends un passage par semaine : la Paracha (voir leçon suivante). Avec une traduction juive commentée (par exemple celle du Rabbinat français), tu avanceras sûrement.`
  },
  loin: `Le Tanakh compte 24 livres selon le décompte juif. Le Pentateuque est appelé « 'Houmach » (de « 'hamech », cinq). Dans un rouleau de Torah, chaque lettre est écrite à la main par un scribe (sofer), sur parchemin ; une seule lettre manquante rend le rouleau invalide.`,
  src: { ref: 'Vayikra (Lévitique) 19:18', txt: 'Tu aimeras ton prochain comme toi-même : je suis l’Éternel.' },
  defi: 'Lis les deux premiers chapitres de Béréchit. Note une phrase qui t’étonne.',
  q: 'Quel personnage de la Torah te ressemble le plus, et pourquoi ?',
  quiz: { q: 'Dans quel livre la Torah est-elle donnée au Sinaï ?', o: ['Béréchit', 'Chemot', 'Devarim'], r: 1, x: 'Chemot (l’Exode), chapitres 19 et 20.' }
},
{ id: 'paracha', p: 'torah', t: 'La Paracha de la semaine', d: 6,
  k: 'Chaque semaine, tout le peuple juif lit le même passage : un rendez-vous mondial avec le texte.',
  e: [
    `La Torah est divisée en <b>54 parachiot</b> (sections). Chaque Chabbat matin, une paracha est lue à la synagogue, dans un rouleau écrit à la main. En un an, on lit toute la Torah.`,
    `Le cycle se termine et recommence le même jour, à <b>Sim’hat Torah</b> : on lit la fin de Devarim, puis aussitôt le début de Béréchit. Le message est clair : on n’a jamais fini d’étudier.`,
    `Partout dans le monde, à Paris, Jérusalem ou Montréal, on lit la même paracha la même semaine. La suivre, c’est entrer dans un rythme partagé.`
  ],
  a: {
    r: `Le Talmud recommande de lire chaque semaine la paracha deux fois dans le texte et une fois avec sa traduction-commentaire araméenne (Berakhot 8a). Ce va-et-vient entre texte et commentaire est la méthode juive d’étude.`,
    c: `Chaque paracha a un écho dans ta semaine. Beaucoup de gens découvrent que le passage tombe « pile » sur ce qu’ils vivent. Laisse le texte te parler.`,
    p: `Méthode simple : le dimanche, lis le résumé ; en semaine, lis un des sept passages (aliyot) chaque jour ; le vendredi, choisis une idée à partager au repas de Chabbat.`
  },
  loin: `Certaines semaines, deux parachiot sont lues ensemble pour que le cycle tombe juste ; c’est le cas plus souvent les années simples que les années embolismiques (à 13 mois). Chaque lecture est suivie d’une Haftara, un passage des Prophètes qui lui fait écho.`,
  src: { ref: 'Pirké Avot 5:22', txt: 'Retourne-la et retourne-la encore, car tout est en elle.' },
  defi: 'Cherche le nom de la paracha de cette semaine et lis-en le résumé.',
  q: 'Quel message de la paracha de cette semaine pourrait te concerner personnellement ?',
  quiz: { q: 'Combien y a-t-il de parachiot dans la Torah ?', o: ['12', '54', '613'], r: 1, x: '54 parachiot, lues sur un cycle d’un an.' }
},
{ id: 'rachi', p: 'torah', t: 'Rachi et les commentateurs', d: 7,
  k: 'Le plus grand commentateur de la Torah était français : Rachi, de Troyes.',
  e: [
    `<b>Rachi</b> (Rabbi Chlomo Itshaki, 1040-1105) vivait à Troyes, en Champagne, où il était aussi vigneron. Il a commenté presque toute la Bible et tout le Talmud. Depuis neuf siècles, on étudie la Torah « avec Rachi ».`,
    `Son but : expliquer le <b>sens simple</b> du texte (<i>pchat</i>), mot à mot, et lever les difficultés. Quand il ne comprend pas, il l’écrit. Il traduit parfois des mots hébreux en ancien français : ce sont aujourd’hui des sources précieuses pour les linguistes.`,
    `Autour de lui, d’autres voix : le <b>Ramban</b> (Nahmanide, Gérone, XIIIᵉ s.) plus philosophique et mystique, <b>Ibn Ezra</b> (XIIᵉ s.) grammairien rigoureux, le <b>Sforno</b> (Italie, XVIᵉ s.) attentif à la morale.`
  ],
  a: {
    r: `La tradition distingue quatre niveaux de lecture, réunis sous le mot PaRDeS : <b>Pchat</b> (le sens simple), <b>Remez</b> (l’allusion), <b>Drach</b> (l’interprétation, souvent morale) et <b>Sod</b> (le secret, la dimension mystique). Un verset peut porter les quatre en même temps.`,
    c: `Il y a quelque chose d’émouvant à savoir que l’explication de la Torah la plus étudiée au monde a été écrite en France, par un homme qui taillait ses vignes. Ton héritage a aussi des racines ici.`,
    p: `Prends un verset de la paracha et lis le commentaire de Rachi. Pose-toi sa question : « qu’est-ce qui est difficile dans ce verset ? ». C’est déjà étudier comme un juif.`
  },
  loin: `Les petits-fils de Rachi (Rabbénou Tam, le Rachbam) et leurs élèves, les Tossafistes, ont poursuivi son œuvre en France et en Allemagne. Leurs notes (Tossefot) entourent le texte du Talmud sur chaque page, face au commentaire de Rachi.`,
  src: { ref: 'Pirké Avot 4:1', txt: 'Qui est sage ? Celui qui apprend de tout homme.' },
  defi: 'Lis le commentaire de Rachi sur le premier verset de la Torah (Béréchit 1:1). Pourquoi la Torah commence-t-elle par la création ?',
  q: 'Quelle question te poses-tu sur la Torah que personne ne t’a jamais expliquée ?',
  quiz: { q: 'Dans quelle ville vivait Rachi ?', o: ['Troyes', 'Cordoue', 'Vilnius'], r: 0, x: 'À Troyes, en Champagne, au XIᵉ siècle.' }
},

/* ───────── LE TEMPS JUIF ───────── */
{ id: 'chabbat', p: 'temps', t: 'Chabbat, un palais dans le temps', d: 9,
  k: 'Un jour par semaine, on cesse de transformer le monde pour simplement y être.',
  e: [
    `Chabbat commence le vendredi soir, un peu avant le coucher du soleil, et se termine le samedi soir à la tombée de la nuit. Pendant 25 heures environ, on s’arrête.`,
    `La Torah le formule de deux façons : <b>Zakhor</b>, « Souviens-toi du jour du Chabbat » (Chemot 20:8), et <b>Chamor</b>, « Garde le jour du Chabbat » (Devarim 5:12). Se souvenir : les bougies, le Kiddouch, les repas, le chant. Garder : s’abstenir des 39 catégories de travaux créateurs (<i>melakhot</i>) décrites par la Michna.`,
    `Le philosophe Abraham Heschel l’a appelé « un palais dans le temps » : là où d’autres civilisations ont bâti des cathédrales, le judaïsme sanctifie un moment.`
  ],
  a: {
    r: `Les 39 melakhot sont tirées des travaux nécessaires à la construction du Michkan (le sanctuaire). Le critère n’est pas l’effort, mais la création : allumer, écrire, cuire, construire. Chabbat rappelle que l’homme n’est pas le maître absolu du monde.`,
    c: `Le vendredi soir, la table est mise, les bougies brillent, on se parle sans téléphone. Beaucoup de gens qui redécouvrent le judaïsme disent que c’est par Chabbat que tout a commencé. Tu n’as pas besoin de tout faire : un seul repas peut changer ta semaine.`,
    p: `Pour commencer : allume deux bougies le vendredi avant le coucher du soleil, fais un repas avec deux pains (‘hallot) et du vin ou du jus de raisin, et éteins ton téléphone pendant le dîner. L’onglet Calendrier te donne l’heure d’allumage.`
  },
  loin: `Les 39 melakhot sont énumérées dans la Michna (Chabbat 7:2). On ajoute des règles rabbiniques (comme le mouktsé) pour protéger l’esprit du jour. La sauvegarde de la vie passe avant tout : pour sauver une vie, on transgresse le Chabbat (Yoma 85b).`,
  src: { ref: 'Ahad Haam', txt: 'Plus que le peuple juif n’a gardé le Chabbat, c’est le Chabbat qui a gardé le peuple juif.' },
  defi: 'Ce vendredi, allume les bougies (ou assiste à l’allumage) et fais un repas sans écran.',
  q: 'De quoi aurais-tu besoin de t’arrêter une fois par semaine ?',
  quiz: { q: 'Combien de catégories de travaux sont interdites le Chabbat selon la Michna ?', o: ['10', '39', '613'], r: 1, x: '39 melakhot, liées à la construction du sanctuaire (Michna Chabbat 7:2).' }
},
{ id: 'calendrier', p: 'temps', t: 'Le calendrier hébraïque', d: 6,
  k: 'Un calendrier qui suit la lune et le soleil, où chaque jour commence le soir.',
  e: [
    `Dans la Torah, « il y eut un soir, il y eut un matin : un jour » (Béréchit 1:5). C’est pourquoi le jour juif commence <b>au coucher du soleil</b> : Chabbat et les fêtes commencent la veille au soir.`,
    `Les mois suivent la <b>lune</b> : chaque mois commence avec la nouvelle lune (<i>Roch ‘Hodech</i>) et dure 29 ou 30 jours. Mais les fêtes doivent rester dans leur saison (Pessah au printemps). On ajoute donc un mois, <b>Adar II</b>, sept années sur dix-neuf.`,
    `Les mois : Tichri, ‘Hechvan, Kislev, Tévet, Chevat, Adar, Nissan, Iyar, Sivan, Tamouz, Av, Eloul. L’année en cours est <b>5787</b>, qui compte justement un Adar II.`
  ],
  a: {
    r: `L’année se compte depuis la création selon la tradition. Le calendrier est fixé par calcul depuis le IVᵉ siècle (Hillel II) ; avant, les mois étaient proclamés par le tribunal sur témoignage de la nouvelle lune.`,
    c: `La lune décroît, disparaît, puis renaît : c’est l’image du peuple juif, qui a connu des éclipses et s’est toujours renouvelé. Chaque Roch ‘Hodech est une petite occasion de recommencer.`,
    p: `Note dans ton agenda le prochain Roch ‘Hodech et la prochaine fête (voir l’onglet Calendrier). Le jour venu, prends une minute pour choisir une résolution pour le mois.`
  },
  loin: `Le premier mois de l’année selon la Torah est Nissan, « le mois de la sortie d’Égypte » (Chemot 12:2), alors que le Nouvel An (Roch Hachana) tombe en Tichri. La Michna (Roch Hachana 1:1) cite quatre « nouvel an » différents, chacun pour un domaine.`,
  src: { ref: 'Béréchit (Genèse) 1:5', txt: 'Il y eut un soir, il y eut un matin : un jour.' },
  defi: 'Trouve ta date de naissance dans le calendrier hébraïque (ton anniversaire hébraïque).',
  q: 'Si chaque jour commençait le soir, comment préparerais-tu ta journée ?',
  quiz: { q: 'Quand commence un jour dans le calendrier juif ?', o: ['À minuit', 'Au lever du soleil', 'Au coucher du soleil'], r: 2, x: '« Il y eut un soir, il y eut un matin » : le jour commence le soir.' }
},
{ id: 'fetes', p: 'temps', t: 'Les fêtes : un voyage annuel', d: 9,
  k: 'Chaque fête est une étape d’un même voyage : de la liberté à la Torah, de la Torah à la joie.',
  e: [
    `À l’automne, <b>Roch Hachana</b> (Nouvel An, le chofar) et <b>Yom Kippour</b> (jour du pardon et du jeûne) ouvrent l’année par l’introspection. Puis <b>Soukkot</b>, sept jours sous une cabane fragile, rappelle la protection divine dans le désert, et se conclut par <b>Sim’hat Torah</b>.`,
    `En hiver, <b>‘Hanouka</b> célèbre la lumière qui résiste (huit jours, une bougie de plus chaque soir) et <b>Pourim</b> la délivrance racontée dans le livre d’Esther.`,
    `Au printemps, <b>Pessa’h</b> célèbre la sortie d’Égypte (le Séder, la matsa) ; sept semaines plus tard, <b>Chavouot</b> célèbre le don de la Torah. Pessa’h, Chavouot et Soukkot sont les trois fêtes de pèlerinage.`
  ],
  a: {
    r: `Les fêtes de la Torah (Vayikra 23) suivent un double rythme : agricole (moissons, récoltes) et historique (sortie d’Égypte, Sinaï, désert). ‘Hanouka et Pourim sont d’institution rabbinique, plus tardives. Les jours de fête, les travaux sont interdits comme le Chabbat, sauf la cuisine.`,
    c: `L’année juive te fait passer par toutes les émotions : la gravité de Kippour, la joie de Soukkot, l’espoir de ‘Hanouka, la liberté de Pessa’h. C’est une pédagogie : on apprend en vivant, pas seulement en lisant.`,
    p: `Choisis une seule fête cette année et vis-la pleinement : un Séder de Pessa’h, l’allumage de ‘Hanouka, la lecture de la Méguila à Pourim. Les dates sont dans l’onglet Calendrier.`
  },
  loin: `Les 49 jours entre Pessa’h et Chavouot sont comptés un par un (le Omer) : la liberté physique n’est complète qu’avec la liberté intérieure que donne la Torah. Hors d’Israël, on ajoute un jour à la plupart des fêtes de la Torah, un usage hérité de l’époque où la date était annoncée depuis Jérusalem.`,
  src: { ref: 'Vayikra (Lévitique) 23:2', txt: 'Les fêtes de l’Éternel, que vous proclamerez comme convocations saintes : ce sont mes fêtes.' },
  defi: 'Regarde la prochaine fête dans le Calendrier et lis sa signification. Prévois une chose concrète à faire ce jour-là.',
  q: 'Quel souvenir (même vague) as-tu d’une fête juive ? Qu’est-ce qu’il évoque pour toi ?',
  quiz: { q: 'Quelle fête célèbre le don de la Torah ?', o: ['Pessa’h', 'Chavouot', 'Soukkot'], r: 1, x: 'Chavouot, sept semaines après Pessa’h.' }
},

/* ───────── PRIER ET BÉNIR ───────── */
{ id: 'pourquoi-prier', p: 'priere', t: 'Pourquoi prier ?', d: 7,
  k: 'La prière juive n’est pas d’abord une demande : c’est un travail sur soi devant D.ieu.',
  e: [
    `Le mot hébreu pour « prier », <i>lehitpalel</i>, est une forme réfléchie : il évoque le fait de <b>se juger soi-même</b>, de s’examiner. Prier, c’est se tenir devant D.ieu et se regarder en vérité.`,
    `Le Talmud appelle la prière « le service du cœur » (Taanit 2a). Depuis la destruction du Temple, les prières remplacent les offrandes : <b>Cha’harit</b> le matin, <b>Min’ha</b> l’après-midi, <b>Arvit</b> le soir.`,
    `La prière centrale est la <b>Amida</b> (« debout »), aussi appelée Chemoné Esré. Elle comprend des louanges, des demandes et des remerciements.`
  ],
  a: {
    r: `Le Talmud (Berakhot 26b) rattache les trois prières aux patriarches : Abraham le matin, Isaac l’après-midi, Jacob le soir. Le texte fixe, rédigé par les Hommes de la Grande Assemblée, permet à chacun de prier même sans trouver ses mots.`,
    c: `Tu n’as pas besoin de savoir l’hébreu ni d’être « croyant parfait » pour parler à D.ieu. Les Psaumes sont pleins de cris, de doutes, de colère. Dans le judaïsme, on peut prier dans sa propre langue, avec ses propres mots.`,
    p: `Commence par trois minutes par jour : un merci, une demande, un engagement. À ton rythme, ajoute des textes du siddour (livre de prière).`
  },
  loin: `Rabbi Nahman de Breslev recommandait le « hitbodedout » : parler seul à seul à D.ieu, dans sa langue, chaque jour, comme on parle à un ami. Ce n’est pas un substitut à la prière fixe, mais un complément intime.`,
  src: { ref: 'Tehilim (Psaumes) 145:18', txt: 'L’Éternel est proche de tous ceux qui l’invoquent, de tous ceux qui l’invoquent en vérité.' },
  defi: 'Prends trois minutes aujourd’hui pour parler à D.ieu avec tes mots : un merci, une demande, un engagement.',
  q: 'Si tu pouvais dire une seule chose à D.ieu aujourd’hui, ce serait quoi ?',
  quiz: { q: 'Comment s’appellent les trois prières quotidiennes ?', o: ['Cha’harit, Min’ha, Arvit', 'Kiddouch, Havdala, Amida', 'Chema, Hallel, Kaddich'], r: 0, x: 'Matin, après-midi et soir.' }
},
{ id: 'brakhot', p: 'priere', t: 'Les brakhot : dire merci', d: 6,
  k: 'Une bénédiction transforme un geste ordinaire en moment conscient.',
  e: [
    `Une <b>brakha</b> (bénédiction) commence toujours par la même formule : <span class="he">בָּרוּךְ אַתָּה ה' אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם</span> — « Béni sois-Tu, Éternel notre D.ieu, Roi du monde ».`,
    `On dit une brakha avant de manger, après avoir mangé, en voyant un arc-en-ciel, en entendant le tonnerre, en mettant un vêtement neuf… Le sage Rabbi Méir enseignait qu’on doit dire <b>cent bénédictions</b> par jour (Mena’hot 43b).`,
    `Avant le pain : <i>hamotsi le’hem min haarets</i> (« qui fait sortir le pain de la terre »). Pour la plupart des autres aliments et boissons : <i>chéhakol nihya bidvaro</i> (« par la parole de qui tout existe »).`
  ],
  a: {
    r: `Le Talmud (Berakhot 35a) dit que profiter de ce monde sans bénédiction revient à prendre quelque chose qui ne nous appartient pas. La brakha reconnaît la source de ce qu’on reçoit.`,
    c: `Dire merci rend heureux : c’est une évidence que la psychologie redécouvre aujourd’hui. Cent fois par jour, la brakha t’invite à remarquer ce que tu as.`,
    p: `Choisis un repas par jour et dis la brakha avant. Le texte et la phonétique sont dans l’onglet Pratique. Dans la prière, on prononce le nom divin « Ado-naï » ; en dehors, en lisant ou en apprenant, on dit « Hachem » (« le Nom »).`
  },
  loin: `Il existe six bénédictions principales sur la nourriture : hamotsi (pain), mezonot (céréales), hagafen (vin), haets (fruits des arbres), haadama (fruits de la terre), chéhakol (le reste). Après le pain, on récite le Birkat Hamazone, seule bénédiction ordonnée directement par la Torah (Devarim 8:10).`,
  src: { ref: 'Devarim (Deutéronome) 8:10', txt: 'Tu mangeras, tu seras rassasié, et tu béniras l’Éternel ton D.ieu.' },
  defi: 'Dis une brakha avant un repas aujourd’hui.',
  q: 'Pour quoi pourrais-tu dire merci aujourd’hui, que tu considères d’habitude comme acquis ?',
  quiz: { q: 'Quelle brakha dit-on avant de manger du pain ?', o: ['Chéhakol', 'Hamotsi', 'Hagafen'], r: 1, x: 'Hamotsi le’hem min haarets.' }
},
{ id: 'mode-ani', p: 'priere', t: 'Commencer et finir sa journée', d: 5,
  k: 'Le premier et le dernier mot de la journée : Modé Ani le matin, le Chema le soir.',
  e: [
    `Au réveil, avant même de se lever, on dit <b>Modé Ani</b> (<b>Moda Ani</b> pour une femme) : « Je te remercie, Roi vivant et éternel, de m’avoir rendu mon âme avec bienveillance ; grande est Ta fidélité. »`,
    `Le premier mot de la journée est donc <b>merci</b>. Le texte ne contient pas le nom de D.ieu : on peut le dire avant de se laver les mains.`,
    `Le soir, au coucher, on dit le <b>Chema</b>. Ainsi la journée est encadrée : elle s’ouvre sur la gratitude et se ferme sur la confiance.`
  ],
  a: {
    r: `Le sommeil est considéré par le Talmud comme « un soixantième de la mort » (Berakhot 57b). Se réveiller est donc un don renouvelé, d’où le remerciement pour l’âme « rendue ».`,
    c: `Imagine que ta première pensée chaque matin soit « merci d’être vivant » plutôt que « encore une journée ». Ces dix secondes changent la couleur du jour.`,
    p: `Colle le texte du Modé Ani près de ton lit ou mets-le en fond d’écran. Ajoute la pratique dans l’onglet Pratique pour la cocher chaque jour.`
  },
  loin: `Après le Modé Ani, on fait la netilat yadayim (ablution des mains : trois fois en alternance sur chaque main, avec un récipient), puis on dit les bénédictions du matin (Birkot Hacha’har). Le Chema du coucher est suivi de la bénédiction Hamapil.`,
  src: { ref: 'Eikha (Lamentations) 3:23', txt: 'Elles se renouvellent chaque matin : grande est Ta fidélité.' },
  defi: 'Demain matin, dis Modé Ani avant de prendre ton téléphone.',
  q: 'Quel serait le premier geste idéal de ta journée ?',
  quiz: { q: 'Pourquoi peut-on dire Modé Ani avant de se laver les mains ?', o: ['Parce qu’il est court', 'Parce qu’il ne contient pas le nom de D.ieu', 'Parce qu’on le dit à voix basse'], r: 1, x: 'Le texte ne mentionne pas le nom divin.' }
},

/* ───────── VIVRE LA TORAH ───────── */
{ id: 'mitsvot', p: 'vivre', t: 'Les mitsvot : 613 liens', d: 7,
  k: 'Une mitsva n’est pas une contrainte extérieure : c’est un lien entre toi et D.ieu, et entre toi et les autres.',
  e: [
    `La Torah contient <b>613 mitsvot</b> (commandements) selon le Talmud (Makot 23b) : 248 positives (« fais ») et 365 négatives (« ne fais pas »). Beaucoup concernent le Temple ou la terre d’Israël et ne s’appliquent pas aujourd’hui.`,
    `Il y a des mitsvot <b>entre l’homme et D.ieu</b> (Chabbat, prière, cacherout) et des mitsvot <b>entre l’homme et son prochain</b> (honnêteté, bonté, ne pas médire). Les deux sont également la Torah.`,
    `Dans la pensée hassidique, on rapproche le mot <i>mitsva</i> du mot araméen <i>tsavta</i>, « lien » : chaque mitsva relie.`
  ],
  a: {
    r: `Le judaïsme part du principe que l’action forme l’être : « l’homme est façonné par ses actes » (Sefer Ha’hinoukh, mitsva 16). On ne devient pas généreux en y pensant, mais en donnant.`,
    c: `Chaque mitsva est un rendez-vous. Allumer une bougie, donner une pièce, dire merci : ce sont de petits gestes, mais ils disent « je suis là ».`,
    p: `Tu n’as pas à tout faire. Choisis une mitsva, fais-la bien, régulièrement, puis ajoutes-en une autre. C’est le principe de l’onglet Pratique.`
  },
  loin: `Maïmonide a établi la liste des 613 mitsvot dans son Sefer Hamitsvot. Ben Azzaï enseigne : « Une mitsva en entraîne une autre, et une faute en entraîne une autre ; la récompense d’une mitsva, c’est la mitsva » (Pirké Avot 4:2).`,
  src: { ref: 'Pirké Avot 4:2', txt: 'Cours vers une mitsva, même légère : une mitsva en entraîne une autre.' },
  defi: 'Choisis une seule mitsva dans l’onglet Pratique et adopte-la cette semaine.',
  q: 'Quelle mitsva te semble la plus facile à commencer ? Et la plus difficile ?',
  quiz: { q: 'Combien de mitsvot compte la Torah selon le Talmud ?', o: ['10', '248', '613'], r: 2, x: '613 : 248 positives et 365 négatives (Makot 23b).' }
},
{ id: 'cacherout', p: 'vivre', t: 'La cacherout, une table consciente', d: 8,
  k: 'Manger casher, c’est faire de chaque repas un acte choisi.',
  e: [
    `La Torah autorise les mammifères qui <b>ruminent et ont le sabot fendu</b> (bœuf, mouton, chèvre…), les poissons qui ont <b>des nageoires et des écailles</b>, et certains oiseaux (poulet, dinde, canard…). Le porc, les fruits de mer et le lapin ne sont pas casher.`,
    `La viande doit être abattue selon la <b>che’hita</b> et vidée de son sang. Enfin, on ne mélange pas <b>viande et lait</b> : la Torah le dit trois fois (« tu ne cuiras pas le chevreau dans le lait de sa mère »).`,
    `Fruits, légumes et céréales sont casher par nature (en vérifiant qu’ils sont exempts d’insectes).`
  ],
  a: {
    r: `La Torah classe la cacherout parmi les ‘houkim, des lois dont la raison n’est pas donnée. Les commentateurs proposent des explications (discipline, respect de la vie, conscience), mais aucune n’épuise la loi : on la pratique d’abord comme un engagement.`,
    c: `Manger est l’acte le plus quotidien qui soit. La cacherout y met une frontière, comme un rappel discret : même ici, je choisis.`,
    p: `Avance par étapes : 1) plus de porc ni de fruits de mer, 2) plus de mélange viande-lait dans un même repas, 3) viande certifiée casher, 4) cuisine casher à la maison (avec l’aide d’un rabbin).`
  },
  loin: `Après avoir mangé de la viande, on attend avant de consommer du lait : six heures selon l’usage le plus répandu (séfarades et la plupart des ashkénazes), trois heures ou une heure selon d’autres coutumes. Les ustensiles sont séparés (bassari / ‘halavi).`,
  src: { ref: 'Chemot (Exode) 23:19', txt: 'Tu ne cuiras pas le chevreau dans le lait de sa mère.' },
  defi: 'Cette semaine, essaie de ne pas mélanger viande et produits laitiers dans un même repas.',
  q: 'Qu’est-ce qui te paraît le plus simple ou le plus difficile dans la cacherout ?',
  quiz: { q: 'Lequel de ces animaux est casher ?', o: ['Le lapin', 'Le saumon', 'La crevette'], r: 1, x: 'Le saumon a des nageoires et des écailles.' }
},
{ id: 'tsedaka', p: 'vivre', t: 'Tsedaka et ‘hessed', d: 6,
  k: 'La tsedaka n’est pas la charité : c’est la justice.',
  e: [
    `<b>Tsedaka</b> vient de <i>tsedek</i>, la justice. Donner n’est pas un geste facultatif de générosité : c’est rendre au monde ce qui lui est dû. La tradition recommande de donner <b>un dixième</b> de ses revenus (<i>maasser</i>).`,
    `Maïmonide décrit <b>huit degrés</b> de tsedaka. Le plus élevé : aider quelqu’un à devenir autonome (prêt, emploi, association), pour qu’il n’ait plus besoin de recevoir.`,
    `Le <b>‘hessed</b> (bonté) va plus loin que l’argent : visiter un malade, accueillir, consoler, rendre service. Selon Pirké Avot, le monde repose sur la Torah, le service et le ‘hessed.`
  ],
  a: {
    r: `Les degrés de Maïmonide (Michné Torah, Lois des dons aux pauvres, ch. 10) classent les dons selon la dignité préservée : donner anonymement à quelqu’un qu’on ne connaît pas est supérieur à donner en public.`,
    c: `Celui qui donne reçoit autant que celui qui reçoit. Beaucoup de gens perdus retrouvent un sens en aidant quelqu’un d’autre.`,
    p: `Installe une boîte à tsedaka chez toi et mets-y une pièce chaque vendredi avant Chabbat. Une fois remplie, donne-la à une association.`
  },
  loin: `On donne de préférence à ses proches dans le besoin, puis à sa ville, puis au-delà. Même celui qui vit de la tsedaka est appelé à en donner un peu (Guittin 7b), car la dignité de donner appartient à tous.`,
  src: { ref: 'Pirké Avot 1:2', txt: 'Le monde repose sur trois choses : la Torah, le service et les actes de bonté.' },
  defi: 'Avant ce Chabbat, donne quelque chose, même une petite somme, à une cause qui te touche.',
  q: 'Qui, autour de toi, aurait besoin d’un geste de ‘hessed cette semaine ?',
  quiz: { q: 'Que signifie la racine du mot « tsedaka » ?', o: ['La pitié', 'La justice', 'Le don'], r: 1, x: 'Tsedek, la justice.' }
},

/* ───────── HISTOIRE ET IDENTITÉ ───────── */
{ id: 'abraham-moise', p: 'histoire', t: 'D’Abraham à Moïse', d: 8,
  k: 'L’histoire juive commence par un homme qui quitte tout, et devient un peuple qui reçoit la Torah.',
  e: [
    `<b>Abraham</b> entend l’appel : « Va pour toi, quitte ton pays, ta patrie et la maison de ton père » (Béréchit 12:1). Il découvre le D.ieu unique dans un monde idolâtre. Avec <b>Isaac</b> et <b>Jacob</b>, ce sont les patriarches ; Sarah, Rebecca, Rachel et Léa, les matriarches.`,
    `Jacob a douze fils, ancêtres des <b>douze tribus</b>. La famille descend en Égypte au temps de Joseph, puis y devient esclave.`,
    `<b>Moïse</b> libère le peuple ; au <b>Sinaï</b>, sept semaines après la sortie d’Égypte, le peuple entier reçoit la Torah. Après quarante ans dans le désert, Josué le conduit en terre d’Israël.`
  ],
  a: {
    r: `Ce qui est singulier dans le récit du Sinaï, c’est qu’il est collectif : la révélation n’est pas faite à un seul prophète en secret, mais à tout un peuple. La tradition y voit le fondement de sa transmission.`,
    c: `« Lekh lekha », l’appel à Abraham, peut aussi se lire « va vers toi-même ». Tout chemin de redécouverte commence par ce départ : quitter ses certitudes pour aller vers ce qu’on est vraiment.`,
    p: `Lis Béréchit chapitre 12, le départ d’Abraham. Note ce que tu devrais « quitter » pour avancer.`
  },
  loin: `La tradition situe Abraham vers le XVIIIᵉ siècle avant l’ère commune et le don de la Torah en l’an 2448 du calendrier hébraïque. Selon le Midrach, Abraham aurait brisé les idoles de son père Téra’h.`,
  src: { ref: 'Béréchit (Genèse) 12:1-2', txt: 'Va pour toi, quitte ton pays… et je ferai de toi une grande nation, et tu seras une bénédiction.' },
  defi: 'Lis Béréchit 12. Écris ce que l’appel « Lekh lekha » t’inspire.',
  q: 'De quoi aurais-tu besoin de te détacher pour avancer dans ton chemin ?',
  quiz: { q: 'Combien de tribus composent le peuple d’Israël ?', o: ['7', '10', '12'], r: 2, x: 'Les douze fils de Jacob.' }
},
{ id: 'exils', p: 'histoire', t: 'Exils et retours', d: 8,
  k: 'Deux Temples détruits, deux mille ans d’exil, et un peuple qui ne s’est jamais dissous.',
  e: [
    `Le roi <b>Salomon</b> construit le <b>Premier Temple</b> à Jérusalem. Il est détruit par les Babyloniens en 586 avant l’ère commune ; le peuple est exilé, puis revient soixante-dix ans plus tard.`,
    `Le <b>Second Temple</b> est détruit par Rome en <b>70</b>. Les deux destructions sont commémorées le même jour : le 9 Av (<b>Ticha Beav</b>), jour de jeûne.`,
    `Après 70, Rabban Yo’hanan ben Zakaï obtient de fonder une académie à <b>Yavné</b>. Le judaïsme survit sans Temple, grâce à l’étude, la prière et la synagogue. La <b>diaspora</b> se répand sur tous les continents, et en <b>1948</b> l’État d’Israël est proclamé.`
  ],
  a: {
    r: `Le passage du Temple à l’étude est une révolution : la sainteté n’est plus attachée à un lieu, mais au texte et à la communauté. C’est ce qui a permis au judaïsme de traverser vingt siècles sans territoire.`,
    c: `Chaque mariage juif se termine par un verre brisé, en souvenir de Jérusalem. Même dans la joie, on se souvient. Et même dans la destruction, on garde l’espoir du retour.`,
    p: `Au prochain Ticha Beav (voir le Calendrier), renseigne-toi sur ce qui s’est passé ce jour-là dans l’histoire juive.`
  },
  loin: `Le Talmud (Yoma 9b) attribue la destruction du Second Temple à la « haine gratuite » (sinat ‘hinam) entre juifs. Rav Kook disait que la reconstruction viendrait par « l’amour gratuit » (ahavat ‘hinam).`,
  src: { ref: 'Tehilim (Psaumes) 137:5', txt: 'Si je t’oublie, Jérusalem, que ma droite m’oublie.' },
  defi: 'Cherche d’où vient ta famille (pays, ville). Note-le dans ton journal.',
  q: 'Qu’est-ce qui, à ton avis, a permis au peuple juif de survivre si longtemps ?',
  quiz: { q: 'Quel jour commémore la destruction des deux Temples ?', o: ['Yom Kippour', 'Ticha Beav', 'Pourim'], r: 1, x: 'Le 9 Av, Ticha Beav.' }
},
{ id: 'sefarades-ashkenazes', p: 'histoire', t: 'Séfarades, ashkénazes, et la France', d: 8,
  k: 'Un seul peuple, des traditions multiples : chacune est un trésor.',
  e: [
    `Les <b>séfarades</b> (de Sefarad, l’Espagne) descendent des juifs d’Espagne et du Portugal, expulsés en <b>1492</b>, et se rattachent souvent aux communautés d’Afrique du Nord et du pourtour méditerranéen. Les <b>ashkénazes</b> (d’Ashkenaz, l’Allemagne) viennent d’Europe centrale et de l’Est. Il existe aussi les juifs mizra’him (Moyen-Orient), yéménites, éthiopiens…`,
    `La Torah est la même pour tous ; les différences portent sur les coutumes (<i>minhaguim</i>), la prononciation, les mélodies, la cuisine.`,
    `La <b>France</b> a une longue histoire juive : Rachi à Troyes au XIᵉ siècle, des expulsions au Moyen Âge, puis l’<b>émancipation de 1791</b>, qui fait des juifs des citoyens à part entière, une première en Europe. Après la Shoah, l’arrivée des juifs d’Afrique du Nord dans les années 1950-60 a profondément renouvelé la communauté, aujourd’hui la plus importante d’Europe.`
  ],
  a: {
    r: `La halakha distingue la loi (commune) et la coutume (qui varie). Le Choulhan Aroukh de Rabbi Yossef Karo suit l’usage séfarade ; les gloses de Rabbi Moché Isserlès (le Rema) y ajoutent l’usage ashkénaze. Un même livre porte les deux traditions.`,
    c: `La mélodie que chantait ton grand-père, la recette de ta grand-mère pour Pessa’h : ce sont des fragments vivants de cette histoire. Ils méritent d’être recueillis avant qu’ils ne se perdent.`,
    p: `Renseigne-toi sur les coutumes de ta famille (séfarade, ashkénaze, autre) : elles guideront certaines pratiques (prières, Pessa’h, délais entre viande et lait).`
  },
  loin: `Pendant la Shoah, près de 76 000 juifs ont été déportés depuis la France ; environ six millions de juifs ont été assassinés en Europe. Le souvenir est une mitsva : « Souviens-toi » (Zakhor) revient sans cesse dans la Torah.`,
  src: { ref: 'Devarim (Deutéronome) 32:7', txt: 'Souviens-toi des jours d’autrefois, considère les années de génération en génération ; interroge ton père, il te le dira.' },
  defi: 'Demande à un aîné une recette, une chanson ou une coutume familiale, et note-la dans ton journal.',
  q: 'De quelle tradition viens-tu ? Que sais-tu d’elle ?',
  quiz: { q: 'En quelle année les juifs de France sont-ils devenus citoyens à part entière ?', o: ['1492', '1791', '1905'], r: 1, x: 'L’émancipation de 1791, pendant la Révolution.' }
},

/* ───────── LES GRANDES QUESTIONS ───────── */
{ id: 'naasse', p: 'pensee', t: 'Faire avant de comprendre ?', d: 7,
  k: '« Nous ferons et nous comprendrons » : dans le judaïsme, la compréhension naît aussi de l’expérience.',
  e: [
    `Au Sinaï, le peuple répond : <b>« Naassé venichma »</b>, « nous ferons et nous comprendrons » (Chemot 24:7). L’ordre est étonnant : agir d’abord, comprendre ensuite.`,
    `Cela ne veut pas dire « ne pose pas de questions ». Le judaïsme encourage les questions : le Séder de Pessa’h est construit autour d’elles. Mais certaines choses ne se comprennent que de l’intérieur, comme on ne comprend pas la musique en lisant une partition.`,
    `La tradition distingue les <b>michpatim</b> (lois dont la raison est évidente, comme ne pas voler) et les <b>‘houkim</b> (lois dont la raison n’est pas donnée, comme la cacherout).`
  ],
  a: {
    r: `Maïmonide pensait que toutes les mitsvot ont une raison, même si nous ne la connaissons pas toujours (Guide des égarés III, 26). La pratique et la réflexion ne s’opposent pas : elles avancent ensemble.`,
    c: `Tu n’as pas besoin d’avoir toutes les réponses pour commencer. Allume une bougie de Chabbat, puis demande-toi ce que tu as ressenti. Souvent, le sens vient après le geste.`,
    p: `Choisis une pratique que tu ne comprends pas encore, essaie-la pendant un mois, et note chaque semaine ce qu’elle t’apporte.`
  },
  loin: `Le Talmud (Chabbat 88a) raconte que lorsque le peuple dit « nous ferons » avant « nous comprendrons », des anges vinrent poser deux couronnes sur chaque juif : l’une pour « nous ferons », l’autre pour « nous comprendrons ».`,
  src: { ref: 'Chemot (Exode) 24:7', txt: 'Tout ce que l’Éternel a dit, nous le ferons et nous le comprendrons.' },
  defi: 'Choisis une pratique et essaie-la pendant un mois avant de la juger.',
  q: 'Y a-t-il quelque chose dans ta vie que tu n’as compris qu’après l’avoir vécu ?',
  quiz: { q: 'Comment appelle-t-on les mitsvot dont la raison n’est pas donnée ?', o: ['Michpatim', '‘Houkim', 'Minhaguim'], r: 1, x: 'Les ‘houkim, comme la cacherout.' }
},
{ id: 'techouva', p: 'pensee', t: 'Techouva : on peut toujours revenir', d: 7,
  k: 'Il n’est jamais trop tard. La techouva est un retour, pas une punition.',
  e: [
    `<b>Techouva</b> signifie « retour ». On la traduit souvent par « repentir », mais le mot hébreu dit autre chose : revenir à soi, à sa source, à D.ieu.`,
    `Selon Maïmonide, elle a trois étapes : <b>reconnaître</b> son erreur, la <b>regretter</b> sincèrement, et <b>s’engager</b> pour l’avenir. Si l’on a fait du tort à quelqu’un, il faut aussi lui demander pardon.`,
    `Le Talmud va très loin : « Là où se tiennent ceux qui reviennent, même les justes parfaits ne peuvent se tenir » (Berakhot 34b). Celui qui revient de loin a un mérite particulier.`
  ],
  a: {
    r: `La techouva repose sur le libre arbitre : si l’homme était déterminé, aucun retour ne serait possible. Maïmonide (Lois de la techouva, ch. 5) en fait un principe fondamental : chacun peut devenir juste comme Moïse.`,
    c: `Si tu te sens perdu, loin, « pas assez juif » : la tradition te dit que la porte n’est jamais fermée. Ce n’est pas le chemin parcouru qui compte, c’est la direction dans laquelle tu marches aujourd’hui.`,
    p: `Choisis une chose que tu veux changer. Écris-la, puis écris le premier petit pas concret pour cette semaine. La techouva se fait par étapes.`
  },
  loin: `Les quarante jours entre Roch ‘Hodech Eloul et Yom Kippour sont consacrés à la techouva ; on sonne le chofar chaque matin d’Eloul. Mais la techouva est possible à tout moment de l’année.`,
  src: { ref: 'Berakhot 34b', txt: 'Là où se tiennent ceux qui reviennent, même les justes parfaits ne peuvent se tenir.' },
  defi: 'Écris une chose que tu veux changer et le premier petit pas pour cette semaine.',
  q: 'Vers quoi as-tu envie de revenir ?',
  quiz: { q: 'Que signifie littéralement « techouva » ?', o: ['La punition', 'Le retour', 'Le pardon'], r: 1, x: 'Techouva vient de « chouv », revenir.' }
},
{ id: 'libre-arbitre', p: 'pensee', t: 'Libre, vraiment ?', d: 7,
  k: '« Tout est prévu, et la liberté est donnée » : le judaïsme tient ensemble les deux.',
  e: [
    `Rabbi Akiva enseigne : <b>« Tout est prévu, et la liberté est donnée »</b> (Pirké Avot 3:15). D.ieu sait tout, et pourtant l’homme choisit vraiment.`,
    `La Torah le dit sans détour : « J’ai placé devant toi la vie et la mort, la bénédiction et la malédiction. <b>Choisis la vie</b> » (Devarim 30:19). Si nous n’étions pas libres, ce commandement n’aurait pas de sens.`,
    `Selon Maïmonide, le libre arbitre est le pilier de toute la Torah : sans lui, ni récompense, ni responsabilité, ni techouva.`
  ],
  a: {
    r: `Comment concilier connaissance divine et liberté humaine ? Maïmonide reconnaît que la connaissance de D.ieu n’est pas comme la nôtre, et que nous ne pouvons pas la comprendre (Lois de la techouva 5:5). Le paradoxe est assumé, pas nié.`,
    c: `Ton passé, ton éducation, ce que tu n’as pas reçu ne décident pas de tout. Il y a toujours un espace où tu choisis. C’est là que commence ton chemin.`,
    p: `Ce soir, repense à ta journée et identifie un moment où tu as vraiment choisi. Et un moment où tu as réagi sans choisir.`
  },
  loin: `Le Talmud (Berakhot 33b) dit : « Tout est entre les mains du Ciel, sauf la crainte du Ciel. » Notre relation à D.ieu est la seule chose qui nous appartienne entièrement.`,
  src: { ref: 'Devarim (Deutéronome) 30:19', txt: 'J’ai placé devant toi la vie et la mort, la bénédiction et la malédiction : choisis la vie.' },
  defi: 'Ce soir, note un choix que tu as fait librement aujourd’hui.',
  q: 'Qu’est-ce qui te semble « déjà écrit » dans ta vie, et que tu pourrais choisir autrement ?',
  quiz: { q: 'Qui a dit « Tout est prévu, et la liberté est donnée » ?', o: ['Hillel', 'Rabbi Akiva', 'Maïmonide'], r: 1, x: 'Rabbi Akiva, Pirké Avot 3:15.' }
}
];

/* Pratiques : un pas à la fois. f = d (quotidien) | w (hebdomadaire) | o (une fois) · lvl 1-3 */
const PRACTICES = [
  { id: 'mode-ani', t: 'Modé Ani au réveil', cat: 'Prière', f: 'd', lvl: 1, min: '10 s', l: 'mode-ani',
    why: 'Commencer la journée par un merci.',
    how: ['Au réveil, encore au lit, avant de prendre ton téléphone.', 'Dis le texte lentement, en pensant au sens.', 'Une femme dit « Moda ani » au lieu de « Modé ani ».'],
    txt: { he: 'מוֹדֶה אֲנִי לְפָנֶיךָ, מֶלֶךְ חַי וְקַיָּם, שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי בְּחֶמְלָה, רַבָּה אֱמוּנָתֶךָ', heF: 'מוֹדָה אֲנִי לְפָנֶיךָ, מֶלֶךְ חַי וְקַיָּם, שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי בְּחֶמְלָה, רַבָּה אֱמוּנָתֶךָ', ph: 'Modé ani lefanékha, Mélekh ‘haï vekayam, chéhé’hézarta bi nichmati be’hemla, raba émounatékha.', phF: 'Moda ani lefanékha, Mélekh ‘haï vekayam, chéhé’hézarta bi nichmati be’hemla, raba émounatékha.', fr: 'Je Te remercie, Roi vivant et éternel, de m’avoir rendu mon âme avec bienveillance. Grande est Ta fidélité.' } },
  { id: 'chema-soir', t: 'Le Chema au coucher', cat: 'Prière', f: 'd', lvl: 1, min: '30 s', l: 'chema',
    why: 'Finir la journée dans la confiance.',
    how: ['Au lit, avant de dormir.', 'Couvre tes yeux avec ta main droite pour le premier verset.', 'Dis la deuxième phrase à voix basse.'],
    txt: { he: 'שְׁמַע יִשְׂרָאֵל, ה\' אֱלֹהֵינוּ, ה\' אֶחָד. בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד', ph: 'Chéma Israël, Ado-naï Elo-hénou, Ado-naï É’had. Baroukh chem kevod malkhouto leolam vaèd.', fr: 'Écoute, Israël : l’Éternel est notre D.ieu, l’Éternel est Un. Béni soit le nom de la gloire de Son règne pour toujours.' } },
  { id: 'bracha', t: 'Une brakha avant de manger', cat: 'Prière', f: 'd', lvl: 1, min: '10 s', l: 'brakhot',
    why: 'Transformer un repas en moment conscient.',
    how: ['Prends l’aliment en main.', 'Dis la formule, puis la fin qui correspond (pain ou autre).', 'Mange aussitôt après, sans parler entre les deux.'],
    txt: { he: 'בָּרוּךְ אַתָּה ה\' אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמּוֹצִיא לֶחֶם מִן הָאָרֶץ', ph: 'Baroukh ata Ado-naï, Elo-hénou Mélekh haolam, hamotsi le’hem min haarets.', fr: 'Béni sois-Tu, Éternel notre D.ieu, Roi du monde, qui fais sortir le pain de la terre. (Pour la plupart des autres aliments, la fin est : « chéhakol nihya bidvaro », par la parole de qui tout existe.)' } },
  { id: 'etude', t: '10 minutes d’étude', cat: 'Étude', f: 'd', lvl: 1, min: '10 min', l: 'paracha',
    why: 'L’étude est ce qui a gardé le judaïsme vivant.',
    how: ['Fais une leçon LumiJ, ou lis un passage de la paracha.', 'Même horaire chaque jour, si possible.', 'Note une idée dans ton journal.'] },
  { id: 'parole', t: 'Une journée sans médisance', cat: 'Relations', f: 'd', lvl: 2, min: 'toute la journée',
    why: 'Le lachon hara (médisance) est considéré comme l’une des fautes les plus graves : la parole peut détruire.',
    how: ['Ne dis rien de négatif sur quelqu’un d’absent, même si c’est vrai.', 'Si une conversation dérape, change de sujet.', 'Le soir, coche si tu as tenu, sans te juger si ce n’est pas le cas.'] },
  { id: 'lait-viande', t: 'Ne pas mélanger viande et lait', cat: 'Table', f: 'd', lvl: 2, min: 'aux repas', l: 'cacherout',
    why: 'Première étape vers une table casher.',
    how: ['Dans un même repas : soit viande, soit produits laitiers.', 'Attention aux plats préparés (cheeseburger, lasagnes, pizza au jambon…).', 'Étape suivante : attendre entre viande et lait selon ta coutume.'] },
  { id: 'tefilines', t: 'Mettre les téfilines', cat: 'Prière', f: 'd', lvl: 2, min: '5 min', who: 'm', l: 'chema',
    why: 'Une mitsva de la Torah (Devarim 6:8), pour les hommes à partir de 13 ans, chaque jour de semaine.',
    how: ['Si tu n’en as pas, une synagogue ou un centre communautaire peut t’en prêter et te montrer.', 'Le matin en semaine (pas le Chabbat ni les fêtes).', 'Dis au moins le premier verset du Chema en les portant.'],
    txt: { he: 'בָּרוּךְ אַתָּה ה\' אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהָנִיחַ תְּפִלִּין', ph: 'Baroukh ata Ado-naï, Elo-hénou Mélekh haolam, achèr kidechanou bemitsvotav vetsivanou lehania’h téfiline.', fr: 'Béni sois-Tu, Éternel notre D.ieu, Roi du monde, qui nous as sanctifiés par Tes commandements et nous as ordonné de mettre les téfilines.' } },
  { id: 'bougies', t: 'Allumer les bougies de Chabbat', cat: 'Chabbat', f: 'w', lvl: 1, min: '2 min', l: 'chabbat',
    why: 'Faire entrer la lumière de Chabbat dans la maison.',
    how: ['Le vendredi, avant l’heure d’allumage (voir le Calendrier).', 'Allume au moins deux bougies.', 'Usage ashkénaze : allumer, couvrir ses yeux, puis dire la brakha. Usage séfarade : la brakha est souvent dite avant d’allumer. Suis la coutume de ta famille.', 'C’est traditionnellement la femme de la maison qui allume ; si personne d’autre ne le fait, chacun peut allumer.'],
    txt: { he: 'בָּרוּךְ אַתָּה ה\' אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל שַׁבָּת', ph: 'Baroukh ata Ado-naï, Elo-hénou Mélekh haolam, achèr kidechanou bemitsvotav vetsivanou lehadlik nèr chel Chabbat.', fr: 'Béni sois-Tu, Éternel notre D.ieu, Roi du monde, qui nous as sanctifiés par Tes commandements et nous as ordonné d’allumer la lumière de Chabbat.' } },
  { id: 'tsedaka', t: 'Tsedaka avant Chabbat', cat: 'Relations', f: 'w', lvl: 1, min: '1 min', l: 'tsedaka',
    why: 'Donner chaque semaine, même peu, avant d’entrer dans Chabbat.',
    how: ['Une boîte à la maison, une pièce chaque vendredi.', 'Ou un don en ligne à une association.', 'Une fois la boîte pleine, donne-la.'] },
  { id: 'repas', t: 'Un repas de Chabbat', cat: 'Chabbat', f: 'w', lvl: 2, min: '1 h', l: 'chabbat',
    why: 'Le cœur de Chabbat : une table, des proches, du temps.',
    how: ['Le vendredi soir : deux ‘hallot couvertes, du vin ou du jus de raisin.', 'Kiddouch sur le vin, ablution des mains, Hamotsi sur les ‘hallot.', 'Partage une idée de la paracha ; pas de téléphone à table.', 'Pas de famille sur place ? Beaucoup de communautés accueillent pour le repas de Chabbat.'] },
  { id: 'deconnexion', t: 'Chabbat sans écran (par étapes)', cat: 'Chabbat', f: 'w', lvl: 3, min: 'de 1 h à 25 h', l: 'chabbat',
    why: 'Vivre l’arrêt de Chabbat, progressivement.',
    how: ['Semaine 1 : pas d’écran pendant le dîner du vendredi.', 'Puis toute la soirée du vendredi.', 'Puis jusqu’au samedi midi, puis tout Chabbat.', 'Prévois à l’avance (lumières, réveil, plats prêts).'] },
  { id: 'mezouza', t: 'Fixer une mezouza', cat: 'Maison', f: 'o', lvl: 2, min: '15 min',
    why: 'Le Chema sur la porte : la maison devient un lieu juif (Devarim 6:9).',
    how: ['Achète une mezouza écrite par un sofer (vérifiée), pas une copie imprimée.', 'Elle se fixe sur le montant droit de la porte en entrant, au tiers supérieur, inclinée vers l’intérieur (usage ashkénaze) ou droite (usage séfarade).', 'Un rabbin peut venir la poser avec toi.'],
    txt: { he: 'בָּרוּךְ אַתָּה ה\' אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לִקְבֹּעַ מְזוּזָה', ph: 'Baroukh ata Ado-naï, Elo-hénou Mélekh haolam, achèr kidechanou bemitsvotav vetsivanou likboa mezouza.', fr: 'Béni sois-Tu… qui nous as ordonné de fixer la mezouza.' } }
];

/* Lumière du jour */
const LIGHTS = [
  ['Si je ne suis pas pour moi, qui le sera ? Et si je ne suis que pour moi, que suis-je ? Et si pas maintenant, quand ?', 'Hillel, Pirké Avot 1:14'],
  ['Ce qui t’est détestable, ne le fais pas à ton prochain. C’est toute la Torah ; le reste est commentaire. Va et étudie.', 'Hillel, Chabbat 31a'],
  ['Ce n’est pas à toi d’achever l’œuvre, mais tu n’es pas libre de t’y soustraire.', 'Rabbi Tarfon, Pirké Avot 2:16'],
  ['Qui est riche ? Celui qui se réjouit de sa part.', 'Ben Zoma, Pirké Avot 4:1'],
  ['Fais-toi un maître, acquiers-toi un ami, et juge tout homme favorablement.', 'Yehochoua ben Pera’hya, Pirké Avot 1:6'],
  ['Celui qui sauve une vie, c’est comme s’il avait sauvé un monde entier.', 'Michna Sanhédrin 4:5'],
  ['Le monde entier est un pont très étroit, et l’essentiel est de ne pas avoir peur.', 'Rabbi Nahman de Breslev'],
  ['C’est une grande mitsva d’être toujours dans la joie.', 'Rabbi Nahman de Breslev, Likouté Moharan II, 24'],
  ['Ne dis pas : quand j’aurai le temps, j’étudierai. Peut-être n’en auras-tu pas le temps.', 'Hillel, Pirké Avot 2:4'],
  ['Reçois tout homme avec un visage avenant.', 'Chamaï, Pirké Avot 1:15'],
  ['Le jour est court, la tâche est grande, et le Maître de maison presse.', 'Rabbi Tarfon, Pirké Avot 2:15'],
  ['Choisis la vie.', 'Devarim 30:19'],
  ['Nous ferons et nous comprendrons.', 'Chemot 24:7'],
  ['Aime ton prochain comme toi-même.', 'Vayikra 19:18'],
  ['Là où se tiennent ceux qui reviennent, même les justes parfaits ne peuvent se tenir.', 'Berakhot 34b'],
  ['Retourne-la et retourne-la encore, car tout est en elle.', 'Ben Bag Bag, Pirké Avot 5:22'],
  ['Qui est fort ? Celui qui maîtrise ses penchants.', 'Ben Zoma, Pirké Avot 4:1'],
  ['La lumière d’une seule bougie suffit à repousser beaucoup d’obscurité.', 'Enseignement hassidique'],
  ['L’Éternel est proche de tous ceux qui l’invoquent en vérité.', 'Tehilim 145:18'],
  ['Le monde repose sur trois choses : la Torah, le service et les actes de bonté.', 'Chimon le Juste, Pirké Avot 1:2']
];

/* Lexique */
const LEXIQUE = [
  ['Alya', 'Monter. Désigne l’appel à la Torah à la synagogue, et l’installation en Israël.'],
  ['Amida', 'La prière centrale, dite debout, trois fois par jour.'],
  ['Brakha', 'Bénédiction. Commence par « Baroukh ata Ado-naï ».'],
  ['Brit mila', 'Circoncision, au 8ᵉ jour, signe de l’alliance d’Abraham.'],
  ['Cacherout', 'Ensemble des lois alimentaires. Casher = « apte ».'],
  ['Chabbat', 'Le septième jour, du vendredi soir au samedi soir.'],
  ['Chema', '« Écoute, Israël » : la déclaration de foi, dite matin et soir.'],
  ['Choulhan Aroukh', 'Code de loi de Rabbi Yossef Karo (XVIᵉ s.), référence de la halakha.'],
  ['Diaspora', 'Les communautés juives hors de la terre d’Israël (galout : l’exil).'],
  ['Guemara', 'Discussions des sages sur la Michna ; avec elle, elle forme le Talmud.'],
  ['‘Hallot', 'Pains tressés du Chabbat. On en pose deux sur la table.'],
  ['Halakha', 'La loi juive. Littéralement « la marche ».'],
  ['Havdala', 'Cérémonie de fin de Chabbat : vin, épices, bougie tressée.'],
  ['‘Hessed', 'Bonté, générosité active.'],
  ['Kaddich', 'Prière de sanctification du Nom, dite notamment par les endeuillés.'],
  ['Kiddouch', 'Sanctification du Chabbat ou de la fête sur une coupe de vin.'],
  ['Kippa', 'Calotte portée par les hommes en signe de respect envers D.ieu.'],
  ['Mezouza', 'Rouleau portant le Chema, fixé au montant des portes.'],
  ['Michna', 'Première mise par écrit de la Torah orale (vers 200).'],
  ['Mikvé', 'Bain rituel d’eau naturelle.'],
  ['Minhag', 'Coutume. Varie selon les communautés.'],
  ['Minyan', 'Quorum de dix hommes adultes pour la prière publique.'],
  ['Mitsva', 'Commandement. Par extension : une bonne action.'],
  ['Paracha', 'Section hebdomadaire de la Torah (54 au total).'],
  ['Rav', 'Rabbin, maître. Celui à qui l’on pose ses questions de halakha.'],
  ['Siddour', 'Livre de prières quotidiennes.'],
  ['Synagogue', 'Lieu de prière et d’étude (beit knesset : maison de rassemblement).'],
  ['Talit', 'Châle de prière à franges (tsitsit).'],
  ['Talmud', 'Michna + Guemara : le grand corpus de la Torah orale.'],
  ['Tanakh', 'La Bible hébraïque : Torah, Neviim (Prophètes), Ketouvim (Écrits).'],
  ['Téfilines', 'Boîtiers de cuir contenant le Chema, portés sur le bras et la tête en semaine.'],
  ['Techouva', 'Retour : revenir vers soi et vers D.ieu.'],
  ['Tsedaka', 'Justice ; le don aux plus démunis.'],
  ['Tsitsit', 'Franges aux coins d’un vêtement, rappel des mitsvot.']
];

/* Fêtes à venir (dates civiles du premier jour ; la fête commence la veille au soir). Année 5787 et début 5788. */
const FETES = [
  { n: 'Tou Bichvat', d: '2027-01-23', s: 'Le nouvel an des arbres. On mange des fruits de la terre d’Israël.', l: 'calendrier' },
  { n: 'Pourim', d: '2027-03-23', s: 'La délivrance du livre d’Esther : lecture de la Méguila, dons, repas, joie.', l: 'fetes' },
  { n: 'Pessa’h', d: '2027-04-22', s: 'La sortie d’Égypte. Le Séder a lieu le soir du 21 avril.', l: 'fetes' },
  { n: 'Chavouot', d: '2027-06-11', s: 'Le don de la Torah au Sinaï. On veille souvent toute la nuit pour étudier.', l: 'fetes' },
  { n: 'Ticha Beav', d: '2027-08-12', s: 'Jeûne en mémoire de la destruction des deux Temples.', l: 'exils' },
  { n: 'Roch Hachana 5788', d: '2027-10-02', s: 'Le Nouvel An : le chofar, la pomme dans le miel.', l: 'fetes' },
  { n: 'Yom Kippour', d: '2027-10-11', s: 'Le jour du pardon : jeûne de 25 heures et techouva.', l: 'techouva' },
  { n: 'Soukkot', d: '2027-10-16', s: 'Sept jours sous la soukka, la cabane de la confiance.', l: 'fetes' },
  { n: '‘Hanouka', d: '2027-12-25', s: 'Huit jours de lumière. Première bougie le soir du 24 décembre.', l: 'fetes' }
];

const VILLES = [
  { id: 'paris', n: 'Paris', lat: 48.8566, lon: 2.3522, tz: 'Europe/Paris' },
  { id: 'lyon', n: 'Lyon', lat: 45.764, lon: 4.8357, tz: 'Europe/Paris' },
  { id: 'marseille', n: 'Marseille', lat: 43.2965, lon: 5.3698, tz: 'Europe/Paris' },
  { id: 'nice', n: 'Nice', lat: 43.7102, lon: 7.262, tz: 'Europe/Paris' },
  { id: 'toulouse', n: 'Toulouse', lat: 43.6047, lon: 1.4442, tz: 'Europe/Paris' },
  { id: 'strasbourg', n: 'Strasbourg', lat: 48.5734, lon: 7.7521, tz: 'Europe/Paris' },
  { id: 'bordeaux', n: 'Bordeaux', lat: 44.8378, lon: -0.5792, tz: 'Europe/Paris' },
  { id: 'bruxelles', n: 'Bruxelles', lat: 50.8503, lon: 4.3517, tz: 'Europe/Brussels' },
  { id: 'geneve', n: 'Genève', lat: 46.2044, lon: 6.1432, tz: 'Europe/Zurich' },
  { id: 'montreal', n: 'Montréal', lat: 45.5017, lon: -73.5673, tz: 'America/Toronto' },
  { id: 'casablanca', n: 'Casablanca', lat: 33.5731, lon: -7.5898, tz: 'Africa/Casablanca' },
  { id: 'jerusalem', n: 'Jérusalem', lat: 31.7683, lon: 35.2137, tz: 'Asia/Jerusalem', before: 40 },
  { id: 'telaviv', n: 'Tel-Aviv', lat: 32.0853, lon: 34.7818, tz: 'Asia/Jerusalem', before: 20 }
];


/* Questions fréquentes : utilisées partout, et à la place du guide IA quand il n'est pas disponible. */
const FAQ = [
  { q: 'Par où commencer, concrètement ?', l: 'mitsvot',
    a: [`Commence petit, et commence maintenant. Trois choses suffisent pour la première semaine : <b>une leçon par jour</b> (ton chemin te l’indique sur l’accueil), <b>un seul geste</b> choisi dans l’onglet Pratique (le Modé Ani au réveil est le plus simple), et <b>un moment de Chabbat</b> le vendredi soir, même juste deux bougies et un repas sans écran.`,
        `Quand ce geste est devenu naturel, ajoutes-en un autre. Le judaïsme ne demande pas de tout faire d’un coup : Ben Azzaï enseigne qu’« une mitsva en entraîne une autre » (Pirké Avot 4:2).`] },
  { q: 'J’ai l’impression de ne pas être « assez juif ». Que faire ?', l: 'techouva',
    a: [`Cette impression est très répandue, et elle ne dit rien de ta valeur. Selon la halakha, ton identité ne dépend pas de ton niveau de pratique : « Israël, même s’il a fauté, reste Israël » (Sanhédrin 44a).`,
        `La tradition accorde même une place particulière à ceux qui reviennent de loin : « Là où se tiennent ceux qui reviennent, même les justes parfaits ne peuvent se tenir » (Berakhot 34b). Ce qui compte n’est pas d’où tu pars, mais la direction dans laquelle tu marches. Un pas aujourd’hui vaut mieux qu’un grand projet pour plus tard.`] },
  { q: 'Je ne suis pas sûr de croire en D.ieu. Ai-je ma place ?', l: 'naasse',
    a: [`Oui. Le doute fait partie de l’histoire juive : Abraham discute avec D.ieu, Jacob lutte avec l’ange, les Psaumes sont pleins de questions. Le nom même d’« Israël » signifie « celui qui lutte avec D.ieu ».`,
        `Le judaïsme fait aussi confiance à l’expérience : « nous ferons et nous comprendrons » (Chemot 24:7). Un midrach fait dire à D.ieu : « S’ils m’avaient abandonné mais avaient gardé ma Torah, la lumière qui est en elle les aurait ramenés » (Eikha Rabba, introduction 2). Étudie, essaie, et laisse les questions mûrir.`] },
  { q: 'Comment savoir si je suis juif ?', l: 'qui-est-juif',
    a: [`Selon la halakha, est juif celui qui est né d’une <b>mère juive</b> (et dont la mère est elle-même née d’une mère juive, et ainsi de suite), ou celui qui s’est <b>converti</b> devant un tribunal rabbinique.`,
        `Si l’histoire familiale est floue, des documents peuvent aider : ketouba (contrat de mariage religieux) des parents ou grands-parents, actes de mariage ou d’inhumation dans un cadre juif, témoignages. Le consistoire ou le rabbin de ta ville peut t’accompagner dans ces recherches. C’est une démarche fréquente : tu n’es pas seul dans ce cas.`] },
  { q: 'Mon père est juif, mais pas ma mère. Où j’en suis ?', l: 'qui-est-juif',
    a: [`Selon la halakha, la judéité se transmet par la mère : tu n’es donc pas considéré comme juif au sens de la loi juive. Mais ton lien avec ce peuple, son histoire et sa Torah est réel, et tes questions sont légitimes.`,
        `Si tu souhaites devenir pleinement juif, la conversion (guiour) est possible. C’est un chemin sérieux, avec de l’étude et un engagement dans les mitsvot, qui se fait avec un rabbin. Le meilleur premier pas : en parler franchement avec un rav, sans pression, pour comprendre ce que cela implique.`] },
  { q: 'Quelle différence entre Torah, Tanakh et Talmud ?', l: 'torah-ecrite-orale',
    a: [`La <b>Torah</b>, au sens strict, ce sont les cinq livres de Moïse. Le <b>Tanakh</b> est la Bible hébraïque complète : Torah + Neviim (Prophètes) + Ketouvim (Écrits), soit 24 livres.`,
        `Le <b>Talmud</b> est la mise par écrit de la Torah orale : la Michna (vers l’an 200) et la Guemara, les discussions des sages sur la Michna (clôturée vers 500). C’est grâce à lui qu’on sait comment appliquer la Torah écrite.`] },
  { q: 'Faut-il savoir l’hébreu ?', l: 'pourquoi-prier',
    a: [`Non, pas pour commencer. La Michna (Sota 7:1) précise que le Chema, la Amida et le Birkat Hamazone peuvent être dits dans n’importe quelle langue que l’on comprend. Mieux vaut prier en français avec le cœur qu’en hébreu sans comprendre.`,
        `Mais l’hébreu ouvre une porte : chaque mot de la Torah porte des racines et des échos que la traduction perd. Apprendre à lire l’alphabet prend quelques semaines. Les textes de l’onglet Pratique sont donnés en hébreu, en phonétique et en français pour t’y habituer.`] },
  { q: 'Comment faire Chabbat seul ?', l: 'chabbat',
    a: [`Chabbat se vit aussi seul, et il se construit par étapes. Le vendredi avant l’heure d’allumage (voir le Calendrier), allume deux bougies. Fais le Kiddouch sur un verre de vin ou de jus de raisin, puis la brakha Hamotsi sur deux petits pains ou ‘hallot.`,
        `Ensuite, offre-toi ce que la semaine ne permet pas : un vrai repas, un livre, une promenade, la paracha, du sommeil. Éteins ton téléphone, même une heure. Et n’hésite pas à te faire inviter : beaucoup de communautés et de familles accueillent volontiers pour le repas du vendredi soir.`] },
  { q: 'Pourquoi les juifs ne mangent-ils pas de porc ?', l: 'cacherout',
    a: [`La Torah n’autorise que les mammifères qui ruminent et ont le sabot fendu (Vayikra 11:3-7 ; Devarim 14:6-8). Le porc a le sabot fendu mais ne rumine pas : il n’est donc pas casher.`,
        `Maïmonide y voyait aussi des raisons de santé (Guide des égarés III, 48), mais la tradition insiste : c’est avant tout un <b>‘hok</b>, une loi dont la raison n’est pas donnée. La respecter, c’est faire de son assiette un engagement. Pour beaucoup, c’est la toute première étape de la cacherout.`] },
  { q: 'Pourquoi écrire « D.ieu » ?', l: 'chema',
    a: [`La Torah demande de ne pas effacer le Nom divin (d’après Devarim 12:3-4). Au sens strict, cela concerne les noms hébreux de D.ieu écrits sur un support durable. Par respect, beaucoup de juifs francophones écrivent aussi « D.ieu » ou « D’ » en français, pour qu’un papier jeté ne porte pas le Nom en entier.`,
        `Pour la même raison, en dehors de la prière, on dit « Hachem » (« le Nom ») plutôt que de prononcer le Nom divin, et l’on écrit ה׳ dans les textes d’étude.`] },
  { q: 'Comment trouver un rav ou une communauté ?', l: 'mitsvot',
    a: [`Commence près de chez toi : une synagogue de quartier, le consistoire de ta région, un centre communautaire ou un Beth ‘Habad. Va à un office du vendredi soir ou à un cours : c’est la façon la plus simple de rencontrer des gens.`,
        `Prends le temps de trouver un rav avec qui tu te sens à l’aise, qui t’écoute et qui ne te juge pas. Tu peux en rencontrer plusieurs. Pour les questions de halakha qui te concernent personnellement, c’est lui (et pas un site ni une IA) qui pourra te répondre en tenant compte de ta situation.`] },
  { q: 'Est-ce que je dois tout faire d’un coup ?', l: 'naasse',
    a: [`Non. Personne ne passe de zéro à tout en une semaine, et ceux qui essaient s’épuisent souvent. Le judaïsme est un chemin : la halakha, littéralement, c’est « la marche ».`,
        `Choisis deux ou trois engagements, tiens-les, puis avance. Rabbi Tarfon enseigne : « Ce n’est pas à toi d’achever l’œuvre, mais tu n’es pas libre de t’y soustraire » (Pirké Avot 2:16). Tu n’as pas à tout faire ; tu as juste à faire ta part, aujourd’hui.`] }
];

return { PARCOURS, LESSONS, PRACTICES, LIGHTS, LEXIQUE, FETES, VILLES, FAQ };
})();
