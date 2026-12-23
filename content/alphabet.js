/* L’alphabet hébreu. l lettre · n nom · s son · f forme finale · v valeur · a astuce pour la reconnaître. g = groupe d’apprentissage */
export const LETTRES = [
  { l: 'א', n: 'Alef', s: 'muette', v: 1, g: 1, a: 'Elle ne fait pas de bruit : elle porte la voyelle. C’est la première lettre, et elle est silencieuse.' },
  { l: 'ב', n: 'Bet', s: 'b, ou v sans point', v: 2, g: 1, a: 'Une maison ouverte sur un côté : « bayit », la maison. Première lettre de la Torah.' },
  { l: 'ג', n: 'Guimel', s: 'g (gâteau)', v: 3, g: 1, a: 'Un petit pied avancé, comme quelqu’un qui marche.' },
  { l: 'ד', n: 'Dalet', s: 'd', v: 4, g: 1, a: 'Un angle droit, comme le haut d’une porte : « délet », la porte.' },
  { l: 'ה', n: 'Hé', s: 'h, à peine soufflé', v: 5, g: 1, a: 'Un Dalet avec une petite barre qui ne touche pas le toit.' },
  { l: 'ו', n: 'Vav', s: 'v, o ou ou', v: 6, g: 2, a: 'Un crochet : c’est le sens de son nom. En hébreu, il veut dire « et ».' },
  { l: 'ז', n: 'Zaïn', s: 'z', v: 7, g: 2, a: 'Un Vav avec un chapeau qui dépasse des deux côtés.' },
  { l: 'ח', n: '‘Het', s: '‘h, du fond de la gorge', v: 8, g: 2, a: 'Une porte fermée en haut. Ne pas confondre avec Hé, dont la barre est détachée. « ‘Haï », vivant.' },
  { l: 'ט', n: 'Tet', s: 't', v: 9, g: 2, a: 'Un vase dont le bord se replie vers l’intérieur. « Tov », bon.' },
  { l: 'י', n: 'Youd', s: 'y ou i', v: 10, g: 2, a: 'La plus petite lettre, suspendue en l’air.' },
  { l: 'כ', n: 'Kaf', s: 'k, ou kh sans point', f: 'ך', v: 20, g: 3, a: 'La paume d’une main arrondie : « kaf », la paume.' },
  { l: 'ל', n: 'Lamed', s: 'l', v: 30, g: 3, a: 'La plus haute de toutes, elle dépasse la ligne. Son nom évoque l’étude.' },
  { l: 'מ', n: 'Mem', s: 'm', f: 'ם', v: 40, g: 3, a: 'Une petite ouverture en bas à gauche ; en fin de mot, elle se ferme en carré.' },
  { l: 'נ', n: 'Noun', s: 'n', f: 'ן', v: 50, g: 3, a: 'Fine et pliée ; en fin de mot, elle se redresse et descend.' },
  { l: 'ס', n: 'Samekh', s: 's', v: 60, g: 3, a: 'Un cercle fermé, bien rond. Le Mem final, lui, est carré.' },
  { l: 'ע', n: 'Aïn', s: 'presque muette', v: 70, g: 4, a: 'Deux branches qui se rejoignent. « Ayin » veut dire œil.' },
  { l: 'פ', n: 'Pé', s: 'p, ou f sans point', f: 'ף', v: 80, g: 4, a: 'Une bouche avec une langue : « pé », la bouche.' },
  { l: 'צ', n: 'Tsadi', s: 'ts', f: 'ץ', v: 90, g: 4, a: 'Un Noun qui porte un Youd sur le dos. « Tsedaka » commence par elle.' },
  { l: 'ק', n: 'Kof', s: 'k', v: 100, g: 4, a: 'Sa jambe descend sous la ligne.' },
  { l: 'ר', n: 'Rech', s: 'r', v: 200, g: 5, a: 'Comme Dalet, mais avec un angle arrondi. « Roch », la tête.' },
  { l: 'ש', n: 'Chin', s: 'ch, ou s si le point est à gauche', v: 300, g: 5, a: 'Trois flammes. On la voit sur les mezouzot.' },
  { l: 'ת', n: 'Tav', s: 't', v: 400, g: 5, a: 'Un ‘Het avec un petit pied à gauche. Dernière lettre de l’alphabet. « Torah » commence par elle.' }
];
export const VOYELLES = [
  { l: 'אַ', n: 'Pata’h', s: 'a' }, { l: 'אָ', n: 'Kamats', s: 'a (parfois o)' }, { l: 'אֶ', n: 'Ségol', s: 'è' }, { l: 'אֵ', n: 'Tséré', s: 'é' },
  { l: 'אִ', n: '‘Hirik', s: 'i' }, { l: 'אֹ', n: '‘Holam', s: 'o' }, { l: 'אֻ', n: 'Koubouts', s: 'ou' }, { l: 'אוּ', n: 'Chourouk', s: 'ou' }, { l: 'אְ', n: 'Cheva', s: 'e très court, ou rien' }
];
export const MOTS = [
  ['שָׁלוֹם', 'chalom', 'paix, bonjour'], ['תּוֹרָה', 'Torah', 'enseignement'], ['שַׁבָּת', 'Chabbat', 'le septième jour'], ['אָמֵן', 'amen', 'c’est vrai, ainsi soit-il'],
  ['אוֹר', 'or', 'lumière'], ['לֵב', 'lev', 'cœur'], ['חַי', '‘haï', 'vivant'], ['תּוֹדָה', 'toda', 'merci'], ['אַבָּא', 'aba', 'papa'], ['אִמָּא', 'ima', 'maman'],
  ['בַּיִת', 'bayit', 'maison'], ['טוֹב', 'tov', 'bon'], ['מִצְוָה', 'mitsva', 'commandement'], ['חֶסֶד', '‘hessed', 'bonté'], ['אֱמֶת', 'émet', 'vérité'], ['יִשְׂרָאֵל', 'Israël', 'Israël']
];
