/* Ta table du vendredi soir : traditions familiales, liste, gestes dans l’ordre, textes.
   Textes hébreux : siddourim Edot HaMizrach et Ashkenaz de la bibliothèque Sefaria, Béréchit 1:31 à 2:3. Ne pas les retaper à la main.
   rite : 's' (séfarade et oriental) ou 'a' (ashkénaze). Un texte qui change selon le rite s’écrit { s, a }. */

/* Les identifiants sont enregistrés sur l’appareil : ne pas les renommer. plat : ce qu’on sert souvent, à titre d’exemple. */
export const ORIGINES = [
  { id: 'tunisie', t: 'Tunisie', rite: 's', bougies: 'afn', plat: 'Le couscous boulettes, plat du vendredi soir dans beaucoup de familles de Tunisie. Pour le samedi midi, la tfina mijote déjà.' },
  { id: 'algerie', t: 'Algérie', rite: 's', bougies: 'afn', plat: 'Le plat de chez toi. Pour le samedi midi, la tafina cuit doucement depuis le vendredi.' },
  { id: 'maroc', t: 'Maroc', rite: 's', bougies: 'afn', plat: 'Des salades et un poisson en sauce, par exemple. Pour le samedi midi, la dafina, que d’autres appellent skhina, est déjà sur le feu doux.' },
  { id: 'orient', t: 'Ailleurs, séfarade ou oriental', rite: 's', bougies: 's', plat: 'Le plat qui sentait Chabbat chez tes grands-parents, ou celui que tu voudrais voir revenir.' },
  { id: 'ashkenaze', t: 'Ashkénaze', rite: 'a', bougies: 'a', plat: 'Un bouillon de poule, un poulet rôti, un kouguel. Pour le samedi midi, le tcholent mijote déjà.' },
  { id: 'nsp', t: 'Je ne sais pas, ou je commence', rite: 's', bougies: 'a', plat: 'Un plat simple, que tu sais faire et qui attend sans s’abîmer.' }
];

/* L’ordre des bougies. Sources : Choul’han Aroukh, Ora’h ‘Haïm 263:5 et Rema ; Magen Avot (moroccanhalacha.com) pour l’Afrique du Nord. */
export const BOUGIES = {
  afn: 'Allume d’abord. Couvre ensuite tes yeux, ou cache la lumière avec tes mains, et dis la brakha. C’est l’usage rapporté pour les familles du Maroc, d’Algérie et de Tunisie. Certaines disent la brakha avant d’allumer : si c’était le cas chez toi, garde ton usage.',
  s: 'Deux usages existent. Beaucoup de familles allument, couvrent leurs yeux, puis disent la brakha. D’autres la disent avant d’allumer, comme l’enseignent plusieurs décisionnaires séfarades. Suis ce que l’on faisait chez toi.',
  a: 'Allume d’abord. Couvre ensuite tes yeux avec tes mains, dis la brakha, puis regarde la lumière.'
};

/* La liste du jeudi. Les identifiants servent à retenir ce qui est coché. */
export const COURSES = [
  ['À acheter', [['bougies', 'Deux bougies au moins, et des allumettes'], ['vin', 'Du vin ou du jus de raisin cacher'], ['pain', 'Deux ‘hallot, ou deux pains entiers cacher'], ['repas', 'De quoi préparer le repas'], ['epices', 'Pour samedi soir : une bougie à plusieurs mèches, des clous de girofle ou de la cannelle']]],
  ['À sortir du placard', [['coupe', 'Une coupe ou un joli verre pour le Kiddouch'], ['nappe', 'Une nappe, et un linge pour couvrir le pain'], ['sel', 'Le sel'], ['broc', 'Un récipient pour se laver les mains']]],
  ['À décider', [['menu', 'Le menu : un plat prêt avant l’allumage suffit'], ['invite', 'Qui sera là ? Envoie un message à une personne'], ['feuille', 'Imprimer la feuille de table, à poser près de la coupe'], ['lumieres', 'Les lumières qui resteront allumées, et le plat à tenir au chaud']]]
];

/* Les gestes, dans l’ordre de la soirée. q : le geste · x : ce qu’on fait · p : le pourquoi, en une ou deux phrases · tx : clés de TEXTES ou identifiants de bénédictions (b:…) */
export const SOIREE = [
  { id: 'avant', q: 'Avant l’allumage', x: 'La table est mise, le plat est prêt, les lumières sont réglées. Glisse une pièce dans la boîte à tsedaka. Prends une minute pour te changer. Puis pose ton téléphone dans une autre pièce.', p: 'Chabbat commence par une chose terminée. Et ce qui ne l’est pas attendra dimanche.', tx: [] },
  { id: 'bougies', q: 'Les bougies', x: '', p: 'Tu l’as peut-être vu faire cent fois : des mains devant un visage. C’est aussi le moment de nommer en silence ceux que tu aimes.', tx: ['b:bougies-b'] },
  { id: 'chalom', q: 'Chalom Aleikhem', x: 'Tout le monde se rassemble autour de la table. On chante, et ceux qui le connaissent poursuivent avec Échet ‘Hayil. Chacune des strophes de Chalom Aleikhem se dit souvent trois fois. Voici la première.', p: 'Le Talmud raconte que deux anges accompagnent chacun jusque chez lui le vendredi soir (Chabbat 119b). On commence donc par les saluer.', tx: ['chalom'] },
  { id: 'enfants', q: 'La bénédiction des enfants', x: 'Pose tes deux mains sur la tête de chaque enfant. Dis la première phrase pour un garçon ou pour une fille, puis les trois versets. Pas d’enfant à table ? Tu peux la demander à tes parents, à tout âge.', p: 'Jacob a béni ses petits-fils avec ces mots (Béréchit 48:20). On les redit depuis, de main en tête.', tx: ['garcon', 'fille', 'b:enfants'] },
  { id: 'kiddouch', q: 'Le Kiddouch', x: 'Remplis la coupe, couvre le pain, lève la coupe dans ta main droite. On dit le récit du septième jour, la bénédiction du vin, puis celle du jour. Ensuite on boit, et l’on fait goûter chacun. On ne mange pas avant.', p: '« Souviens-toi du jour du Chabbat » : souviens-t’en sur le vin, disent les Sages (Pessa’him 106a). Le Kiddouch s’impose aux femmes comme aux hommes (Choul’han Aroukh, Ora’h ‘Haïm 271:2).', tx: ['vayekhoulou', 'vin', 'jour'] },
  { id: 'mains', q: 'Les mains', x: 'Verse l’eau sur la main droite puis sur la gauche, deux ou trois fois selon ton usage. Dis la brakha, essuie-toi, et ne parle plus jusqu’au pain.', p: 'Ce petit silence surprend toujours. Préviens tes invités : il fait partie du plaisir.', tx: ['b:mains'] },
  { id: 'pain', q: 'Le pain', x: 'Découvre les deux pains, tiens-les ensemble, dis la brakha. Coupe, trempe dans le sel, goûte, puis donne à chacun.', p: 'Deux pains, parce que la manne tombait en double le vendredi (Chemot 16:22). Du sel, parce que la table ressemble à un autel (Rema, Ora’h ‘Haïm 167:5).', tx: ['b:pain'] },
  { id: 'repas', q: 'Le repas', x: 'Mange, chante si tu veux, et pose la question de la semaine à table. Laisse les autres répondre avant toi.', p: 'Personne ne se souviendra de la cuisson. On se souvient de qui était là.', tx: [] },
  { id: 'apres', q: 'Pour finir', x: 'Après du pain, on dit le Birkat Hamazone, la bénédiction du repas. Il est long : lis-le dans un siddour, ou écoute quelqu’un le dire et réponds amen.', p: 'On remercie avant de manger parce qu’on a faim, et après, parce qu’on n’oublie pas.', tx: [] }
];

const OUV = 'Baroukh ata Ado-naï, Elo-hénou Mélekh haolam,', BENI = 'Béni sois-Tu, Éternel notre D.ieu, Roi du monde,';
export const TEXTES = {
  chalom: { t: 'Chalom Aleikhem', he: { s: 'שָׁלוֹם עֲלֵיכֶם מַלְאֲכֵי הַשָּׁרֵת מַלְאֲכֵי עֶלְיוֹן מֶלֶךְ מַלְכֵי הַמְּלָכִים הַקָּדוֹשׁ בָּרוּךְ הוּא.', a: 'שָׁלוֹם עֲלֵיכֶם מַלְאֲכֵי הַשָּׁרֵת מַלְאֲכֵי עֶלְיוֹן מִמֶּלֶךְ מַלְכֵי הַמְּלָכִים הַקָּדוֹשׁ בָּרוּךְ הוּא.' },
    ph: { s: 'Chalom aleikhem, malakhé hacharet, malakhé élione, Mélekh malkhé hamelakhim, Hakadoch baroukh Hou.', a: 'Chalom aleikhem, malakhé hacharet, malakhé élione, miMélekh malkhé hamelakhim, Hakadoch baroukh Hou.' },
    fr: 'Paix sur vous, anges de service, anges du Très-Haut, du Roi des rois, le Saint, béni soit-Il.' },
  garcon: { t: 'Pour un garçon', he: 'יְשִׂימְךָ אֱלֹהִים כְּאֶפְרַיִם וְכִמְנַשֶּׁה.', ph: 'Yessimkha Elo-him kéEfraïm vekhiMenaché.', fr: 'Que D.ieu te rende semblable à Éphraïm et à Ménaché.' },
  fille: { t: 'Pour une fille', he: 'יְשִׂימֵךְ אֱלֹהִים כְּשָׂרָה רִבְקָה רָחֵל וְלֵאָה.', ph: 'Yessimekh Elo-him kéSara, Rivka, Ra’hel véLéa.', fr: 'Que D.ieu te rende semblable à Sara, Rivka, Ra’hel et Léa.' },
  vayekhoulou: { t: 'Le récit du septième jour', he: 'יוֹם הַשִּׁשִּׁי. וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל־צְבָאָם. וַיְכַל אֱלֹהִים בַּיּוֹם הַשְּׁבִיעִי מְלַאכְתּוֹ אֲשֶׁר עָשָׂה וַיִּשְׁבֹּת בַּיּוֹם הַשְּׁבִיעִי מִכָּל־מְלַאכְתּוֹ אֲשֶׁר עָשָׂה. וַיְבָרֶךְ אֱלֹהִים אֶת־יוֹם הַשְּׁבִיעִי וַיְקַדֵּשׁ אֹתוֹ כִּי בוֹ שָׁבַת מִכָּל־מְלַאכְתּוֹ אֲשֶׁר־בָּרָא אֱלֹהִים לַעֲשׂוֹת.',
    ph: 'Yom hachichi. Vaykhoulou hachamaïm vehaarets vekhol tsevaam. Vaykhal Elo-him bayom hachevii melakhto achèr assa, vayichbot bayom hachevii mikol melakhto achèr assa. Vayvarekh Elo-him ét yom hachevii vaykadech oto, ki vo chavat mikol melakhto achèr bara Elo-him laassot.',
    fr: 'Le sixième jour. Le ciel et la terre furent achevés, avec tout ce qu’ils contiennent. D.ieu acheva au septième jour l’œuvre qu’Il avait faite, et Il cessa au septième jour toute l’œuvre qu’Il avait faite. D.ieu bénit le septième jour et le sanctifia, car ce jour-là Il cessa toute l’œuvre qu’Il avait créée pour l’accomplir.' },
  vin: { t: 'La bénédiction du vin', avant: { s: 'On annonce : « Savri maranane ». Tous répondent : « Le’haïm ! »', a: 'On annonce : « Savri maranane verabotaï ».' }, he: { s: 'בָּרוּךְ אַתָּה ה׳, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגֶּפֶן.', a: 'בָּרוּךְ אַתָּה ה׳ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם בּוֹרֵא פְּרִי הַגָּפֶן.' },
    ph: { s: OUV + ' boré peri haguéfen.', a: OUV + ' boré peri hagafen.' }, fr: BENI + ' qui crées le fruit de la vigne.' },
  jour: { t: 'La sanctification du jour', he: { s: 'בָּרוּךְ אַתָּה ה׳, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו, וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ, זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית. תְּחִלָּה לְמִקְרָאֵי קֹדֶשׁ זֵכֶר לִיצִיאַת מִצְרָיִם, וְשַׁבַּת קָדְשְׁךָ, בְּאַהֲבָה וּבְרָצוֹן הִנְחַלְתָּנוּ. בָּרוּךְ אַתָּה ה׳, מְקַדֵּשׁ הַשַּׁבָּת.', a: 'בָּרוּךְ אַתָּה ה׳ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ, זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית. כִּי הוּא יוֹם תְּחִלָּה לְמִקְרָאֵי קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם. כִּי בָנוּ בָחַרְתָּ וְאוֹתָנוּ קִדַּשְׁתָּ מִכָּל הָעַמִּים וְשַׁבַּת קָדְשְׁךָ בְּאַהֲבָה וּבְרָצוֹן הִנְחַלְתָּנוּ. בָּרוּךְ אַתָּה ה׳, מְקַדֵּשׁ הַשַּׁבָּת.' },
    ph: { s: OUV + ' achèr kidechanou bemitsvotav veratsa vanou, vechabbat kodcho beahava ouvratsone hin’hilanou, zikarone lemaassé veréchit. Te’hila lemikraé kodech, zékher litsiat Mitsraïm, vechabbat kodchekha beahava ouvratsone hin’haltanou. Baroukh ata Ado-naï, mekadech haChabbat.',
      a: OUV + ' achèr kidechanou bemitsvotav veratsa vanou, vechabbat kodcho beahava ouvratsone hin’hilanou, zikarone lemaassé veréchit. Ki hou yom te’hila lemikraé kodech, zékher litsiat Mitsraïm. Ki vanou va’harta véotanou kidachta mikol haamim, vechabbat kodchekha beahava ouvratsone hin’haltanou. Baroukh ata Ado-naï, mekadech haChabbat.' },
    fr: { s: BENI + ' qui nous as sanctifiés par Tes commandements et as voulu de nous. Avec amour et bienveillance, Tu nous as donné en héritage Ton saint Chabbat, souvenir de l’œuvre de la création. Il est le premier des rendez-vous sacrés, en souvenir de la sortie d’Égypte. Ton saint Chabbat, Tu nous l’as donné en héritage avec amour et bienveillance. Béni sois-Tu, Éternel, qui sanctifies le Chabbat.',
      a: BENI + ' qui nous as sanctifiés par Tes commandements et as voulu de nous. Avec amour et bienveillance, Tu nous as donné en héritage Ton saint Chabbat, souvenir de l’œuvre de la création. Car ce jour est le premier des rendez-vous sacrés, en souvenir de la sortie d’Égypte. Car Tu nous as choisis et sanctifiés parmi tous les peuples, et Ton saint Chabbat, Tu nous l’as donné en héritage avec amour et bienveillance. Béni sois-Tu, Éternel, qui sanctifies le Chabbat.' } },
  hamavdil: { t: 'La séparation', he: { s: 'בָּרוּךְ אַתָּה ה׳, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל, וּבֵין אוֹר לְחֹשֶׁךְ, וּבֵין יִשְׂרָאֵל לָעַמִּים, וּבֵין יוֹם הַשְּׁבִיעִי לְשֵׁשֶׁת יְמֵי הַמַּעֲשֶׂה. בָּרוּךְ אַתָּה ה׳, הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל.', a: 'בָּרוּךְ אַתָּה ה׳ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל, בֵּין אוֹר לְחֹשֶׁךְ, בֵּין יִשְׂרָאֵל לָעַמִּים, בֵּין יוֹם הַשְּׁבִיעִי לְשֵׁשֶׁת יְמֵי הַמַּעֲשֶׂה, בָּרוּךְ אַתָּה ה׳, הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל.' },
    ph: { s: OUV + ' hamavdil bène kodech le’hol, ouvène or le’hochekh, ouvène Israël laamim, ouvène yom hachevii lechéchet yemé hamaassé. Baroukh ata Ado-naï, hamavdil bène kodech le’hol.', a: OUV + ' hamavdil bène kodech le’hol, bène or le’hochekh, bène Israël laamim, bène yom hachevii lechéchet yemé hamaassé. Baroukh ata Ado-naï, hamavdil bène kodech le’hol.' },
    fr: BENI + ' qui sépares le saint du profane, la lumière de l’obscurité, Israël des peuples, et le septième jour des six jours de travail. Béni sois-Tu, Éternel, qui sépares le saint du profane.' }
};

/* La Havdala : vin, épices, flamme, séparation (Choul’han Aroukh, Ora’h ‘Haïm 296:1). */
export const HAVDALA = [
  ['Le vin', 'Attends la sortie des étoiles. Remplis la coupe et dis la bénédiction du vin, sans boire encore.', ['vin']],
  ['Les épices', 'Dis la brakha, respire, et fais passer.', ['b:epices']],
  ['La flamme', 'Dis la brakha, puis approche les mains et regarde la lumière sur tes ongles.', ['b:feu']],
  ['La séparation', 'Reprends la coupe, dis la dernière bénédiction, et bois.', ['hamavdil']]
];
