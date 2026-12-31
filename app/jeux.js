/* Design et jeux. Comme dans classiques.js, la bonne réponse vient en premier. */
{
const N = (id, x) => window.MOTS.push({ id, ic: id, viz: id, cat: 'design', ...x });

N('core-loop', { fr: 'Core loop', en: 'core loop', lien: ['metajeu', 'grind', 'retroaction'],
  sens: 'La petite suite de gestes que tu recommences tout le temps. Le résultat du dernier te donne une raison de refaire le premier.',
  image: 'Tu pêches un poisson, tu le vends, tu achètes des appâts. Te revoilà au bord de l’eau.',
  ou: [['Ferme', 'Sème, récolte, rachète des graines.'], ['Puzzle', 'Aligne des pièces, libère de la place, pose les suivantes.'], ['Révision', 'Réponds, corrige, retrouve la carte quand elle revient.']],
  prompt: ['Rends ma ferme amusante.', 'Décris la core loop en trois verbes. Que reste-t-il à faire si je coupe la boutique ?'],
  dire: 'Montre-moi un tour de ta core loop, jusqu’au moment où je veux repartir.',
  pas: ['objectif final', 'Sauver le village peut prendre toute la partie. Le geste qui te nourrit se répète dès le début.'],
  q: 'Tu veux décrire le cœur d’un jeu de mine. Tu notes quoi ?', choix: ['Creuser, vendre, améliorer la pioche, recreuser', 'Acheter la dernière pioche', 'Regarder le générique'], pq: 'La meilleure pioche change le prochain tour. On voit comment tu repars.',
  cartes: [['Où arrêter la description d’un tour ?', 'Quand le résultat relance la première action.'], ['Comment tester le cœur d’un jeu ?', 'Enlève les à-côtés et essaie de refaire le tour.']],
  hist: 'Dans Hades, tu essaies de sortir des Enfers. Tu peux te retrouver au départ et avoir quand même avancé dans l’histoire. C’est le contraste que relève la critique d’IGN reprise par le studio. On recommence le combat, le récit continue.',
  hs: ['Supergiant Games, Hades', 'https://www.supergiantgames.com/games/hades/'] });

N('metajeu', { fr: 'Métajeu', en: 'metagame', lien: ['core-loop', 'equilibrage', 'strategie'],
  sens: 'Les choix que tu fais autour des parties, selon ce que tu as appris des autres et ce que tu t’attends à rencontrer.',
  image: 'Au quartier, tout le monde sert à gauche au tennis. Avant le tournoi, tu travailles surtout ton retour de ce côté.',
  ou: [['Cartes', 'Prépare un paquet contre celui que tout le monde copie.'], ['Échecs', 'Étudie les ouvertures de ton prochain adversaire.'], ['Équipe', 'Entraîne une parade à la tactique à la mode.']],
  prompt: ['Quelle arme choisir ?', 'Compare ces armes contre le métajeu actuel. Quel choix devient mauvais si tout le monde le copie ?'],
  dire: 'Les règles sont les mêmes, mais le métajeu a changé depuis le tournoi.',
  pas: ['progression permanente', 'Garder une épée entre les parties est un autre sens courant de « méta ». Ici, tu t’adaptes aux habitudes des autres.'],
  q: 'Aucune règle ne change. Pourquoi emporter soudain un antidote ?', choix: ['Les autres se mettent au poison', 'Son prix vient de baisser', 'Le poison vient de doubler de force'], pq: 'Seule la première réponse change les habitudes sans toucher aux règles.',
  cartes: [['Que faut-il observer en plus des règles ?', 'Ce que les adversaires jouent vraiment.'], ['Pourquoi une parade peut-elle perdre sa valeur ?', 'Si elle se répand, les autres peuvent abandonner ce qu’elle contre.']],
  hist: 'Un guide de Magic propose un tour de passe-passe. Joue très peu de créatures. Entre deux manches, ton adversaire risque de retirer les cartes qui les tuent. C’est justement là que tu fais entrer tes créatures.',
  hs: ['Wizards of the Coast, The Sideboard', 'https://magic.wizards.com/en/news/feature/sideboard-2015-08-10'] });

N('grind', { fr: 'Grind', en: 'grind', lien: ['core-loop', 'difficulte', 'cout-opportunite'],
  sens: 'Refaire une tâche qu’on maîtrise déjà pour accumuler assez de ressources ou de points.',
  image: 'Tu veux le bol offert avec les tampons de la boulangerie. Une fois la carte en poche, il reste surtout à revenir acheter du pain.',
  ou: [['Aventure', 'Refais le même donjon pour son minerai.'], ['Sport', 'Enchaîne les matchs faciles pour payer le stade.'], ['Collection', 'Retourne à la même plage ramasser des coquillages.']],
  prompt: ['Mon jeu est trop long.', 'Compte les passages obligatoires dans la mine. À partir duquel le grind ne demande plus de nouveau choix ?'],
  dire: 'Je sais déjà réussir cette course. Là, je répète la course pour le moteur.',
  pas: ['entraînement', 'À l’entraînement, tu cherches à mieux faire. Ici, tu peux rester aussi bon et avancer grâce au compteur.'],
  q: 'Tu réussis sans effort mais il te manque du minerai. Que réduire en premier ?', choix: ['Le nombre de passages requis', 'La vitesse des ennemis', 'Le nombre de boutons'], pq: 'Tu sais déjà passer. Ce qui te retient, c’est le total demandé.',
  cartes: [['Quel coût mesure le nombre de passages ?', 'Le temps de répétition si on connaît la durée d’un passage.'], ['Pourquoi rendre les ennemis plus faciles peut-il rater le problème ?', 'Tu peux devoir refaire autant de trajets.']],
  hist: 'Dans Stardew Valley, un succès s’appelle Monoculture. Pour le décrocher, il faut expédier 300 unités d’une même culture. Varier tes légumes peut être très rentable et pourtant te laisser loin du compte.',
  hs: ['Steam, succès de Stardew Valley', 'https://steamcommunity.com/stats/413150/achievements'] });

N('difficulte', { fr: 'Courbe de difficulté', en: 'difficulty curve', lien: ['flow', 'equilibrage', 'grind'],
  sens: 'La façon dont l’effort demandé évolue à mesure que tu avances.',
  image: 'Deux sentiers arrivent au même refuge. L’un monte doucement tout le long. Sur l’autre, tu dois escalader un mur juste avant la fin.',
  ou: [['Plateformes', 'Élargis les trous après avoir enseigné le saut.'], ['Musique', 'Introduis les accords avant d’accélérer.'], ['Cours', 'Place un exercice guidé avant le problème libre.']],
  prompt: ['Simplifie le jeu.', 'Trace la courbe de difficulté par salle. Où faut-il apprendre deux gestes à la fois ? Sépare-les sans changer la dernière salle.'],
  dire: 'Le souci de la courbe de difficulté, c’est la marche entre ces deux salles.',
  pas: ['rythme', 'Espacer les combats donne du répit même si chacun reste aussi dur.'],
  q: 'La fin convient mais les débutants calent dès le départ. Que tester ?', choix: ['Déplacer un obstacle du début vers le milieu', 'Retirer le dernier obstacle', 'Doubler les récompenses finales'], pq: 'Tu peux adoucir la première marche en gardant la même arrivée.',
  cartes: [['Que comparer entre deux niveaux voisins ?', 'Le saut dans ce que le joueur doit savoir faire.'], ['Une pause rend-elle forcément le prochain défi plus facile ?', 'Non. Elle change surtout le rythme.']],
  hist: 'Dans Left 4 Dead, un programme suit la tension de l’équipe et ménage des accalmies. Mike Booth insiste sur une nuance dans sa présentation. Ce réglage change la fréquence des pics, pas leur hauteur.',
  hs: ['Mike Booth, The AI Systems of Left 4 Dead', 'https://cdn.cloudflare.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf'] });

N('equilibrage', { fr: 'Équilibrage', en: 'game balance', lien: ['metajeu', 'difficulte', 'cout-opportunite'],
  sens: 'Régler les avantages et les coûts pour que plusieurs choix gardent un intérêt.',
  image: 'À la cantine, la petite assiette coûte autant que la grande et tu peux laisser ce que tu veux. Baisse son prix et elle retrouve une raison d’être.',
  ou: [['Course', 'La voiture rapide tourne moins bien.'], ['Combat', 'Le marteau frappe fort mais te laisse à découvert.'], ['Stratégie', 'Une tour puissante prend longtemps à construire.']],
  prompt: ['Quelle arme est trop forte ?', 'Teste l’équilibrage sur des duels courts puis longs. Dans quel cas le marteau perd-il face à la dague ?'],
  dire: 'Si je prends toujours le même outil, il y a peut-être un souci d’équilibrage.',
  pas: ['symétrie', 'Donner la même arme à tous est une solution. Deux armes différentes peuvent aussi se valoir selon le terrain.'],
  q: 'Deux voitures gagnent autant en moyenne. Que vérifier ensuite ?', choix: ['Leurs résultats par circuit et par niveau', 'Si elles ont la même couleur', 'Si leurs vitesses sont identiques'], pq: 'La moyenne peut cacher une voiture imbattable chez les experts.',
  cartes: [['Pourquoi séparer débutants et experts ?', 'Un avantage difficile à exploiter peut être invisible au début.'], ['Quand deux outils différents ont-ils chacun leur place ?', 'Quand chacun a une situation où on a intérêt à le choisir.']],
  hist: 'En 2020, Riot décrit une règle asymétrique pour League of Legends. Un champion trop fort dans un seul groupe de joueurs peut être affaibli. Pour être renforcé, il doit être à la traîne dans tous les groupes.',
  hs: ['Riot Games, Balance Framework Update', 'https://www.leagueoflegends.com/en-us/news/dev/dev-balance-framework-update/'] });

N('serie', { fr: 'Série (streak)', en: 'streak', lien: ['grind', 'aversion-perte', 'surjustification'],
  sens: 'Le nombre de jours de suite où tu as tenu ton engagement. Un trou peut remettre le compteur à zéro.',
  image: 'Tu relies les croix du calendrier. Après une case vide, ton trait repart à la croix suivante.',
  ou: [['Langues', 'Fais une leçon par jour.'], ['Sport', 'Enchaîne les sorties prévues.'], ['Jeu', 'Gagne plusieurs manches de suite.']],
  prompt: ['Fais revenir les joueurs.', 'Compare une série avec et sans joker après une absence. Comment laisser reprendre sans faire culpabiliser ?'],
  dire: 'Ma série est cassée, mais je sais toujours ce que j’ai appris.',
  pas: ['total', 'Le total additionne toutes tes séances. Ici, seules celles qui se suivent comptent.'],
  q: 'Tu joues lundi, mardi et jeudi, sans joker. Jeudi soir, où en es-tu ?', choix: ['Un jour de suite', 'Deux jours de suite', 'Trois jours de suite'], pq: 'Mercredi coupe la chaîne. Le jeudi démarre une nouvelle suite.',
  cartes: [['Que mesure le compteur du jour ?', 'La longueur de la suite qui finit aujourd’hui.'], ['Que protège un joker ?', 'La continuité. Il ne fait pas la séance à ta place.']],
  hist: 'Chez Duolingo, on pouvait mettre un jour à l’abri en cas d’absence. L’équipe a permis de garder deux protections. Elle rapporte que la part d’élèves actifs a alors augmenté. Rendre la règle plus souple n’a pas fait fuir les élèves.',
  hs: ['Duolingo, Osman Mansur', 'https://blog.duolingo.com/how-duolingo-streak-builds-habit/'] });

N('zeigarnik', { fr: 'Effet Zeigarnik', en: 'Zeigarnik effect', lien: ['serie', 'metacognition', 'reproductibilite'],
  sens: 'L’idée qu’une tâche interrompue laisse un meilleur souvenir qu’une tâche terminée. Ça ne marche pas à tous les coups.',
  image: 'Après les courses, tu te rappelles surtout le colis que tu n’as pas pu retirer. Pour tester l’idée, il faudrait aussi compter les courses terminées dont tu te souviens.',
  ou: [['Jeu', 'Demande quelles missions reviennent en tête.'], ['Cours', 'Compare le souvenir des exercices finis et interrompus.'], ['Recherche', 'Fais raconter les tâches sans donner la liste.']],
  prompt: ['Coupe la quête pour qu’on y pense.', 'Teste l’effet Zeigarnik. Compare le rappel libre des quêtes finies et interrompues, puis mesure séparément les reprises.'],
  dire: 'Il a rouvert la quête. Ça ne prouve pas l’effet Zeigarnik.',
  pas: ['effet Ovsiankina', 'Là, tu reprends une activité interrompue. Ici, on teste ce dont tu te souviens.'],
  q: 'Que mesurer pour vérifier cette idée ?', choix: ['Les tâches citées de mémoire dans chaque groupe', 'Les clics sur « reprendre »', 'Le temps passé en jeu'], pq: 'Reprendre peut venir d’un rappel à l’écran. Citer la tâche sans aide teste le souvenir.',
  cartes: [['Quel serait le signe attendu ?', 'Une plus grande part de tâches interrompues citées de mémoire.'], ['Peut-on compter dessus à coup sûr ?', 'Non. Le résultat varie selon les études.']],
  hist: 'En 2025, des chercheurs ont regroupé les résultats de plusieurs études. Les gens avaient tendance à reprendre le travail interrompu. En revanche, en moyenne, ils ne se souvenaient pas mieux des tâches laissées en plan. Deux idées souvent confondues venaient de se séparer.',
  hs: ['Ghibellini et Meier, 2025', 'https://www.nature.com/articles/s41599-025-05000-w'] });

N('surjustification', { fr: 'Effet de surjustification', en: 'overjustification effect', lien: ['incitation', 'serie', 'recompense-variable'],
  sens: 'Quand on te promet un prix pour une activité que tu aimes déjà, tu peux avoir moins envie de la faire gratuitement ensuite.',
  image: 'Tu jouais du piano pour le plaisir. On te paie par morceau. Le jour où le paiement s’arrête, le piano te tente moins qu’avant.',
  ou: [['École', 'Observe qui lit encore après le concours.'], ['Jeu', 'Regarde si les joueurs reviennent au puzzle sans prime.'], ['Loisirs', 'Compare le dessin libre avant et après un défi récompensé.']],
  prompt: ['Ajoute des points partout.', 'Cherche un effet de surjustification. Compare le jeu libre après une prime annoncée, un cadeau surprise ou rien.'],
  dire: 'Une fois le prix retiré, est-ce qu’on joue encore pour le plaisir ?',
  pas: ['lassitude', 'Tu peux te lasser à force de répéter. Ici, on soupçonne le rôle du prix promis.'],
  q: 'Quand faut-il observer le joueur pour repérer cet effet ?', choix: ['Une fois le prix retiré, avec un groupe témoin', 'Quand il reçoit le prix', 'Quand il découvre les règles'], pq: 'L’activité peut grimper pendant le concours et retomber ensuite. Le témoin aide à interpréter la baisse.',
  cartes: [['Quelle envie faut-il mesurer au départ ?', 'Le plaisir de faire l’activité pour elle-même.'], ['Toute récompense produit-elle cet effet ?', 'Non. La façon de la présenter compte.']],
  hist: 'Lepper, Greene et Nisbett ont proposé des feutres à des enfants. Certains attendaient un prix, d’autres l’ont reçu par surprise. Plus tard, pendant le jeu libre, ceux qui avaient eu la promesse du prix ont moins dessiné. La surprise n’a pas donné le même résultat.',
  hs: ['The Decision Lab, étude sur les feutres', 'https://thedecisionlab.com/biases/overjustification-effect'] });

N('dark-pattern', { fr: 'Dark pattern', en: 'dark pattern', lien: ['affordance', 'loi-fitts', 'friction'],
  sens: 'Un choix de présentation qui te pousse à faire ce que tu n’aurais pas voulu faire en comprenant bien tes options.',
  image: 'Au guichet, tu demandes un billet. Une assurance est déjà cochée en bas du formulaire. Si tu signes sans la voir, tu la paies.',
  ou: [['Boutique', 'Repère les suppléments déjà cochés.'], ['Jeu', 'Vérifie si essayer un objet peut déclencher son achat.'], ['Abonnement', 'Compare le chemin pour entrer et celui pour sortir.']],
  prompt: ['Augmente les achats.', 'Cherche les dark patterns du panier. Rends le refus aussi visible que l’accord et vérifie le prix avant paiement.'],
  dire: 'Le bouton dit « continuer ». Si ça paie tout de suite, on risque un dark pattern.',
  pas: ['bug', 'Un bug est un défaut de fonctionnement. Un piège peut fonctionner exactement comme prévu.'],
  q: 'Quel changement protège le mieux un choix éclairé ?', choix: ['Afficher le prix total et demander un accord explicite', 'Colorer seulement le bouton d’achat', 'Cacher le refus sous le panier'], pq: 'On sait ce qui va se passer et on peut refuser avant de payer.',
  cartes: [['Que comparer dans un parcours ?', 'Ce que tu crois accepter et ce que le clic fait vraiment.'], ['Un clic de plus est-il toujours suspect ?', 'Non. Confirmer un paiement peut éviter une erreur.']],
  hist: 'Des joueurs de Fortnite ont payé des objets qu’ils ne voulaient pas acheter. Aux États-Unis, la FTC a mis en place des remboursements après un accord avec Epic Games. Selon l’agence, certains joueurs qui contestaient les débits avaient même vu leur compte bloqué.',
  hs: ['FTC, remboursements Fortnite', 'https://www.ftc.gov/enforcement/refunds/fortnite-refunds'] });

N('pity-timer', { fr: 'Pity timer', en: 'pity timer', lien: ['recompense-variable', 'dark-pattern', 'serie'],
  sens: 'Une règle qui suit tes échecs au tirage et augmente tes chances ou garantit un lot au bout d’un certain nombre d’essais.',
  image: 'À la fête, tu tires un ticket. Si tu n’as encore rien gagné au dernier tour prévu, le forain te donne le lot et repart de zéro.',
  ou: [['Cartes', 'Garantis une rare avant la fin du paquet de bienvenue.'], ['Butin', 'Augmente les chances après chaque coffre vide.'], ['Test', 'Vérifie quand le compteur repart à zéro.']],
  prompt: ['Rends les tirages plus généreux.', 'Teste un pity timer à seuil fixe. Compare une longue suite vide et un gain précoce. Quand le compteur repart-il ?'],
  dire: 'Si le tirage oublie mes échecs, il n’y a pas de pity timer.',
  pas: ['sophisme du joueur', 'Croire que le prochain tirage te doit un gain ne suffit pas. Il faut une règle qui tienne compte du passé.'],
  q: 'Qu’est-ce qui prouve une garantie à seuil fixe ?', choix: ['Une règle force le gain au seuil si rien n’est tombé', 'Un ami a fini par gagner', 'Les derniers essais étaient perdants'], pq: 'Le hasard seul peut donner une longue attente. Seule la règle impose une limite.',
  cartes: [['Que compte la version à seuil ?', 'Les essais depuis le dernier gain concerné.'], ['Augmenter les chances garantit-il un maximum d’essais ?', 'Seulement si le gain devient certain à un moment donné.']],
  hist: 'En 2017, Blizzard annonce pour Hearthstone une carte légendaire garantie parmi les dix premiers paquets d’une nouvelle extension. Le détail important, c’est « premiers ». Cette annonce ne promet pas une légendaire à chaque tranche de dix paquets.',
  hs: ['Blizzard, changements des paquets', 'https://hearthstone.blizzard.com/en-us/news/20852959'] });
}
