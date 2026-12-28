/* Les leçons. id à ne jamais renommer · p parcours · t titre · d minutes · k idée clé · e texte · a trois angles (r Comprendre, c Ressentir, p Pratiquer), un ou plusieurs paragraphes
   h récit { t titre, x texte, s source } · loin pour aller plus loin · src citation · defi (n’est plus affiché) · q question à méditer · quiz { q, o réponses, r bonne réponse (à partir de 0), x explication }
   v la forme vécue, obligatoire, qui passe devant tout le reste { sc la scène, pq le pourquoi, ess ce qu’on essaie, go [page, libellé] facultatif, m la phrase à garder } */
export const LECONS = [
/* ───────── FONDATIONS ───────── */
{ id: 'cest-quoi', p: 'fond', t: '« Vous croyez à quoi, au juste ? »', d: 4,
  k: 'Le judaïsme n’est pas seulement une croyance : c’est un peuple qui a reçu une Torah et qui la vit.',
  e: [
    `On présente souvent le judaïsme comme « une religion ». C’est vrai, mais incomplet. Le judaïsme est d’abord l’histoire d’une alliance (<i>brit</i>) entre D.ieu et un peuple, commencée avec Abraham et scellée au mont Sinaï, quand le peuple reçoit la Torah.`,
    `Trois mots tiennent tout ensemble : <b>D.ieu</b>, <b>la Torah</b> et <b>Israël</b> (le peuple). On ne devient pas juif en adhérant à une idée ; on naît dans ce peuple ou on le rejoint, et on reçoit avec lui un héritage à vivre.`,
    `Le mot qui désigne la loi juive est <i>halakha</i>, de la racine « marcher ». La Torah n’est pas un code figé posé sur une étagère : c’est une manière d’avancer dans la vie, pas après pas, du réveil au coucher, de la naissance à la vieillesse.`,
    `Cette alliance ne demande pas à tout le monde de devenir juif. La tradition reconnaît une voie droite à chaque être humain, et Maïmonide écrit que les justes des nations ont part au monde à venir (Lois de la techouva 3:5). Ce qui est demandé au peuple juif, c’est une responsabilité particulière : porter la Torah et la rendre visible dans une vie concrète.`
  ],
  a: {
    r: [
      `Le judaïsme met l’accent sur l’action et l’étude plus que sur le credo. Il existe des principes de foi (Maïmonide en a formulé treize au XIIᵉ siècle), mais la question centrale reste « que dois-je faire, et pourquoi ? ». C’est une tradition qui argumente : le Talmud conserve même les avis qu’il ne retient pas.`,
      `Cela explique une chose qui surprend souvent : deux juifs peuvent être en désaccord sur presque tout et se sentir du même peuple. L’unité ne vient pas d’une opinion commune. Elle vient d’une histoire partagée, d’un texte étudié ensemble et de gestes que l’on refait.`
    ],
    c: [
      `Tu es un maillon d’une chaîne de près de quatre mille ans. Avant toi, des générations ont allumé les mêmes bougies, dit les mêmes mots, posé les mêmes questions. Redécouvrir le judaïsme, ce n’est pas devenir quelqu’un d’autre : c’est retrouver une part de toi qui t’attendait.`,
      `Peut-être as-tu grandi avec très peu : un nom de famille, un plat, un silence quand on posait des questions. Cela suffit pour commencer. Beaucoup de ceux qui ont transmis cette histoire la tenaient, eux aussi, d’un seul fil.`
    ],
    p: [
      `Concrètement, le judaïsme se vit dans le temps (Chabbat, les fêtes), dans la parole (les bénédictions, la prière), à table (la cacherout), dans les relations (la bonté, la justice) et dans l’étude. Personne ne fait tout d’un coup : on commence par un geste, puis un autre.`,
      `Si tu veux un point de départ simple, choisis un domaine parmi ces cinq, celui qui t’attire le plus, et reste avec lui quelques semaines. Les autres viendront. On apprend à connaître une maison en entrant par une seule porte.`
    ]
  },
  h: { t: `Toute la Torah sur un pied`, s: `Talmud, Chabbat 31a`,
    x: `Un homme vient voir Chamaï et lui lance : « Convertis-moi, à condition que tu m’enseignes toute la Torah pendant que je tiens sur un pied. » Chamaï le renvoie. L’homme va chez Hillel et répète sa demande. Hillel répond : « Ce qui t’est détestable, ne le fais pas à ton prochain. C’est toute la Torah ; le reste est commentaire. Va, et étudie. » On retient souvent la première phrase. La dernière compte autant : une fois le cœur trouvé, le chemin commence.` },
  loin: `Le mot « Yahadout » (judaïsme) vient de Yehouda, la tribu de Juda, qui a survécu à l’exil assyrien. Le peuple est aussi appelé « Israël », le nom reçu par Jacob après sa lutte avec l’ange (Béréchit 32:29) : « celui qui lutte avec D.ieu ». Questionner fait partie de l’identité juive.`,
  v: {
      sc: [
        'Pause café. Un collègue te demande, sans malice : « Et vous, les juifs, vous croyez à quoi, au juste ? » Tu ouvres la bouche, et rien ne vient.',
        'Tu penses à une odeur de soupe un soir de fête, à un nom que les professeurs écorchaient, à ta grand-mère qui baissait la voix pour dire certains mots. Tu ne vois pas comment en faire une réponse.'
      ],
      pq: [
        'C’en est peut-être une. Dans la Bible, une étrangère, Ruth, décide de rejoindre ce peuple. Voici ce qu’elle dit : « Ton peuple sera mon peuple, et ton D.ieu sera mon D.ieu » (Ruth 1:16). Le peuple vient en premier. On entre dans une famille, et l’on y découvre une alliance.',
        'La loi juive s’appelle <i>halakha</i>, d’un verbe qui veut dire « marcher ». Croire compte, et Maïmonide a mis par écrit treize principes de foi. Mais la question qui revient sans cesse dans le Talmud est plus concrète : que fait-on, maintenant ?',
        'Ta soupe et ton nom de famille ne sont pas toute la Torah. Ils sont l’endroit d’où tu pars.'
      ],
      ess: 'Prépare ta réponse pour la prochaine fois. Une seule phrase, qui commence par « Chez nous, on… ».', go: ['journal', 'L’écrire dans mon journal'],
      m: 'Le judaïsme se marche autant qu’il se croit.' },
  src: { ref: 'Chemot (Exode) 19:6', txt: 'Vous serez pour moi un royaume de prêtres et une nation sainte.' },
  defi: 'Écris en une phrase ce que « être juif » veut dire pour toi aujourd’hui. Tu la reliras dans quelques mois.',
  q: 'Qu’est-ce qui t’a donné envie de (re)découvrir le judaïsme maintenant ?',
  quiz: { q: 'Que signifie littéralement le mot « halakha » ?', o: ['La loi', 'La marche, la voie', 'La prière'], r: 1,
    x: 'Halakha vient de la racine « halakh », marcher : la loi juive est une manière d’avancer.' } },
{ id: 'torah-ecrite-orale', p: 'fond', t: 'Ce que la recette ne dit pas', d: 4,
  k: 'La Torah écrite ne se comprend pas sans la Torah orale, transmise avec elle depuis le Sinaï.',
  e: [
    `« Torah » signifie <b>enseignement</b>. Au sens strict, ce sont les cinq livres de Moïse. Au sens large, c’est toute la sagesse juive.`,
    `Selon la tradition, Moïse a reçu au Sinaï deux Torah : la <b>Torah écrite</b> (les cinq livres) et la <b>Torah orale</b>, qui l’explique. Exemple : la Torah écrite dit « tu les lieras en signe sur ta main » (Devarim 6:8). Quoi ? Comment ? Où ? Les réponses, qui donnent les téfilines, viennent de la Torah orale.`,
    `Après la destruction du Second Temple, de peur que cet enseignement ne se perde, Rabbi Yehouda HaNassi a mis par écrit l’essentiel de la Torah orale vers l’an 200 : c’est la <b>Michna</b>. Les discussions des générations suivantes sur la Michna forment la <b>Guemara</b>. Les deux ensemble constituent le <b>Talmud</b>.`,
    `Pourquoi ne pas avoir tout écrit dès le départ ? Parce qu’un enseignement oral oblige à la rencontre. On ne peut pas l’apprendre seul : il faut un maître, un élève, une question. Même aujourd’hui, où tout est imprimé, le Talmud se lit à voix haute et à plusieurs, comme si le livre attendait encore qu’on lui réponde.`
  ],
  a: {
    r: [
      `Un texte de loi a toujours besoin d’interprétation : la Torah orale est ce qui rend la Torah écrite applicable. Sans elle, des milliers de questions resteraient sans réponse (que veut dire « travailler » le Chabbat ? qu’est-ce qu’un « signe sur la main » ?). La tradition rabbinique est le fil qui relie le texte à la vie.`,
      `La transmission orale a aussi ses règles. Les sages distinguent ce qui est reçu du Sinaï, ce qui est déduit du texte par des principes d’interprétation, et ce qui est institué par les rabbins pour protéger la loi. Savoir à quel niveau se situe une règle change la façon dont on la discute.`
    ],
    c: [
      `La Torah orale, c’est la voix des maîtres qui ont porté le texte jusqu’à toi. Elle ressemble à une conversation qui dure depuis trois mille ans, et à laquelle tu es invité à prendre part.`,
      `Quand tu poses une question sur un verset, tu ne déranges pas le texte. Tu fais exactement ce que des générations ont fait avant toi, et il est fort possible que Rachi ait eu la même.`
    ],
    p: [
      `Pour entrer dans la Torah orale, commence par les Pirké Avot (« Maximes des Pères ») : un petit traité de la Michna, très accessible, sur l’éthique et la sagesse. Un chapitre par semaine suffit.`,
      `Une bonne façon de faire : lis une maxime le matin, garde-la en tête dans la journée, et relis-la le soir. Demande-toi alors où elle s’est vérifiée. Tu passes ainsi du texte à la vie, ce qui est tout le projet de la Torah orale.`
    ]
  },
  h: { t: `L’alphabet à l’envers`, s: `Talmud, Chabbat 31a`,
    x: `Un homme dit à Hillel : « Je crois à la Torah écrite, pas à la Torah orale. Enseigne-moi seulement la première. » Hillel accepte et lui apprend les lettres : alef, bet, guimel, dalet. Le lendemain, il les lui enseigne dans l’ordre inverse. « Mais hier, tu m’as dit le contraire ! » proteste l’homme. Hillel répond : « Tu vois, même pour l’alphabet, tu t’es appuyé sur moi. Fais-moi donc confiance pour le reste. » Aucun texte ne se lit sans quelqu’un qui nous a appris à lire.` },
  loin: `Le Talmud de Babylone a été clôturé vers 500 de l’ère commune ; il existe aussi un Talmud de Jérusalem, plus ancien et plus court. Au XIIᵉ siècle, Maïmonide a résumé toute la loi dans le Michné Torah ; au XVIᵉ siècle, Rabbi Yossef Karo a rédigé le Choulhan Aroukh, encore référence aujourd’hui.`,
  v: {
      sc: [
        'Tu as retrouvé la recette, écrite au dos d’une enveloppe. « De la farine, ce qu’il faut. Cuire jusqu’à ce que ce soit bon. »',
        'Tu appelles ta mère, ou une tante. Au téléphone, elle t’explique ce que la main doit sentir, et à quel moment on baisse le feu. Rien de tout cela n’était sur le papier.'
      ],
      pq: [
        'La Torah demande : « Tu les lieras en signe sur ta main » (Devarim 6:8). Lier quoi, et comment ? Le verset ne le dit pas. La réponse, ce sont les téfilines, et on la connaît parce que quelqu’un l’a montrée à quelqu’un.',
        'La tradition appelle cela la <b>Torah orale</b>. Elle enseigne que Moïse l’a reçue au Sinaï avec la Torah écrite, puis transmise à Josué, qui l’a transmise aux Anciens, et ainsi de suite (Pirké Avot 1:1). Une chaîne de personnes, chacune avec un maître.',
        'Vers l’an 200, on a eu peur de perdre la recette. Rabbi Yehouda HaNassi en a mis l’essentiel par écrit : c’est la Michna. Les discussions qui ont suivi ont donné le Talmud. Aujourd’hui encore, on l’étudie à voix haute, avec quelqu’un.'
      ],
      ess: 'Appelle une personne plus âgée que toi et demande-lui comment on fait une chose : un plat, une bénédiction, un nœud. Demande le geste, pas seulement la liste.',
      m: 'Un livre se range. Une Torah se transmet de quelqu’un à quelqu’un.' },
  src: { ref: 'Pirké Avot 1:1', txt: 'Moïse reçut la Torah au Sinaï et la transmit à Josué, Josué aux Anciens, les Anciens aux Prophètes, et les Prophètes la transmirent aux hommes de la Grande Assemblée.' },
  defi: 'Lis le premier chapitre des Pirké Avot (environ 18 maximes). Note celle qui te parle le plus.',
  q: 'Quelle image avais-tu de la Torah avant cette leçon ? Qu’est-ce qui a changé ?',
  quiz: { q: 'Qui a mis par écrit la Michna, vers l’an 200 ?', o: ['Maïmonide', 'Rabbi Yehouda HaNassi', 'Rachi'], r: 1,
    x: 'Rabbi Yehouda HaNassi a compilé la Michna pour que la Torah orale ne se perde pas pendant l’exil.' } },
{ id: 'chema', p: 'fond', t: 'Une main sur les yeux : le Chema', d: 4,
  k: '« Écoute, Israël » : le cœur de la foi juive tient en six mots.',
  e: [
    `<span class="he">שְׁמַע יִשְׂרָאֵל ה' אֱלֹהֵינוּ ה' אֶחָד</span> — « Écoute, Israël : l’Éternel est notre D.ieu, l’Éternel est Un » (Devarim 6:4). C’est le premier verset qu’on apprend aux enfants, et le dernier qu’on dit dans sa vie.`,
    `Le Chema affirme que D.ieu est <b>un</b> : pas de dieux multiples, pas de forces rivales. Et il commence par <b>écouter</b>, pas par voir. Le judaïsme est une religion de la parole et de l’écoute plus que de l’image.`,
    `On le récite matin et soir, comme le demande le texte lui-même : « quand tu te couches et quand tu te lèves ».`,
    `Le mot <i>chema</i> dit plus qu’« entendre ». Il veut dire aussi comprendre, accueillir, prendre à cœur. Et le verset s’adresse à « Israël » tout entier au singulier, comme on parle à une seule personne. Chacun le dit pour soi, et chacun le dit avec tous les autres.`
  ],
  a: {
    r: [
      `Pour Maïmonide, D.ieu n’a ni corps ni forme : les expressions comme « la main de D.ieu » sont des images. L’unité de D.ieu signifie aussi que la réalité entière a une seule source : il n’y a pas un domaine « religieux » et un domaine « profane » séparés.`,
      `« D.ieu est Un » ne signifie pas seulement « il n’y en a pas deux ». Pour Maïmonide, cette unité ne ressemble à aucune autre : elle n’a pas de parties et ne se divise pas (Lois des fondements de la Torah, ch. 1). C’est pourquoi la tradition se méfie tant des images : toute représentation Le réduirait à une chose parmi d’autres.`
    ],
    c: [
      `On couvre ses yeux en disant le premier verset. Pendant quelques secondes, on se coupe du monde pour se rappeler qu’on n’est pas seul. Beaucoup de juifs éloignés de la pratique ont gardé ce geste : c’est souvent le dernier fil, et il suffit à renouer.`,
      `Il y a des jours où l’on se sent dispersé, tiré de tous côtés. Dire « Un », c’est aussi se rassembler. Un souffle, un mot, une direction. Beaucoup racontent que ce verset leur est revenu dans un moment de peur, alors qu’ils pensaient l’avoir oublié.`
    ],
    p: [
      `Ce soir, avant de dormir, couvre tes yeux avec ta main droite et dis lentement : « Chéma Israël, Ado-naï Elo-hénou, Ado-naï É’had », puis à voix basse : « Baroukh chem kevod malkhouto leolam vaèd ».`,
      `Prends ton temps sur le dernier mot, <i>É’had</i> : l’usage est de le prolonger un peu. Si tu as des enfants, c’est un très beau rituel du coucher, qui tient en trente secondes et qu’ils garderont longtemps.`
    ]
  },
  h: { t: `La réponse des fils de Jacob`, s: `Talmud, Pessa’him 56a`,
    x: `Au soir de sa vie, Jacob rassemble ses fils et s’inquiète : l’un d’eux se serait-il éloigné ? Ils lui répondent d’une seule voix : « Écoute, Israël (c’est aussi le nom de leur père), l’Éternel est notre D.ieu, l’Éternel est Un. De même qu’il n’y a qu’Un dans ton cœur, il n’y a qu’Un dans le nôtre. » Apaisé, Jacob murmure : « Béni soit le nom de la gloire de Son règne pour toujours. » C’est pourquoi, selon le Talmud, on dit cette phrase à voix basse après le premier verset.` },
  loin: `Le Chema complet comprend trois passages : Devarim 6:4-9, Devarim 11:13-21 et Bamidbar 15:37-41. Ils parlent de l’amour de D.ieu, de la responsabilité de nos actes, et du souvenir (les tsitsit). Ces mêmes passages sont écrits dans les téfilines et la mezouza.`,
  v: {
      sc: [
        'C’est l’heure du coucher. La lumière du couloir, un dernier verre d’eau, une dernière question. Quelqu’un, quand tu étais enfant, posait peut-être une main sur tes yeux et disait des mots que tu ne comprenais pas. Peut-être que personne ne l’a fait.',
        'Ce soir, la main, c’est la tienne. Tu la poses sur ses yeux, ou sur les tiens, et tu dis : « Chéma Israël. » Écoute, Israël.'
      ],
      pq: [
        'Remarque le premier mot. Il ne dit pas « crois », ni « obéis ». Il dit « écoute ». Tu peux avoir mille doutes et savoir écouter.',
        'Ensuite viennent quatre mots en hébreu : l’Éternel est notre D.ieu, l’Éternel est Un. Un seul, dans les bons jours et dans les autres. Un seul pour toi, pour ta grand-mère, et pour l’enfant qui s’endort à côté de toi.',
        'Pourquoi couvrir ses yeux ? Pour ne rien regarder d’autre pendant que l’on dit ce verset. La Torah demande de le répéter « quand tu te couches et quand tu te lèves » (Devarim 6:7). Une journée commence avec ces mots, et se referme avec eux.'
      ],
      ess: 'Ce soir, dis le premier verset, une main sur les yeux. Une seule fois, lentement. S’il y a un enfant près de toi, dis-le avec lui.', go: ['g-chema-soir', 'Le texte, en hébreu et en phonétique'],
      m: 'Le judaïsme commence par un mot : écoute.' },
  src: { ref: 'Devarim (Deutéronome) 6:5', txt: 'Tu aimeras l’Éternel ton D.ieu de tout ton cœur, de toute ton âme et de tout ton pouvoir.' },
  defi: 'Dis le premier verset du Chema ce soir avant de dormir. Tu trouveras le texte dans l’espace Vivre.',
  q: 'Qu’est-ce que « écouter » change par rapport à « croire » ?',
  quiz: { q: 'Où se trouve le verset « Chema Israël » ?', o: ['Béréchit 1:1', 'Devarim 6:4', 'Tehilim 23:1'], r: 1,
    x: 'Devarim (Deutéronome) 6:4, dans le discours de Moïse au peuple.' } },
{ id: 'qui-est-juif', p: 'fond', t: '« Oui, enfin, pas vraiment »', d: 4,
  k: 'Selon la halakha, est juif celui qui est né d’une mère juive ou qui s’est converti selon la loi juive. Et on ne cesse jamais de l’être.',
  e: [
    `C’est une question que beaucoup se posent en silence. La réponse de la halakha est claire : est juif <b>celui qui est né d’une mère juive</b>, ou <b>celui qui s’est converti</b> selon la loi juive, devant un tribunal rabbinique.`,
    `Le niveau de pratique ne change rien au statut. Le Talmud l’énonce : un juif, même s’il s’est éloigné, reste juif. Tu n’as pas à « mériter » ton identité : elle est là. Ce que tu en fais, en revanche, t’appartient.`,
    `Si ton père est juif mais pas ta mère, la halakha ne te considère pas comme juif, mais ton lien avec ce peuple est réel et tes questions sont légitimes. Une conversion est possible ; c’est un chemin sérieux, qui se fait avec un rabbin. Dans tous les cas, LumiJ t’accompagne pour comprendre.`,
    `Ces règles peuvent être douloureuses à entendre quand l’histoire familiale est compliquée. Elles ne disent pourtant rien de la valeur d’une personne. Elles définissent une appartenance, avec ses engagements, un peu comme une famille ou une nationalité. Et la tradition demande une délicatesse particulière envers celui qui frappe à la porte : la Torah répète de nombreuses fois d’aimer l’étranger, « car vous avez été étrangers en Égypte ».`
  ],
  a: {
    r: [
      `La transmission par la mère est rapportée par la Michna (Kiddouchin 3:12) et s’appuie sur l’interprétation de Devarim 7:3-4. Le judaïsme n’est donc pas seulement une foi qu’on adopte ou qu’on quitte : c’est l’appartenance à un peuple, comme une famille.`,
      `Dans le judaïsme, d’autres choses se transmettent par le père : le nom, la tribu, le statut de Cohen ou de Lévi. L’appartenance au peuple passe par la mère. Il existe aujourd’hui des courants qui ont adopté d’autres critères ; LumiJ présente ici la position de la halakha traditionnelle, celle qu’appliquent les rabbinats orthodoxes et le Consistoire en France.`
    ],
    c: [
      `Beaucoup de gens ont reçu peu de choses : un nom, une recette, une bougie allumée par une grand-mère. Ce n’est pas « rien ». C’est une braise. Et une braise suffit pour rallumer une flamme.`,
      `Certains découvrent leurs origines à vingt ans, d’autres à soixante, au détour d’un papier ou d’un aveu. Le vertige est normal. Tu n’as rien à prouver aujourd’hui, et tu as le droit d’avancer lentement avec cette nouvelle.`
    ],
    p: [
      `Si tu as un doute sur ton statut (histoire familiale complexe, documents perdus), parle-en à un rabbin ou au consistoire de ta ville : il existe des démarches pour retrouver les preuves (ketouba des parents, actes, témoignages).`,
      `Pour une recherche familiale, commence par les noms, les lieux et les dates de naissance des femmes de la lignée maternelle. Les carrés juifs des cimetières, les archives des consistoires et les photos au dos annoté parlent souvent plus que les souvenirs.`
    ]
  },
  h: { t: `« Notre » D.ieu, dit le converti`, s: `Maïmonide, lettre à Ovadia le converti`,
    x: `Au XIIᵉ siècle, un homme converti au judaïsme, Ovadia, écrit à Maïmonide. Quand il prie, a-t-il le droit de dire « D.ieu de nos pères », alors que ses ancêtres n’étaient pas juifs ? Maïmonide lui répond avec une grande tendresse : dis-le exactement comme tous les autres, sans rien changer. Abraham est le père de tous ceux qui suivent son chemin, il est donc ton père. Et il ajoute qu’il n’y a aucune différence entre toi et nous.` },
  loin: `Sanhédrin 44a : « Israël, même s’il a fauté, reste Israël. » La conversion (guiour) suppose l’acceptation des mitsvot, l’étude, la circoncision pour les hommes et l’immersion au mikvé. Le converti est pleinement juif : Ruth, ancêtre du roi David, en est le modèle.`,
  v: {
      sc: [
        'On te demande si tu es de famille juive. Tu réponds : « Oui, enfin, pas vraiment. On ne fait rien. »',
        'Sur le chemin du retour, la phrase te reste. Pas vraiment. Tu te demandes qui t’a appris à la dire.'
      ],
      pq: [
        'La halakha ne connaît pas ce « pas vraiment ». Est juif celui dont la mère est juive, ou celui qui s’est converti selon la loi juive. La pratique n’entre pas dans la définition. « Même s’il a fauté, il reste Israël », dit le Talmud (Sanhédrin 44a).',
        'Si c’est ton père qui est juif, et pas ta mère, la même règle te dit autre chose, et cela peut faire mal. La halakha ne te compte pas dans le peuple juif, et y entrer passe par une conversion, avec un rav. Ce que tu portes de cette histoire est réel pour autant, et tes questions sont les bienvenues ici.',
        'Celui qui se convertit, lui, est juif sans réserve. Ruth, venue de Moab, est l’ancêtre du roi David.'
      ],
      ess: 'La prochaine fois que l’on te pose la question, enlève le « pas vraiment » et écoute ce que cela te fait. Si ta situation est plus compliquée, écris la question que tu voudrais poser à un rav.', go: ['journal', 'Ouvrir mon journal'],
      m: 'On ne perd pas sa famille parce qu’on a manqué des repas.' },
  src: { ref: 'Ruth 1:16', txt: 'Ton peuple sera mon peuple, et ton D.ieu sera mon D.ieu.' },
  defi: 'Demande à un parent ou grand-parent ce qu’il sait de l’histoire juive de ta famille. Note ce que tu apprends dans ton journal.',
  q: 'Qu’as-tu reçu de ta famille, même de petit, en lien avec le judaïsme ?',
  quiz: { q: 'Selon la halakha, un juif qui ne pratique pas…', o: ['n’est plus juif', 'reste juif', 'doit se reconvertir'], r: 1,
    x: '« Israël, même s’il a fauté, reste Israël » (Sanhédrin 44a). Le statut ne dépend pas de la pratique.' } },
/* ───────── LA TORAH ───────── */
{ id: 'cinq-livres', p: 'torah', t: 'Des frères qui ne se parlent plus', d: 4,
  k: 'De la création du monde à l’entrée en terre promise : le grand récit en cinq livres.',
  e: [
    `<b>Béréchit</b> (la Genèse) : la création, Adam et Ève, le déluge, puis les patriarches Abraham, Isaac et Jacob, et Joseph en Égypte. C’est le livre des familles.`,
    `<b>Chemot</b> (l’Exode) : l’esclavage en Égypte, Moïse, la sortie d’Égypte, le don de la Torah au Sinaï, le Michkan (sanctuaire). C’est le livre de la naissance d’un peuple.`,
    `<b>Vayikra</b> (le Lévitique) : la sainteté, le service, les lois de pureté, et le verset « Aime ton prochain comme toi-même ». <b>Bamidbar</b> (les Nombres) : quarante ans dans le désert, les crises et les recommencements. <b>Devarim</b> (le Deutéronome) : les derniers discours de Moïse avant sa mort.`,
    `On imagine souvent un code de lois. En ouvrant la Torah, on trouve surtout des récits, des généalogies, des dialogues, un chant, puis des lois, et de nouveau des récits. Ce mélange a un sens : la loi arrive au milieu d’une histoire, donnée à des gens dont on connaît déjà les peurs, les erreurs et les espoirs.`
  ],
  a: {
    r: [
      `Les noms hébreux viennent d’un mot du premier verset de chaque livre : Béréchit = « Au commencement », Chemot = « Les noms », Vayikra = « Il appela », Bamidbar = « Dans le désert », Devarim = « Les paroles ». Avec les Prophètes (Neviim) et les Écrits (Ketouvim), ils forment le Tanakh, la Bible hébraïque.`,
      `Le Tanakh ne se lit pas comme un livre d’histoire au sens moderne. Il sélectionne, il se répète, il se tait sur ce qu’on voudrait savoir. Les commentateurs partent justement de là : pourquoi ce mot en trop, pourquoi ce silence ? Dans la tradition, rien n’est là par hasard, et chaque difficulté est une invitation à chercher.`
    ],
    c: [
      `Lis la Torah comme ton histoire de famille. Abraham qui quitte tout, Jacob qui lutte, Joseph trahi par ses frères puis qui pardonne, Moïse qui doute de lui-même : ce sont des êtres humains, pas des statues. Tu y trouveras tes propres questions.`,
      `Tu remarqueras que la Torah ne protège pas ses héros. Abraham a peur, Jacob ruse, Moïse se met en colère. Un livre qui raconte les failles de ses plus grands ne te demande pas d’être parfait pour commencer.`
    ],
    p: [
      `Ne commence pas par lire tout d’un coup. Prends un passage par semaine : la Paracha (voir leçon suivante). Avec une traduction juive commentée (par exemple celle du Rabbinat français), tu avanceras sûrement.`,
      `Pour situer ce que tu lis, garde ce repère : Béréchit, une famille ; Chemot, un peuple ; Vayikra, un sanctuaire ; Bamidbar, un voyage ; Devarim, un testament. Avec cinq mots, tu peux te retrouver n’importe où dans les cinq livres.`
    ]
  },
  h: { t: `Du premier au dernier geste`, s: `Talmud, Sota 14a`,
    x: `Rabbi Simlaï enseigne que la Torah commence par un acte de bonté et se termine par un acte de bonté. Au début, D.ieu confectionne des vêtements pour Adam et Ève, au moment même où ils quittent le jardin. À la fin, c’est Lui qui enterre Moïse, seul, dans la vallée. Vêtir quelqu’un qui a honte, accompagner quelqu’un qui meurt : entre ces deux gestes tient tout le livre.` },
  loin: `Le Tanakh compte 24 livres selon le décompte juif. Le Pentateuque est appelé « 'Houmach » (de « 'hamech », cinq). Dans un rouleau de Torah, chaque lettre est écrite à la main par un scribe (sofer), sur parchemin ; une seule lettre manquante rend le rouleau invalide.`,
  v: {
      sc: [
        'Elle est sur l’étagère depuis des années, reçue pour une fête, jamais ouverte au-delà de la page trois. Tu t’attendais à des lois.',
        'Tu l’ouvres au hasard. Deux frères ne se parlent plus. Une mère a un préféré. Un fils ment à son père pour obtenir une bénédiction. Tu connais cette famille. C’est peut-être un peu la tienne.'
      ],
      pq: [
        'La Torah commence ainsi, bien avant les grandes listes de lois. <b>Béréchit</b>, son premier livre, est rempli de frères : Caïn et Abel, Jacob et Ésaü, Joseph et les siens. Il faut attendre les dernières pages pour que l’un d’eux, trahi, choisisse de rassurer les autres et de « parler à leur cœur » (Béréchit 50:21).',
        'Alors seulement, cette famille devient un peuple. C’est <b>Chemot</b> : l’esclavage, la sortie d’Égypte, le Sinaï. <b>Vayikra</b> lui apprend la sainteté. <b>Bamidbar</b> raconte ses quarante ans de désert, plaintes comprises. Dans <b>Devarim</b>, Moïse lui parle une dernière fois avant de mourir.',
        'La loi est donnée à des gens dont on connaît déjà les peurs et les colères. Tu peux ouvrir ce livre avec les tiennes.'
      ],
      ess: 'Lis le chapitre 45 de Béréchit, quand Joseph dit enfin à ses frères qui il est. Cinq minutes suffisent.',
      m: 'Avant de devenir un peuple, on a été une famille qui réapprend à se parler.' },
  src: { ref: 'Vayikra (Lévitique) 19:18', txt: 'Tu aimeras ton prochain comme toi-même : je suis l’Éternel.' },
  defi: 'Lis les deux premiers chapitres de Béréchit. Note une phrase qui t’étonne.',
  q: 'Quel personnage de la Torah te ressemble le plus, et pourquoi ?',
  quiz: { q: 'Dans quel livre la Torah est-elle donnée au Sinaï ?', o: ['Béréchit', 'Chemot', 'Devarim'], r: 1,
    x: 'Chemot (l’Exode), chapitres 19 et 20.' } },
{ id: 'paracha', p: 'torah', t: 'Une question pour vendredi soir', d: 4,
  k: 'Chaque semaine, tout le peuple juif lit le même passage : un rendez-vous mondial avec le texte.',
  e: [
    `La Torah est divisée en <b>54 parachiot</b> (sections). Chaque Chabbat matin, une paracha est lue à la synagogue, dans un rouleau écrit à la main. En un an, on lit toute la Torah.`,
    `Le cycle se termine et recommence le même jour, à <b>Sim’hat Torah</b> : on lit la fin de Devarim, puis aussitôt le début de Béréchit. Le message est clair : on n’a jamais fini d’étudier.`,
    `Partout dans le monde, à Paris, Jérusalem ou Montréal, on lit la même paracha la même semaine. La suivre, c’est entrer dans un rythme partagé.`,
    `Chaque paracha porte un nom, tiré de ses premiers mots importants, et ce nom sert aussi de date. Dans beaucoup de familles, on ne dit pas « la semaine du 12 », mais « la semaine de Vayéra ». La lecture est divisée en sept montées, les <i>aliyot</i> : à chacune, une personne est appelée devant le rouleau. Le texte est chanté selon des signes musicaux très anciens, les <i>téamim</i>.`
  ],
  a: {
    r: [
      `Le Talmud recommande de lire chaque semaine la paracha deux fois dans le texte et une fois avec sa traduction-commentaire araméenne (Berakhot 8a). Ce va-et-vient entre texte et commentaire est la méthode juive d’étude.`,
      `Relire chaque année le même texte produit un effet étonnant. Les mots n’ont pas bougé, mais toi, si. Une scène que tu trouvais secondaire à vingt ans devient centrale quand tu perds un parent ou que tu deviens père ou mère. Le cycle annuel transforme la lecture en miroir.`
    ],
    c: [
      `Chaque paracha a un écho dans ta semaine. Beaucoup de gens découvrent que le passage tombe « pile » sur ce qu’ils vivent. Laisse le texte te parler.`,
      `Il y a aussi une douceur à savoir que l’on n’est pas seul devant sa page. Le même Chabbat, une grand-mère à Djerba, un étudiant à New York et un enfant à Marseille rencontrent les mêmes personnages que toi.`
    ],
    p: [
      `Méthode simple : le dimanche, lis le résumé ; en semaine, lis un des sept passages (aliyot) chaque jour ; le vendredi, choisis une idée à partager au repas de Chabbat.`,
      `Si tu n’as que cinq minutes dans la semaine, lis le résumé dans LumiJ, puis la question proposée. Pose-la à table vendredi soir. Tu n’as pas besoin de connaître la réponse : une bonne question suffit à nourrir une conversation.`
    ]
  },
  h: { t: `Trois jours sans eau`, s: `Talmud, Baba Kamma 82a`,
    x: `Après la traversée de la mer, le peuple marche trois jours dans le désert sans trouver d’eau. Les sages lisent ce verset autrement : l’eau, c’est la Torah. Trois jours sans étude, et ils étaient épuisés. Voilà pourquoi, dit le Talmud, on a institué de lire la Torah à la synagogue le lundi, le jeudi et le Chabbat : pour ne jamais laisser passer trois jours sans boire.` },
  loin: `Certaines semaines, deux parachiot sont lues ensemble pour que le cycle tombe juste ; c’est le cas plus souvent les années simples que les années embolismiques (à 13 mois). Chaque lecture est suivie d’une Haftara, un passage des Prophètes qui lui fait écho.`,
  v: {
      sc: [
        'Les assiettes sont vides. Ton beau-frère a repris son téléphone, un enfant dessine sur la serviette, et quelqu’un parle du prix de l’essence.',
        'Alors tu dis : « J’ai une question. Ésaü voulait tuer son frère. Pourquoi court-il l’embrasser ? » Il y a un silence. Puis quelqu’un répond, et quelqu’un d’autre n’est pas d’accord.'
      ],
      pq: [
        'Cette question-là vient de la paracha Vayichla’h. Chaque semaine a la sienne : la Torah est partagée en 54 passages, et tout le peuple avance ensemble. À Paris, à Djerba ou à Jérusalem, c’est la même histoire. Seule exception, certaines semaines, Israël a un passage d’avance.',
        'Les Sages demandaient de ne pas arriver au Chabbat les mains vides. On lit le passage pendant la semaine, deux fois le texte et une fois la traduction, pour le terminer « avec la communauté » (Berakhot 8a).',
        'Si c’est beaucoup pour toi aujourd’hui, commence par l’histoire et une question. On n’a pas besoin de connaître la réponse. Il est même agréable de ne pas la connaître.'
      ],
      ess: 'Lis le résumé de la semaine, choisis une question, et garde-la jusqu’à vendredi. Pose-la quand les assiettes sont vides.', go: ['paracha', 'La paracha de la semaine'],
      m: 'Une bonne question suffit pour ouvrir la Torah à table.' },
  src: { ref: 'Pirké Avot 5:22', txt: 'Retourne-la et retourne-la encore, car tout est en elle.' },
  defi: 'Cherche le nom de la paracha de cette semaine et lis-en le résumé.',
  q: 'Quel message de la paracha de cette semaine pourrait te concerner personnellement ?',
  quiz: { q: 'Combien y a-t-il de parachiot dans la Torah ?', o: ['12', '54', '613'], r: 1,
    x: '54 parachiot, lues sur un cycle d’un an.' } },
{ id: 'rachi', p: 'torah', t: 'Rachi, et le droit de ne pas savoir', d: 4,
  k: 'Le plus grand commentateur de la Torah était français : Rachi, de Troyes.',
  e: [
    `<b>Rachi</b> (Rabbi Chlomo Itshaki, 1040-1105) vivait à Troyes, en Champagne, où il aurait aussi été vigneron. Il a commenté presque toute la Bible et tout le Talmud. Depuis neuf siècles, on étudie la Torah « avec Rachi ».`,
    `Son but : expliquer le <b>sens simple</b> du texte (<i>pchat</i>), mot à mot, et lever les difficultés. Quand il ne comprend pas, il l’écrit. Il traduit parfois des mots hébreux en ancien français : ce sont aujourd’hui des sources précieuses pour les linguistes.`,
    `Autour de lui, d’autres voix : le <b>Ramban</b> (Nahmanide, Gérone, XIIIᵉ s.) plus philosophique et mystique, <b>Ibn Ezra</b> (XIIᵉ s.) grammairien rigoureux, le <b>Sforno</b> (Italie, XVIᵉ s.) attentif à la morale.`,
    `Si ses commentaires ont traversé le temps, c’est aussi pour leur brièveté. Rachi écrit pour quelqu’un qui bute sur un mot et veut continuer sa lecture. Il répond souvent à une question qu’il n’énonce pas. Tout l’art de l’étudier consiste à la retrouver : qu’est-ce qui l’a gêné, ici, pour qu’il éprouve le besoin d’écrire ?`
  ],
  a: {
    r: [
      `La tradition distingue quatre niveaux de lecture, réunis sous le mot PaRDeS : <b>Pchat</b> (le sens simple), <b>Remez</b> (l’allusion), <b>Drach</b> (l’interprétation, souvent morale) et <b>Sod</b> (le secret, la dimension mystique). Un verset peut porter les quatre en même temps.`,
      `Un même verset peut recevoir des explications qui se contredisent, imprimées l’une à côté de l’autre sur la même page. Personne n’a effacé la voix de l’autre. C’est une grande école de pensée : on apprend à défendre une lecture tout en gardant sous les yeux celle qui la conteste.`
    ],
    c: [
      `Il y a quelque chose d’émouvant à savoir que l’explication de la Torah la plus étudiée au monde a été écrite en Champagne, au milieu des vignes. Ton héritage a aussi des racines ici.`,
      `Imagine un homme penché sur un parchemin, dans une petite ville de foires, sans savoir que des enfants du monde entier apprendraient à lire la Torah avec ses mots, neuf siècles plus tard. On ne mesure jamais jusqu’où va ce que l’on explique avec soin.`
    ],
    p: [
      `Prends un verset de la paracha et lis le commentaire de Rachi. Pose-toi sa question : « qu’est-ce qui est difficile dans ce verset ? ». C’est déjà étudier comme un juif.`,
      `Voici une méthode en trois temps. Lis le verset seul et note ce qui t’étonne. Lis ensuite Rachi et cherche s’il répond à ton étonnement. Puis regarde un second commentateur, par exemple Ramban : est-il d’accord ? Un seul verset travaillé ainsi vaut une longue lecture rapide.`
    ]
  },
  h: { t: `« Je ne sais pas »`, s: `Rachi sur Béréchit 28:5`,
    x: `Au sujet d’un verset de Béréchit qui précise que Rebecca est « la mère de Jacob et d’Ésaü », ce que le lecteur sait depuis longtemps, Rachi écrit simplement : « Je ne sais pas ce que cela vient nous apprendre. » Il aurait pu se taire et passer au verset suivant. Il a préféré laisser une trace de son ignorance. Le plus grand des commentateurs nous enseigne ainsi, en une ligne, que dire « je ne sais pas » fait partie de l’étude.` },
  loin: `Les petits-fils de Rachi (Rabbénou Tam, le Rachbam) et leurs élèves, les Tossafistes, ont poursuivi son œuvre en France et en Allemagne. Leurs notes (Tossefot) entourent le texte du Talmud sur chaque page, face au commentaire de Rachi.`,
  v: {
      sc: [
        '« Pourquoi D.ieu a mis un arbre s’il ne fallait pas y toucher ? » Ton enfant attend. Tu sens monter une réponse toute faite, celle qu’on t’avait donnée, et à laquelle tu n’as jamais cru.',
        'Tu pourrais aussi dire : « Je ne sais pas. On cherche ? »'
      ],
      pq: [
        'Tu serais en bonne compagnie. Rachi vivait à Troyes, en Champagne, il y a plus de neuf cents ans. Aucun commentaire de la Torah n’est plus étudié que le sien. Et devant une phrase dont il ne voyait pas l’utilité, il l’a simplement avoué par écrit (sur Béréchit 28:5).',
        'Le Talmud en fait un conseil : « Habitue ta langue à dire : je ne sais pas » (Berakhot 4a). Sinon, de fil en aiguille, on finit par inventer.',
        'C’est aussi une façon de lire. Rachi écrit parce que quelque chose, dans le verset, l’a arrêté. Quand tu étudies avec lui, tu cherches d’abord ce qui l’a gêné. Un détail bizarre dans la Torah est une porte.'
      ],
      ess: 'Prends un verset de la paracha et note une chose qui t’étonne, une seule. Tu viens de faire la moitié du travail de Rachi.', go: ['paracha', 'La paracha de la semaine'],
      m: '« Je ne sais pas » est une réponse juive.' },
  src: { ref: 'Pirké Avot 4:1', txt: 'Qui est sage ? Celui qui apprend de tout homme.' },
  defi: 'Lis le commentaire de Rachi sur le premier verset de la Torah (Béréchit 1:1). Pourquoi la Torah commence-t-elle par la création ?',
  q: 'Quelle question te poses-tu sur la Torah que personne ne t’a jamais expliquée ?',
  quiz: { q: 'Dans quelle ville vivait Rachi ?', o: ['Troyes', 'Cordoue', 'Vilnius'], r: 0,
    x: 'À Troyes, en Champagne, au XIᵉ siècle.' } },
/* ───────── LE TEMPS JUIF ───────── */
{ id: 'chabbat', p: 'temps', t: 'Chabbat, quand rien n’est prêt', d: 4,
  k: 'Un jour par semaine, on cesse de transformer le monde pour simplement y être.',
  e: [
    `Chabbat commence le vendredi soir, un peu avant le coucher du soleil, et se termine le samedi soir à la tombée de la nuit. Pendant 25 heures environ, on s’arrête.`,
    `La Torah le formule de deux façons : <b>Zakhor</b>, « Souviens-toi du jour du Chabbat » (Chemot 20:8), et <b>Chamor</b>, « Garde le jour du Chabbat » (Devarim 5:12). Se souvenir : les bougies, le Kiddouch, les repas, le chant. Garder : s’abstenir des 39 catégories de travaux créateurs (<i>melakhot</i>) décrites par la Michna.`,
    `Le philosophe Abraham Heschel l’a appelé « un palais dans le temps » : là où d’autres civilisations ont bâti des cathédrales, le judaïsme sanctifie un moment.`,
    `Vu de l’extérieur, Chabbat ressemble à une liste d’interdits. Vécu de l’intérieur, c’est surtout ce que ces limites libèrent : une soirée où personne ne regarde l’heure, une conversation qui va jusqu’au bout, un après-midi sans rien à produire. Pendant un jour, tu n’as rien à prouver. Le monde tient debout sans toi, et tu peux enfin le regarder.`
  ],
  a: {
    r: [
      `Les 39 melakhot sont tirées des travaux nécessaires à la construction du Michkan (le sanctuaire). Le critère n’est pas l’effort, mais la création : allumer, écrire, cuire, construire. Chabbat rappelle que l’homme n’est pas le maître absolu du monde.`,
      `La Torah donne deux raisons différentes au même commandement. Dans Chemot, Chabbat rappelle la création : D.ieu s’est arrêté. Dans Devarim, il rappelle la sortie d’Égypte : un esclave ne peut pas s’arrêter. L’une parle du monde, l’autre de la liberté. C’est pourquoi le repos est dû à tous dans la maison, y compris au serviteur, à l’étranger et aux animaux (Devarim 5:14).`
    ],
    c: [
      `Le vendredi soir, la table est mise, les bougies brillent, on se parle sans téléphone. Beaucoup de gens qui redécouvrent le judaïsme disent que c’est par Chabbat que tout a commencé. Tu n’as pas besoin de tout faire : un seul repas peut changer ta semaine.`,
      `La première fois, le silence peut mettre mal à l’aise. On cherche son téléphone, on ne sait pas quoi faire de ses mains. Puis, souvent vers la fin du repas, quelque chose se détend. Garde ce moment en mémoire : c’est lui qui te donnera envie de recommencer.`
    ],
    p: [
      `Pour commencer : allume deux bougies le vendredi avant le coucher du soleil, fais un repas avec deux pains (‘hallot) et du vin ou du jus de raisin, et éteins ton téléphone pendant le dîner. Le calendrier te donne l’heure d’allumage.`,
      `Prépare ce qui te fera du bien : une nappe, un plat que tu aimes, un livre posé d’avance, une personne invitée. Préviens tes proches que tu ne répondras pas pendant deux heures. Les débuts les plus solides sont petits et répétés : un même geste, chaque vendredi, pendant un mois.`
    ]
  },
  h: { t: `L’épice secrète`, s: `Talmud, Chabbat 119a`,
    x: `Un empereur romain demande à Rabbi Yehochoua ben ‘Hanania : « Pourquoi vos plats de Chabbat sentent-ils si bon ? » Il répond : « Nous avons une épice, elle s’appelle Chabbat. Nous l’y mettons, et le parfum se répand. — Donne-m’en ! — Elle agit pour celui qui garde le Chabbat. Pour celui qui ne le garde pas, elle n’a aucun effet. » On peut recopier la recette, le menu, la vaisselle. Le goût, lui, vient du jour.` },
  loin: `Les 39 melakhot sont énumérées dans la Michna (Chabbat 7:2). On ajoute des règles rabbiniques (comme le mouktsé) pour protéger l’esprit du jour. La sauvegarde de la vie passe avant tout : pour sauver une vie, on transgresse le Chabbat (Yoma 85b).`,
  v: {
      sc: [
        'Vendredi, fin de journée. Tu as encore le manteau sur le dos, un message resté sans réponse, et la vaisselle du matin dans l’évier. Rien n’est prêt. Tu regardes l’heure et tu te dis : pas cette semaine.',
        'Puis tu craques une allumette. Deux flammes, une main devant les yeux, quelques mots. La vaisselle est toujours là. Pourtant la pièce n’est plus la même, et ton enfant, qui courait partout, s’est arrêté pour regarder.'
      ],
      pq: [
        'La Torah donne une raison très simple à ce moment : « Souviens-toi que tu as été esclave en Égypte » (Devarim 5:15). Un esclave se reconnaît à une chose : ce n’est pas lui qui décide quand il s’arrête.',
        'Voilà pourquoi Chabbat arrive à l’heure, que tu aies fini ou non. Si l’on attendait d’avoir tout terminé, on ne s’arrêterait jamais. Le vendredi soir, on fait comme si tout était fait. Et pendant un jour, c’est vrai.',
        'De là viennent aussi les interdits. Allumer, écrire, cuisiner : tout ce qui transforme le monde attend demain soir. La halakha demande le jour entier, avec ses détails, et cela s’apprend peu à peu. Mais on y entre toujours par la même porte : un vendredi, une table, des gens que l’on aime.'
      ],
      ess: 'Vendredi, allume avant l’heure indiquée, et range ton téléphone dans une autre pièce le temps du repas. Regarde ce qui se passe quand personne ne le cherche plus.', go: ['vendredi', 'Préparer ma table'],
      m: 'Chabbat n’attend pas que tout soit prêt. Il arrive, et c’est prêt.' },
  src: { ref: 'Ahad Haam', txt: 'Plus que le peuple juif n’a gardé le Chabbat, c’est le Chabbat qui a gardé le peuple juif.' },
  defi: 'Ce vendredi, allume les bougies (ou assiste à l’allumage) et fais un repas sans écran.',
  q: 'De quoi aurais-tu besoin de t’arrêter une fois par semaine ?',
  quiz: { q: 'Combien de catégories de travaux sont interdites le Chabbat selon la Michna ?', o: ['10', '39', '613'], r: 1,
    x: '39 melakhot, liées à la construction du sanctuaire (Michna Chabbat 7:2).' } },
{ id: 'calendrier', p: 'temps', t: 'Pourquoi les fêtes changent de date', d: 4,
  k: 'Un calendrier qui suit la lune et le soleil, où chaque jour commence le soir.',
  e: [
    `Dans la Torah, « il y eut un soir, il y eut un matin : un jour » (Béréchit 1:5). C’est pourquoi le jour juif commence <b>au coucher du soleil</b> : Chabbat et les fêtes commencent la veille au soir.`,
    `Les mois suivent la <b>lune</b> : chaque mois commence avec la nouvelle lune (<i>Roch ‘Hodech</i>) et dure 29 ou 30 jours. Mais les fêtes doivent rester dans leur saison (Pessah au printemps). On ajoute donc un mois, <b>Adar II</b>, sept années sur dix-neuf.`,
    `Les mois : Tichri, ‘Hechvan, Kislev, Tévet, Chevat, Adar, Nissan, Iyar, Sivan, Tamouz, Av, Eloul. L’année en cours est <b>5787</b>, qui compte justement un Adar II.`,
    `Ce double réglage, sur la lune et sur le soleil, donne au calendrier sa souplesse. Les dates semblent bouger d’une année à l’autre sur ton agenda, mais elles sont fixes dans le calendrier hébraïque : Pessa’h tombe toujours le 15 Nissan, un soir de pleine lune. D’ailleurs, si tu lèves les yeux un soir de Séder ou à l’entrée de Soukkot, la lune est ronde.`
  ],
  a: {
    r: [
      `L’année se compte depuis la création selon la tradition. Le calendrier est fixé par calcul depuis le IVᵉ siècle (Hillel II) ; avant, les mois étaient proclamés par le tribunal sur témoignage de la nouvelle lune.`,
      `Un cycle de dix-neuf ans compte 235 mois lunaires, et cela correspond presque exactement à dix-neuf années solaires. C’est cette coïncidence astronomique qui permet d’ajouter un mois sept fois par cycle, et de garder les fêtes dans leur saison sans jamais observer le ciel.`
    ],
    c: [
      `La lune décroît, disparaît, puis renaît : c’est l’image du peuple juif, qui a connu des éclipses et s’est toujours renouvelé. Chaque Roch ‘Hodech est une petite occasion de recommencer.`,
      `Vivre avec deux calendriers, c’est vivre dans deux temps. L’un fixe les réunions et les échéances. L’autre te demande où tu en es : est-ce le temps de se réjouir, de réparer, de compter les jours, de se souvenir ? Il y a là une aide précieuse pour ne pas laisser les années se ressembler.`
    ],
    p: [
      `Note dans ton agenda le prochain Roch ‘Hodech et la prochaine fête (voir le calendrier). Le jour venu, prends une minute pour choisir une résolution pour le mois.`,
      `Commence par deux dates : ton anniversaire hébraïque et, si tu as perdu un proche, l’anniversaire de son décès selon le calendrier juif. Ce jour-là, l’usage est d’allumer une bougie, de donner de la tsedaka et d’étudier quelque chose à sa mémoire. LumiJ peut calculer ces dates pour toi dans l’espace Vivre.`
    ]
  },
  h: { t: `Le bâton de Rabbi Yehochoua`, s: `Michna Roch Hachana 2:9`,
    x: `Une année, deux maîtres ne sont pas d’accord sur la date de la nouvelle lune, donc sur celle de Kippour. Rabban Gamliel, qui préside le tribunal, ordonne à Rabbi Yehochoua : « Viens chez moi avec ton bâton et ta bourse le jour qui serait Kippour selon ton calcul. » Rabbi Yehochoua est bouleversé, mais il vient. Rabban Gamliel se lève, l’embrasse sur le front et lui dit : « Viens en paix, mon maître et mon élève. Mon maître en sagesse, mon élève parce que tu as accepté ma décision. » Le temps juif est un temps partagé, même quand cela coûte.` },
  loin: `Le premier mois de l’année selon la Torah est Nissan, « le mois de la sortie d’Égypte » (Chemot 12:2), alors que le Nouvel An (Roch Hachana) tombe en Tichri. La Michna (Roch Hachana 1:1) cite quatre « nouvel an » différents, chacun pour un domaine.`,
  v: {
      sc: [
        'Tu poses un jour de congé pour une fête. « Encore ? L’an dernier, ce n’était pas à cette date », dit ton responsable. Tu réponds que cela change tous les ans. Tu ne sais pas très bien pourquoi.'
      ],
      pq: [
        'En réalité, les dates juives ne bougent pas. Pessa’h tombe toujours le 15 Nissan. Seulement, nos mois suivent la lune. Le soir du Séder, sors sur le balcon : si le ciel est dégagé, elle est pleine.',
        'Mais douze lunes font une année trop courte, et la Torah demande que Pessa’h reste au printemps (Devarim 16:1). On ajoute donc un mois, sept années sur dix-neuf. Les fêtes reculent un peu, puis reviennent à leur saison.',
        'Ce calendrier a été donné en Égypte, avant même la sortie : « Ce mois sera pour vous le premier des mois » (Chemot 12:2). Pourquoi si tôt ? Un commentateur italien, Sforno, remarque qu’un esclave ne possède pas ses heures. « Désormais, explique-t-il, les mois seront à vous. »'
      ],
      ess: 'Trouve ta date de naissance dans le calendrier hébraïque, et celle d’une personne que tu aimes.', go: ['calendrier', 'Ouvrir le calendrier'],
      m: 'La liberté a commencé par un calendrier.' },
  src: { ref: 'Béréchit (Genèse) 1:5', txt: 'Il y eut un soir, il y eut un matin : un jour.' },
  defi: 'Trouve ta date de naissance dans le calendrier hébraïque (ton anniversaire hébraïque).',
  q: 'Si chaque jour commençait le soir, comment préparerais-tu ta journée ?',
  quiz: { q: 'Quand commence un jour dans le calendrier juif ?', o: ['À minuit', 'Au lever du soleil', 'Au coucher du soleil'], r: 2,
    x: '« Il y eut un soir, il y eut un matin » : le jour commence le soir.' } },
{ id: 'fetes', p: 'temps', t: '« On fait quoi, cette année ? »', d: 4,
  k: 'Chaque fête est une étape d’un même voyage : de la liberté à la Torah, de la Torah à la joie.',
  e: [
    `À l’automne, <b>Roch Hachana</b> (Nouvel An, le chofar) et <b>Yom Kippour</b> (jour du pardon et du jeûne) ouvrent l’année par l’introspection. Puis <b>Soukkot</b>, sept jours sous une cabane fragile, rappelle la protection divine dans le désert, et se conclut par <b>Sim’hat Torah</b>.`,
    `En hiver, <b>‘Hanouka</b> célèbre la lumière qui résiste (huit jours, une bougie de plus chaque soir) et <b>Pourim</b> la délivrance racontée dans le livre d’Esther.`,
    `Au printemps, <b>Pessa’h</b> célèbre la sortie d’Égypte (le Séder, la matsa) ; sept semaines plus tard, <b>Chavouot</b> célèbre le don de la Torah. Pessa’h, Chavouot et Soukkot sont les trois fêtes de pèlerinage.`,
    `D’autres dates complètent l’année : des jours de jeûne qui gardent la mémoire des malheurs, comme Ticha Beav, et des jours récents, comme Yom Hachoah ou Yom Haatsmaout. Aucune fête ne se réduit à une commémoration. On ne regarde pas la sortie d’Égypte de loin, on mange le pain de ceux qui sont partis. On ne parle pas de la fragilité, on dort sous des branchages.`
  ],
  a: {
    r: [
      `Les fêtes de la Torah (Vayikra 23) suivent un double rythme : agricole (moissons, récoltes) et historique (sortie d’Égypte, Sinaï, désert). ‘Hanouka et Pourim sont d’institution rabbinique, plus tardives. Les jours de fête de la Torah, les travaux sont interdits comme le Chabbat, à l’exception de ce qui sert à préparer le repas du jour ; Yom Kippour, lui, suit les règles du Chabbat.`,
      `Regarde comme chaque fête travaille avec un objet : un chofar, une cabane, une flamme, un rouleau, un pain sans levain. La pensée passe par les mains et par le corps. C’est aussi ce qui permet à un enfant de trois ans et à un érudit de vivre la même soirée, chacun à sa hauteur.`
    ],
    c: [
      `L’année juive te fait passer par toutes les émotions : la gravité de Kippour, la joie de Soukkot, l’espoir de ‘Hanouka, la liberté de Pessa’h. C’est une pédagogie : on apprend en vivant, pas seulement en lisant.`,
      `Il est possible qu’une fête te rende triste, parce qu’elle rappelle quelqu’un qui n’est plus à table. Cela arrive à beaucoup de gens et cela fait partie de la fête. Reprendre la mélodie d’un absent, c’est une façon de lui garder sa place.`
    ],
    p: [
      `Choisis une seule fête cette année et vis-la pleinement : un Séder de Pessa’h, l’allumage de ‘Hanouka, la lecture de la Méguila à Pourim. Les dates sont dans le calendrier.`,
      `Deux semaines avant la fête choisie, pose-toi trois questions : avec qui, où, et quel est le geste que je veux vraiment vivre ? Un seul geste bien préparé marque plus qu’un programme complet. La page de chaque fête te propose une idée pour une première fois.`
    ]
  },
  h: { t: `La nuit où Jérusalem brillait`, s: `Michna Soucca 5:1-4`,
    x: `Pendant Soukkot, au temps du Temple, on fêtait la puisée de l’eau. On allumait d’immenses candélabres, avec des mèches faites de vieux vêtements des prêtres, et la Michna raconte qu’aucune cour de Jérusalem ne restait dans l’obscurité. Des hommes connus pour leur piété dansaient en jonglant avec des torches, et les Lévites jouaient sur les marches. Celui qui n’a pas vu cette joie, dit le texte, n’a jamais vu de joie. Les gens les plus sérieux de la ville étaient ceux qui dansaient.` },
  loin: `Les 49 jours entre Pessa’h et Chavouot sont comptés un par un (le Omer) : la liberté physique n’est complète qu’avec la liberté intérieure que donne la Torah. Hors d’Israël, on ajoute un jour à la plupart des fêtes de la Torah, un usage hérité de l’époque où la date était annoncée depuis Jérusalem.`,
  v: {
      sc: [
        'Message sur le groupe de la famille, trois jours avant : « On fait quoi pour la fête ? » Une cousine propose d’apporter un dessert. Quelqu’un demande si c’est bien celle où l’on mange du fromage.',
        'L’an dernier, tout le monde est venu et c’était bon. En partant, ton neveu a demandé ce que l’on fêtait.'
      ],
      pq: [
        'La Michna donne une consigne pour le soir de Pessa’h : « À chaque génération, chacun doit se voir comme s’il était lui-même sorti d’Égypte » (Pessa’him 10:5). On te demande d’en être.',
        'Voilà pourquoi chaque fête te met quelque chose entre les mains. Un pain sans levain, une cabane, une flamme de plus chaque soir, un son de chofar qui te traverse. Un enfant de trois ans y entre par là, et un grand savant aussi.',
        'Pour Soukkot, la Torah précise même qui doit se réjouir avec toi : ton fils, ta fille, mais aussi l’étranger, l’orphelin et la veuve (Devarim 16:14). Une fête où il manque quelqu’un que l’on aurait pu inviter n’est pas tout à fait prête.'
      ],
      ess: 'Pour la prochaine fête, réponds avant les autres sur le groupe. Propose un seul geste à faire ensemble, et une personne à inviter.', go: ['calendrier', 'Voir la prochaine fête'],
      m: 'On ne regarde pas une fête, on y entre.' },
  src: { ref: 'Vayikra (Lévitique) 23:2', txt: 'Les fêtes de l’Éternel, que vous proclamerez comme convocations saintes : ce sont mes fêtes.' },
  defi: 'Regarde la prochaine fête dans le Calendrier et lis sa signification. Prévois une chose concrète à faire ce jour-là.',
  q: 'Quel souvenir (même vague) as-tu d’une fête juive ? Qu’est-ce qu’il évoque pour toi ?',
  quiz: { q: 'Quelle fête célèbre le don de la Torah ?', o: ['Pessa’h', 'Chavouot', 'Soukkot'], r: 1,
    x: 'Chavouot, sept semaines après Pessa’h.' } },
/* ───────── PRIER ET BÉNIR ───────── */
{ id: 'pourquoi-prier', p: 'priere', t: 'Une prière dans la voiture', d: 4,
  k: 'La prière juive n’est pas d’abord une demande : c’est un travail sur soi devant D.ieu.',
  e: [
    `Le mot hébreu pour « prier », <i>lehitpalel</i>, est une forme réfléchie : il évoque le fait de <b>se juger soi-même</b>, de s’examiner. Prier, c’est se tenir devant D.ieu et se regarder en vérité.`,
    `Le Talmud appelle la prière « le service du cœur » (Taanit 2a). Depuis la destruction du Temple, les prières remplacent les offrandes : <b>Cha’harit</b> le matin, <b>Min’ha</b> l’après-midi, <b>Arvit</b> le soir.`,
    `La prière centrale est la <b>Amida</b> (« debout »), aussi appelée Chemoné Esré. Elle comprend des louanges, des demandes et des remerciements.`,
    `Alors, pourquoi demander quelque chose à D.ieu, s’Il sait déjà ce dont j’ai besoin ? Beaucoup de maîtres répondent que la prière agit d’abord sur celui qui prie. En mettant des mots sur un manque, on découvre ce qui compte vraiment. On sort de l’inquiétude vague pour entrer dans une relation. Et parfois, au milieu d’une demande, on s’aperçoit que l’on connaît déjà le premier pas à faire.`
  ],
  a: {
    r: [
      `Le Talmud (Berakhot 26b) rattache les trois prières aux patriarches : Abraham le matin, Isaac l’après-midi, Jacob le soir. Le texte fixe, rédigé par les Hommes de la Grande Assemblée, permet à chacun de prier même sans trouver ses mots.`,
      `Une tension traverse toute la tradition : le texte fixe et l’élan intérieur, le <i>keva</i> et la <i>kavana</i>. Trop de fixe, et les mots deviennent mécaniques. Trop d’élan, et l’on ne prie que les jours d’inspiration. La Michna le dit nettement : « Ne fais pas de ta prière une routine » (Pirké Avot 2:13), et elle maintient pourtant des heures précises.`
    ],
    c: [
      `Tu n’as pas besoin de savoir l’hébreu ni d’être « croyant parfait » pour parler à D.ieu. Les Psaumes sont pleins de cris, de doutes, de colère. Dans le judaïsme, on peut prier dans sa propre langue, avec ses propres mots.`,
      `Certains jours, rien ne vient. Tu lis, et tu ne ressens rien. Ces jours-là comptent aussi. On ne juge pas une amitié à une seule conversation un peu plate ; on revient, et la relation se construit dans ce retour.`
    ],
    p: [
      `Commence par trois minutes par jour : un merci, une demande, un engagement. À ton rythme, ajoute des textes du siddour (livre de prière).`,
      `Choisis un endroit et une heure, toujours les mêmes : près d’une fenêtre, avant le premier café. Pose ton téléphone dans une autre pièce. Commence par une phrase du siddour ou d’un psaume, puis parle avec tes mots, puis reste une minute en silence. Le silence fait partie de la prière.`
    ]
  },
  h: { t: `Trop long ou trop court ?`, s: `Talmud, Berakhot 34a`,
    x: `Un élève dirige la prière devant Rabbi Éliézer et n’en finit plus. Les autres soupirent. Le maître répond : « Est-il plus long que Moïse, qui pria quarante jours et quarante nuits ? » Un autre jour, un élève va très vite. Nouveaux soupirs. « Est-il plus bref que Moïse, dit Rabbi Éliézer, quand il pria pour sa sœur malade : D.ieu, de grâce, guéris-la, de grâce ? » Cinq petits mots en hébreu. La longueur ne dit rien de la prière.` },
  loin: `Rabbi Nahman de Breslev recommandait le « hitbodedout » : parler seul à seul à D.ieu, dans sa langue, chaque jour, comme on parle à un ami. Ce n’est pas un substitut à la prière fixe, mais un complément intime.`,
  v: {
      sc: [
        'Le parking d’un hôpital, un soir. Tu as coupé le moteur et tu ne descends pas encore. Tu t’entends dire, tout bas : « S’il Te plaît. »',
        'Tu ne sais pas très bien à qui tu parles. Tu n’as pas de livre, et pas les bons mots.'
      ],
      pq: [
        'Il y a trois mille ans, une femme nommée ‘Hanna a prié à peu près comme cela. « Seules ses lèvres remuaient, on n’entendait pas sa voix » (I Samuel 1:13). Le prêtre qui la regardait l’a prise pour une femme ivre.',
        'Les Sages, eux, sont allés apprendre chez elle comment on prie (Berakhot 31a). Lorsqu’on dit la Amida, encore aujourd’hui, on remue les lèvres et on parle bas, comme ‘Hanna.',
        'Il existe aussi des textes fixes et trois rendez-vous, matin, après-midi et soir. Ils servent les jours où l’on n’a pas de mots, et ceux où l’on n’a pas envie. Et la Michna permet de dire le Chema et la Amida dans toute langue (Sota 7:1). Tu peux donc commencer en français.'
      ],
      ess: 'Ce soir, trois phrases à voix basse. Un merci, une demande, et une chose que tu feras demain.',
      m: 'Une prière peut tenir dans un souffle.' },
  src: { ref: 'Tehilim (Psaumes) 145:18', txt: 'L’Éternel est proche de tous ceux qui l’invoquent, de tous ceux qui l’invoquent en vérité.' },
  defi: 'Prends trois minutes aujourd’hui pour parler à D.ieu avec tes mots : un merci, une demande, un engagement.',
  q: 'Si tu pouvais dire une seule chose à D.ieu aujourd’hui, ce serait quoi ?',
  quiz: { q: 'Comment s’appellent les trois prières quotidiennes ?', o: ['Cha’harit, Min’ha, Arvit', 'Kiddouch, Havdala, Amida', 'Chema, Hallel, Kaddich'], r: 0,
    x: 'Matin, après-midi et soir.' } },
{ id: 'brakhot', p: 'priere', t: 'Deux secondes avant le café', d: 4,
  k: 'Une bénédiction transforme un geste ordinaire en moment conscient.',
  e: [
    `Une <b>brakha</b> (bénédiction) commence toujours par la même formule : <span class="he">בָּרוּךְ אַתָּה ה' אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם</span> — « Béni sois-Tu, Éternel notre D.ieu, Roi du monde ».`,
    `On dit une brakha avant de manger, après avoir mangé, en voyant un arc-en-ciel, en entendant le tonnerre, en mettant un vêtement neuf… Le sage Rabbi Méir enseignait qu’on doit dire <b>cent bénédictions</b> par jour (Mena’hot 43b).`,
    `Avant le pain : <i>hamotsi le’hem min haarets</i> (« qui fait sortir le pain de la terre »). Pour la plupart des autres aliments et boissons : <i>chéhakol nihya bidvaro</i> (« par la parole de qui tout existe »).`,
    `Regarde comment la phrase est construite. Elle commence par « Tu », comme on s’adresse à quelqu’un de proche, puis passe à « Roi du monde », immense et lointain. En une ligne, la brakha tient ensemble les deux : une présence à qui l’on parle, et une grandeur qui nous dépasse. Elle prend deux secondes, et elle crée un petit espace entre l’envie et le geste.`
  ],
  a: {
    r: [
      `Le Talmud (Berakhot 35a) dit que profiter de ce monde sans bénédiction revient à prendre quelque chose qui ne nous appartient pas. La brakha reconnaît la source de ce qu’on reçoit.`,
      `Il existe trois grandes familles de brakhot : celles que l’on dit avant de profiter de quelque chose (manger, sentir un parfum), celles qui accompagnent une mitsva, et celles qui répondent à un événement, une nouvelle, un paysage. On en dit une même pour une mauvaise nouvelle : la Michna enseigne de bénir pour le mal comme pour le bien (Berakhot 9:5). Remercier n’y est plus possible, reconnaître l’est encore.`
    ],
    c: [
      `Dire merci rend heureux : c’est une évidence que la psychologie redécouvre aujourd’hui. Cent fois par jour, la brakha t’invite à remarquer ce que tu as.`,
      `Essaie de te souvenir du dernier verre d’eau que tu as vraiment goûté. La plupart du temps, nous avalons sans y être. La brakha ne change pas l’eau. Elle te rend présent au moment où tu la bois.`
    ],
    p: [
      `Choisis un repas par jour et dis la brakha avant. Le texte et la phonétique sont dans l’espace Vivre. Dans la prière, on prononce le nom divin « Ado-naï » ; en dehors, en lisant ou en apprenant, on dit « Hachem » (« le Nom »).`,
      `Pour t’en souvenir, relie-la à un geste que tu fais déjà : le café du matin, par exemple, avec « chéhakol ». Une semaine sur ce seul moment, puis ajoute le déjeuner. Le carnet de bénédictions de LumiJ fonctionne sans connexion : tu peux l’ouvrir à table.`
    ]
  },
  h: { t: `L’addition d’Abraham`, s: `Talmud, Sota 10b`,
    x: `Abraham avait ouvert sa tente aux voyageurs. Quand ses invités avaient bien mangé, ils se levaient pour le remercier. « Est-ce de ce qui est à moi que vous avez mangé ? leur disait-il. Vous avez mangé de ce qui appartient au D.ieu du monde. Remerciez Celui qui a parlé, et le monde fut. » C’est ainsi, raconte le Talmud, qu’il fit connaître le nom de D.ieu : sans discours, à la fin d’un repas, en détournant vers plus grand que lui les compliments qu’on lui adressait.` },
  loin: `Il existe six bénédictions principales sur la nourriture : hamotsi (pain), mezonot (céréales), hagafen (vin), haets (fruits des arbres), haadama (fruits de la terre), chéhakol (le reste). Après le pain, on récite le Birkat Hamazone, une bénédiction que la Torah elle-même demande (Devarim 8:10).`,
  v: {
      sc: [
        'Le café du matin, debout, une main sur le téléphone. Tu poses la tasse. Elle est vide, et tu ne te souviens pas de l’avoir bue.'
      ],
      pq: [
        'Le Talmud remarque que deux versets se contredisent. L’un dit : « À l’Éternel est la terre et ce qu’elle contient. » L’autre : « La terre, Il l’a donnée aux hommes. » Alors, à qui est-elle ?',
        'Rabbi Lévi répond que les deux sont vrais. Le premier parle d’avant la bénédiction, le second d’après (Berakhot 35a-b). La même tasse, sur la même table : pendant deux secondes, elle est encore à Lui. Tu dis quelques mots, et Il te la donne.',
        'Une <b>brakha</b> commence par « Béni sois-Tu ». On dit « Tu » au Créateur du monde, à propos d’un café. Rabbi Méir comptait cent bénédictions par jour (Mena’hot 43b). Commence par une.'
      ],
      ess: 'Demain matin, pose le téléphone, prends la tasse dans la main et dis la brakha « chéhakol » avant la première gorgée.', go: ['benedictions', 'Le texte, en hébreu et en phonétique'],
      m: 'Entre l’envie et la première gorgée, il y a la place d’un merci.' },
  src: { ref: 'Devarim (Deutéronome) 8:10', txt: 'Tu mangeras, tu seras rassasié, et tu béniras l’Éternel ton D.ieu.' },
  defi: 'Dis une brakha avant un repas aujourd’hui.',
  q: 'Pour quoi pourrais-tu dire merci aujourd’hui, que tu considères d’habitude comme acquis ?',
  quiz: { q: 'Quelle brakha dit-on avant de manger du pain ?', o: ['Chéhakol', 'Hamotsi', 'Hagafen'], r: 1,
    x: 'Hamotsi le’hem min haarets.' } },
{ id: 'mode-ani', p: 'priere', t: 'Avant le téléphone', d: 4,
  k: 'Le premier et le dernier mot de la journée : Modé Ani le matin, le Chema le soir.',
  e: [
    `Au réveil, avant même de se lever, on dit <b>Modé Ani</b> (<b>Moda Ani</b> pour une femme) : « Je te remercie, Roi vivant et éternel, de m’avoir rendu mon âme avec bienveillance ; grande est Ta fidélité. »`,
    `Le premier mot de la journée est donc <b>merci</b>. Le texte ne contient pas le nom de D.ieu : on peut le dire avant de se laver les mains.`,
    `Le soir, au coucher, on dit le <b>Chema</b>. Ainsi la journée est encadrée : elle s’ouvre sur la gratitude et se ferme sur la confiance.`,
    `Ce texte est assez récent à l’échelle de la tradition : on le trouve dans des écrits du XVIᵉ siècle. Mais son idée est ancienne. Chaque soir, on confie son âme comme on dépose un objet précieux, et chaque matin, on la reçoit de nouveau. Il se termine par une surprise : « grande est Ta fidélité ». On s’attend à parler de notre confiance en D.ieu ; ce sont les mots de Sa confiance en nous. Si tu t’es réveillé, c’est que l’on compte encore sur toi.`
  ],
  a: {
    r: [
      `Le sommeil est considéré par le Talmud comme « un soixantième de la mort » (Berakhot 57b). Se réveiller est donc un don renouvelé, d’où le remerciement pour l’âme « rendue ».`,
      `L’ordre des mots est parlant. L’hébreu dit <i>modé ani</i>, « reconnaissant, moi », et non « moi, je remercie ». La gratitude passe avant le « je ». Le même verbe signifie aussi « avouer, reconnaître » : dire merci, c’est admettre que l’on n’a pas tout fait tout seul.`
    ],
    c: [
      `Imagine que ta première pensée chaque matin soit « merci d’être vivant » plutôt que « encore une journée ». Ces dix secondes changent la couleur du jour.`,
      `Il y a des matins lourds, où l’on n’a envie de remercier pour rien. Dis-le quand même, doucement, sans te forcer à y croire. Ces mots n’exigent pas que tout aille bien. Ils constatent seulement qu’un jour t’est donné, et qu’il n’est pas encore écrit.`
    ],
    p: [
      `Colle le texte du Modé Ani près de ton lit ou mets-le en fond d’écran. Ajoute la pratique dans l’espace Vivre pour la cocher chaque jour.`,
      `Le soir, prépare le matin : pose ton téléphone loin du lit et une petite carte avec le texte à sa place. Au coucher, prends aussi une minute pour refermer la journée : une chose dont tu es content, une chose à réparer demain, puis le Chema.`
    ]
  },
  h: { t: `La première à dire merci`, s: `Talmud, Berakhot 7b`,
    x: `Selon Rabbi Chimon bar Yo’haï, depuis la création du monde, personne n’avait remercié D.ieu, jusqu’à ce que Léa le fasse. À la naissance de son quatrième fils, elle dit : « Cette fois, je remercierai l’Éternel », et elle l’appela Yehouda, d’un verbe qui veut dire remercier. De Yehouda vient le mot « juif ». Le nom que nous portons contient donc, depuis une mère qui se sentait mal aimée, le mot merci.` },
  loin: `Après le Modé Ani, on fait la netilat yadayim (ablution des mains : trois fois en alternance sur chaque main, avec un récipient), puis on dit les bénédictions du matin (Birkot Hacha’har). Le Chema du coucher est suivi de la bénédiction Hamapil.`,
  v: {
      sc: [
        'Le réveil sonne. Un œil encore fermé, ton pouce a déjà trouvé l’écran. Un mail du travail, une mauvaise nouvelle, la photo de vacances de quelqu’un d’autre. Tu n’as pas posé un pied par terre, et la journée appartient déjà aux autres.'
      ],
      pq: [
        'Il existe une phrase pour cet instant précis. Douze mots en hébreu, que l’on dit au lit, avant même de se laver les mains : « Je Te remercie, Roi vivant et éternel, de m’avoir rendu mon âme avec bienveillance ; grande est Ta fidélité. »',
        'En hébreu, on dit <i>modé ani</i>, ou <i>moda ani</i> pour une femme. Mot à mot : « reconnaissant, moi ». Le merci arrive avant le « je ».',
        'Et regarde la fin. On s’attendrait à y lire que nous avons confiance en D.ieu. Beaucoup y entendent l’inverse : si ton âme t’a été rendue ce matin, c’est que Lui compte encore sur toi.'
      ],
      ess: 'Ce soir, mets le téléphone à charger hors de portée du lit. Demain, dis d’abord ces douze mots.', go: ['g-mode-ani', 'Le texte, en hébreu et en phonétique'],
      m: 'Le premier mot de la journée est merci. « Moi » vient après.' },
  src: { ref: 'Eikha (Lamentations) 3:23', txt: 'Elles se renouvellent chaque matin : grande est Ta fidélité.' },
  defi: 'Demain matin, dis Modé Ani avant de prendre ton téléphone.',
  q: 'Quel serait le premier geste idéal de ta journée ?',
  quiz: { q: 'Pourquoi peut-on dire Modé Ani avant de se laver les mains ?', o: ['Parce qu’il est court', 'Parce qu’il ne contient pas le nom de D.ieu', 'Parce qu’on le dit à voix basse'], r: 1,
    x: 'Le texte ne mentionne pas le nom divin.' } },
/* ───────── VIVRE LA TORAH ───────── */
{ id: 'mitsvot', p: 'vivre', t: '« Et le reste, alors ? »', d: 4,
  k: 'Une mitsva n’est pas une contrainte extérieure : c’est un lien entre toi et D.ieu, et entre toi et les autres.',
  e: [
    `La Torah contient <b>613 mitsvot</b> (commandements) selon le Talmud (Makot 23b) : 248 positives (« fais ») et 365 négatives (« ne fais pas »). Beaucoup concernent le Temple ou la terre d’Israël et ne s’appliquent pas aujourd’hui.`,
    `Il y a des mitsvot <b>entre l’homme et D.ieu</b> (Chabbat, prière, cacherout) et des mitsvot <b>entre l’homme et son prochain</b> (honnêteté, bonté, ne pas médire). Les deux sont également la Torah.`,
    `Dans la pensée hassidique, on rapproche le mot <i>mitsva</i> du mot araméen <i>tsavta</i>, « lien » : chaque mitsva relie.`,
    `On traduit <i>mitsva</i> par « commandement », et c’est exact : quelqu’un demande, quelqu’un répond. Dans la langue courante, le mot désigne aussi une bonne action. Entre les deux, il y a une nuance importante. Une bonne action dépend de mon humeur. Une mitsva m’attend même les jours où je n’en ai pas envie, et c’est cette constance qui finit par construire quelque chose.`
  ],
  a: {
    r: [
      `Le judaïsme part du principe que l’action forme l’être : « l’homme est façonné par ses actes » (Sefer Ha’hinoukh, mitsva 16). On ne devient pas généreux en y pensant, mais en donnant.`,
      `Le Talmud va jusqu’à dire que celui qui agit parce que cela lui est demandé est plus grand que celui qui agit de sa propre initiative (Kiddouchin 31a). L’idée heurte notre époque. Elle se comprend mieux si l’on pense à un parent qui se lève la nuit : il y a de la grandeur dans ce que l’on fait parce que l’on s’est engagé.`
    ],
    c: [
      `Chaque mitsva est un rendez-vous. Allumer une bougie, donner une pièce, dire merci : ce sont de petits gestes, mais ils disent « je suis là ».`,
      `Tu peux te sentir écrasé par le nombre : 613 ! Personne ne les accomplit toutes. Certaines concernent les prêtres, d’autres les agriculteurs d’Israël, d’autres les juges. C’est à l’échelle du peuple entier que l’ensemble est porté. Ta part est à ta taille.`
    ],
    p: [
      `Tu n’as pas à tout faire. Choisis une mitsva, fais-la bien, régulièrement, puis ajoutes-en une autre. C’est le principe de l’espace Vivre.`,
      `Pour choisir, mêle les deux dimensions : une mitsva tournée vers D.ieu et une tournée vers les autres. Par exemple, une brakha chaque jour et un appel chaque semaine à une personne seule. L’équilibre entre les deux évite bien des déséquilibres.`
    ]
  },
  h: { t: `De 613 à une seule`, s: `Talmud, Makot 23b-24a`,
    x: `Moïse, enseigne Rabbi Simlaï, a reçu 613 mitsvot. Puis vint David, qui les ramena à onze principes, dans le psaume 15 : marcher avec intégrité, dire la vérité dans son cœur… Isaïe les ramena à six. Michée, à trois : pratiquer la justice, aimer la bonté, marcher humblement avec ton D.ieu. Enfin ‘Habakouk les fit tenir en une seule : « Le juste vivra par sa fidélité. » Aucun d’eux n’a supprimé les autres. Chacun cherchait la porte par laquelle on peut entrer.` },
  loin: `Maïmonide a établi la liste des 613 mitsvot dans son Sefer Hamitsvot. Ben Azzaï enseigne : « Une mitsva en entraîne une autre, et une faute en entraîne une autre ; la récompense d’une mitsva, c’est la mitsva » (Pirké Avot 4:2).`,
  v: {
      sc: [
        '« Tu allumes les bougies, mais tu ne manges pas casher ? Ce n’est pas très logique. » La personne qui te dit cela ne fait ni l’un ni l’autre. Tu ne sais pas quoi répondre, et une partie de toi est d’accord avec elle.'
      ],
      pq: [
        'Le Talmud compte <b>613 mitsvot</b> (Makot 23b). Beaucoup ne peuvent plus s’accomplir depuis que le Temple n’existe plus. Certaines ne concernent que les prêtres, d’autres les champs de la terre d’Israël. Personne ne les fait toutes.',
        'Elles nous obligent pourtant, et la tradition ne dit pas le contraire. Elle dit par où l’on passe : « Une mitsva en entraîne une autre » (Pirké Avot 4:2). Et Rabbi Tarfon ajoutait : « Il ne t’incombe pas de finir l’ouvrage, mais tu n’es pas libre de t’en dispenser » (2:16).',
        'Tes bougies ne sont pas une incohérence. Elles sont une mitsva, entière, qui attend la suivante.'
      ],
      ess: 'Choisis un geste, un seul, et tiens-le pendant un mois. Quand il te manquera un jour où tu l’oublies, ajoutes-en un autre.', go: ['vivre', 'Choisir un geste'],
      m: 'Ne pas tout faire n’est pas une raison de ne rien faire.' },
  src: { ref: 'Pirké Avot 4:2', txt: 'Cours vers une mitsva, même légère : une mitsva en entraîne une autre.' },
  defi: 'Choisis une seule mitsva dans l’espace Vivre et adopte-la cette semaine.',
  q: 'Quelle mitsva te semble la plus facile à commencer ? Et la plus difficile ?',
  quiz: { q: 'Combien de mitsvot compte la Torah selon le Talmud ?', o: ['10', '248', '613'], r: 2,
    x: '613 : 248 positives et 365 négatives (Makot 23b).' } },
{ id: 'cacherout', p: 'vivre', t: '« Tu ne prends pas le burger ? »', d: 4,
  k: 'Manger casher, c’est faire de chaque repas un acte choisi.',
  e: [
    `La Torah autorise les mammifères qui <b>ruminent et ont le sabot fendu</b> (bœuf, mouton, chèvre…), les poissons qui ont <b>des nageoires et des écailles</b>, et certains oiseaux (poulet, dinde, canard…). Le porc, les fruits de mer et le lapin ne sont pas casher.`,
    `La viande doit être abattue selon la <b>che’hita</b> et vidée de son sang. Enfin, on ne mélange pas <b>viande et lait</b> : la Torah le dit trois fois (« tu ne cuiras pas le chevreau dans le lait de sa mère »).`,
    `Fruits, légumes et céréales sont casher par nature (en vérifiant qu’ils sont exempts d’insectes).`,
    `Dans la pratique, la cacherout organise la cuisine : deux jeux d’ustensiles, l’un pour la viande, l’autre pour le lait ; des produits <i>parvé</i>, ni l’un ni l’autre (œufs, poisson, légumes, fruits) ; et des certifications sur les produits transformés, délivrées par des rabbinats. En France, on trouve des listes de produits autorisés publiées par les autorités rabbiniques, ce qui simplifie beaucoup les courses.`
  ],
  a: {
    r: [
      `La Torah classe la cacherout parmi les ‘houkim, des lois dont la raison n’est pas donnée. Les commentateurs proposent des explications (discipline, respect de la vie, conscience), mais aucune n’épuise la loi : on la pratique d’abord comme un engagement.`,
      `Ramban remarque, à propos des oiseaux, que la Torah écarte les rapaces : ce que nous mangeons finit par nous façonner. Le verset sur le chevreau touche aussi à la sensibilité, car on ne fait pas du lait, qui donne la vie, l’instrument de la mort. Ces explications éclairent la pratique ; elles ne la remplacent pas.`
    ],
    c: [
      `Manger est l’acte le plus quotidien qui soit. La cacherout y met une frontière, comme un rappel discret : même ici, je choisis.`,
      `Manger autrement, c’est parfois se sentir à part, au bureau ou chez des amis. Beaucoup racontent que ces moments les ont obligés à dire simplement qui ils étaient, souvent pour la première fois, et que leurs proches l’ont mieux accueilli qu’ils ne le craignaient.`
    ],
    p: [
      `Avance par étapes : 1) plus de porc ni de fruits de mer, 2) plus de mélange viande-lait dans un même repas, 3) viande certifiée casher, 4) cuisine casher à la maison (avec l’aide d’un rabbin).`,
      `Pour la première étape, fais le tour de ton placard et lis les étiquettes : le porc se cache dans certaines gélatines et charcuteries, le lait dans des plats inattendus. Prévois ensuite trois repas simples que tu maîtrises bien. On abandonne rarement par manque de conviction ; plus souvent, par manque d’idées pour le dîner.`
    ]
  },
  h: { t: `Dix jours de légumes`, s: `Daniel, chapitre 1`,
    x: `Jeune exilé à la cour de Babylone, Daniel se voit offrir les mets et le vin du roi. Il décide de ne pas y toucher. Sans provoquer personne, il propose un essai à son gardien : « Mets tes serviteurs à l’épreuve pendant dix jours. Qu’on nous donne des légumes à manger et de l’eau à boire. » Au bout de dix jours, ses compagnons et lui ont meilleure mine que tous les autres. Loin de chez lui, à une table qui n’était pas la sienne, il avait trouvé une façon calme de rester lui-même.` },
  loin: `Après avoir mangé de la viande, on attend avant de consommer du lait : six heures selon l’usage le plus répandu (séfarades et la plupart des ashkénazes), trois heures ou une heure selon d’autres coutumes. Les ustensiles sont séparés (bassari / ‘halavi).`,
  v: {
      sc: [
        'Un déjeuner avec des collègues. La carte passe de main en main, et la tienne reste un peu trop longtemps ouverte. Quelqu’un demande : « Tu ne prends pas le burger ? Tu es au régime ? » Tu pourrais dire oui. Ce serait plus simple.',
        'Chez tes parents, il y avait peut-être des règles sans explication. Pas de porc à la maison, mais au restaurant, on ne disait rien. « C’est comme ça. »'
      ],
      pq: [
        'La Torah, elle, donne une raison, et ce n’est pas la santé. Au bout de la longue liste des animaux permis et interdits, elle dit : « Vous serez saints » (Vayikra 11:44-45). En hébreu, <i>kadoch</i>, saint, porte l’idée d’être mis à part. Comme on met de côté la belle assiette.',
        'Un Sage, Rabbi Elazar ben Azaria, allait plus loin. Ne dis pas « je n’aime pas le porc », enseignait-il. Dis plutôt : « J’en aurais envie, mais que puis-je faire, mon Père du ciel me l’a demandé » (rapporté par Rachi sur Vayikra 20:26). Il ne te demande pas d’être dégoûté. Il te demande de choisir.',
        'Trois fois par jour, tu as donc l’occasion de te rappeler qui tu es, avec une fourchette. La halakha entre ensuite dans le détail : les animaux, l’abattage, la viande et le lait, la cuisine. Personne n’apprend cela en une semaine. On commence par une chose, et on la tient.'
      ],
      ess: 'Choisis un seul changement pour cette semaine. Par exemple, pas de viande et de fromage dans le même repas. Et si l’on te pose la question à table, essaie la réponse courte : « Je mange casher, enfin, je commence. »',
      m: 'Ne dis pas « je n’aime pas ». Dis « je choisis ».' },
  src: { ref: 'Chemot (Exode) 23:19', txt: 'Tu ne cuiras pas le chevreau dans le lait de sa mère.' },
  defi: 'Cette semaine, essaie de ne pas mélanger viande et produits laitiers dans un même repas.',
  q: 'Qu’est-ce qui te paraît le plus simple ou le plus difficile dans la cacherout ?',
  quiz: { q: 'Lequel de ces animaux est casher ?', o: ['Le lapin', 'Le saumon', 'La crevette'], r: 1,
    x: 'Le saumon a des nageoires et des écailles.' } },
{ id: 'tsedaka', p: 'vivre', t: 'Une pièce, et un regard', d: 4,
  k: 'La tsedaka n’est pas la charité : c’est la justice.',
  e: [
    `<b>Tsedaka</b> vient de <i>tsedek</i>, la justice. Donner n’est pas un geste facultatif de générosité : c’est rendre au monde ce qui lui est dû. La tradition recommande de donner <b>un dixième</b> de ses revenus (<i>maasser</i>).`,
    `Maïmonide décrit <b>huit degrés</b> de tsedaka. Le plus élevé : aider quelqu’un à devenir autonome (prêt, emploi, association), pour qu’il n’ait plus besoin de recevoir.`,
    `Le <b>‘hessed</b> (bonté) va plus loin que l’argent : visiter un malade, accueillir, consoler, rendre service. Selon Pirké Avot, le monde repose sur la Torah, le service et le ‘hessed.`,
    `Le mot change le regard. Quand je fais la charité, je suis généreux, et l’autre me doit de la reconnaissance. Quand je fais <i>tsedaka</i>, je remets une chose à sa place : une part de ce que j’ai m’a été confiée pour quelqu’un d’autre. Cela protège celui qui reçoit de la honte, et celui qui donne de l’orgueil.`
  ],
  a: {
    r: [
      `Les degrés de Maïmonide (Michné Torah, Lois des dons aux pauvres, ch. 10) classent les dons selon la dignité préservée : donner anonymement à quelqu’un qu’on ne connaît pas est supérieur à donner en public.`,
      `La Torah l’organise déjà à l’échelle de la société : le coin du champ et les épis tombés sont laissés aux pauvres (Vayikra 19:9-10). Le propriétaire ne choisit pas qui vient, et le pauvre n’a rien à demander. Bien avant les systèmes de solidarité modernes, il y a là une idée forte : l’aide due ne doit pas dépendre de la sympathie.`
    ],
    c: [
      `Celui qui donne reçoit autant que celui qui reçoit. Beaucoup de gens perdus retrouvent un sens en aidant quelqu’un d’autre.`,
      `Tu as peut-être déjà reçu de l’aide d’une façon qui t’a blessé, et une autre fois d’une façon qui t’a relevé. La différence tenait sans doute à un regard, une phrase, une discrétion. C’est tout le sujet des huit degrés de Maïmonide.`
    ],
    p: [
      `Installe une boîte à tsedaka chez toi et mets-y une pièce chaque vendredi avant Chabbat. Une fois remplie, donne-la à une association.`,
      `Le don de temps compte aussi : accompagner quelqu’un à un rendez-vous, relire un CV, garder des enfants une heure. Si tu donnes de l’argent, un petit virement automatique chaque mois soutient mieux une association qu’un grand élan par an. Et répondre avec chaleur à celui à qui l’on ne peut rien donner, c’est déjà donner.`
    ]
  },
  h: { t: `Cachés dans le four`, s: `Talmud, Ketoubot 67b`,
    x: `Chaque jour, Mar Oukva glisse quatre pièces dans une fente de la porte d’un voisin pauvre, sans se montrer. Un jour, l’homme veut savoir qui l’aide et sort en courant. Mar Oukva et sa femme s’enfuient et se cachent dans un four encore chaud. Il s’y brûle les pieds ; elle, non. Il s’en attriste. Elle lui explique : « Moi, je suis à la maison, et ce que je donne peut se manger tout de suite. » Le Talmud garde les deux leçons : tout faire pour ne pas humilier, et préférer l’aide qui soulage aussitôt.` },
  loin: `On donne de préférence à ses proches dans le besoin, puis à sa ville, puis au-delà. Même celui qui vit de la tsedaka est appelé à en donner un peu (Guittin 7b), car la dignité de donner appartient à tous.`,
  v: {
      sc: [
        'À la sortie du métro, un homme est assis contre le mur. Tu regardes ton téléphone jusqu’à l’avoir dépassé. Dix mètres plus loin, tu penses encore à lui, et tu ne fais pas demi-tour.'
      ],
      pq: [
        'La Torah connaît bien ces dix mètres. « N’endurcis pas ton cœur et ne ferme pas ta main » (Devarim 15:7). Le cœur d’abord, la main ensuite, dans l’ordre où cela arrive.',
        'Le mot <b>tsedaka</b> vient de <i>tsedek</i>, la justice. Une part de ce que tu as t’a été confiée pour quelqu’un d’autre. La lui remettre, c’est rendre une chose à sa place.',
        'La manière compte autant que la somme. Maïmonide écrit que celui qui donne mille pièces d’or avec un visage fermé a perdu son mérite. Et si tu n’as rien sur toi, dit-il, parle avec bonté à celui qui te demande (Lois des dons aux pauvres 10:4-5).'
      ],
      ess: 'Garde deux pièces dans ta poche cette semaine, prêtes à l’avance. En les donnant, regarde la personne et dis-lui bonjour.', go: ['g-tsedaka', 'Donner chaque vendredi'],
      m: 'Ouvre la main, et lève les yeux.' },
  src: { ref: 'Pirké Avot 1:2', txt: 'Le monde repose sur trois choses : la Torah, le service et les actes de bonté.' },
  defi: 'Avant ce Chabbat, donne quelque chose, même une petite somme, à une cause qui te touche.',
  q: 'Qui, autour de toi, aurait besoin d’un geste de ‘hessed cette semaine ?',
  quiz: { q: 'Que signifie la racine du mot « tsedaka » ?', o: ['La pitié', 'La justice', 'Le don'], r: 1,
    x: 'Tsedek, la justice.' } },
/* ───────── HISTOIRE ET IDENTITÉ ───────── */
{ id: 'abraham-moise', p: 'histoire', t: 'Partir sans connaître l’adresse', d: 4,
  k: 'L’histoire juive commence par un homme qui quitte tout, et devient un peuple qui reçoit la Torah.',
  e: [
    `<b>Abraham</b> entend l’appel : « Va pour toi, quitte ton pays, ta patrie et la maison de ton père » (Béréchit 12:1). Il découvre le D.ieu unique dans un monde idolâtre. Avec <b>Isaac</b> et <b>Jacob</b>, ce sont les patriarches ; Sarah, Rebecca, Rachel et Léa, les matriarches.`,
    `Jacob a douze fils, ancêtres des <b>douze tribus</b>. La famille descend en Égypte au temps de Joseph, puis y devient esclave.`,
    `<b>Moïse</b> libère le peuple ; au <b>Sinaï</b>, sept semaines après la sortie d’Égypte, le peuple entier reçoit la Torah. Après quarante ans dans le désert, Josué le conduit en terre d’Israël.`,
    `Entre ces deux hommes, il y a un passage décisif. Abraham est une personne qui répond à un appel ; avec Moïse, c’est un peuple entier qui répond. La Torah prend le temps de raconter les générations intermédiaires, leurs jalousies, leurs réconciliations, leurs exils. Le peuple juif ne naît pas d’une conquête ni d’une idée abstraite, mais d’une famille qui apprend difficilement à rester ensemble.`
  ],
  a: {
    r: [
      `Ce qui est singulier dans le récit du Sinaï, c’est qu’il est collectif : la révélation n’est pas faite à un seul prophète en secret, mais à tout un peuple. La tradition y voit le fondement de sa transmission.`,
      `Du point de vue historique, les traces directes de ces récits sont rares et les chercheurs en débattent. La tradition, elle, lit ces textes comme la mémoire fondatrice du peuple et comme un enseignement. On peut connaître les deux approches sans les confondre : l’une interroge les vestiges, l’autre interroge le sens.`
    ],
    c: [
      `« Lekh lekha », l’appel à Abraham, peut aussi se lire « va vers toi-même ». Tout chemin de redécouverte commence par ce départ : quitter ses certitudes pour aller vers ce qu’on est vraiment.`,
      `Ce qui frappe chez Moïse, c’est qu’il refuse d’abord. Il bégaie, il doute, il demande qu’on envoie quelqu’un d’autre. Si tu ne te sens pas à la hauteur de ce que la vie te demande, tu es en bonne compagnie.`
    ],
    p: [
      `Lis Béréchit chapitre 12, le départ d’Abraham. Note ce que tu devrais « quitter » pour avancer.`,
      `Pour garder l’ordre en tête, dessine un arbre : Abraham et Sarah, Isaac et Rebecca, Jacob avec Léa et Rachel, puis les douze tribus. Ajoute à côté les prénoms de ta propre famille, aussi loin que tu peux remonter. Les deux arbres se répondent.`
    ]
  },
  h: { t: `Le chevreau assoiffé`, s: `Midrach, Chemot Rabba 2:2`,
    x: `Moïse gardait le troupeau de son beau-père quand un chevreau s’échappa. Il le suivit jusqu’à un point d’eau où l’animal s’arrêta pour boire. « Je ne savais pas que tu courais parce que tu avais soif, lui dit-il. Tu dois être fatigué. » Il le prit sur ses épaules et le ramena. D.ieu dit alors : « Tu as eu de la compassion pour conduire le troupeau d’un homme. Tu conduiras le Mien. » Avant le buisson ardent, il y a eu ce geste que personne ne regardait.` },
  loin: `La tradition situe Abraham vers le XVIIIᵉ siècle avant l’ère commune et le don de la Torah en l’an 2448 du calendrier hébraïque. Selon le Midrach, Abraham aurait brisé les idoles de son père Téra’h (Béréchit Rabba 38:13).`,
  v: {
      sc: [
        'Les cartons sont fermés. Tu fais un dernier tour de l’appartement, et dans une pièce vide ta voix résonne. Tu sais ce que tu quittes. Tu connais beaucoup moins ce qui t’attend.'
      ],
      pq: [
        'L’histoire juive commence par un départ de ce genre. « Quitte ton pays, ta patrie et la maison de ton père, vers le pays que Je te montrerai » (Béréchit 12:1). Il manque un renseignement important : lequel ? Rachi l’a remarqué. D.ieu ne le révèle pas tout de suite, dit-il, pour qu’Abraham y tienne davantage.',
        'Abraham part. De cette famille naissent douze tribus, qui descendent en Égypte et y deviennent esclaves. Des générations plus tard, D.ieu appelle <b>Moïse</b> pour les en sortir, et Moïse commence par refuser : « Je ne suis pas un homme de paroles » (Chemot 4:10).',
        'L’un part sans adresse, l’autre se croit incapable. C’est pourtant ainsi que l’on arrive au Sinaï, où tout un peuple reçoit la Torah.'
      ],
      ess: 'Dans ta famille, quelqu’un est parti un jour sans savoir où il arriverait. Trouve son prénom, et écris trois lignes sur son départ.', go: ['carnet', 'Ouvrir le carnet de famille'],
      m: 'Abraham ne connaissait pas l’adresse. Il est parti quand même.' },
  src: { ref: 'Béréchit (Genèse) 12:1-2', txt: 'Va pour toi, quitte ton pays… et je ferai de toi une grande nation, et tu seras une bénédiction.' },
  defi: 'Lis Béréchit 12. Écris ce que l’appel « Lekh lekha » t’inspire.',
  q: 'De quoi aurais-tu besoin de te détacher pour avancer dans ton chemin ?',
  quiz: { q: 'Combien de tribus composent le peuple d’Israël ?', o: ['7', '10', '12'], r: 2,
    x: 'Les douze fils de Jacob.' } },
{ id: 'exils', p: 'histoire', t: 'Ce qui tient dans une valise', d: 4,
  k: 'Deux Temples détruits, deux mille ans d’exil, et un peuple qui ne s’est jamais dissous.',
  e: [
    `Le roi <b>Salomon</b> construit le <b>Premier Temple</b> à Jérusalem. Il est détruit par les Babyloniens en 586 avant l’ère commune ; le peuple est exilé, puis revient soixante-dix ans plus tard.`,
    `Le <b>Second Temple</b> est détruit par Rome en <b>70</b>. Les deux destructions sont commémorées le même jour : le 9 Av (<b>Ticha Beav</b>), jour de jeûne.`,
    `Après 70, Rabban Yo’hanan ben Zakaï obtient de fonder une académie à <b>Yavné</b>. Le judaïsme survit sans Temple, grâce à l’étude, la prière et la synagogue. La <b>diaspora</b> se répand sur tous les continents, et en <b>1948</b> l’État d’Israël est proclamé.`,
    `Chaque lieu d’exil a aussi été un lieu de création. En Babylonie naît le grand Talmud. En Espagne, des poètes, des médecins et des philosophes écrivent en arabe et en hébreu. En France et en Rhénanie, on commente la Torah ligne à ligne. En Europe de l’Est apparaissent le hassidisme et les grandes yéchivot. L’histoire juive est traversée de persécutions, mais elle ne s’y résume pas.`
  ],
  a: {
    r: [
      `Le passage du Temple à l’étude est une révolution : la sainteté n’est plus attachée à un lieu, mais au texte et à la communauté. C’est ce qui a permis au judaïsme de traverser vingt siècles sans territoire.`,
      `Comment un peuple dispersé reste-t-il un peuple ? En se donnant des repères qui voyagent : un calendrier, un texte, des gestes, une langue de prière. Un marchand de Bagdad arrivant à Worms au Moyen Âge savait quel jour jeûner, quelle paracha on lisait, et où trouver un repas de Chabbat.`
    ],
    c: [
      `Chaque mariage juif se termine par un verre brisé, en souvenir de Jérusalem. Même dans la joie, on se souvient. Et même dans la destruction, on garde l’espoir du retour.`,
      `Il est probable que quelqu’un, dans ta famille, ait un jour fermé une porte à clé sans savoir s’il reviendrait. Ce que tu cherches aujourd’hui, cette personne l’a peut-être mis dans une valise, sans avoir eu le temps de l’expliquer.`
    ],
    p: [
      `Au prochain Ticha Beav (voir le Calendrier), renseigne-toi sur ce qui s’est passé ce jour-là dans l’histoire juive.`,
      `Trace sur une carte le trajet de ta famille sur trois ou quatre générations. Note une date et un métier pour chaque étape. Si tu ne sais pas, note la question : elle te dira qui appeler en premier, tant qu’il est encore temps.`
    ]
  },
  h: { t: `Le rire de Rabbi Akiva`, s: `Talmud, Makot 24b`,
    x: `Quatre sages montent à Jérusalem après la destruction. Sur le mont du Temple, ils voient un renard sortir de l’endroit le plus saint. Trois d’entre eux pleurent. Rabbi Akiva rit. « Pourquoi ris-tu ? — Les prophètes ont annoncé la ruine, et ils ont annoncé le retour. Tant que la première prophétie ne s’était pas accomplie, je pouvais craindre pour la seconde. Maintenant, je sais qu’elle s’accomplira. » Ils lui dirent : « Akiva, tu nous as consolés. Akiva, tu nous as consolés. »` },
  loin: `Le Talmud (Yoma 9b) attribue la destruction du Second Temple à la « haine gratuite » (sinat ‘hinam) entre juifs. Rav Kook disait que la reconstruction viendrait par « l’amour gratuit » (ahavat ‘hinam).`,
  v: {
      sc: [
        'Chez tes grands-parents, il y avait une valise en haut d’une armoire. On n’y touchait pas. Dedans, des photos, un livre de prières au dos recollé, et la clé d’une maison qui n’était plus à eux.'
      ],
      pq: [
        'En l’an 70, les Romains assiègent Jérusalem. Un maître, Rabban Yo’hanan ben Zakaï, réussit à parler à celui qui va devenir empereur, qui lui accorde une demande. La ville est presque perdue. Il répond : « Donne-moi Yavné et ses Sages » (Guittin 56b). Une petite ville, et des gens pour enseigner.',
        'Le Temple est détruit. Mais une école voyage, et un calendrier aussi. Pendant près de deux mille ans, de Bagdad à Tunis et de Troyes à Vilna, on a lu la même paracha et jeûné le même jour de <b>Ticha Beav</b>, en souvenir de Jérusalem.',
        'Ces siècles ont connu des massacres et des expulsions. On y a aussi écrit des poèmes, soigné des malades, élevé des enfants. En 1948, un État juif renaît sur la terre d’Israël. Et quelque part, quelqu’un des tiens a fermé une valise en choisissant ce qu’il y mettait.'
      ],
      ess: 'Pose cette question à la personne la plus âgée de ta famille : « Quand vous êtes partis, qu’avez-vous emporté ? »', go: ['carnet', 'Garder sa réponse dans le carnet de famille'],
      m: 'Une école tient dans une valise. Un palais, non.' },
  src: { ref: 'Tehilim (Psaumes) 137:5', txt: 'Si je t’oublie, Jérusalem, que ma droite m’oublie.' },
  defi: 'Cherche d’où vient ta famille (pays, ville). Note-le dans ton journal.',
  q: 'Qu’est-ce qui, à ton avis, a permis au peuple juif de survivre si longtemps ?',
  quiz: { q: 'Quel jour commémore la destruction des deux Temples ?', o: ['Yom Kippour', 'Ticha Beav', 'Pourim'], r: 1,
    x: 'Le 9 Av, Ticha Beav.' } },
{ id: 'sefarades-ashkenazes', p: 'histoire', t: '« Vous mangez du riz à Pessa’h ? »', d: 4,
  k: 'Un seul peuple, des traditions multiples : chacune est un trésor.',
  e: [
    `Les <b>séfarades</b> (de Sefarad, l’Espagne) descendent des juifs d’Espagne et du Portugal, expulsés en <b>1492</b>, et se rattachent souvent aux communautés d’Afrique du Nord et du pourtour méditerranéen. Les <b>ashkénazes</b> (d’Ashkenaz, l’Allemagne) viennent d’Europe centrale et de l’Est. Il existe aussi les juifs mizra’him (Moyen-Orient), yéménites, éthiopiens…`,
    `La Torah est la même pour tous ; les différences portent sur les coutumes (<i>minhaguim</i>), la prononciation, les mélodies, la cuisine.`,
    `La <b>France</b> a une longue histoire juive : Rachi à Troyes au XIᵉ siècle, des expulsions au Moyen Âge, puis l’<b>émancipation de 1791</b>, qui fait des juifs des citoyens à part entière, une première en Europe. Après la Shoah, l’arrivée des juifs d’Afrique du Nord dans les années 1950-60 a profondément renouvelé la communauté, aujourd’hui la plus importante d’Europe.`,
    `Ces mots désignent des origines, pas des frontières. Beaucoup de familles sont mélangées, et les traditions n’ont jamais cessé de se croiser. Chaque monde a aussi ses langues, qui racontent la vie quotidienne : le yiddish en Europe de l’Est, le judéo-espagnol à Salonique ou Istanbul, le judéo-arabe de Tunis à Bagdad, et même un judéo-provençal dans le Comtat Venaissin.`
  ],
  a: {
    r: [
      `La halakha distingue la loi (commune) et la coutume (qui varie). Le Choulhan Aroukh de Rabbi Yossef Karo suit l’usage séfarade ; les gloses de Rabbi Moché Isserlès (le Rema) y ajoutent l’usage ashkénaze. Un même livre porte les deux traditions.`,
      `Pourquoi garder des coutumes différentes au lieu de tout unifier ? Parce que la coutume a un vrai poids en halakha : elle porte la mémoire d’une communauté, de ses maîtres et des circonstances qu’elle a traversées. En général, on suit celle de sa famille. Lorsqu’on ne la connaît pas, un rav aide à choisir et à s’y tenir.`
    ],
    c: [
      `La mélodie que chantait ton grand-père, la recette de ta grand-mère pour Pessa’h : ce sont des fragments vivants de cette histoire. Ils méritent d’être recueillis avant qu’ils ne se perdent.`,
      `Il peut y avoir une petite honte à ne pas connaître « sa » tradition, ou à l’avoir trouvée démodée. Elle attend sans reproche. On peut apprendre à quarante ans la berceuse que l’on n’a jamais entendue enfant, et la chanter à d’autres.`
    ],
    p: [
      `Renseigne-toi sur les coutumes de ta famille (séfarade, ashkénaze, autre) : elles guideront certaines pratiques (prières, Pessa’h, délais entre viande et lait).`,
      `Prépare cinq questions courtes pour un aîné : quel plat pour la fête ? quel air pour le Kiddouch ? que disait-on en partant en voyage ? comment se passait un mariage ? qu’est-ce qui te manque ? Enregistre la conversation avec ton téléphone, avec son accord. La voix compte autant que les réponses.`
    ]
  },
  h: { t: `D’Allemagne à Tolède`, s: `Repère historique, XIVᵉ-XVIᵉ siècles`,
    x: `Vers 1300, Rabbi Acher ben Ye’hiel, grand maître ashkénaze, fuit l’Allemagne et ses persécutions. Il traverse l’Europe avec sa famille et devient rabbin de Tolède, au cœur du monde séfarade. Son fils Yaakov y écrit un code de lois, le Tour, qui fait dialoguer les deux traditions. Deux siècles plus tard, Rabbi Yossef Karo bâtit le Choulhan Aroukh sur le plan de ce livre. Le code que tous les juifs partagent aujourd’hui doit donc beaucoup à un réfugié accueilli par une communauté différente de la sienne.` },
  loin: `Pendant la Shoah, près de 76 000 juifs ont été déportés depuis la France ; environ six millions de juifs ont été assassinés en Europe. Le souvenir est une mitsva : « Souviens-toi » (Zakhor) revient sans cesse dans la Torah.`,
  v: {
      sc: [
        'Premier Séder dans l’autre famille. On apporte un grand plat de riz, et tu restes la fourchette en l’air. « Vous mangez du riz à Pessa’h ? » Toute la table te regarde. « Pas vous ? »'
      ],
      pq: [
        'Ouvre le Choulhan Aroukh, le grand code de la loi juive. Rabbi Yossef Karo, un séfarade, écrit que le riz est permis à Pessa’h. Juste après, sur la même page, Rabbi Moché Isserlès, de Cracovie, note que l’usage ashkénaze est de s’en abstenir, et qu’il ne faut pas le changer (Ora’h ‘Haïm 453:1). Personne n’a effacé l’autre. Et certaines familles séfarades s’en abstiennent aussi.',
        'Les <b>séfarades</b> viennent d’Espagne et du Portugal, et on leur rattache souvent les juifs d’Afrique du Nord et d’Orient. Les <b>ashkénazes</b> viennent d’Allemagne et d’Europe de l’Est. La Torah est la même. Les mélodies, les plats et certaines règles changent, parfois d’une ville à l’autre.',
        'La coutume est prise au sérieux. Le Talmud l’appuie sur un verset : « N’abandonne pas l’enseignement de ta mère » (Pessa’him 50b). Et quand deux coutumes se marient, on en parle avec un rav.'
      ],
      ess: 'Demande à tes parents, ou à ceux de l’autre famille, une chose que l’on fait « chez nous » et pas ailleurs. Demande aussi de qui on la tient.', go: ['carnet', 'Ouvrir le carnet de famille'],
      m: 'Une seule Torah, et plusieurs façons de mettre la table.' },
  src: { ref: 'Devarim (Deutéronome) 32:7', txt: 'Souviens-toi des jours d’autrefois, considère les années de génération en génération ; interroge ton père, il te le dira.' },
  defi: 'Demande à un aîné une recette, une chanson ou une coutume familiale, et note-la dans ton journal.',
  q: 'De quelle tradition viens-tu ? Que sais-tu d’elle ?',
  quiz: { q: 'En quelle année les juifs de France sont-ils devenus citoyens à part entière ?', o: ['1492', '1791', '1905'], r: 1,
    x: 'L’émancipation de 1791, pendant la Révolution.' } },
/* ───────── LES GRANDES QUESTIONS ───────── */
{ id: 'naasse', p: 'pensee', t: 'Commencer sans certitude', d: 4,
  k: '« Nous ferons et nous comprendrons » : dans le judaïsme, la compréhension naît aussi de l’expérience.',
  e: [
    `Au Sinaï, le peuple répond : <b>« Naassé venichma »</b>, « nous ferons et nous comprendrons » (Chemot 24:7). L’ordre est étonnant : agir d’abord, comprendre ensuite.`,
    `Cela ne veut pas dire « ne pose pas de questions ». Le judaïsme encourage les questions : le Séder de Pessa’h est construit autour d’elles. Mais certaines choses ne se comprennent que de l’intérieur, comme on ne comprend pas la musique en lisant une partition.`,
    `La tradition distingue les <b>michpatim</b> (lois dont la raison est évidente, comme ne pas voler) et les <b>‘houkim</b> (lois dont la raison n’est pas donnée, comme la cacherout).`,
    `Nous fonctionnons souvent ainsi, sans le remarquer. On apprend à nager dans l’eau, à aimer en s’engageant, à être parent en le devenant. Aucun livre ne donne à l’avance ce que l’on découvre en faisant. Le peuple au Sinaï ne renonce pas à comprendre : il accepte que certaines réponses ne viennent qu’après le premier pas.`
  ],
  a: {
    r: [
      `Maïmonide pensait que toutes les mitsvot ont une raison, même si nous ne la connaissons pas toujours (Guide des égarés III, 26). La pratique et la réflexion ne s’opposent pas : elles avancent ensemble.`,
      `Il y a une objection sérieuse : agir sans comprendre, n’est-ce pas dangereux ? La tradition répond de deux façons. D’abord, le peuple ne suit pas un inconnu ; il répond à Celui qui vient de le libérer. Ensuite, « nous comprendrons » fait partie de la phrase. Une pratique qui refuserait toute question ne garderait que la moitié du verset.`
    ],
    c: [
      `Tu n’as pas besoin d’avoir toutes les réponses pour commencer. Allume une bougie de Chabbat, puis demande-toi ce que tu as ressenti. Souvent, le sens vient après le geste.`,
      `Si tu attends d’être sûr pour commencer, tu risques d’attendre longtemps. Tu peux dire : « Je ne sais pas encore ce que je crois, mais je vais allumer ces bougies. » C’est une phrase honnête, et elle suffit.`
    ],
    p: [
      `Choisis une pratique que tu ne comprends pas encore, essaie-la pendant un mois, et note chaque semaine ce qu’elle t’apporte.`,
      `Tiens un petit carnet de cette expérience. Une ligne par semaine : ce que j’ai fait, ce que j’ai ressenti, ce que je me demande. Au bout d’un mois, relis les quatre lignes avant de décider de continuer. Tu jugeras alors à partir de quelque chose de vécu.`
    ]
  },
  h: { t: `Le peuple pressé`, s: `Talmud, Chabbat 88a-b`,
    x: `Un homme voit Rava plongé dans l’étude au point de ne pas remarquer qu’il s’est blessé les doigts. « Peuple précipité ! se moque-t-il. Au Sinaï déjà, vous avez mis votre bouche avant vos oreilles. Il fallait d’abord écouter ; si vous en étiez capables, vous acceptiez, sinon non. » Rava lui répond : « Nous marchons avec un cœur entier, et il est écrit de nous : l’intégrité des justes les guidera. » Celui qui aime fait confiance avant d’avoir lu toutes les clauses.` },
  loin: `Le Talmud (Chabbat 88a) raconte que lorsque le peuple dit « nous ferons » avant « nous comprendrons », des anges vinrent poser deux couronnes sur chaque juif : l’une pour « nous ferons », l’autre pour « nous comprendrons ».`,
  v: {
      sc: [
        'Vendredi, cinq minutes avant l’heure. Tu tiens la boîte d’allumettes, et une question t’arrête : est-ce que j’y crois ? Et si je ne sais pas, est-ce que je joue la comédie ?'
      ],
      pq: [
        'Au pied du Sinaï, le peuple a répondu dans un ordre surprenant : « Nous ferons et nous comprendrons » (Chemot 24:7). Faire vient en premier. Certaines choses se comprennent de l’intérieur, comme on apprend à nager dans l’eau.',
        'Le Talmud est très réaliste sur ce point. Que l’on s’occupe de Torah et de mitsvot même sans la bonne intention, dit-il, car à force de le faire, on finit par le faire pour de bon (Pessa’him 50b).',
        '« Nous comprendrons » fait pourtant partie de la phrase. Personne ne te demande de ranger tes questions. Garde-les, et allume pendant qu’elles sont là.'
      ],
      ess: 'Choisis un geste et fais-le quatre semaines de suite. Chaque fois, note une ligne : ce que tu as ressenti, même si c’est « rien ».', go: ['journal', 'Ouvrir mon journal'],
      m: 'On peut allumer une bougie avec un doute dans l’autre main.' },
  src: { ref: 'Chemot (Exode) 24:7', txt: 'Tout ce que l’Éternel a dit, nous le ferons et nous le comprendrons.' },
  defi: 'Choisis une pratique et essaie-la pendant un mois avant de la juger.',
  q: 'Y a-t-il quelque chose dans ta vie que tu n’as compris qu’après l’avoir vécu ?',
  quiz: { q: 'Comment appelle-t-on les mitsvot dont la raison n’est pas donnée ?', o: ['Michpatim', '‘Houkim', 'Minhaguim'], r: 1,
    x: 'Les ‘houkim, comme la cacherout.' } },
{ id: 'techouva', p: 'pensee', t: 'Revenir, après des années', d: 4,
  k: 'Il n’est jamais trop tard. La techouva est un retour, pas une punition.',
  e: [
    `<b>Techouva</b> signifie « retour ». On la traduit souvent par « repentir », mais le mot hébreu dit autre chose : revenir à soi, à sa source, à D.ieu.`,
    `Maïmonide en décrit le chemin : <b>abandonner</b> la faute, la <b>regretter</b> sincèrement, <b>s’engager</b> à ne plus y revenir, et le <b>dire</b> avec des mots (Lois de la techouva 2:2). Si l’on a fait du tort à quelqu’un, il faut aussi réparer et lui demander pardon (2:9).`,
    `Le Talmud va très loin : « Là où se tiennent ceux qui reviennent, même les justes parfaits ne peuvent se tenir » (Berakhot 34b). Celui qui revient de loin a un mérite particulier.`,
    `Ce chemin demande de regarder ses actes en face sans se réduire à eux. J’ai menti, mais je ne suis pas « un menteur » pour toujours. Le regret utile ouvre une porte ; la culpabilité qui tourne en rond la referme. Voilà pourquoi la tradition demande des gestes précis : nommer la faute, réparer ce qui peut l’être, décider autrement pour la suite.`
  ],
  a: {
    r: [
      `La techouva repose sur le libre arbitre : si l’homme était déterminé, aucun retour ne serait possible. Maïmonide (Lois de la techouva, ch. 5) en fait un principe fondamental : chacun peut devenir juste comme Moïse.`,
      `Comment savoir si l’on a vraiment changé ? Maïmonide donne un critère très concret : on se retrouve dans la même situation, avec la même possibilité de fauter, et l’on agit autrement (Lois de la techouva 2:1). La techouva se constate dans une situation réelle, plus que dans une émotion.`
    ],
    c: [
      `Si tu te sens perdu, loin, « pas assez juif » : la tradition te dit que la porte n’est jamais fermée. Ce n’est pas le chemin parcouru qui compte, c’est la direction dans laquelle tu marches aujourd’hui.`,
      `Parfois, la personne la plus difficile à qui demander pardon, c’est soi-même. Tu as fait au mieux avec ce que tu savais, à un moment donné. Aujourd’hui, tu en sais davantage. C’est exactement pour cela que tu peux revenir.`
    ],
    p: [
      `Choisis une chose que tu veux changer. Écris-la, puis écris le premier petit pas concret pour cette semaine. La techouva se fait par étapes.`,
      `Pour demander pardon à quelqu’un, reste simple : dis ce que tu as fait, sans « mais ». Dis que tu comprends ce que cela a provoqué. Demande ce que tu peux réparer. Puis laisse à l’autre le temps et la liberté de répondre. L’usage est de s’y reprendre jusqu’à trois fois si l’on est repoussé.`
    ]
  },
  h: { t: `Je ferai le reste du chemin`, s: `Pessikta Rabbati 44, sur Malakhi 3:7`,
    x: `Un prince s’était éloigné de son père, à cent jours de marche. Ses amis lui disaient : « Retourne chez ton père. — Je ne peux pas. » Le roi lui fit alors porter ce message : « Avance autant que tu le peux, selon tes forces. Le reste du chemin, c’est moi qui viendrai jusqu’à toi. » Ainsi, conclut le Midrach, D.ieu dit à Israël : « Revenez vers Moi, et Je reviendrai vers vous. »` },
  loin: `Les quarante jours entre Roch ‘Hodech Eloul et Yom Kippour sont consacrés à la techouva ; on sonne le chofar chaque matin d’Eloul. Mais la techouva est possible à tout moment de l’année.`,
  v: {
      sc: [
        'Tu es à la synagogue, pour la première fois depuis longtemps. Tout le monde se lève, tu te lèves avec un temps de retard. Tout le monde tourne la page, tu cherches encore la bonne. Tu te dis que cela se voit.',
        'Et une petite voix ajoute : de quel droit reviens-tu, après toutes ces années sans rien faire ?'
      ],
      pq: [
        'Il y a deux mille ans, les Sages avaient déjà entendu cette voix. Ils ont interdit de lui prêter la leur : on n’a pas le droit de dire à quelqu’un qui revient « souviens-toi de ce que tu faisais avant » (Michna, Baba Metsia 4:10). La règle protège celui qui revient. Elle vaut donc aussi quand c’est toi qui te le répètes.',
        'Le mot hébreu est <b>techouva</b>. On le traduit par « repentir », mais il veut dire « retour ». On ne retourne que dans un endroit qui était déjà à soi.',
        'Et Maïmonide va plus loin : celui qui revient ne doit pas s’imaginer loin des justes à cause de son passé. Il est aimé « comme s’il n’avait jamais fauté », et son mérite est grand, justement parce que cela lui a coûté (Lois de la techouva 7:4).',
        'Revenir a aussi un prix : reconnaître ce qui n’allait pas, réparer si l’on a blessé quelqu’un, agir autrement la fois suivante. Pas tout, pas ce soir. Une chose.'
      ],
      ess: 'Choisis une seule chose vers laquelle tu veux revenir. Un geste, une personne, un vendredi soir. Écris-la, avec le jour où tu la feras.', go: ['journal', 'Ouvrir mon journal'],
      m: 'On ne retourne que dans un endroit qui était déjà à soi.' },
  src: { ref: 'Berakhot 34b', txt: 'Là où se tiennent ceux qui reviennent, même les justes parfaits ne peuvent se tenir.' },
  defi: 'Écris une chose que tu veux changer et le premier petit pas pour cette semaine.',
  q: 'Vers quoi as-tu envie de revenir ?',
  quiz: { q: 'Que signifie littéralement « techouva » ?', o: ['La punition', 'Le retour', 'Le pardon'], r: 1,
    x: 'Techouva vient de « chouv », revenir.' } },
{ id: 'libre-arbitre', p: 'pensee', t: '« Je suis comme ça »', d: 4,
  k: '« Tout est prévu, et la liberté est donnée » : le judaïsme tient ensemble les deux.',
  e: [
    `Rabbi Akiva enseigne : <b>« Tout est prévu, et la liberté est donnée »</b> (Pirké Avot 3:15). D.ieu sait tout, et pourtant l’homme choisit vraiment.`,
    `La Torah le dit sans détour : « J’ai placé devant toi la vie et la mort, la bénédiction et la malédiction. <b>Choisis la vie</b> » (Devarim 30:19). Si nous n’étions pas libres, ce commandement n’aurait pas de sens.`,
    `Selon Maïmonide, le libre arbitre est le pilier de toute la Torah (Lois de la techouva 5:3) : sans lui, ni récompense, ni responsabilité, ni techouva.`,
    `Cette liberté n’est pas illimitée, et la tradition le sait. On ne choisit ni sa naissance, ni son époque, ni son tempérament. Le Rav Dessler, au XXᵉ siècle, parle d’un « point de choix » propre à chacun : l’endroit précis où, pour toi, la décision est réellement ouverte. Pour l’un, c’est de ne pas voler ; pour un autre, de ne pas répondre avec mépris. Chaque bon choix déplace ce point un peu plus haut.`
  ],
  a: {
    r: [
      `Comment concilier connaissance divine et liberté humaine ? Maïmonide reconnaît que la connaissance de D.ieu n’est pas comme la nôtre, et que nous ne pouvons pas la comprendre (Lois de la techouva 5:5). Le paradoxe est assumé, pas nié.`,
      `Les découvertes sur nos conditionnements posent de vraies questions, et le débat philosophique reste ouvert. Le judaïsme fait un pari pratique : il s’adresse à l’homme comme à quelqu’un de responsable. Traiter une personne comme si elle ne pouvait rien changer, c’est déjà l’empêcher de changer.`
    ],
    c: [
      `Ton passé, ton éducation, ce que tu n’as pas reçu ne décident pas de tout. Il y a toujours un espace où tu choisis. C’est là que commence ton chemin.`,
      `Pense à une habitude que tu croyais définitive et qui a pourtant disparu. Il y a eu un jour, peut-être banal, où tu as fait autrement. Ces jours-là ne font pas de bruit. Ils tracent une vie.`
    ],
    p: [
      `Ce soir, repense à ta journée et identifie un moment où tu as vraiment choisi. Et un moment où tu as réagi sans choisir.`,
      `Entre ce qui t’arrive et ta réponse, crée un petit espace : trois respirations, une phrase comme « je te réponds demain », un tour du pâté de maisons. Essaie-le aujourd’hui sur une seule situation qui t’agace d’habitude. Le choix a besoin de quelques secondes pour exister.`
    ]
  },
  h: { t: `« Elle n’est pas dans les cieux »`, s: `Talmud, Baba Metsia 59b`,
    x: `Rabbi Éliézer est seul contre tous. Il appelle des signes à son secours : un caroubier se déracine, un ruisseau remonte son cours, et une voix céleste lui donne raison. Rabbi Yehochoua se lève et cite la Torah : « Elle n’est pas dans les cieux. » La décision revient désormais aux hommes qui étudient et délibèrent. Que fit D.ieu à ce moment-là ? Il sourit, raconte le Talmud, et dit : « Mes enfants M’ont vaincu, Mes enfants M’ont vaincu. »` },
  loin: `Le Talmud (Berakhot 33b) dit : « Tout est entre les mains du Ciel, sauf la crainte du Ciel. » Notre relation à D.ieu est la seule chose qui nous appartienne entièrement.`,
  v: {
      sc: [
        'Il est 8 h 10, il manque une chaussure, et tu cries. Dans ta voix, tu reconnais celle d’un de tes parents. L’enfant se tait. Plus tard, tu te dis : « Je suis comme ça. Chez nous, on crie. »'
      ],
      pq: [
        'La Torah raconte la première colère d’un frère contre un autre. Avant le drame, D.ieu prévient Caïn : la faute est tapie à ta porte, « mais toi, tu peux la dominer » (Béréchit 4:7). Il ne lui reproche pas de sentir la colère. Il lui dit que la suite n’est pas écrite.',
        'Maïmonide en fait un pilier. Personne n’est destiné à être bon ou cruel, généreux ou avare. Chacun penche vers le chemin qu’il choisit (Lois de la techouva 5:1-2).',
        'Tu n’as pas choisi la maison où tu as grandi, ni ton caractère, ni ta fatigue de ce matin. Il reste un petit espace entre ce qui t’arrive et ce que tu réponds. La Torah te parle à cet endroit-là : « Choisis la vie » (Devarim 30:19).'
      ],
      ess: 'Repère le moment où tu cries le plus souvent. Demain, à ce moment-là, respire trois fois avant de parler. Et si cela part quand même, reviens t’excuser. Cela aussi, c’est choisir.',
      m: 'On ne choisit pas ce qu’on a reçu. On choisit ce qu’on en transmet.' },
  src: { ref: 'Devarim (Deutéronome) 30:19', txt: 'J’ai placé devant toi la vie et la mort, la bénédiction et la malédiction : choisis la vie.' },
  defi: 'Ce soir, note un choix que tu as fait librement aujourd’hui.',
  q: 'Qu’est-ce qui te semble « déjà écrit » dans ta vie, et que tu pourrais choisir autrement ?',
  quiz: { q: 'Qui a dit « Tout est prévu, et la liberté est donnée » ?', o: ['Hillel', 'Rabbi Akiva', 'Maïmonide'], r: 1,
    x: 'Rabbi Akiva, Pirké Avot 3:15.' } },
/* ───────── LEÇONS AJOUTÉES EN V2 ───────── */
{ id: 'image', p: 'fond', t: 'Devant le miroir', d: 4,
  k: 'Avant d’être juif, croyant ou pratiquant, chaque être humain porte une dignité que rien n’efface.',
  e: [
    `Dès son premier chapitre, la Torah affirme : « D.ieu créa l’homme à Son image » (Béréchit 1:27). Le verset ne parle pas encore d’Israël. Il parle de <b>tout être humain</b>, homme et femme.`,
    `La Michna (Sanhédrin 4:5) demande pourquoi l’humanité commence par une seule personne. Entre autres réponses : pour que nul ne dise à son prochain « mon père est plus grand que le tien », et pour enseigner que celui qui sauve une vie est considéré comme s’il avait sauvé un monde entier.`,
    `Elle ajoute une image magnifique. Un homme frappe cent pièces avec un même moule, et toutes se ressemblent ; D.ieu forme chaque humain avec le moule du premier homme, et <b>aucun ne ressemble à un autre</b>.`,
    `Cette idée a des conséquences très concrètes. Humilier quelqu’un, c’est abîmer une image de D.ieu. Le Talmud compare le fait de faire pâlir son prochain en public à un meurtre (Baba Metsia 58b). Elle protège aussi le pauvre, l’étranger et même le condamné, dont la Torah interdit de laisser le corps exposé après la nuit tombée (Devarim 21:23). La dignité ne se mérite pas et ne se perd pas.`
  ],
  a: {
    r: [
      `D.ieu n’ayant pas de corps, l’« image » ne peut pas être physique. Pour Maïmonide, elle désigne l’intelligence, la capacité de connaître (Guide des égarés I, 1). D’autres commentateurs insistent sur la liberté de choisir. Dans les deux cas, l’image est une capacité, donc une responsabilité.`,
      `Dans le Proche-Orient ancien, « image du dieu » était un titre réservé au roi. La Torah reprend l’expression et l’applique à tout être humain, femme et homme. C’est une affirmation immense, et une bonne part de ce que nous appelons aujourd’hui la dignité humaine y trouve une de ses sources.`
    ],
    c: [
      `La Michna conclut : « C’est pourquoi chacun doit dire : le monde a été créé pour moi. » Ce n’est pas de l’orgueil. C’est la certitude que ta présence n’est pas un hasard, même les jours où tu en doutes.`,
      `Il est parfois plus facile de voir cette image chez les autres que chez soi. Si tu te parles durement, essaie ceci : adresse-toi à toi-même comme tu parlerais à un ami que tu respectes. Toi aussi, tu portes cette empreinte.`
    ],
    p: [
      `Aujourd’hui, choisis une personne que tu croises sans la voir : un gardien, une caissière, un voisin. Regarde-la, salue-la, demande-lui comment elle va.`,
      `Fais l’exercice avec quelqu’un qui t’irrite. Avant de lui répondre, dis-toi intérieurement : « Lui aussi est créé à l’image de D.ieu. » Tu peux rester en désaccord, poser une limite, dire non. Ta voix, elle, changera sans doute un peu.`
    ]
  },
  h: { t: `Va le dire à l’Artisan`, s: `Talmud, Taanit 20a-b`,
    x: `Rabbi Elazar rentre chez lui, très fier d’avoir beaucoup étudié. Il croise un homme au visage ingrat qui le salue. Au lieu de répondre, il lance : « Que tu es laid ! Tous les gens de ta ville sont-ils comme toi ? — Je ne sais pas, dit l’homme. Mais va dire à l’Artisan qui m’a fait : comme il est laid, l’objet que Tu as fabriqué. » Rabbi Elazar descend de son âne, se prosterne et demande pardon. Il marcha longtemps derrière lui avant de l’obtenir. Depuis, il enseignait : « Sois toujours souple comme le roseau. »` },
  loin: `Rabbi Akiva enseigne : « L’homme est aimé, car il a été créé à l’image ; un amour plus grand encore, c’est qu’il lui a été donné de le savoir » (Pirké Avot 3:14). Le Talmud dit aussi que le respect dû aux êtres humains est si grand qu’il peut repousser certains interdits (Berakhot 19b).`,
  v: {
      sc: [
        'La salle de bains, le soir, sous une lumière sans pitié. Tu te regardes et tu te dis une phrase que tu n’oserais dire à personne. Tu la dis souvent, sans plus l’entendre.'
      ],
      pq: [
        '« D.ieu créa l’homme à Son image » (Béréchit 1:27). Le verset vient avant Abraham et avant toutes les mitsvot. Il concerne chaque être humain, et tu en fais partie.',
        'Comme D.ieu n’a pas de corps, cette image n’est pas dans tes traits. Maïmonide la voit dans la capacité de comprendre. Mais les Sages ont aussi pensé aux visages. Un homme frappe cent pièces avec un seul moule, et elles sont toutes pareilles. D.ieu, Lui, a frappé tous les humains avec le moule du premier homme, et aucun ne ressemble à l’autre (Michna Sanhédrin 4:5).',
        'La Michna en tire une phrase à dire à voix haute : « Le monde a été créé pour moi. » Ton voisin peut la dire aussi. Voilà pourquoi on fait attention à la façon dont on parle à quelqu’un, et à soi.'
      ],
      ess: 'Demain, demande son prénom à une personne que tu croises tous les jours. Et ce soir, devant le miroir, parle-toi comme tu lui parlerais.',
      m: 'Un seul moule, des milliards de visages, et aucun en double.' },
  src: { ref: 'Michna Sanhédrin 4:5', txt: 'C’est pourquoi chacun doit dire : le monde a été créé pour moi.' },
  defi: 'Salue par son prénom une personne que tu vois souvent sans jamais lui parler. Si tu ne le connais pas, demande-le.',
  q: 'Qu’est-ce que tu apportes au monde, et que personne d’autre ne peut apporter à ta place ?',
  quiz: { q: 'Selon Maïmonide, que désigne « l’image de D.ieu » en l’homme ?', o: ['Son apparence', 'Son intelligence', 'Sa force'], r: 1,
    x: 'D.ieu n’a pas de corps : l’image désigne la capacité de connaître (Guide des égarés I, 1).' } },
{ id: 'havrouta', p: 'torah', t: 'Quelqu’un qui te contredit', d: 4,
  k: 'Dans le judaïsme, on étudie rarement seul : la vérité se cherche à voix haute, face à quelqu’un.',
  e: [
    `Entre dans une maison d’étude : ce n’est pas une bibliothèque silencieuse. Les gens sont deux par deux, ils lisent, s’interrompent, se contredisent. Ce partenaire d’étude s’appelle une <b>‘havrouta</b>, de la racine « ‘haver », ami.`,
    `Le Talmud compare deux élèves qui étudient ensemble à deux lames : « le fer aiguise le fer » (Taanit 7a, d’après Michlé 27:17). L’autre n’est pas là pour confirmer, mais pour <b>aiguiser</b>.`,
    `Les écoles de Hillel et de Chamaï se sont opposées pendant des années. Une voix céleste a fini par déclarer : « Celles-ci et celles-là sont paroles du D.ieu vivant », même si la loi suit Hillel (Erouvin 13b). Pourquoi Hillel ? Parce que ses élèves étaient bienveillants, et citaient l’avis de leurs adversaires avant le leur.`,
    `Il n’y a pas besoin d’être du même niveau. Celui qui sait un peu plus apprend à expliquer, celui qui débute pose les questions que l’autre n’osait plus poser. Rabbi ‘Hanina disait : « J’ai beaucoup appris de mes maîtres, davantage de mes compagnons, et de mes élèves plus que de tous » (Taanit 7a).`
  ],
  a: {
    r: [
      `Le désaccord argumenté, la <i>ma’hloket</i>, est une méthode. Exposer une idée à quelqu’un oblige à la formuler, et une objection révèle ce qu’on n’avait pas vu. Le Talmud conserve les avis minoritaires : ils peuvent éclairer une autre époque (Michna Edouyot 1:5).`,
      `Regarde comment se présente une page de Talmud : au centre, la discussion ; autour, des commentateurs d’époques et de pays différents qui se répondent. Le livre lui-même est une conversation en cours. L’étude à deux n’est donc pas une méthode ajoutée au texte. Elle prolonge sa façon d’exister.`
    ],
    c: [
      `Quand Rech Lakich mourut, on donna à son ami Rabbi Yo’hanan un autre partenaire, qui l’approuvait en tout. Il en fut désespéré : « Rech Lakich m’opposait vingt-quatre objections, et ainsi l’étude grandissait » (Baba Metsia 84a). Un ami, c’est aussi celui qui ose te contredire.`,
      `Tu connais sans doute cette sensation : chercher ses mots devant quelqu’un qui écoute vraiment, et découvrir en parlant ce que l’on pense. C’est un cadeau rare, et il se donne dans les deux sens.`
    ],
    p: [
      `Propose à un proche un rendez-vous de vingt minutes par semaine, en vrai ou au téléphone. Lisez une leçon LumiJ ou une maxime des Pirké Avot, chacun lit une phrase à voix haute, puis pose une question. Une seule règle : pas de réponse sans question.`,
      `Pour une première séance, prévois un texte très court, dix lignes au plus. Lisez deux fois. Première question : que dit le texte ? Deuxième : qu’est-ce qui nous gêne ? Troisième : et pour nous, aujourd’hui ? Fixez la date suivante avant de vous quitter, c’est elle qui fait tenir l’étude.`
    ]
  },
  h: { t: `Quatre cents fois`, s: `Talmud, Erouvin 54b`,
    x: `Rabbi Perida avait un élève à qui il devait répéter chaque leçon quatre cents fois. Un jour, on vint annoncer au maître qu’on l’attendait pour une affaire importante. Il enseigna quatre cents fois, mais l’élève ne comprit pas. « Qu’y a-t-il de différent aujourd’hui ? — Depuis qu’on vous a appelé, je me disais à chaque instant : il va se lever, il va partir. — Écoute bien, dit Rabbi Perida. Je ne partirai pas avant que tu aies compris. » Et il recommença, quatre cents fois. On apprend mieux quand on sait que l’autre va rester.` },
  loin: `L’étude d’une page de Talmud par jour, le <i>Daf Yomi</i>, a été lancée en 1923 par Rabbi Meïr Shapiro. Le cycle complet dure environ sept ans et demi, et des milliers de personnes étudient la même page le même jour.`,
  v: {
      sc: [
        'Le dîner est fini depuis une heure. Vous êtes encore deux sur le trottoir, à discuter, manteau fermé. « Non, je ne suis pas d’accord. » Tu rentres tard, et tu n’as plus sommeil du tout.'
      ],
      pq: [
        'Rabbi Yo’hanan avait un ami qui le contredisait sans arrêt, Rech Lakich. À sa mort, on lui a trouvé un nouveau compagnon d’étude, qui lui donnait toujours raison. Il en était inconsolable. « Rech Lakich me faisait vingt-quatre objections, je lui donnais vingt-quatre réponses, et l’étude grandissait » (Baba Metsia 84a).',
        'On étudie donc à deux. Ce compagnon s’appelle une <b>‘havrouta</b>, de la même racine que « ami ». On lit à voix haute, on s’arrête, on n’est pas d’accord, on relit.',
        'Il y a une façon de le faire. Si la loi suit presque toujours l’école de Hillel, c’est parce que ses élèves étaient doux, et qu’ils citaient l’avis des autres avant le leur (Erouvin 13b).'
      ],
      ess: 'Envoie la question de la paracha à quelqu’un qui n’est pas souvent de ton avis. Proposez-vous vingt minutes, au téléphone ou autour d’un café. Avant de répondre, redis ce que l’autre a dit.', go: ['paracha', 'La question de la semaine'],
      m: 'Un ami peut te dire non et rester sur le trottoir avec toi.' },
  src: { ref: 'Pirké Avot 1:6', txt: 'Fais-toi un maître, acquiers-toi un ami, et juge tout homme favorablement.' },
  defi: 'Envoie une question de cette leçon à un ami, et demande-lui ce qu’il en pense.',
  q: 'Qui, dans ta vie, te fait réfléchir en te contredisant ?',
  quiz: { q: 'Pourquoi la loi suit-elle le plus souvent l’école de Hillel, selon le Talmud ?', o: ['Elle était plus nombreuse', 'Elle était plus ancienne', 'Elle citait d’abord l’avis de l’autre'], r: 2,
    x: 'Ses élèves étaient bienveillants et enseignaient l’avis de Chamaï avant le leur (Erouvin 13b).' } },
{ id: 'vendredi-soir', p: 'temps', t: 'Ta première table de Chabbat', d: 4,
  k: 'Tu es invité à une table de Chabbat, ou tu en prépares une : voici ce qui se passe, et pourquoi.',
  e: [
    `<b>Avant le coucher du soleil</b>, on allume les bougies. À la synagogue, on accueille le Chabbat en chantant <i>Lekha Dodi</i>, « Viens, mon bien-aimé », comme on irait au-devant d’une fiancée.`,
    `<b>De retour à la maison</b>, on chante <i>Chalom Aleikhem</i>, « paix sur vous ». Le Talmud raconte que deux anges accompagnent chacun jusque chez lui le vendredi soir (Chabbat 119b). Beaucoup chantent ensuite <i>Échet ‘Hayil</i>, l’éloge de la femme vaillante (Michlé 31), et les parents bénissent leurs enfants.`,
    `<b>Puis vient le Kiddouch</b>, sur une coupe de vin ou de jus de raisin : on proclame la sainteté du jour. On se lave les mains, on garde le silence un instant, et l’on dit <i>Hamotsi</i> sur deux ‘hallot. Le repas peut commencer, avec des chants, une idée sur la paracha et du temps. Il s’achève par le <i>Birkat Hamazone</i>.`,
    `Tout le reste du Chabbat découle de cette soirée. Le samedi matin, on va à la synagogue et l’on lit la paracha ; un deuxième repas suit, avec son propre Kiddouch. L’après-midi appartient à la sieste, à l’étude, aux visites et aux promenades. Un troisième repas, plus léger, se prend avant la nuit. Puis la <b>Havdala</b>, avec du vin, des épices et une bougie tressée, raccompagne le jour vers la sortie.`
  ],
  a: {
    r: [
      `Le Kiddouch répond au verset « Souviens-toi du jour du Chabbat pour le sanctifier » (Chemot 20:8), que le Talmud comprend ainsi : rappelle-le sur le vin, à son entrée (Pessa’him 106a). Les deux ‘hallot évoquent la double portion de manne du vendredi (Chemot 16:22).`,
      `Chaque élément de la table a un sens. Les ‘hallot sont couvertes pendant le Kiddouch : une explication connue dit que l’on évite ainsi de « faire honte » au pain, que l’on bénit d’habitude en premier. Si l’on prend tant de soin pour ne pas vexer du pain, combien plus pour les personnes assises autour.`
    ],
    c: [
      `Pour beaucoup, le Chabbat a une odeur et un bruit avant d’avoir un sens : une soupe, une nappe blanche, une voix qui chante faux. Si tu ne portes pas ces souvenirs, tu peux les commencer. Quelqu’un, un jour, se rappellera les tiens.`,
      `La bénédiction des enfants dure moins d’une minute : deux mains sur une tête, quelques mots. Beaucoup d’adultes se souviennent encore du poids de ces mains. Tu peux la dire à tes enfants, à ceux de tes amis, ou la demander à tes parents, quel que soit ton âge.`
    ],
    p: [
      `Invité pour la première fois ? Arrive avant l’heure d’allumage. Apporte des fleurs avant Chabbat, ou une bouteille casher en demandant conseil à ton hôte. N’utilise pas ton téléphone à table. Entre l’ablution des mains et le pain, on ne parle pas : attends, tout simplement. Et pose des questions, on adore y répondre.`,
      `Si tu reçois, voici un déroulé simple : table mise à l’avance, bougies à l’heure, un chant ou une minute de silence, Kiddouch, pain, un plat préparé dans la journée, une question sur la paracha. Imprime ou photocopie les textes avant Chabbat pour tes invités : personne n’osera te demander où l’on en est.`
    ]
  },
  h: { t: `Deux bouquets de myrte`, s: `Talmud, Chabbat 33b`,
    x: `Rabbi Chimon bar Yo’haï a passé des années caché dans une grotte. À sa sortie, il peine à supporter un monde où l’on s’occupe de choses ordinaires. Un vendredi au crépuscule, il voit un vieil homme courir avec deux bouquets de myrte. « Pour quoi faire ? — Pour honorer le Chabbat. — Un seul ne suffit pas ? — L’un pour Souviens-toi, l’autre pour Garde. » Rabbi Chimon dit alors à son fils : « Vois comme les mitsvot sont chères à Israël. » Et leur esprit s’apaisa. Un vieil homme pressé, des fleurs à la main, les avait réconciliés avec le monde.` },
  loin: `L’ordre et les textes varient. Certaines familles séfarades disent le Kiddouch debout, d’autres assises ; certaines trempent le pain dans le sel trois fois ; les mélodies changent d’une ville à l’autre. Observe, et suis la coutume de la maison où tu es.`,
  v: {
      sc: [
        'Tu es dans l’entrée, un bouquet à la main. On t’a dit de venir avant l’allumage. Derrière la porte, tu entends des enfants et des couverts.',
        'Tu te demandes s’il faut serrer la main, où t’asseoir, et à quel moment tout le monde va voir que tu ne connais pas les chansons.'
      ],
      pq: [
        'Voici ce qui va se passer. On chante <i>Chalom Aleikhem</i>, « paix sur vous ». Le Talmud raconte que deux anges raccompagnent chacun de la synagogue. S’ils trouvent une lumière allumée et la table mise, ils souhaitent qu’il en soit ainsi le Chabbat suivant (Chabbat 119b).',
        'Puis quelqu’un lève une coupe et dit le <b>Kiddouch</b>, car on se souvient du Chabbat « sur le vin » (Pessa’him 106a). On se lave les mains. Là, plus personne ne parle, et personne n’est fâché : on attend le pain. Deux ‘hallot, une bénédiction, et la conversation repart.',
        'Quant à toi, tu n’es pas de trop. Un Sage disait que recevoir des invités est plus grand encore que se lever tôt pour aller étudier (Chabbat 127a). Tu fais partie de ce qui rend cette table belle.'
      ],
      ess: 'Fais savoir à quelqu’un que tu aimerais venir un vendredi soir. Ou invite une personne qui, sinon, dînerait seule.', go: ['vendredi', 'Suivre la soirée étape par étape'],
      m: 'Tu n’as pas besoin de connaître les chansons. On t’a gardé une chaise.' },
  src: { ref: 'Yéchaya (Isaïe) 58:13', txt: 'Tu appelleras le Chabbat un délice.' },
  defi: 'Fais-toi inviter à un repas de Chabbat, ou invite une personne ce vendredi. Un repas simple suffit.',
  q: 'À quoi ressemblerait ta table de Chabbat idéale ? Qui serait assis autour ?',
  quiz: { q: 'Pourquoi pose-t-on deux ‘hallot sur la table ?', o: ['Une pour chaque bougie', 'En souvenir de la double portion de manne', 'Une pour les invités'], r: 1,
    x: 'Dans le désert, la manne tombait en double le vendredi (Chemot 16:22).' } },
{ id: 'synagogue', p: 'priere', t: 'Le trottoir d’en face', d: 4,
  k: 'La première fois intimide presque tout le monde. Quelques repères suffisent pour se sentir à sa place.',
  e: [
    `En hébreu, la synagogue s’appelle <b>beit knesset</b>, « maison de rassemblement ». Ce n’est donc pas d’abord un lieu où l’on sait prier, mais un lieu où l’on se retrouve.`,
    `Au fond, une armoire orientée vers Jérusalem contient les rouleaux de la Torah : c’est l’<b>arche</b> (<i>aron hakodech</i> ou <i>heikhal</i>). Une petite lampe reste allumée devant elle. Au centre ou à l’avant, une estrade, la <b>bima</b> ou <i>téva</i>, sert à la lecture. Dans les synagogues orthodoxes, hommes et femmes prient dans des espaces séparés.`,
    `L’office se suit dans un <b>siddour</b>, le livre de prières ; il en existe avec traduction et phonétique. Certains passages demandent un <b>minyan</b>, dix adultes (dix hommes dans l’usage orthodoxe). On se lève, on s’assoit, on répond « amen » : fais comme tes voisins, sans t’inquiéter du retard.`,
    `La synagogue sert à bien d’autres choses qu’à prier. On y étudie, on y célèbre les naissances et les mariages, on y soutient les familles en deuil, on y organise l’entraide. L’autre nom qu’on lui donne en yiddish, <i>choule</i>, veut dire « école ». Dans beaucoup de quartiers, c’est là que se nouent les amitiés, souvent autour du Kiddouch offert après l’office du matin.`
  ],
  a: {
    r: [
      `Le prophète Ézéchiel parle d’un « petit sanctuaire » en exil (11:16), et le Talmud y reconnaît les synagogues (Meguila 29a). Après la destruction du Temple, elles ont permis à la prière de se vivre partout où dix personnes se rassemblent.`,
      `La prière en communauté a un statut particulier. Certaines parties, comme le Kaddich, la Kedoucha ou la lecture publique de la Torah, n’existent qu’à plusieurs. L’idée est simple et exigeante : il y a des choses que je ne peux pas dire tout seul. Ma présence, même silencieuse, peut permettre à un endeuillé de dire son Kaddich.`
    ],
    c: [
      `Tu n’as pas besoin de comprendre pour être touché. Beaucoup se souviennent d’une mélodie, d’un inconnu qui leur a ouvert un livre à la bonne page. Personne ne naît en sachant suivre l’office. Celui qui t’aidera a eu, lui aussi, une première fois.`,
      `Tu te demanderas peut-être si tout le monde te regarde. En réalité, chacun est surtout occupé à retrouver sa page. Et si quelqu’un se retourne et te sourit, c’est le plus souvent parce qu’un nouveau visage fait plaisir.`
    ],
    p: [
      `Choisis un vendredi soir : l’office est court et chanté. Écris ou appelle avant de venir, surtout en France, où un accueil de sécurité est habituel, et prends une pièce d’identité. Tenue sobre, kippa pour les hommes (on t’en prêtera une), téléphone éteint. Dis simplement : « C’est ma première fois. »`,
      `Donne-toi trois visites avant de juger. La première, tu découvres. La deuxième, tu reconnais un air. La troisième, quelqu’un te demande ton prénom. Si l’ambiance ne te convient pas, essaie une autre communauté : elles sont très différentes les unes des autres.`
    ]
  },
  h: { t: `Le sifflet du petit berger`, s: `Récit hassidique (il en existe plusieurs versions)`,
    x: `Un soir de Kippour, dans la synagogue du Baal Chem Tov, un petit berger qui ne savait pas lire écoutait les adultes prier. Bouleversé de ne pouvoir rien dire, il sortit le sifflet qu’il utilisait pour ses bêtes et souffla de toutes ses forces. Son père et les fidèles furent scandalisés. Le Baal Chem Tov, lui, abrégea l’office : « Le souffle de cet enfant a porté nos prières plus haut que tous nos mots. » D.ieu demande le cœur, dit-on à la fin de ce récit.` },
  loin: `L’office du Chabbat matin est plus long (souvent deux à trois heures) et comprend la lecture de la paracha. Arriver en cours de route est courant. Si l’on te propose une montée à la Torah et que tu ne connais pas les bénédictions, elles sont écrites sur un carton, et tu peux aussi décliner.`,
  v: {
      sc: [
        'C’est la troisième fois que tu passes devant. Il y a une grille, un homme avec une oreillette, des familles qui entrent en se saluant. Tu regardes depuis le trottoir d’en face, comme si tu attendais quelqu’un.'
      ],
      pq: [
        'En hébreu, cet endroit s’appelle <b>beit knesset</b>, « maison de rassemblement ». Le nom ne parle pas de savoir prier. Il parle de se retrouver.',
        'L’homme à l’oreillette est là pour la sécurité, comme partout en France. Appelle avant de venir, prends une pièce d’identité, et dis-lui : « C’est ma première fois. » À l’intérieur, on te prêtera une kippa ou un livre. Dans les synagogues orthodoxes, hommes et femmes sont assis séparément. Le vendredi soir, l’office est court et on y chante beaucoup.',
        'Tu ne sauras pas à quelle page on en est. Assieds-toi près de quelqu’un d’âgé et demande-lui. Quand les Sages ont cherché ce qui restait du Temple dans l’exil, ils ont pensé à ces salles-là : « un petit sanctuaire » (Meguila 29a).'
      ],
      ess: 'Trouve la synagogue la plus proche et appelle cette semaine. Une seule question : « À quelle heure est l’office vendredi, et puis-je venir ? »',
      m: 'Tout le monde, dans cette salle, a eu une première fois.' },
  src: { ref: 'Béréchit (Genèse) 28:17', txt: 'Ce lieu n’est autre que la maison de D.ieu, et ceci est la porte du ciel.' },
  defi: 'Repère la synagogue la plus proche de chez toi et note l’heure de l’office du vendredi soir.',
  q: 'Qu’est-ce qui te retient, ou te retiendrait, de pousser la porte d’une synagogue ?',
  quiz: { q: 'Que signifie « beit knesset », le nom hébreu de la synagogue ?', o: ['Maison de prière', 'Maison de rassemblement', 'Maison du livre'], r: 1,
    x: '« Beit » : maison ; « knesset » : rassemblement.' } },
{ id: 'parole', p: 'vivre', t: 'La capture d’écran', d: 4,
  k: 'Le monde a été créé par la parole ; la nôtre continue de le construire, ou de l’abîmer.',
  e: [
    `La Torah ordonne : « Tu ne colporteras pas » (Vayikra 19:16). La tradition appelle <b>lachon hara</b>, « langue mauvaise », le fait de dire du mal de quelqu’un, <b>même si c’est vrai</b>. Quand c’est faux, c’est de la calomnie, plus grave encore.`,
    `Le Talmud dit que la médisance atteint trois personnes : celui qui la dit, celui qui l’écoute, et celui dont on parle (Arakhin 15b). Écouter n’est donc pas neutre.`,
    `Ce n’est pas une loi du silence. Quand il s’agit de <b>protéger quelqu’un</b> d’un danger ou d’un dommage réel, parler peut être permis, et même obligatoire : le même verset continue par « ne reste pas inerte devant le sang de ton prochain ».`,
    `Les sages distinguent aussi la <i>rékhilout</i>, qui consiste à rapporter à quelqu’un ce qu’un autre a dit ou fait contre lui, et l’<i>onaat devarim</i>, la parole qui blesse : rappeler à une personne son passé, se moquer d’un défaut, donner de faux espoirs. La Michna le met sur le même plan que la fraude commerciale (Baba Metsia 4:10). L’argent, dit le Talmud, peut se rendre. Une parole, non.`
  ],
  a: {
    r: [
      `Rabbi Israël Meïr Kagan, connu sous le nom de son livre, le ‘Hafets ‘Haïm (1873), a organisé ces lois en code précis. Pour parler d’autrui dans un but utile, il pose des conditions : avoir vérifié, ne pas exagérer, viser uniquement ce but, et n’avoir pas d’autre moyen.`,
      `Pourquoi une telle sévérité pour de simples mots ? Dans la Torah, le monde est créé par la parole : « D.ieu dit, et ce fut. » L’être humain reçoit une part de ce pouvoir. Nos phrases fabriquent des réputations, des liens, des ruptures. Elles créent des réalités dans lesquelles d’autres devront vivre.`
    ],
    c: [
      `Tu te souviens sûrement d’une phrase, dite il y a des années, qui te fait encore mal. Et d’une autre qui t’a relevé. Ceux qui les ont prononcées les ont peut-être oubliées. Voilà le poids d’une parole.`,
      `Souvent, on parle des autres quand on se sent mis à l’écart ou inquiet de sa propre valeur. Si tu te surprends à le faire, demande-toi avec douceur ce qui te manque à cet instant. La réponse est parfois plus intéressante que la médisance elle-même.`
    ],
    p: [
      `Avant de parler d’un absent, pose-toi trois questions : est-ce vrai ? est-ce utile ? le dirais-je devant lui ? Si une conversation dérape, inutile de faire la morale : change de sujet, ou ajoute quelque chose de bon sur la personne.`,
      `Pratique l’inverse : la bonne parole. Une fois par jour, dis à quelqu’un une chose vraie et précise que tu apprécies chez lui. « Merci » est bien ; « merci d’avoir attendu que je finisse ma phrase » est mieux. En ligne, relis ton message une minute avant de l’envoyer.`
    ]
  },
  h: { t: `Le meilleur et le pire morceau`, s: `Midrach, Vayikra Rabba 33:1`,
    x: `Rabban Chimon ben Gamliel demande à son serviteur Tavi : « Va au marché et achète-moi ce qu’il y a de meilleur. » Tavi rapporte de la langue. « Va maintenant m’acheter ce qu’il y a de pire. » Tavi rapporte encore de la langue. « Comment, s’étonne le maître, la même chose pour les deux ? — D’elle vient le bien, et d’elle vient le mal, répond Tavi. Quand elle est bonne, rien n’est meilleur. Quand elle est mauvaise, rien n’est pire. »` },
  loin: `Un récit très populaire compare la médisance à un oreiller de plumes ouvert au vent : on peut regretter, on ne peut plus les ramasser. Les réseaux sociaux ont donné à l’image une force nouvelle : partager, c’est aussi colporter.`,
  v: {
      sc: [
        'Le groupe s’anime d’un coup. Quelqu’un a envoyé une capture d’écran, un message de ta cousine, un peu ridicule. Trois rires, puis quatre. Tout le monde l’a vu, sauf elle. Ton pouce est déjà sur le petit visage qui pleure de rire.'
      ],
      pq: [
        'Le message est vrai, personne n’a menti. C’est justement de cela que parle le <b>lachon hara</b> : dire du mal de quelqu’un, même quand c’est vrai.',
        'Le Talmud affirme que cette parole en tue trois : celui qui la dit, celui qui l’accepte, et celui dont on parle (Arakhin 15b). Celle dont on rit n’est pas la seule que cela abîme. Celui qui lit et qui rit en sort un peu changé, lui aussi.',
        'Il existe une exception, et elle est importante. Quand se taire mettrait quelqu’un en danger, il faut parler, à la bonne personne. Le verset qui interdit de colporter continue ainsi : « Ne reste pas inerte devant le sang de ton prochain » (Vayikra 19:16).'
      ],
      ess: 'La prochaine capture d’écran, ne réagis pas et ne la fais pas suivre. Écris plutôt à la personne concernée, pour prendre de ses nouvelles.', go: ['g-parole', 'Garder sa langue, le geste'],
      m: 'Une chose peut être vraie et ne pas avoir besoin de toi pour circuler.' },
  src: { ref: 'Tehilim (Psaumes) 34:13-14', txt: 'Quel est l’homme qui désire la vie ? Garde ta langue du mal.' },
  defi: 'Pendant deux heures aujourd’hui, ne parle d’aucune personne absente, sauf pour en dire du bien.',
  q: 'Quelle parole reçue t’a fait grandir ? L’as-tu déjà dit à la personne ?',
  quiz: { q: 'Dire du mal de quelqu’un quand c’est vrai…', o: ['est permis, puisque c’est vrai', 'reste du lachon hara', 'est permis entre amis'], r: 1,
    x: 'Le lachon hara concerne justement ce qui est vrai ; le faux relève de la calomnie. L’exception : protéger quelqu’un.' } },
{ id: 'femmes', p: 'histoire', t: 'Le prénom au dos de la photo', d: 4,
  k: 'À presque chaque tournant de l’histoire juive, une femme voit avant les autres ce qu’il faut faire.',
  e: [
    `<b>Sarah, Rebecca, Rachel et Léa</b>, les matriarches, orientent le destin de la famille : quand Abraham hésite, D.ieu lui dit « Écoute la voix de Sarah » (Béréchit 21:12). En Égypte, <b>Yokhéved</b> et <b>Myriam</b> sauvent Moïse avec l’aide de la fille de Pharaon.`,
    `<b>Déborah</b>, prophétesse et juge, rend la justice sous un palmier et mène le peuple à la victoire (Juges 4-5). <b>‘Hanna</b>, qui prie en silence pour avoir un enfant, devient le modèle de la prière juive (I Samuel 1).`,
    `<b>Ruth</b>, venue de Moab, rejoint le peuple par fidélité à sa belle-mère et devient l’arrière-grand-mère du roi David. <b>Esther</b> risque sa vie devant le roi de Perse pour sauver les siens.`,
    `Ces femmes ne se ressemblent pas. L’une dirige, l’autre prie, une autre ruse ou suit quelqu’un par amour. Il n’y a donc pas un seul modèle proposé. Un trait revient pourtant : à un moment où la situation paraît bloquée, elles voient une ouverture que les autres ne voient pas, et elles agissent sans attendre qu’on leur donne la parole.`
  ],
  a: {
    r: [
      `Le Talmud apprend plusieurs lois de la prière en observant ‘Hanna : bouger les lèvres, ne pas élever la voix, mettre son cœur dans ses mots (Berakhot 31a). Une femme que le prêtre Éli prit pour une femme ivre est devenue la référence de la Amida.`,
      `La place des femmes dans la pratique est un sujet vivant. La halakha les dispense de certaines mitsvot liées à un moment précis, et leur en confie d’autres. Les explications varient, et les réalités aussi : depuis un siècle, l’étude de la Torah par les femmes s’est développée de façon considérable, jusque dans le monde orthodoxe. Pour les questions pratiques, chaque communauté a ses usages.`
    ],
    c: [
      `Esther hésite. Mordekhaï lui dit : « Qui sait si ce n’est pas pour un moment comme celui-ci que tu es devenue reine ? » (Esther 4:14). Peut-être que ta place, avec ses contraintes et ses chances, est faite pour une chose que toi seul peux faire.`,
      `Dans beaucoup de familles, ce sont des femmes qui ont tenu le fil : une grand-mère qui allumait en cachette, une mère qui refusait de travailler un certain jour. Elles ne se disaient pas héroïnes. Il est encore temps de le leur dire, ou de le raconter.`
    ],
    p: [
      `Lis le livre de Ruth : quatre chapitres, une vingtaine de minutes. Puis demande dans ta famille le prénom hébreu ou l’histoire d’une arrière-grand-mère, et note-le avant qu’il ne se perde.`,
      `Chaque semaine, le vendredi soir, choisis à table une femme de la Bible ou de ta famille et raconte-la en deux minutes. En quelques mois, tes enfants ou tes amis connaîtront une galerie de visages que l’on oublie trop souvent de nommer.`
    ]
  },
  h: { t: `La petite fille qui fit changer son père`, s: `Talmud, Sota 12a`,
    x: `Quand Pharaon ordonne de jeter les garçons dans le fleuve, Amram, homme écouté de tous, se sépare de sa femme : à quoi bon avoir des enfants pour les voir mourir ? Tous l’imitent. Sa fille Myriam lui dit : « Père, ton décret est plus dur que celui de Pharaon. Lui ne vise que les garçons ; toi, tu vises aussi les filles. » Amram l’écoute, retourne auprès de Yokhéved, et tous font de même. De cette réconciliation naîtra Moïse. L’histoire du peuple tient ici à la franchise d’une enfant.` },
  loin: `« C’est par le mérite des femmes justes de cette génération qu’Israël fut délivré d’Égypte » (Sota 11b). Plus tard, on rencontre Brouria, dont le Talmud rapporte l’érudition (Pessa’him 62b), Doña Gracia Nassi, qui aida au XVIᵉ siècle des juifs à fuir l’Inquisition, ou Sarah Schenirer, qui ouvrit en 1917 à Cracovie une école juive pour filles, à l’origine du réseau Beth Yaakov.`,
  v: {
      sc: [
        'Une photo de famille, en noir et blanc, devant une maison blanche. Au dos, quelqu’un a écrit les noms des hommes. « Et elle, à côté, c’est qui ? » On se passe la photo. Personne ne sait plus.'
      ],
      pq: [
        'Au début du livre de l’Exode, le roi d’Égypte ordonne à deux sages-femmes de tuer les garçons qui naissent. Elles désobéissent. La Torah donne leurs noms : <b>Chifra</b> et <b>Poua</b> (Chemot 1:15). Lui reste « le roi d’Égypte », ou « Pharaon ». Son nom à lui, le texte ne le dit jamais.',
        'Le livre continue avec Yokhéved, qui cache son fils, et Myriam, qui le surveille depuis la rive. Avant et après elles, il y a Sarah, Rebecca, Rachel et Léa, puis Déborah la juge, Ruth, Esther. Le Talmud enseigne que « par le mérite des femmes justes de cette génération, Israël fut délivré d’Égypte » (Sota 11b).',
        'Dans beaucoup de familles, une femme a tenu le fil. Elle allumait, elle cachait, elle cuisinait la veille. On a oublié d’écrire son nom au dos de la photo.'
      ],
      ess: 'Retrouve le prénom d’une arrière-grand-mère. Écris-le au crayon derrière une photo, avec une chose que l’on sait d’elle.', go: ['carnet', 'Ouvrir le carnet de famille'],
      m: 'La Torah ne nomme pas le roi. Elle nomme les sages-femmes.' },
  src: { ref: 'Esther 4:14', txt: 'Qui sait si ce n’est pas pour un moment comme celui-ci que tu es devenue reine ?' },
  defi: 'Recueille le nom et une anecdote d’une femme de ta famille, et écris-les dans ton journal.',
  q: 'Quelle femme de ton histoire, connue ou inconnue, voudrais-tu honorer ?',
  quiz: { q: 'De quelle femme le Talmud apprend-il comment prier ?', o: ['Déborah', '‘Hanna', 'Ruth'], r: 1,
    x: '‘Hanna, mère du prophète Samuel (Berakhot 31a).' } },
{ id: 'terre-israel', p: 'histoire', t: '« Tu as de la famille là-bas ? »', d: 4,
  k: 'Pendant deux mille ans d’exil, le lien avec la terre d’Israël s’est transmis dans la prière, le calendrier et la table.',
  e: [
    `L’histoire du peuple juif commence par une promesse : « À ta descendance Je donnerai cette terre » (Béréchit 12:7). Les patriarches y vivent, les royaumes de David et de Salomon s’y établissent, les deux Temples s’élèvent à <b>Jérusalem</b>.`,
    `Après l’exil, le lien ne se rompt pas. On prie <b>tourné vers Jérusalem</b>. On demande la pluie en suivant ses saisons. On conclut le Séder et Yom Kippour par « L’an prochain à Jérusalem ». Des communautés juives continuent d’y vivre au fil des siècles, notamment à Jérusalem, Tibériade, Safed et Hébron.`,
    `À la fin du XIXᵉ siècle, le mouvement sioniste organise le retour ; l’<b>État d’Israël</b> est proclamé le 14 mai 1948. Aujourd’hui, près de la moitié des juifs du monde y vivent.`,
    `Jérusalem est présente jusque dans les moments les plus intimes. On brise un verre au mariage en souvenir de sa destruction. Certaines familles laissent un petit coin de mur sans peinture dans leur maison. Dans le repas du quotidien, la bénédiction d’après le pain demande sa reconstruction. Une ville où beaucoup n’avaient jamais mis les pieds a habité leur langage pendant près de deux mille ans.`
  ],
  a: {
    r: [
      `De nombreuses mitsvot ne s’appliquent qu’en terre d’Israël : la chemita (repos de la terre), les prélèvements sur les récoltes, le coin du champ laissé aux pauvres. La terre n’est pas un simple décor de la Torah : une partie de la Torah se vit avec elle.`,
      `La tradition tient ensemble deux idées. La terre est promise, et elle reste conditionnelle : les prophètes rappellent sans cesse que l’on ne peut y vivre n’importe comment, et que la justice due au faible, à l’étranger et à l’orphelin en est la clé (Jérémie 7:5-7). Le lien à cette terre s’accompagne d’une exigence morale.`
    ],
    c: [
      `Rabbi Yehouda Halévi écrivait au XIIᵉ siècle, depuis l’Espagne : « Mon cœur est en Orient, et moi à l’extrémité de l’Occident. » On peut vivre pleinement quelque part et garder un fil tendu vers ailleurs.`,
      `On peut se sentir relié à Israël avec simplicité, avec inquiétude, avec des désaccords, ou ne pas savoir ce que l’on ressent. Tout cela se dit en famille depuis longtemps. Un attachement peut supporter des questions.`
    ],
    p: [
      `Trouve la direction de Jérusalem depuis chez toi (depuis la France, vers le sud-est). À Tou Bichvat, goûte les espèces qui font la louange de cette terre : blé, orge, raisin, figue, grenade, olive et datte (Devarim 8:8).`,
      `Si tu voyages en Israël, prévois du temps en dehors des sites célèbres : un Chabbat dans une famille, une promenade dans un marché le vendredi matin, un cours. Si tu n’y vas pas, commence par la langue : apprendre à lire quelques lettres hébraïques te relie déjà à ce lieu.`
    ]
  },
  h: { t: `Le planteur de caroubier`, s: `Talmud, Taanit 23a`,
    x: `‘Honi marchait sur la route quand il vit un homme planter un caroubier. « Dans combien de temps cet arbre donnera-t-il des fruits ? — Dans soixante-dix ans. — Crois-tu que tu vivras encore soixante-dix ans ? » L’homme répondit : « J’ai trouvé le monde avec des caroubiers. Comme mes ancêtres ont planté pour moi, je plante pour mes descendants. » Une terre se transmet ainsi : on y mange les fruits de ceux qu’on n’a pas connus.` },
  loin: `« Hatikva », l’hymne israélien, vient d’un poème de Naftali Herz Imber, écrit à la fin des années 1870. Les juifs portent sur Israël, sa politique et sa place dans la foi, des regards très divers ; cette leçon s’en tient au lien spirituel et historique.`,
  v: {
      sc: [
        'Une alerte sur ton téléphone. Un nom de ville que tu connais. Tu écris à quelqu’un : « Vous allez bien ? » et tu attends les deux petites coches bleues.',
        'Le lendemain, au bureau, on te demande ton avis sur la situation. Toi, tu pensais à une personne.'
      ],
      pq: [
        'Le lien est plus ancien que l’actualité. Quand un juif prie loin de la terre d’Israël, il dirige son cœur vers elle, et vers Jérusalem (Berakhot 30a). On l’a fait depuis Fès, Varsovie ou Bagdad, pendant des siècles, sans jamais avoir vu ses collines.',
        'En Espagne, au XIIᵉ siècle, Rabbi Yehouda Halévi écrivait : « Mon cœur est en Orient, et moi à l’extrémité de l’Occident. » Des communautés y vivaient toujours. Depuis 1948, un État juif y existe de nouveau, et près de la moitié des juifs du monde y habitent.',
        'Cet attachement n’efface pas les questions. Les prophètes en posaient déjà, et de très dures : habiter cette terre oblige à la justice envers l’étranger, l’orphelin et la veuve (Jérémie 7:5-7). On peut aimer, s’inquiéter et ne pas être d’accord, parfois dans la même journée.'
      ],
      ess: 'Pense à une personne qui vit là-bas et écris-lui aujourd’hui, un jour où il ne se passe rien. Si tu n’y connais personne, cherche la direction de Jérusalem depuis ta fenêtre.',
      m: 'On peut habiter ici et avoir le cœur tourné vers là-bas.' },
  src: { ref: 'Tehilim (Psaumes) 126:1', txt: 'Quand l’Éternel ramena les captifs de Sion, nous étions comme des rêveurs.' },
  defi: 'Repère, depuis la pièce où tu es, la direction de Jérusalem.',
  q: 'Que représente la terre d’Israël pour toi : un souvenir, un lieu, une question ?',
  quiz: { q: 'Par quelle phrase conclut-on le Séder de Pessa’h ?', o: ['« Écoute, Israël »', '« L’an prochain à Jérusalem »', '« Paix sur vous »'], r: 1,
    x: 'On la dit aussi à la fin de Yom Kippour.' } },
{ id: 'souffrance', p: 'pensee', t: '« Tout arrive pour une raison »', d: 4,
  k: 'Le judaïsme n’a pas de réponse facile à la douleur. Il a une façon d’être là.',
  e: [
    `C’est la question la plus ancienne. Un livre entier de la Bible, <b>Iyov (Job)</b>, lui est consacré : un homme juste perd tout. Ses amis cherchent des explications et finissent par l’accuser. À la fin, D.ieu leur donne tort (Iyov 42:7).`,
    `Les sages sont d’une grande honnêteté : « Il n’est pas en notre pouvoir d’expliquer la tranquillité des méchants, ni les épreuves des justes » (Pirké Avot 4:15). Ne pas savoir fait partie de la réponse.`,
    `Alors que faire ? Le Talmud raconte que Rabbi ‘Hanina rend visite à Rabbi Yo’hanan, malade, et lui demande : « Tes souffrances te sont-elles chères ? — Ni elles, ni leur récompense. » Il ne lui fait pas de discours. Il dit : <b>« Donne-moi ta main »</b>, et il le relève (Berakhot 5b).`,
    `Les sages se méfient de ceux qui expliquent la douleur des autres. Dire à quelqu’un « c’est à cause de ceci » fait partie, pour le Talmud, des paroles qui blessent, et il cite justement les amis de Job (Baba Metsia 58b). Chacun peut chercher un sens à ce qu’il traverse. Personne n’a le droit de l’imposer à un autre.`
  ],
  a: {
    r: [
      `Les penseurs juifs ont proposé plusieurs pistes : le mal causé par la liberté humaine, la fragilité d’un monde de matière (Maïmonide, Guide des égarés III, 12), ou un sens qui nous échappe. Le Rav Soloveitchik propose de déplacer la question : au lieu de « pourquoi ? », se demander « que faire à partir de là ? ».`,
      `Après la Shoah, la question a pris une dimension nouvelle. Des penseurs juifs ont parlé du silence de D.ieu, de Son visage caché, de la responsabilité entière des hommes, ou ont refusé toute réponse. La tradition ne tranche pas. Elle conserve ces voix côte à côte, comme elle a conservé le livre de Job.`
    ],
    c: [
      `La Torah permet de crier. Abraham, Moïse, Jérémie et les Psaumes interpellent D.ieu. Si tu es en colère contre Lui, tu n’es pas sorti de la tradition : tu es en train d’y prendre la parole.`,
      `Si tu souffres en ce moment, tu n’as pas à être fort, ni à trouver la leçon. Tu peux simplement demander qu’on te tienne la main. Il n’y a dans cette demande aucune faiblesse : dans le récit du Talmud, c’est un grand maître qui en a besoin.`
    ],
    p: [
      `Devant quelqu’un qui souffre, évite « tout arrive pour une raison ». Viens, assieds-toi, écoute, apporte un repas. Visiter un malade (<i>bikour ‘holim</i>) et consoler un endeuillé (<i>ni’houm avelim</i>) sont deux grandes mitsvot, et l’usage veut qu’on laisse l’endeuillé parler le premier.`,
      `Quand tu ne sais pas quoi dire, dis-le : « Je n’ai pas les mots, mais je suis là. » Propose une aide précise plutôt que « dis-moi si tu as besoin » : « Je passe jeudi avec un repas. » Et reviens après un mois, quand les autres ont repris leur vie. C’est souvent là que l’absence pèse le plus.`
    ]
  },
  h: { t: `Un pansement à la fois`, s: `Talmud, Sanhédrin 98a`,
    x: `Rabbi Yehochoua ben Lévi demande au prophète Élie où trouver le Messie. « À la porte de la ville, assis parmi les pauvres et les malades. — Et comment le reconnaître ? — Les autres défont tous leurs pansements, puis les refont tous. Lui n’en défait qu’un à la fois, et le refait aussitôt. Il se dit : si l’on m’appelle, je ne dois pas tarder. » Celui qui viendra réparer le monde est lui-même blessé, dit ce récit, et il soigne ses plaies une par une, pour rester disponible aux autres.` },
  loin: `Rabbi Yo’hanan avait lui-même relevé un autre malade juste avant. Pourquoi ne s’est-il pas relevé seul ? « Un prisonnier ne se libère pas lui-même de sa prison », répond le Talmud. Si tu traverses un moment très dur, ne reste pas seul : parle à un proche, à un médecin, à un rav. En France, le 3114 répond gratuitement jour et nuit.`,
  v: {
      sc: [
        'Une personne que tu aimes vient de recevoir une très mauvaise nouvelle. Tu écris un message, tu l’effaces, tu recommences. « Courage. » « Tout arrive pour une raison. » Tu sens que ce n’est pas cela, et tu n’envoies rien.'
      ],
      pq: [
        'Dans le livre de Job, un homme juste perd tout. Ses amis viennent, s’assoient par terre avec lui, et pendant sept jours aucun ne parle, « car ils voyaient combien sa douleur était grande » (Iyov 2:13). Puis ils se mettent à expliquer, et à la fin D.ieu leur donne tort (42:7). La tradition en a gardé une règle : chez un endeuillé, on attend qu’il parle le premier (Moed Katane 28b).',
        'Nous n’avons pas de réponse. Les Sages l’écrivent eux-mêmes (Pirké Avot 4:15). Mais ils racontent une visite. Rabbi Yo’hanan est malade, et Rabbi ‘Hanina entre. « Tes souffrances te sont-elles chères ? — Ni elles, ni leur récompense. — Donne-moi ta main. » Et il le relève (Berakhot 5b).',
        'Si c’est toi qui souffres en ce moment, tu n’as aucune leçon à en tirer. Tu peux demander une main, à un proche, à un médecin, à un rav. Le 3114 répond aussi, gratuitement, jour et nuit.'
      ],
      ess: 'Envoie un message précis à quelqu’un qui traverse un moment dur. Par exemple : « Je passe jeudi avec un repas. Tu n’as pas à me parler. »', go: ['m-deuil', 'Que faire quand quelqu’un vient de mourir'],
      m: 'Quand il n’y a pas d’explication, il reste une main.' },
  src: { ref: 'Berakhot 5b', txt: 'Un prisonnier ne se libère pas lui-même de sa prison.' },
  defi: 'Prends des nouvelles d’une personne malade, endeuillée ou isolée. Une visite, un appel ou un message.',
  q: 'Qui t’a tendu la main dans un moment difficile ? Qu’a-t-il fait, concrètement ?',
  quiz: { q: 'Dans le livre de Job, que reproche D.ieu aux amis de Job ?', o: ['D’être venus trop tard', 'De n’avoir pas parlé avec justesse', 'D’avoir trop pleuré'], r: 1,
    x: '« Vous n’avez pas parlé de Moi avec droiture, comme Mon serviteur Job » (Iyov 42:7).' } }
];
