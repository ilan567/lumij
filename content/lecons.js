export const LECONS = [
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
  defi: 'Dis le premier verset du Chema ce soir avant de dormir. Tu trouveras le texte dans l’espace Vivre.',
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
    `<b>Rachi</b> (Rabbi Chlomo Itshaki, 1040-1105) vivait à Troyes, en Champagne, où il aurait aussi été vigneron. Il a commenté presque toute la Bible et tout le Talmud. Depuis neuf siècles, on étudie la Torah « avec Rachi ».`,
    `Son but : expliquer le <b>sens simple</b> du texte (<i>pchat</i>), mot à mot, et lever les difficultés. Quand il ne comprend pas, il l’écrit. Il traduit parfois des mots hébreux en ancien français : ce sont aujourd’hui des sources précieuses pour les linguistes.`,
    `Autour de lui, d’autres voix : le <b>Ramban</b> (Nahmanide, Gérone, XIIIᵉ s.) plus philosophique et mystique, <b>Ibn Ezra</b> (XIIᵉ s.) grammairien rigoureux, le <b>Sforno</b> (Italie, XVIᵉ s.) attentif à la morale.`
  ],
  a: {
    r: `La tradition distingue quatre niveaux de lecture, réunis sous le mot PaRDeS : <b>Pchat</b> (le sens simple), <b>Remez</b> (l’allusion), <b>Drach</b> (l’interprétation, souvent morale) et <b>Sod</b> (le secret, la dimension mystique). Un verset peut porter les quatre en même temps.`,
    c: `Il y a quelque chose d’émouvant à savoir que l’explication de la Torah la plus étudiée au monde a été écrite en Champagne, au milieu des vignes. Ton héritage a aussi des racines ici.`,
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
    p: `Pour commencer : allume deux bougies le vendredi avant le coucher du soleil, fais un repas avec deux pains (‘hallot) et du vin ou du jus de raisin, et éteins ton téléphone pendant le dîner. Le calendrier te donne l’heure d’allumage.`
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
    p: `Note dans ton agenda le prochain Roch ‘Hodech et la prochaine fête (voir le calendrier). Le jour venu, prends une minute pour choisir une résolution pour le mois.`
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
    r: `Les fêtes de la Torah (Vayikra 23) suivent un double rythme : agricole (moissons, récoltes) et historique (sortie d’Égypte, Sinaï, désert). ‘Hanouka et Pourim sont d’institution rabbinique, plus tardives. Les jours de fête de la Torah, les travaux sont interdits comme le Chabbat, à l’exception de ce qui sert à préparer le repas du jour ; Yom Kippour, lui, suit les règles du Chabbat.`,
    c: `L’année juive te fait passer par toutes les émotions : la gravité de Kippour, la joie de Soukkot, l’espoir de ‘Hanouka, la liberté de Pessa’h. C’est une pédagogie : on apprend en vivant, pas seulement en lisant.`,
    p: `Choisis une seule fête cette année et vis-la pleinement : un Séder de Pessa’h, l’allumage de ‘Hanouka, la lecture de la Méguila à Pourim. Les dates sont dans le calendrier.`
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
    p: `Choisis un repas par jour et dis la brakha avant. Le texte et la phonétique sont dans l’espace Vivre. Dans la prière, on prononce le nom divin « Ado-naï » ; en dehors, en lisant ou en apprenant, on dit « Hachem » (« le Nom »).`
  },
  loin: `Il existe six bénédictions principales sur la nourriture : hamotsi (pain), mezonot (céréales), hagafen (vin), haets (fruits des arbres), haadama (fruits de la terre), chéhakol (le reste). Après le pain, on récite le Birkat Hamazone, une bénédiction que la Torah elle-même demande (Devarim 8:10).`,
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
    p: `Colle le texte du Modé Ani près de ton lit ou mets-le en fond d’écran. Ajoute la pratique dans l’espace Vivre pour la cocher chaque jour.`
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
    p: `Tu n’as pas à tout faire. Choisis une mitsva, fais-la bien, régulièrement, puis ajoutes-en une autre. C’est le principe de l’espace Vivre.`
  },
  loin: `Maïmonide a établi la liste des 613 mitsvot dans son Sefer Hamitsvot. Ben Azzaï enseigne : « Une mitsva en entraîne une autre, et une faute en entraîne une autre ; la récompense d’une mitsva, c’est la mitsva » (Pirké Avot 4:2).`,
  src: { ref: 'Pirké Avot 4:2', txt: 'Cours vers une mitsva, même légère : une mitsva en entraîne une autre.' },
  defi: 'Choisis une seule mitsva dans l’espace Vivre et adopte-la cette semaine.',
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
},
/* ───────── LEÇONS AJOUTÉES EN V2 ───────── */
{ id: 'image', p: 'fond', t: 'Créé à l’image de D.ieu', d: 6,
  k: 'Avant d’être juif, croyant ou pratiquant, chaque être humain porte une dignité que rien n’efface.',
  e: [
    `Dès son premier chapitre, la Torah affirme : « D.ieu créa l’homme à Son image » (Béréchit 1:27). Le verset ne parle pas encore d’Israël. Il parle de <b>tout être humain</b>, homme et femme.`,
    `La Michna (Sanhédrin 4:5) demande pourquoi l’humanité commence par une seule personne. Entre autres réponses : pour que nul ne dise à son prochain « mon père est plus grand que le tien », et pour enseigner que celui qui sauve une vie est considéré comme s’il avait sauvé un monde entier.`,
    `Elle ajoute une image magnifique. Un homme frappe cent pièces avec un même moule, et toutes se ressemblent ; D.ieu forme chaque humain avec le moule du premier homme, et <b>aucun ne ressemble à un autre</b>.`
  ],
  a: {
    r: `D.ieu n’ayant pas de corps, l’« image » ne peut pas être physique. Pour Maïmonide, elle désigne l’intelligence, la capacité de connaître (Guide des égarés I, 1). D’autres commentateurs insistent sur la liberté de choisir. Dans les deux cas, l’image est une capacité, donc une responsabilité.`,
    c: `La Michna conclut : « C’est pourquoi chacun doit dire : le monde a été créé pour moi. » Ce n’est pas de l’orgueil. C’est la certitude que ta présence n’est pas un hasard, même les jours où tu en doutes.`,
    p: `Aujourd’hui, choisis une personne que tu croises sans la voir : un gardien, une caissière, un voisin. Regarde-la, salue-la, demande-lui comment elle va.`
  },
  loin: `Rabbi Akiva enseigne : « L’homme est aimé, car il a été créé à l’image ; un amour plus grand encore, c’est qu’il lui a été donné de le savoir » (Pirké Avot 3:14). Le Talmud dit aussi que le respect dû aux êtres humains est si grand qu’il peut repousser certains interdits (Berakhot 19b).`,
  src: { ref: 'Michna Sanhédrin 4:5', txt: 'C’est pourquoi chacun doit dire : le monde a été créé pour moi.' },
  defi: 'Salue par son prénom une personne que tu vois souvent sans jamais lui parler. Si tu ne le connais pas, demande-le.',
  q: 'Qu’est-ce que tu apportes au monde, et que personne d’autre ne peut apporter à ta place ?',
  quiz: { q: 'Selon Maïmonide, que désigne « l’image de D.ieu » en l’homme ?', o: ['Son apparence', 'Son intelligence', 'Sa force'], r: 1, x: 'D.ieu n’a pas de corps : l’image désigne la capacité de connaître (Guide des égarés I, 1).' }
},
{ id: 'havrouta', p: 'torah', t: 'Étudier à deux', d: 6,
  k: 'Dans le judaïsme, on étudie rarement seul : la vérité se cherche à voix haute, face à quelqu’un.',
  e: [
    `Entre dans une maison d’étude : ce n’est pas une bibliothèque silencieuse. Les gens sont deux par deux, ils lisent, s’interrompent, se contredisent. Ce partenaire d’étude s’appelle une <b>‘havrouta</b>, de la racine « ‘haver », ami.`,
    `Le Talmud compare deux élèves qui étudient ensemble à deux lames : « le fer aiguise le fer » (Taanit 7a, d’après Michlé 27:17). L’autre n’est pas là pour confirmer, mais pour <b>aiguiser</b>.`,
    `Les écoles de Hillel et de Chamaï se sont opposées pendant des années. Une voix céleste a fini par déclarer : « Celles-ci et celles-là sont paroles du D.ieu vivant », même si la loi suit Hillel (Erouvin 13b). Pourquoi Hillel ? Parce que ses élèves étaient bienveillants, et citaient l’avis de leurs adversaires avant le leur.`
  ],
  a: {
    r: `Le désaccord argumenté, la <i>ma’hloket</i>, est une méthode. Exposer une idée à quelqu’un oblige à la formuler, et une objection révèle ce qu’on n’avait pas vu. Le Talmud conserve les avis minoritaires : ils peuvent éclairer une autre époque (Michna Edouyot 1:5).`,
    c: `Quand Rech Lakich mourut, on donna à son ami Rabbi Yo’hanan un autre partenaire, qui l’approuvait en tout. Il en fut désespéré : « Rech Lakich m’opposait vingt-quatre objections, et ainsi l’étude grandissait » (Baba Metsia 84a). Un ami, c’est aussi celui qui ose te contredire.`,
    p: `Propose à un proche un rendez-vous de vingt minutes par semaine, en vrai ou au téléphone. Lisez une leçon LumiJ ou une maxime des Pirké Avot, chacun lit une phrase à voix haute, puis pose une question. Une seule règle : pas de réponse sans question.`
  },
  loin: `L’étude d’une page de Talmud par jour, le <i>Daf Yomi</i>, a été lancée en 1923 par Rabbi Meïr Shapiro. Le cycle complet dure environ sept ans et demi, et des milliers de personnes étudient la même page le même jour.`,
  src: { ref: 'Pirké Avot 1:6', txt: 'Fais-toi un maître, acquiers-toi un ami, et juge tout homme favorablement.' },
  defi: 'Envoie une question de cette leçon à un ami, et demande-lui ce qu’il en pense.',
  q: 'Qui, dans ta vie, te fait réfléchir en te contredisant ?',
  quiz: { q: 'Pourquoi la loi suit-elle le plus souvent l’école de Hillel, selon le Talmud ?', o: ['Elle était plus nombreuse', 'Elle était plus ancienne', 'Elle citait d’abord l’avis de l’autre'], r: 2, x: 'Ses élèves étaient bienveillants et enseignaient l’avis de Chamaï avant le leur (Erouvin 13b).' }
},
{ id: 'vendredi-soir', p: 'temps', t: 'Le vendredi soir, pas à pas', d: 8,
  k: 'Tu es invité à une table de Chabbat, ou tu en prépares une : voici ce qui se passe, et pourquoi.',
  e: [
    `<b>Avant le coucher du soleil</b>, on allume les bougies. À la synagogue, on accueille le Chabbat en chantant <i>Lekha Dodi</i>, « Viens, mon bien-aimé », comme on irait au-devant d’une fiancée.`,
    `<b>De retour à la maison</b>, on chante <i>Chalom Aleikhem</i>, « paix sur vous ». Le Talmud raconte que deux anges accompagnent chacun jusque chez lui le vendredi soir (Chabbat 119b). Beaucoup chantent ensuite <i>Échet ‘Hayil</i>, l’éloge de la femme vaillante (Michlé 31), et les parents bénissent leurs enfants.`,
    `<b>Puis vient le Kiddouch</b>, sur une coupe de vin ou de jus de raisin : on proclame la sainteté du jour. On se lave les mains, on garde le silence un instant, et l’on dit <i>Hamotsi</i> sur deux ‘hallot. Le repas peut commencer, avec des chants, une idée sur la paracha et du temps. Il s’achève par le <i>Birkat Hamazone</i>.`
  ],
  a: {
    r: `Le Kiddouch répond au verset « Souviens-toi du jour du Chabbat pour le sanctifier » (Chemot 20:8), que le Talmud comprend ainsi : rappelle-le sur le vin, à son entrée (Pessa’him 106a). Les deux ‘hallot évoquent la double portion de manne du vendredi (Chemot 16:22).`,
    c: `Pour beaucoup, le Chabbat a une odeur et un bruit avant d’avoir un sens : une soupe, une nappe blanche, une voix qui chante faux. Si tu ne portes pas ces souvenirs, tu peux les commencer. Quelqu’un, un jour, se rappellera les tiens.`,
    p: `Invité pour la première fois ? Arrive avant l’heure d’allumage. Apporte des fleurs avant Chabbat, ou une bouteille casher en demandant conseil à ton hôte. N’utilise pas ton téléphone à table. Entre l’ablution des mains et le pain, on ne parle pas : attends, tout simplement. Et pose des questions, on adore y répondre.`
  },
  loin: `L’ordre et les textes varient. Certaines familles séfarades disent le Kiddouch debout, d’autres assises ; certaines trempent le pain dans le sel trois fois ; les mélodies changent d’une ville à l’autre. Observe, et suis la coutume de la maison où tu es.`,
  src: { ref: 'Yéchaya (Isaïe) 58:13', txt: 'Tu appelleras le Chabbat un délice.' },
  defi: 'Fais-toi inviter à un repas de Chabbat, ou invite une personne ce vendredi. Un repas simple suffit.',
  q: 'À quoi ressemblerait ta table de Chabbat idéale ? Qui serait assis autour ?',
  quiz: { q: 'Pourquoi pose-t-on deux ‘hallot sur la table ?', o: ['Une pour chaque bougie', 'En souvenir de la double portion de manne', 'Une pour les invités'], r: 1, x: 'Dans le désert, la manne tombait en double le vendredi (Chemot 16:22).' }
},
{ id: 'synagogue', p: 'priere', t: 'Entrer dans une synagogue', d: 7,
  k: 'La première fois intimide presque tout le monde. Quelques repères suffisent pour se sentir à sa place.',
  e: [
    `En hébreu, la synagogue s’appelle <b>beit knesset</b>, « maison de rassemblement ». Ce n’est donc pas d’abord un lieu où l’on sait prier, mais un lieu où l’on se retrouve.`,
    `Au fond, une armoire orientée vers Jérusalem contient les rouleaux de la Torah : c’est l’<b>arche</b> (<i>aron hakodech</i> ou <i>heikhal</i>). Une petite lampe reste allumée devant elle. Au centre ou à l’avant, une estrade, la <b>bima</b> ou <i>téva</i>, sert à la lecture. Dans les synagogues orthodoxes, hommes et femmes prient dans des espaces séparés.`,
    `L’office se suit dans un <b>siddour</b>, le livre de prières ; il en existe avec traduction et phonétique. Certains passages demandent un <b>minyan</b>, dix adultes (dix hommes dans l’usage orthodoxe). On se lève, on s’assoit, on répond « amen » : fais comme tes voisins, sans t’inquiéter du retard.`
  ],
  a: {
    r: `Le prophète Ézéchiel parle d’un « petit sanctuaire » en exil (11:16), et le Talmud y reconnaît les synagogues (Meguila 29a). Après la destruction du Temple, elles ont permis à la prière de se vivre partout où dix personnes se rassemblent.`,
    c: `Tu n’as pas besoin de comprendre pour être touché. Beaucoup se souviennent d’une mélodie, d’un inconnu qui leur a ouvert un livre à la bonne page. Personne ne naît en sachant suivre l’office. Celui qui t’aidera a eu, lui aussi, une première fois.`,
    p: `Choisis un vendredi soir : l’office est court et chanté. Écris ou appelle avant de venir, surtout en France, où un accueil de sécurité est habituel, et prends une pièce d’identité. Tenue sobre, kippa pour les hommes (on t’en prêtera une), téléphone éteint. Dis simplement : « C’est ma première fois. »`
  },
  loin: `L’office du Chabbat matin est plus long (souvent deux à trois heures) et comprend la lecture de la paracha. Arriver en cours de route est courant. Si l’on te propose une montée à la Torah et que tu ne connais pas les bénédictions, elles sont écrites sur un carton, et tu peux aussi décliner.`,
  src: { ref: 'Béréchit (Genèse) 28:17', txt: 'Ce lieu n’est autre que la maison de D.ieu, et ceci est la porte du ciel.' },
  defi: 'Repère la synagogue la plus proche de chez toi et note l’heure de l’office du vendredi soir.',
  q: 'Qu’est-ce qui te retient, ou te retiendrait, de pousser la porte d’une synagogue ?',
  quiz: { q: 'Que signifie « beit knesset », le nom hébreu de la synagogue ?', o: ['Maison de prière', 'Maison de rassemblement', 'Maison du livre'], r: 1, x: '« Beit » : maison ; « knesset » : rassemblement.' }
},
{ id: 'parole', p: 'vivre', t: 'Le pouvoir de la parole', d: 7,
  k: 'Le monde a été créé par la parole ; la nôtre continue de le construire, ou de l’abîmer.',
  e: [
    `La Torah ordonne : « Tu ne colporteras pas » (Vayikra 19:16). La tradition appelle <b>lachon hara</b>, « langue mauvaise », le fait de dire du mal de quelqu’un, <b>même si c’est vrai</b>. Quand c’est faux, c’est de la calomnie, plus grave encore.`,
    `Le Talmud dit que la médisance atteint trois personnes : celui qui la dit, celui qui l’écoute, et celui dont on parle (Arakhin 15b). Écouter n’est donc pas neutre.`,
    `Ce n’est pas une loi du silence. Quand il s’agit de <b>protéger quelqu’un</b> d’un danger ou d’un dommage réel, parler peut être permis, et même obligatoire : le même verset continue par « ne reste pas inerte devant le sang de ton prochain ».`
  ],
  a: {
    r: `Rabbi Israël Meïr Kagan, connu sous le nom de son livre, le ‘Hafets ‘Haïm (1873), a organisé ces lois en code précis. Pour parler d’autrui dans un but utile, il pose des conditions : avoir vérifié, ne pas exagérer, viser uniquement ce but, et n’avoir pas d’autre moyen.`,
    c: `Tu te souviens sûrement d’une phrase, dite il y a des années, qui te fait encore mal. Et d’une autre qui t’a relevé. Ceux qui les ont prononcées les ont peut-être oubliées. Voilà le poids d’une parole.`,
    p: `Avant de parler d’un absent, pose-toi trois questions : est-ce vrai ? est-ce utile ? le dirais-je devant lui ? Si une conversation dérape, inutile de faire la morale : change de sujet, ou ajoute quelque chose de bon sur la personne.`
  },
  loin: `Un récit très populaire compare la médisance à un oreiller de plumes ouvert au vent : on peut regretter, on ne peut plus les ramasser. Les réseaux sociaux ont donné à l’image une force nouvelle : partager, c’est aussi colporter.`,
  src: { ref: 'Tehilim (Psaumes) 34:13-14', txt: 'Quel est l’homme qui désire la vie ? Garde ta langue du mal.' },
  defi: 'Pendant deux heures aujourd’hui, ne parle d’aucune personne absente, sauf pour en dire du bien.',
  q: 'Quelle parole reçue t’a fait grandir ? L’as-tu déjà dit à la personne ?',
  quiz: { q: 'Dire du mal de quelqu’un quand c’est vrai…', o: ['est permis, puisque c’est vrai', 'reste du lachon hara', 'est permis entre amis'], r: 1, x: 'Le lachon hara concerne justement ce qui est vrai ; le faux relève de la calomnie. L’exception : protéger quelqu’un.' }
},
{ id: 'femmes', p: 'histoire', t: 'Celles qui ont tout changé', d: 8,
  k: 'À presque chaque tournant de l’histoire juive, une femme voit avant les autres ce qu’il faut faire.',
  e: [
    `<b>Sarah, Rebecca, Rachel et Léa</b>, les matriarches, orientent le destin de la famille : quand Abraham hésite, D.ieu lui dit « Écoute la voix de Sarah » (Béréchit 21:12). En Égypte, <b>Yokhéved</b> et <b>Myriam</b> sauvent Moïse avec l’aide de la fille de Pharaon.`,
    `<b>Déborah</b>, prophétesse et juge, rend la justice sous un palmier et mène le peuple à la victoire (Juges 4-5). <b>‘Hanna</b>, qui prie en silence pour avoir un enfant, devient le modèle de la prière juive (I Samuel 1).`,
    `<b>Ruth</b>, venue de Moab, rejoint le peuple par fidélité à sa belle-mère et devient l’arrière-grand-mère du roi David. <b>Esther</b> risque sa vie devant le roi de Perse pour sauver les siens.`
  ],
  a: {
    r: `Le Talmud apprend plusieurs lois de la prière en observant ‘Hanna : bouger les lèvres, ne pas élever la voix, mettre son cœur dans ses mots (Berakhot 31a). Une femme que le prêtre Éli prit pour une femme ivre est devenue la référence de la Amida.`,
    c: `Esther hésite. Mordekhaï lui dit : « Qui sait si ce n’est pas pour un moment comme celui-ci que tu es devenue reine ? » (Esther 4:14). Peut-être que ta place, avec ses contraintes et ses chances, est faite pour une chose que toi seul peux faire.`,
    p: `Lis le livre de Ruth : quatre chapitres, une vingtaine de minutes. Puis demande dans ta famille le prénom hébreu ou l’histoire d’une arrière-grand-mère, et note-le avant qu’il ne se perde.`
  },
  loin: `« C’est par le mérite des femmes justes de cette génération qu’Israël fut délivré d’Égypte » (Sota 11b). Plus tard, on rencontre Brouria, dont le Talmud rapporte l’érudition (Pessa’him 62b), Doña Gracia Nassi, qui aida au XVIᵉ siècle des juifs à fuir l’Inquisition, ou Sarah Schenirer, qui ouvrit en 1917 à Cracovie une école juive pour filles, à l’origine du réseau Beth Yaakov.`,
  src: { ref: 'Esther 4:14', txt: 'Qui sait si ce n’est pas pour un moment comme celui-ci que tu es devenue reine ?' },
  defi: 'Recueille le nom et une anecdote d’une femme de ta famille, et écris-les dans ton journal.',
  q: 'Quelle femme de ton histoire, connue ou inconnue, voudrais-tu honorer ?',
  quiz: { q: 'De quelle femme le Talmud apprend-il comment prier ?', o: ['Déborah', '‘Hanna', 'Ruth'], r: 1, x: '‘Hanna, mère du prophète Samuel (Berakhot 31a).' }
},
{ id: 'terre-israel', p: 'histoire', t: 'Une terre dans la prière', d: 7,
  k: 'Pendant deux mille ans d’exil, le lien avec la terre d’Israël s’est transmis dans la prière, le calendrier et la table.',
  e: [
    `L’histoire du peuple juif commence par une promesse : « À ta descendance Je donnerai cette terre » (Béréchit 12:7). Les patriarches y vivent, les royaumes de David et de Salomon s’y établissent, les deux Temples s’élèvent à <b>Jérusalem</b>.`,
    `Après l’exil, le lien ne se rompt pas. On prie <b>tourné vers Jérusalem</b>. On demande la pluie en suivant ses saisons. On conclut le Séder et Yom Kippour par « L’an prochain à Jérusalem ». Des communautés juives continuent d’y vivre au fil des siècles, notamment à Jérusalem, Tibériade, Safed et Hébron.`,
    `À la fin du XIXᵉ siècle, le mouvement sioniste organise le retour ; l’<b>État d’Israël</b> est proclamé le 14 mai 1948. Aujourd’hui, près de la moitié des juifs du monde y vivent.`
  ],
  a: {
    r: `De nombreuses mitsvot ne s’appliquent qu’en terre d’Israël : la chemita (repos de la terre), les prélèvements sur les récoltes, le coin du champ laissé aux pauvres. La terre n’est pas un simple décor de la Torah : une partie de la Torah se vit avec elle.`,
    c: `Rabbi Yehouda Halévi écrivait au XIIᵉ siècle, depuis l’Espagne : « Mon cœur est en Orient, et moi à l’extrémité de l’Occident. » On peut vivre pleinement quelque part et garder un fil tendu vers ailleurs.`,
    p: `Trouve la direction de Jérusalem depuis chez toi (depuis la France, vers le sud-est). À Tou Bichvat, goûte les espèces qui font la louange de cette terre : blé, orge, raisin, figue, grenade, olive et datte (Devarim 8:8).`
  },
  loin: `« Hatikva », l’hymne israélien, vient d’un poème de Naftali Herz Imber, écrit à la fin des années 1870. Les juifs portent sur Israël, sa politique et sa place dans la foi, des regards très divers ; cette leçon s’en tient au lien spirituel et historique.`,
  src: { ref: 'Tehilim (Psaumes) 126:1', txt: 'Quand l’Éternel ramena les captifs de Sion, nous étions comme des rêveurs.' },
  defi: 'Repère, depuis la pièce où tu es, la direction de Jérusalem.',
  q: 'Que représente la terre d’Israël pour toi : un souvenir, un lieu, une question ?',
  quiz: { q: 'Par quelle phrase conclut-on le Séder de Pessa’h ?', o: ['« Écoute, Israël »', '« L’an prochain à Jérusalem »', '« Paix sur vous »'], r: 1, x: 'On la dit aussi à la fin de Yom Kippour.' }
},
{ id: 'souffrance', p: 'pensee', t: 'Pourquoi la souffrance ?', d: 8,
  k: 'Le judaïsme n’a pas de réponse facile à la douleur. Il a une façon d’être là.',
  e: [
    `C’est la question la plus ancienne. Un livre entier de la Bible, <b>Iyov (Job)</b>, lui est consacré : un homme juste perd tout. Ses amis cherchent des explications et finissent par l’accuser. À la fin, D.ieu leur donne tort (Iyov 42:7).`,
    `Les sages sont d’une grande honnêteté : « Il n’est pas en notre pouvoir d’expliquer la tranquillité des méchants, ni les épreuves des justes » (Pirké Avot 4:15). Ne pas savoir fait partie de la réponse.`,
    `Alors que faire ? Le Talmud raconte que Rabbi ‘Hanina rend visite à Rabbi Yo’hanan, malade, et lui demande : « Tes souffrances te sont-elles chères ? — Ni elles, ni leur récompense. » Il ne lui fait pas de discours. Il dit : <b>« Donne-moi ta main »</b>, et il le relève (Berakhot 5b).`
  ],
  a: {
    r: `Les penseurs juifs ont proposé plusieurs pistes : le mal causé par la liberté humaine, la fragilité d’un monde de matière (Maïmonide, Guide des égarés III, 12), ou un sens qui nous échappe. Le Rav Soloveitchik propose de déplacer la question : au lieu de « pourquoi ? », se demander « que faire à partir de là ? ».`,
    c: `La Torah permet de crier. Abraham, Moïse, Jérémie et les Psaumes interpellent D.ieu. Si tu es en colère contre Lui, tu n’es pas sorti de la tradition : tu es en train d’y prendre la parole.`,
    p: `Devant quelqu’un qui souffre, évite « tout arrive pour une raison ». Viens, assieds-toi, écoute, apporte un repas. Visiter un malade (<i>bikour ‘holim</i>) et consoler un endeuillé (<i>ni’houm avelim</i>) sont deux grandes mitsvot, et l’usage veut qu’on laisse l’endeuillé parler le premier.`
  },
  loin: `Rabbi Yo’hanan avait lui-même relevé un autre malade juste avant. Pourquoi ne s’est-il pas relevé seul ? « Un prisonnier ne se libère pas lui-même de sa prison », répond le Talmud. Si tu traverses un moment très dur, ne reste pas seul : parle à un proche, à un médecin, à un rav. En France, le 3114 répond gratuitement jour et nuit.`,
  src: { ref: 'Berakhot 5b', txt: 'Un prisonnier ne se libère pas lui-même de sa prison.' },
  defi: 'Prends des nouvelles d’une personne malade, endeuillée ou isolée. Une visite, un appel ou un message.',
  q: 'Qui t’a tendu la main dans un moment difficile ? Qu’a-t-il fait, concrètement ?',
  quiz: { q: 'Dans le livre de Job, que reproche D.ieu aux amis de Job ?', o: ['D’être venus trop tard', 'De n’avoir pas parlé avec justesse', 'D’avoir trop pleuré'], r: 1, x: '« Vous n’avez pas parlé de Moi avec droiture, comme Mon serviteur Job » (Iyov 42:7).' }
}
];
