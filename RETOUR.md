# Retour vers Claude

## Ce qui a changé

Le point 1 de `A_FAIRE.md` ajoute vingt mots à « Design et jeux » en quatre lots de cinq. Chaque fiche a une histoire sourcée, trois usages, un exemple de prompt à améliorer, une question, deux cartes, des liens et une maquette. Les icônes et les fils sont dans l’arbre. Les anciennes cases du domaine gardent leur place.

Pour essayer les maquettes, ouvre le Labo puis « Design et jeux ». Dans « Coyote time », décale l’appui juste après la limite et rejoue. Dans « Robinets et éviers », règle les primes et les taxes au même débit, puis ouvre davantage la bonde et rejoue un tour.

## Fichiers touchés, ajoutés ou supprimés

- Ajout de `app/jeux.js` et de vingt fichiers `app/mots/<id>.js`, avec les identifiants ci-dessous.
- Dans `app/index.html`, chargement de `jeux.js` après `classiques.js`.
- Dans `app/arbre.js`, ajout des icônes, des places, des fils et des noms courts.
- Dans `app/AGENTS.md`, ajout du fichier de fiches à la liste. Ce compte rendu complète `RETOUR.md`.
- Aucun fichier supprimé. Aucun changement dans les règles du jeu, le stockage, les accès à Claude ou `depart.json`.

## Mots ajoutés

À reporter dans la liste du mot du soir, domaine `design`. Les sources ont été consultées pour les histoires. Les deux exemples de Celeste viennent de passages différents du même billet.

- `core-loop` · Core loop · [Supergiant Games, Hades](https://www.supergiantgames.com/games/hades/)
- `metajeu` · Métajeu · [Wizards of the Coast, The Sideboard](https://magic.wizards.com/en/news/feature/sideboard-2015-08-10)
- `grind` · Grind · [Steam, succès de Stardew Valley](https://steamcommunity.com/stats/413150/achievements)
- `difficulte` · Courbe de difficulté · [Mike Booth, The AI Systems of Left 4 Dead](https://cdn.cloudflare.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf)
- `equilibrage` · Équilibrage · [Riot Games, Balance Framework Update](https://www.leagueoflegends.com/en-us/news/dev/dev-balance-framework-update/)
- `serie` · Série (streak) · [Duolingo, Osman Mansur](https://blog.duolingo.com/how-duolingo-streak-builds-habit/)
- `zeigarnik` · Effet Zeigarnik · [Ghibellini et Meier, 2025](https://www.nature.com/articles/s41599-025-05000-w)
- `surjustification` · Effet de surjustification · [The Decision Lab, étude sur les feutres](https://thedecisionlab.com/biases/overjustification-effect)
- `dark-pattern` · Dark pattern · [FTC, remboursements Fortnite](https://www.ftc.gov/enforcement/refunds/fortnite-refunds)
- `pity-timer` · Pity timer · [Blizzard, changements des paquets](https://hearthstone.blizzard.com/en-us/news/20852959)
- `game-feel` · Game feel · [Maddy Thorson, Celeste & Forgiveness](https://www.mattmakesgames.com/articles/celeste_and_forgiveness/index.html)
- `coyote-time` · Coyote time · [Maddy Thorson, Celeste & Forgiveness](https://www.mattmakesgames.com/articles/celeste_and_forgiveness/index.html)
- `hitbox` · Hitbox · [SmashWiki, Hitbox](https://www.ssbwiki.com/Hitbox)
- `i-frames` · I-frames · [SmashWiki, Intangibility](https://www.ssbwiki.com/Intangibility)
- `elo-mmr` · Elo et MMR · [Riot Games, MMR, Rank, and LP](https://support-leagueoflegends.riotgames.com/hc/en-us/articles/4405781372051-MMR-Rank-and-LP)
- `procedural` · Génération procédurale · [Hello Games, No Man’s Sky](https://www.nomanssky.com/about/)
- `power-creep` · Power creep · [Blizzard, A New Way to Play](https://hearthstone.blizzard.com/en-us/news/19995505)
- `robinets` · Robinets et éviers · [EVE Online, graphique ISK Sinks and Faucets](https://www.eveonline.com/news/view/monthly-economic-report-january-2025)
- `rollback` · Rollback · [GGPO, fonctionnement et intégration](https://www.ggpo.net/)
- `jeu-emergent` · Jeu émergent · [Minecraft, Block of the Week: Redstone](https://www.minecraft.net/en-us/article/block-week-redstone)

## Données : nouveaux champs ou nouveaux types de documents

Aucun. Les identifiants existants restent les mêmes. Les expériences du Labo utilisent des paramètres fictifs annoncés dans leurs explications. Leurs résultats sont calculés localement.

## Pas fini, ou à vérifier sur un vrai iPhone

Les vingt mots sont intégrés. Il reste à essayer Safari iOS, en particulier le freinage au doigt et les sauts au ralenti. La base privée et le prof ne sont pas disponibles ici. La synchronisation entre appareils reste à vérifier dans Claude. Aucune mise en ligne ni modification de la tâche planifiée.

## Doutes et choix que Lorenzo doit trancher

- « Métajeu » prend le sens de préparation face aux stratégies des autres. La fiche signale aussi la progression entre les parties.
- « Jeu émergent » porte sur les usages que les joueurs découvrent. La fiche renvoie à « Émergence », qui explique le phénomène général.
- La synthèse de 2025 ne trouve pas d’avantage général de mémoire pour les tâches interrompues. La maquette Zeigarnik permet d’essayer plusieurs résultats. Celle sur la surjustification distingue ce qu’on observe de ce qu’on peut conclure.
- Les exemples de zones de combat viennent de SmashWiki, une source communautaire. Pour les feutres, la source est la synthèse de The Decision Lab. L’exemple Elo ne prétend pas dévoiler la formule de Riot.
- Aucun choix bloquant pour la relecture.

## Tests lors de la création des fiches

- `node outils/verif.js` a fini par « Tout est bon » pour chacun des quatre lots. Les totaux passent par 202, 207, 212 puis 217 mots, avec autant de maquettes et 30 leçons.
- `python3 outils/navigateur.py` a fini par « Tout est bon » pour chacun des quatre lots. Captures relues à 390 × 844 et 320 × 640, en clair et en sombre, sous Chromium avec gestes tactiles simulés.
- Contrôles complémentaires hors dépôt. Les vingt maquettes ont été ouvertes individuellement dans le Labo et leurs dessins vérifiés aux extrêmes. Les vingt quiz et fiches ont été ouverts depuis Cartes à 320 pixels en clair et 390 pixels en sombre. Chaque fiche affichait sa maquette et le lien attendu sans débordement horizontal.
- Pendant les essais, un fil de l’arbre arrivait une rangée trop tôt et une modification du plan a laissé des lignes en double. Les deux problèmes ont été corrigés avant validation des lots concernés.

## Relecture des vingt maquettes avec Anatomy

Le guide de [Déclic](https://github.com/LRZGG/declic/blob/skill-maquettes/MAQUETTES.md) a servi à la reprise de ces vingt fichiers de `app/mots/`. J’ai installé Anatomy de Ryan (version `1482e84`) hors du dépôt de travail et exécuté son exemple de comparateur à cadran. Le skill reste hors de `game-dev`. Les seuls outils intégrés depuis `skill-maquettes` sont le contrôle corrigé `outils/verif.js` et le nouveau `outils/planche.py`.

Chaque fichier commence par la phrase qui a guidé le dessin. Les sept premiers objets ont changé, les neuf suivants ont gagné des pièces ou des gestes, les quatre derniers gardent leur principe. Le cadrage dépend de l’objet et les animations attendent un geste.

| Lot | Mot | Choix | Ce que le geste permet de comprendre |
| --- | --- | --- | --- |
| 1 | `robinets` | refait | Dans l’évier en coupe, un jet et une bonde font monter ou baisser le niveau. À débits égaux, le stock reste stable. |
| 1 | `core-loop` | refait | La locomotive consomme son charbon puis se recharge à la mine. Fermer la trappe empêche le tour suivant. |
| 1 | `game-feel` | refait | Sur la manette à ressort, le palet dépasse le manche ou s’arrête avec lui. La même cible demande un geste différent selon le rebond. |
| 1 | `equilibrage` | refait | Sur l’établi, les entailles de la dague et les impacts du marteau montrent comment la cadence peut compenser des coups moins forts. |
| 1 | `elo-mmr` | refait | Sur le cadran, l’écart entre l’attente et le résultat explique pourquoi une victoire inattendue rapporte davantage. |
| 2 | `difficulte` | refait | Le cycliste grimpe une piste dont le passage raide se déplace. L’effort change de place sans que le sommet monte. |
| 2 | `metajeu` | refait | Le gardien décale ses gants devant le filet. Le meilleur côté à couvrir dépend des habitudes des tireurs. |
| 2 | `hitbox` | enrichi | Sur le banc de coupe, la zone active coulisse à côté de la lame fixe. La cible peut être touchée au-delà de la pointe visible. |
| 2 | `pity-timer` | enrichi | Sur le coffre, le cliquet compte les essais. La dernière dent libère le couvercle et un gain en avance remet le compteur à zéro. |
| 2 | `procedural` | enrichi | La roue crantée commande le relief. Retrouver la même graine au même niveau de mer rend les mêmes îles. |
| 3 | `rollback` | enrichi | Deux voitures plus grandes partagent une piste graduée. La bleue revient au freinage réel puis rejoue les images pendant que la grise garde la prévision. |
| 3 | `grind` | enrichi | Le wagon fait les allers-retours entre deux quais. Augmenter sa capacité ne supprime un trajet que si tout le chargement tient dans les autres. |
| 3 | `serie` | enrichi | Le fermoir jaune raccorde les maillons séparés par un jour manqué. Il sauve la série sans ajouter de jour joué. |
| 3 | `zeigarnik` | enrichi | Les bobines à demi remplies restent visibles au-dessus des bobines terminées. On marque les souvenirs des deux groupes sans présumer lequel gagne. |
| 3 | `surjustification` | enrichi | Une médaille distingue le plumier du groupe qui attendait un prix. Les crayons permettent de comparer le temps de dessin libre avant et après. |
| 4 | `dark-pattern` | enrichi | Deux portes présentent le même choix en apparence. Chaque verrou à tirer du côté du refus ajoute un geste. |
| 4 | `i-frames` | gardé | La presse garde sa frise. Le piston descend et les dents rétractées laissent intactes les dalles protégées, même si le coup touche à côté. |
| 4 | `power-creep` | gardé | Le râtelier garde ses épées. Une traverse fixe repère la première pointe pour voir les suivantes la dépasser à prix égal. |
| 4 | `coyote-time` | gardé | Le coureur casqué quitte un rebord maçonné. Le point rouge situe l’appui et la réglette jaune indique si le saut reste possible dans le vide. |
| 4 | `jeu-emergent` | gardé | Les caisses à lattes forment toujours un pont. Quelques vaguelettes laissent voir le pion qui ne traverse que si toutes les caisses flottent et le portent. |

Les pièces spécifiques restent dans leur fichier, notamment le tracé des maillons alternés, le couvercle articulé et la rotation de la locomotive sur la voie. Aucun ajout à l’atelier commun. Les 197 autres maquettes, le moteur, le format des données, les identifiants des mots et les accès à `window.claude` sont inchangés.

### Vérifications de la reprise

- Pour chaque lot de cinq, exécution de `node outils/verif.js`, de `python3 outils/navigateur.py` et de `python3 outils/planche.py` avec les cinq identifiants du tableau. Les planches montrent le départ, le minimum et le maximum à 320 et 390 pixels en clair et en sombre.
- Les agrandissements ont notamment permis de dégager les bobines du fond, de déplacer la médaille sous les crayons et de réserver le rouge au point d’appui du saut. Le canal garde de petites vaguelettes bleues pour distinguer l’eau des caisses fragiles.
- Contrôle complémentaire du SVG sur une sélection d’états au repos et en mouvement. Le maximum observé pour les animations est de 368 formes dessinées, soit 417 balises en comptant les groupes SVG du wagon. Les dessins qui changent seulement au réglage peuvent dépasser 400 formes. Le plus long dessin mesuré compte 164 582 caractères, sous la limite de 300 000.
- Les vingt fiches ont été rouvertes avec leur maquette et leur lien de source à 320 pixels en clair et 390 pixels en sombre. Les essais complémentaires hors dépôt ont couvert les seuils du coffre, chaque combinaison de délai et d’appui du saut, les six réglages de la porte, les cases de la presse et les conditions de traversée du canal.
- Les essais sous Chromium simulent le téléphone. La fluidité au doigt sous Safari sur un vrai iPhone et la synchronisation privée dans Claude restent à vérifier.

## Théorie des jeux · premier lot

Le [point de reprise](POINT_DE_REPRISE.md) rassemble le plan et la prochaine action. Les guides du dépôt demandent à chaque assistant de le mettre à jour avant de coder. La branche `theorie-des-jeux` part de `game-dev` à `d00e83b`. [Comparer seulement le nouveau lot](https://github.com/LRZGG/declic/compare/d00e83b...theorie-des-jeux).

### À transmettre à Claude

Pour la liste du mot du soir, ajouter le domaine `theorie` dans Société avec les cinq identifiants ci-dessous. La tâche privée n’a pas été modifiée. Le dilemme du prisonnier conserve son identifiant `dilemme`, sa maquette et son domaine `eco`. Des raccourcis dans l’arbre, le Labo et les Cartes le rendent accessible sans modifier les rangs ni le tirer deux fois au hasard.

| Identifiant | Manipulation à essayer | Source de l’histoire |
| --- | --- | --- |
| `nash` | Passe de quatre à trois voitures sur le raccourci. Les deux répartitions sont stables, mais leurs durées totales diffèrent. | [Académie royale des sciences de Suède, 1994](https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/) |
| `point-focal` | Passe le téléphone après le premier choix et compare les rendez-vous avec et sans horloge. | [Prix Nobel, 2005](https://www.nobelprize.org/prizes/economic-sciences/2005/popular-information/) |
| `chasse-cerf` | Déplace un pion, puis l’autre. Chacun peut assurer son lièvre, mais il faut les deux au poste pour le cerf. | [Rousseau, seconde partie du Discours](https://fr.wikisource.org/wiki/Discours_sur_l%E2%80%99origine_et_les_fondements_de_l%E2%80%99in%C3%A9galit%C3%A9_parmi_les_hommes/Seconde_partie) |
| `ultimatum` | Refuse le partage et regarde les deux coupelles se vider. | [Güth, Schmittberger et Schwarze, 1982](https://ideas.repec.org/a/eee/jeborg/v3y1982i4p367-388.html), notice bibliographique vérifiée. Le texte intégral de l’article n’a pas été consulté. |
| `donnant-donnant` | Efface l’exemple puis refuse et redonne. Compare les deux rangées avec un tour de décalage. | [Stanford Encyclopedia of Philosophy, section 14](https://plato.stanford.edu/entries/prisoner-dilemma/) |

Les exemples sur les agents IA sont des scénarios pédagogiques. Le texte accessible du post de Jamie Sleight annonce vingt stratégies. Je n’ai pas pu vérifier la liste sur son visuel. Les cinq notions ont été choisies pour Déclic.

### Où relire

- `app/theorie.js` déclare le domaine et les fiches. `app/index.html` charge ce fichier, propose la catégorie au prof et affiche les raccourcis. `app/arbre.js` contient les icônes et les fils. `app/jeu.js` ajoute le domaine à la fin de la direction Société.
- Les cinq fichiers de `app/mots/` utilisent le kit de Déclic selon les consignes Anatomy. La découpe des silhouettes du cerf et des lièvres reste locale à la maquette. Les anciens dessins, les données, le moteur et les accès à Claude restent intacts.
- Les essais complémentaires ont couvert les sept répartitions de voitures, les choix cachés des deux joueurs avec les quatre réglages de l’horloge, les décisions des chasseurs, tous les partages entiers de dix jetons et les 256 suites de huit gestes du donnant-donnant.
- L’arbre, les Cartes et le Labo ont été ouverts dans le nouveau domaine à 320 et 390 pixels en clair et en sombre. Les trois raccourcis ont été suivis à chaque fois. Les cinq quiz, les maquettes et les liens de source ont aussi été contrôlés dans leurs fiches. Le vrai Safari sur iPhone et la base privée restent à vérifier.
- `node outils/verif.js` et `python3 outils/navigateur.py` terminent par « Tout est bon » avec 222 mots, 222 maquettes et 30 leçons. Les quatre planches de `python3 outils/planche.py nash point-focal chasse-cerf ultimatum donnant-donnant` ont été examinées, agrandissements compris. Les sapins ont été écartés des lièvres et chaque pile de jetons porte son total.

## Progression solo

La branche `progression-solo` part de `theorie-des-jeux` à `ab421f1`. Elle ne reprend pas la PR 3. La [galerie](docs/progression/README.md) montre les 24 divisions, les cinq classes, la maîtrise et les graphiques avec des données fictives.

### Ce que voit le joueur

- La séance conserve les cubes et Explorer. Toucher le monument ouvre le profil. Le rang global et le rang de chaque domaine ont les mêmes six titres et les mêmes quatre divisions, de IV à I. Une division peut être franchie d’un coup si plusieurs conditions sont remplies ensemble.
- Les points font monter le niveau sans plafond. Chaque dizaine franchie fête un palier. Le cadre du niveau passe au cuivre à 10, à l’argent à 30, à l’or à 60 et au platine à 100.
- La forme compte les cartes déjà révisées dont la dernière note est au moins 3 et l’échéance à venir. Une dégradation ne retire jamais un titre. Cette proportion ne prédit pas une probabilité de réponse juste.
- Le Stratège, l’Architecte, le Chercheur et le Créateur suivent les domaines les plus approfondis. Le Polymathe prime quand les six familles comptent chacune un domaine au moins Compétent. Les critères et les scores par groupe sont visibles dans Classes.
- Le graphique sur l’accueil compare les semaines du lundi au dimanche. Toucher une date montre les valeurs, l’écart et, dans Progrès, les noms des mots appris. L’objectif local vaut un mot par défaut, au choix 1, 2, 3 ou 5. Le pointillé représente l’objectif actuel et ne reconstitue pas les objectifs passés. Le raccourci permet d’apprendre le mot suivant.
- Dans Progrès, comparer aussi les mois et la meilleure semaine terminée pour les points, mots appris, leçons apprises, cartes révisées, explications justes et rappels longs. Les totaux ne comparent que les dates communes, jusqu’au jour courant ou au dernier jour du mois le plus court. Les jours futurs et les jours avant le début de l’historique sont absents. Le record de réussite exige cinq révisions dans une semaine terminée. Les jours sans action après le début connu comptent pour zéro.

### Règles choisies pour cette première version

Le barème et les seuils sont des choix de conception à évaluer à l’usage. Aucun calcul des historiques privés n’a été possible.

| Action | Points |
| --- | ---: |
| Lecture suivie, première manipulation du jour | 2 chacune |
| Notion apprise | 10 |
| Carte ratée, puis même erreur le même jour | 1 puis 0 |
| Bonne réponse, ou bonne réponse après au moins 21 jours depuis le dernier essai | 5 ou 15 |
| Explication juste | 20 |
| Premier cas pratique réussi du domaine | 30 |
| Quête, puis bonus pour les trois | 4 chacune puis 8 |
| Bonne réponse de boss, victoire, finale | 5, 100, 300 |

Le combo du jour continue entre les séances. À 3, 6 et 10 réussites, les cinq points de base sont multipliés par 1,2 puis 1,4 et 1,5. Les demi-points sont versés par paires. Les paris gardent leurs mises. Une perte absorbe la prime de tentative et se déduit ensuite des paris gagnants, sans reprendre les points déjà acquis. Le gain de question de boss est limité à une fois par position, par domaine et par type de boss dans la journée. Les anciennes écritures restent à leur tarif d’origine.

| Titre global | Conditions pour les nouveaux acquis |
| --- | --- |
| Novice | Dès le début |
| Débutant avancé | 10 notions |
| Compétent | 40 notions, 10 rappelées et 2 bonnes réponses sur 3 |
| Performant | 100 notions, 10 expliquées, 5 retrouvées après 21 jours et 3 bonnes réponses sur 3 |
| Expert | Performant et 5 domaines Expert |
| Maître | Expert et 5 domaines Maître |

Par domaine, les seuils de notions restent ceux de `marches`. Compétent demande deux notions rappelées et une épreuve. Performant demande deux explications justes, un rappel long et une épreuve. Expert exige le boss. Pour Maître, apprendre tout le domaine, résoudre son cas pratique inédit, puis réussir la finale sans faute. Chaque nouvelle finale réussie à au moins 30 jours d’intervalle ajoute une étoile. Les trois premières mènent à Maître I, sans limite d’étoiles ensuite.

### Contrôles et limites

- `node outils/solo.js` vérifie les anciens gains, les promotions, les étoiles, les profils, les insignes et les périodes, dont une année bissextile et un changement d’année. `node outils/verif.js --liste` garde la liste existante. `node outils/verif.js` et `python3 outils/navigateur.py` terminent par « Tout est bon » avec 222 mots, 222 maquettes et 30 leçons.
- Captures relues à 320 et 390 pixels en clair et sombre. Essais de deux promotions successives et de la reprise du cas après rechargement. Un essai complémentaire sur données fictives a donné 92 points en une séance de 12 comme en quatre séances de 3, dont un rappel long et une prime de quête. Le test incluait un rechargement.
- Les dates de rappel long ne sont suivies précisément qu’à partir de cette version. Les anciennes cartes sans journal complet gardent le calcul historique de points de Déclic. Les réponses aux cartes retournées restent autoévaluées. Les promotions et les cas sont corrigés par l’application. Les explications libres dépendent du prof Claude comme avant.
- Safari sur un vrai iPhone, la version privée et les conflits de saisie simultanée sur deux appareils restent à vérifier. Les objectifs quotidiens sont propres à chaque appareil. Aucune nouvelle dépendance, aucun nouvel accès externe. Les identifiants, les deux styles de maquettes et `note4` sont conservés.

### Première reprise visuelle des rangs et des profils à `a2335d9`

- Dans `app/insignes.js`, les six monuments reprennent le trait fin et les volumes du Labo. On reconnaît le rang à sa silhouette et la division au nombre de pierres indigo sur le socle. Le chiffre romain reste lisible sur petit écran.
- Les cinq illustrations montrent un échiquier, un pont, une lunette, une presse et des livres avec une boussole et un compas. L’onglet Profils indique ce qui a compté pour chaque spécialité. Les flèches permettent de toutes les explorer sans modifier celle obtenue.
- Dans `app/index.html`, `app/profil.js` et `app/profil.css`, Maîtrise réunit le rang, les conditions de promotion, la prochaine action et la spécialité. La forme et le niveau viennent ensuite. Rangs et Profils ont chacun leur galerie. [Voir les captures](docs/progression/README.md).
- Cette retouche conserve le barème de `83d44c4`, le stockage, les identifiants, les anciennes maquettes et les accès à Claude. Aucun changement de moteur.
- Les contrôles de la section précédente ont été relancés. Le test de navigation parcourt aussi les profils du Polymathe au Stratège. Un essai complémentaire sous Chromium a parcouru les 24 divisions, les cinq profils et tous les domaines à 320 et 390 pixels dans les deux thèmes. Les captures ont été relues. La vérification sur un vrai iPhone et la mise à jour de l’artefact privé restent à faire par Claude.

### Maître et emblèmes de classe

[Avant et après](docs/progression/emblemes.png) · [Maître I en mode sombre](docs/progression/collection.png) · [Les classes dans le profil](docs/progression/specialite.png)

- Le fronton de Maître masquait une partie de la colonnade. Le dessin appliquait aussi l’inclinaison du socle à la coupole. La nouvelle rotonde garde les anneaux horizontaux, avec une travée entre chaque paire de colonnes visibles. Une comparaison des images des cinq autres rangs, dans les quatre divisions et les deux thèmes, n’a détecté aucun pixel modifié.
- Dans Mon profil, l’onglet Classes réunit cinq emblèmes de face. Chaque silhouette encadre un motif clair sur fond indigo. Le cavalier représente le Stratège, le compas l’Architecte, l’atome le Chercheur, la plume ailée le Créateur et le livre surmonté de six rayons le Polymathe. Les six rayons rappellent les six familles à approfondir.
- Tant qu’aucune classe n’est acquise, Maîtrise montre les cinq emblèmes ensemble. Auparavant, le dessin par défaut suggérait que le joueur était déjà Polymathe. Les noms internes, le calcul des classes, les points, le stockage et les accès à Claude restent les mêmes.
- `outils/solo.js` vérifie que les cinq SVG sont distincts. `outils/navigateur.py` contrôle les cinq vignettes et le changement d’emblème du Polymathe au Stratège. L’essai complémentaire a parcouru les 24 divisions, les cinq classes et les domaines aux deux largeurs dans les deux thèmes. Contrôle du compte sans classe sur données fictives. Les essais locaux utilisent Chromium. Safari sur iPhone et l’artefact privé restent à vérifier.
- Les commandes `node outils/solo.js`, `node outils/verif.js --liste`, `node outils/verif.js` et `python3 outils/navigateur.py` passent. La liste reste inchangée. Les 74 contrôles du navigateur sont réussis et les captures ont été relues.

## Flash

[Voir les trois essais et le parcours de test](docs/flash/README.md)

La branche `mode-flash` part de `progression-solo` à `c1083c5`, qui inclut la dernière relecture de Claude et les emblèmes en plan d’atelier. La PR de cet essai cible cette branche pour laisser les autres PR et `main` en l’état. Le déploiement privé revient à Claude.

### Ce qui change

- Un bouton **Flash** à côté de la séance habituelle. Il ouvre directement une carte dans le dernier mode utilisé. Le premier lancement propose Quiz. Aucun clavier, aucun minuteur, aucun nombre de cartes à terminer.
- **Quiz** alterne deux noms au choix et Vrai ou faux. Dans ce dernier cas, la question est de savoir si le nom correspond à la définition de la fiche. Une mauvaise proposition vient de préférence du même domaine. La correction redonne toujours le bon nom.
- **Lecture** présente une définition et l’exemple de la fiche. **Visuel** utilise l’aperçu fixe du Labo. Le bouton Indice révèle la définition. Si le dessin ne charge pas, le texte permet de continuer. Les mots sans dessin sont accessibles dans les deux autres modes.
- Sur petit écran, les textes les plus longs prennent la place du pictogramme. Les corrections restent à l’écran jusqu’au prochain geste.

### Plusieurs passages dans la journée

`app/flash.js` place d’abord le mot du jour s’il est disponible, puis les mots dont une carte est due, puis les autres mots connus, puis les découvertes. Dans chaque groupe le tirage est aléatoire. Seul le mot visé compte comme présenté. Un nom proposé comme mauvaise réponse peut donc revenir. Une carte passée, quittée ou remplacée en changeant de mode compte dans la rotation.

La clé locale `declic-flash-1` conserve le jour, l’ordre des identifiants présentés, le mode et l’alternance du quiz. Aucune copie des textes ni des réponses. Le compteur montre les mots distincts présentés pendant la journée. Quand tous les mots compatibles ont défilé, le plus ancien revient. La première carte du lendemain relance la rotation en gardant le mode choisi.

### Limites de l’essai

Flash ne donne aucun point et ne valide ni révision, ni rang, ni jour de série. Les essais répétés ne peuvent donc pas fausser ces chiffres. Aucune nouvelle écriture dans la base de l’appli. La rotation dépend du stockage local de cet appareil. Si celui-ci est indisponible, elle reste en mémoire tant que la page est ouverte. Elle ne se synchronise pas d’un appareil à l’autre.

Les associations de Vrai ou faux reposent sur les définitions existantes. Deux notions proches peuvent sembler compatibles. À surveiller pendant les essais, ainsi que les dessins difficiles à reconnaître. Les captures viennent de Chromium avec des données fictives. Safari sur iPhone, les mots privés et le partage entre appareils restent à vérifier.

### Contrôles de Flash

- `node outils/flash.js` passe pour 444 tirages par mode et 444 en alternance, avec une réouverture simulée à chaque carte. Les 222 mots des fichiers passent avant le premier retour. Le cas sans dessin et le changement de date sont couverts.
- `python3 outils/flash.py` passe à 320 et 390 pixels, en clair et sombre. Le scénario de 16 cartes par configuration contrôle les deux types de quiz, Lecture, Visuel, l’indice, le retour le même jour, le rechargement, une panne d’image et la stabilité de la base fictive. Deux essais complémentaires à 320 × 640 sur les 222 mots en Quiz puis Lecture n’ont montré aucun débordement avec la police de test.
- `node outils/verif.js --liste`, `node outils/verif.js`, `node outils/solo.js` et les 74 contrôles de `python3 outils/navigateur.py` passent. La liste des mots reste identique. Les captures ont été relues.
