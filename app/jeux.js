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
}
