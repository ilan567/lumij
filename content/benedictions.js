/* Carnet de bénédictions. deb : true = le texte commence par la formule d’ouverture (ajoutée automatiquement).
   deb : 'm' = formule d’ouverture suivie de « qui nous as sanctifiés… » */
export const OUVERTURE = {
  he: 'בָּרוּךְ אַתָּה ה׳ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם,',
  ph: 'Baroukh ata Ado-naï, Elo-hénou Mélekh haolam,',
  fr: 'Béni sois-Tu, Éternel notre D.ieu, Roi du monde,'
};
export const MITSVA = {
  he: 'אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ',
  ph: 'achèr kidechanou bemitsvotav vetsivanou',
  fr: 'qui nous as sanctifiés par Tes commandements et nous as ordonné'
};
export const BENEDICTIONS = [
  { id: 'moda', c: 'La journée', t: 'Au réveil', geste: 'mode-ani' },
  { id: 'mains', c: 'La journée', t: 'L’ablution des mains', deb: 'm', he: 'עַל נְטִילַת יָדָיִם.', ph: 'al netilat yadaïm.', fr: 'l’ablution des mains.', n: 'Avant de manger du pain, et le matin au réveil. Avec un récipient, on verse l’eau sur chaque main, puis on dit la bénédiction et on s’essuie.' },
  { id: 'chema-b', c: 'La journée', t: 'Le Chema', geste: 'chema-soir' },
  { id: 'pain', c: 'À table', t: 'Le pain', deb: 1, he: 'הַמּוֹצִיא לֶחֶם מִן הָאָרֶץ.', ph: 'hamotsi lé’hem min haarets.', fr: 'qui fais sortir le pain de la terre.', n: 'Pain, ‘halla, matsa. Elle couvre en général tout le repas.' },
  { id: 'mezonot', c: 'À table', t: 'Gâteaux, pâtes, céréales', deb: 1, he: 'בּוֹרֵא מִינֵי מְזוֹנוֹת.', ph: 'boré miné mezonot.', fr: 'qui crées différentes sortes de nourritures.', n: 'Ce qui est fait de blé, orge, seigle, avoine ou épeautre, sans être du pain.' },
  { id: 'vin', c: 'À table', t: 'Le vin et le jus de raisin', deb: 1, he: 'בּוֹרֵא פְּרִי הַגָּפֶן.', ph: 'boré peri hagafen.', fr: 'qui crées le fruit de la vigne.', n: 'C’est aussi la bénédiction du Kiddouch. Beaucoup de séfarades prononcent « haguéfen ».' },
  { id: 'arbre', c: 'À table', t: 'Les fruits de l’arbre', deb: 1, he: 'בּוֹרֵא פְּרִי הָעֵץ.', ph: 'boré peri haets.', fr: 'qui crées le fruit de l’arbre.', n: 'Pomme, orange, olive, amande… mais pas la banane, qui suit la bénédiction de la terre.' },
  { id: 'terre', c: 'À table', t: 'Les légumes et fruits de la terre', deb: 1, he: 'בּוֹרֵא פְּרִי הָאֲדָמָה.', ph: 'boré peri haadama.', fr: 'qui crées le fruit de la terre.', n: 'Carotte, tomate, pomme de terre, banane, fraise.' },
  { id: 'tout', c: 'À table', t: 'Tout le reste', deb: 1, he: 'שֶׁהַכֹּל נִהְיָה בִּדְבָרוֹ.', ph: 'chéhakol nihya bidvaro.', fr: 'par la parole de qui tout existe.', n: 'Eau, café, viande, poisson, œufs, laitages. En cas de doute sincère, on dit souvent celle-ci.' },
  { id: 'apres', c: 'À table', t: 'Après une collation', deb: 1, he: 'בּוֹרֵא נְפָשׁוֹת רַבּוֹת וְחֶסְרוֹנָן, עַל כָּל מַה שֶּׁבָּרָאתָ לְהַחֲיוֹת בָּהֶם נֶפֶשׁ כָּל חָי, בָּרוּךְ חֵי הָעוֹלָמִים.', ph: 'boré nefachot rabot ve’hesronan, al kol ma chébarata leha’hayot bahem néfech kol ‘haï, baroukh ‘hé haolamim.', fr: 'qui crées de nombreux êtres et leurs besoins, pour tout ce que Tu as créé afin de faire vivre chaque être. Béni soit Celui qui vit à jamais.', n: 'Après les aliments « haadama », « chéhakol » et la plupart des fruits. Après du pain, on dit le Birkat Hamazone (voir un siddour).' },
  { id: 'bougies-b', c: 'Chabbat', t: 'Les bougies de Chabbat', geste: 'bougies' },
  { id: 'enfants', c: 'Chabbat', t: 'La bénédiction des enfants', he: 'יְבָרֶכְךָ ה׳ וְיִשְׁמְרֶךָ. יָאֵר ה׳ פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ. יִשָּׂא ה׳ פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם.', ph: 'Yevarékhekha Ado-naï veyichmerékha. Yaer Ado-naï panav élékha vi’hounéka. Yissa Ado-naï panav élékha veyassem lekha chalom.', fr: 'Que l’Éternel te bénisse et te garde. Que l’Éternel éclaire Son visage vers toi et te soit favorable. Que l’Éternel tourne Son visage vers toi et t’accorde la paix.', n: 'Bamidbar 6:24-26. Le vendredi soir, les parents posent les mains sur la tête de chaque enfant.' },
  { id: 'epices', c: 'Chabbat', t: 'Havdala : les épices', deb: 1, he: 'בּוֹרֵא מִינֵי בְשָׂמִים.', ph: 'boré miné bessamim.', fr: 'qui crées différentes sortes d’aromates.', n: 'Le samedi soir, après la bénédiction sur le vin. Clous de girofle, cannelle, menthe… (certaines communautés varient la formule selon la plante).' },
  { id: 'feu', c: 'Chabbat', t: 'Havdala : la flamme', deb: 1, he: 'בּוֹרֵא מְאוֹרֵי הָאֵשׁ.', ph: 'boré meoré haech.', fr: 'qui crées les lumières du feu.', n: 'Sur une bougie à plusieurs mèches. On regarde la lumière sur ses ongles. Vient ensuite la bénédiction « Hamavdil », dans le siddour.' },
  { id: 'hanouka-1', c: 'Fêtes', t: '‘Hanouka : l’allumage', deb: 'm', he: 'לְהַדְלִיק נֵר חֲנֻכָּה.', ph: 'lehadlik nèr ‘Hanouka.', fr: 'd’allumer la lumière de ‘Hanouka.', n: 'Beaucoup d’ashkénazes disent « nèr chel ‘Hanouka ».' },
  { id: 'hanouka-2', c: 'Fêtes', t: '‘Hanouka et Pourim : les miracles', deb: 1, he: 'שֶׁעָשָׂה נִסִּים לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה.', ph: 'chéassa nissim laavoténou bayamim hahem bazemane hazé.', fr: 'qui as fait des miracles pour nos pères, en ces jours-là, à cette époque.' },
  { id: 'chehe', c: 'Fêtes', t: 'Chéhé’héyanou : une première fois', deb: 1, he: 'שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה.', ph: 'chéhé’héyanou vekiyemanou vehiguianou lazemane hazé.', fr: 'qui nous as fait vivre, nous as maintenus et nous as fait parvenir à ce moment.', n: 'Au début des fêtes, pour un fruit nouveau dans la saison, un vêtement important, une grande joie.' },
  { id: 'arc', c: 'Dans le monde', t: 'Devant un arc-en-ciel', deb: 1, he: 'זוֹכֵר הַבְּרִית וְנֶאֱמָן בִּבְרִיתוֹ וְקַיָּם בְּמַאֲמָרוֹ.', ph: 'zokher habrit venééman bivrito vekayam bemaamaro.', fr: 'qui Te souviens de l’alliance, fidèle à Ton alliance et constant dans Ta parole.' },
  { id: 'eclair', c: 'Dans le monde', t: 'En voyant un éclair', deb: 1, he: 'עוֹשֶׂה מַעֲשֵׂה בְרֵאשִׁית.', ph: 'ossé maassé veréchit.', fr: 'qui accomplis l’œuvre de la création.' },
  { id: 'tonnerre', c: 'Dans le monde', t: 'En entendant le tonnerre', deb: 1, he: 'שֶׁכֹּחוֹ וּגְבוּרָתוֹ מָלֵא עוֹלָם.', ph: 'chéko’ho ougvourato malé olam.', fr: 'dont la force et la puissance emplissent le monde.' },
  { id: 'mezouza-b', c: 'Dans le monde', t: 'Fixer une mezouza', geste: 'mezouza' }
];
