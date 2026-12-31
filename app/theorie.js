/* Théorie des jeux. La première réponse est la bonne avant le mélange. */
window.CATS.theorie = 'Théorie des jeux';
{
const N = (id, x) => window.MOTS.push({ id, ic: id, viz: id, cat: 'theorie', ...x });

N('nash', { fr: 'Équilibre de Nash', en: 'Nash equilibrium', lien: ['dilemme', 'chasse-cerf', 'point-focal'],
  sens: 'Une situation où personne ne peut faire mieux en changeant seul de stratégie, si les autres gardent la leur.',
  image: 'Deux files à la caisse. L’autre avance plus vite, mais si tu en rejoins la queue, tu perds ton avantage. Tout le monde a fait le même calcul.',
  ou: [['Trafic', 'Un raccourci se bouche dès qu’un conducteur de plus le prend.'], ['Prix', 'Un vendeur teste ce que lui rapporterait une baisse si ses rivaux ne bougeaient pas.'], ['IA', 'Chaque agent essaie un autre serveur en comptant la charge qu’il y ajouterait.']],
  prompt: ['Trouve le meilleur accord.', 'Cherche les équilibres de Nash de ce tableau. Pour chaque joueur, vérifie les changements possibles à lui seul. Compare ensuite les gains du groupe.'],
  dire: 'On peut être à un équilibre de Nash et tous préférer un autre résultat.',
  pas: ['optimum collectif', 'Le meilleur total peut exiger que certains acceptent de perdre. Ici, on teste ce que chacun gagne en bougeant seul.'],
  q: 'Aucun conducteur ne peut gagner de temps en changeant seul de route. Que sais-tu ?', choix: ['La répartition est un équilibre de Nash', 'Le temps total est minimal', 'Les deux routes prennent le même temps'], pq: 'Un conducteur doit compter son arrivée sur l’autre route. Il peut y perdre même si elle est plus rapide avant son arrivée.',
  cartes: [['Quel changement suffit à écarter un équilibre de Nash ?', 'Un seul joueur peut gagner davantage en changeant seul.'], ['Un accord meilleur pour tous suffit-il à réfuter cet équilibre ?', 'Non. Pour y arriver, il faudrait peut-être changer à plusieurs.']],
  hist: 'En 1950, John Nash présente sa thèse sur les jeux non coopératifs. Son nom reste attaché à une idée de cette thèse. Pour tester une situation, on peut se mettre à la place de chaque joueur, un à la fois.',
  hs: ['Académie royale des sciences de Suède, prix de 1994', 'https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/'] });

N('point-focal', { fr: 'Point focal', en: 'Schelling point', lien: ['nash', 'chasse-cerf', 'strategie'],
  sens: 'Un choix qui ressort assez pour que chacun s’attende à ce que les autres le fassent aussi, même sans se parler.',
  image: 'Vous vous perdez à la fête foraine. Vos téléphones sont à plat. Parmi toutes les attractions, tu choisis la grande roue parce que tu penses que ton ami fera pareil.',
  ou: [['Voyage', 'Dans une gare inconnue, vous vous dirigez vers la grande horloge.'], ['Groupe', 'Après une coupure, chacun retourne au dernier lieu où tout le monde était réuni.'], ['IA', 'Deux agents reprennent le travail depuis le même fichier parce que son nom saute aux yeux des deux.']],
  prompt: ['Où garder nos consignes ?', 'Deux agents ouvrent ce dépôt sans se parler. Quel fichier pourrait servir de point focal pour retrouver la tâche en cours ? Explique ce qui le distingue.'],
  dire: 'L’entrée principale est notre point focal, même si ce n’est pas la porte la plus proche.',
  pas: ['règle explicite', 'Si vous vous êtes déjà promis de vous attendre à la porte nord, vous appliquez votre accord.'],
  q: 'Sans pouvoir parler, pourquoi choisir la seule tour de la place ?', choix: ['Tu penses que l’autre la remarquera aussi', 'Elle est forcément plus proche', 'Tu es sûr que l’autre y est'], pq: 'La tour attire les deux regards, sans offrir de garantie.',
  cartes: [['Quelle question te poses-tu pour choisir un point focal ?', 'Qu’est-ce qui va nous sembler évident à tous les deux ?'], ['Pourquoi un repère peut-il échouer ?', 'Un détail évident pour moi peut ne rien évoquer pour l’autre.']],
  hist: 'Thomas Schelling a fait des expériences jusque dans sa classe. Ses étudiants arrivaient à se coordonner plus souvent que la théorie ne le laissait prévoir. Leurs repères communs comptaient.',
  hs: ['Prix Nobel, les travaux de Schelling et Aumann', 'https://www.nobelprize.org/prizes/economic-sciences/2005/popular-information/'] });

N('chasse-cerf', { fr: 'Chasse au cerf', en: 'Stag hunt', lien: ['nash', 'dilemme', 'point-focal'],
  liv: ['Discours sur l’origine et les fondements de l’inégalité parmi les hommes', 'Jean-Jacques Rousseau', '1755'],
  sol: ['Grille de lecture', 'Le récit inspire le jeu. Les gains du modèle servent à comparer les choix et ne décrivent pas une chasse mesurée.'],
  sens: 'Un choix entre un petit gain sûr en solo et un meilleur gain à plusieurs, avec le risque de repartir les mains vides si l’autre renonce.',
  image: 'Seul, tu peux pousser un petit chariot. À deux, vous pouvez déplacer une armoire qui rapporte bien plus à chacun. Si tu choisis l’armoire et que l’autre part avec son chariot, tu ne touches rien.',
  ou: [['Équipe', 'Chacun peut prendre une petite mission ou compter sur son binôme pour un gros contrat.'], ['Jeu', 'Tu choisis entre un coffre individuel et une porte à deux leviers.'], ['IA', 'Deux agents peuvent traiter chacun un petit dossier ou réunir leurs outils pour un gros calcul.']],
  prompt: ['Pourquoi personne ne se lance ?', 'Teste le modèle de la chasse au cerf. Que gagne chacun en solo, à deux et s’il se lance sans son partenaire ? Comment rendre l’engagement visible ?'],
  dire: 'On est dans une chasse au cerf. Je préfère le gros contrat si je sais que tu viens.',
  pas: ['dilemme du prisonnier', 'Ici, si l’autre coopère, tu gagnes plus en coopérant aussi. Dans le dilemme du prisonnier joué une seule fois, trahir rapporte davantage.'],
  q: 'Tu sais que l’autre reste au poste et que le cerf rapporte plus à chacun. Quel est ton intérêt ?', choix: ['Rester pour le cerf', 'Partir seul après un lièvre', 'Les deux choix se valent'], pq: 'Le risque de rester seul disparaît si son engagement est certain.',
  cartes: [['Pourquoi deux personnes peuvent-elles rester sur le petit gain ?', 'Chacune risque de tout perdre en visant le gros gain toute seule.'], ['Qu’est-ce qui peut faire basculer leur choix ?', 'Une assurance crédible que l’autre participera aussi.']],
  hist: 'Dans son Discours sur l’inégalité, Rousseau imagine des chasseurs qui doivent chacun garder leur poste pour prendre un cerf. Un lièvre passe à portée de l’un d’eux. Le chasseur le poursuit et compromet la prise du groupe.',
  hs: ['Jean-Jacques Rousseau, Discours sur l’inégalité, seconde partie', 'https://fr.wikisource.org/wiki/Discours_sur_l%E2%80%99origine_et_les_fondements_de_l%E2%80%99in%C3%A9galit%C3%A9_parmi_les_hommes/Seconde_partie'] });

N('ultimatum', { fr: 'Jeu de l’ultimatum', en: 'Ultimatum game', lien: ['incitation', 'nash', 'dilemme'],
  sens: 'L’un propose un partage. L’autre accepte ou refuse. Si l’offre est refusée, les deux repartent sans rien, sans nouvelle offre possible.',
  image: 'Vous avez gagné un bon d’achat à deux. Tu décides de la part de ton ami. Il n’a qu’une réponse à donner. S’il dit non, le bon est annulé pour vous deux.',
  ou: [['Négociation', 'Une offre unique expire si le partenaire refuse.'], ['Recherche', 'On observe quels partages les gens rejettent même si cela leur coûte.'], ['IA', 'Un agent propose une répartition de crédits de calcul, l’autre peut annuler le lot entier.']],
  prompt: ['Quelle part garder ?', 'Modélise ce partage comme un jeu de l’ultimatum. Compare plusieurs offres selon le minimum que l’autre accepterait. Signale ce que tu ignores de ses préférences.'],
  dire: 'Avec ton droit de tout annuler, ça ressemble au jeu de l’ultimatum.',
  pas: ['marchandage', 'Dans un marchandage, tu peux revenir avec une autre offre. Ici, le refus clôt la partie.'],
  q: 'Tu offres deux jetons sur dix. L’autre refuse. Combien gardes-tu ?', choix: ['Aucun', 'Huit', 'Dix'], pq: 'Le veto annule le partage entier.',
  cartes: [['Quel pouvoir a celui qui reçoit l’offre ?', 'Il peut faire perdre la mise aux deux joueurs.'], ['Un refus prouve-t-il que l’autre déteste l’argent ?', 'Non. Il peut aussi tenir à l’équité ou vouloir sanctionner une offre.']],
  hist: 'En 1982, Werner Güth, Rolf Schmittberger et Bernd Schwarze publient une expérience sur ce partage à prendre ou à laisser. Le détail qui change tout, c’est que celui qui ne fixe pas le montant peut faire tomber l’offre entière.',
  hs: ['Güth, Schmittberger et Schwarze, Journal of Economic Behavior & Organization', 'https://ideas.repec.org/a/eee/jeborg/v3y1982i4p367-388.html'] });

N('donnant-donnant', { fr: 'Donnant-donnant', en: 'Tit for tat', lien: ['dilemme', 'chasse-cerf', 'retroaction'],
  sens: 'Une stratégie pour des rencontres répétées. Tu coopères d’abord, puis tu reproduis le dernier choix de l’autre, même s’il vient de revenir à la coopération.',
  image: 'Chaque matin, deux voisins décident séparément de partager ou non leur journal du jour. Le premier jour, tu partages. Ensuite, tu fais ce que ton voisin a fait la veille.',
  ou: [['Jeu', 'Tu aides au premier tour puis tu copies l’aide ou le refus précédent de ton allié.'], ['Équipe', 'Tu testes ce qui arrive si chaque binôme rend service en fonction de la veille.'], ['IA', 'Simule deux agents qui se prêtent un outil, puis fais perdre un message pour voir si le conflit dure.']],
  prompt: ['Comment répondre à un refus ?', 'Simule le donnant-donnant sur six échanges. Introduis un refus par erreur au troisième tour. Compare avec une stratégie qui pardonne parfois.'],
  dire: 'Avec le donnant-donnant, je reprends la coopération dès le tour qui suit ton retour.',
  pas: ['rancune permanente', 'Punir un seul refus pour toujours empêche toute reprise. Ici, seul compte le dernier geste.'],
  q: 'Ton partenaire vient de coopérer après plusieurs refus. Que fais-tu au prochain tour ?', choix: ['Je coopère', 'Je refuse encore', 'J’attends deux tours'], pq: 'La stratégie ne garde en mémoire que le dernier tour.',
  cartes: [['Comment commence le donnant-donnant ?', 'Par une coopération.'], ['Pourquoi deux imitateurs peuvent-ils rester en conflit ?', 'Après une erreur, ils peuvent se renvoyer le refus à tour de rôle.']],
  hist: 'Robert Axelrod a organisé des tournois de programmes qui rejouaient le dilemme du prisonnier. Cette règle très courte a remporté les deux premiers tournois. D’autres formats ont changé le classement.',
  hs: ['Stanford Encyclopedia of Philosophy, Prisoner’s Dilemma, section 14', 'https://plato.stanford.edu/entries/prisoner-dilemma/'] });
}
