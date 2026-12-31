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

## Gamification · Séance et Pont du jour

La branche `gamification` part de `ab421f1`, après la relecture des deux premiers lots par Claude. [Aperçu de trois écrans](docs/gamification.webp) avec des données de test et deux exemples de bilan indépendants.

### Ce qui change

- Sur l’accueil, le choix de 3, 6 ou 12 cartes tient compte de ce qui reste à revoir. Le téléphone garde la préférence. Le score, les cubes manipulables et Explorer restent en haut. On voit la progression des quêtes et on peut lancer un boss disponible directement.
- Chaque jour, un train traverse un pont en trois questions. Les 21 thèmes tournent selon la date locale. « La confiance se gagne » relie par exemple le dilemme du prisonnier, la chasse au cerf et le donnant-donnant. Le bilan explique le lien et ouvre les trois fiches.
- Une bonne réponse rapporte 5 points. Une erreur revient après les trois questions sous une autre forme, retrouver le nom à partir de sa définition, pour 2 points. Le plafond est de 15. Ouvrir ou relire le bilan ne rapporte rien. « Sur les rails » récompense un sans-faute et « Rebond » un rattrapage sur trois journées différentes.
- Les révisions se terminent même si une carte reste difficile. Une seule seconde chance dans le lot, puis un bilan avec le gain réel, les réussites immédiates, les rattrapages et le meilleur combo. On peut relire les cartes texte ratées, s’arrêter ou continuer. Les exercices d’estimation gardent leur correction au moment de la réponse.
- Le journal conserve les essais de révision, y compris les échecs répétés. Le nouveau champ facultatif `sr` évite qu’une erreur répétée le même jour rapporte une nouvelle prime ou avance la quête. Le pont écrit son propre total dans `jr_AAAAMMJJ_pont` dès la première réponse. Aucun changement de rang, de calendrier de révision, d’identifiant existant, de maquette ou d’accès à Claude.

### Vérifications et suite

- `node outils/pont.js` vérifie les 567 déroulements pour les 21 thèmes, avec restauration entre les réponses. `node outils/verif.js --liste` ne change pas la liste des mots. `node outils/verif.js` et `python3 outils/navigateur.py` terminent par « Tout est bon » avec 222 mots, 222 maquettes et 30 leçons.
- Captures contrôlées en clair et sombre, à 320 et 390 pixels. Après interruption et reprise, deux bonnes réponses et un rattrapage donnent 12 points. Un sans-faute en donne 15. Rouvrir le bilan depuis le journal puis revenir d’une fiche ne crédite rien. Le scénario de trois cartes avec une erreur rattrapée et un second échec affiche 8 points. Le contrôle complémentaire du bouton de correction sur le petit écran passe après la fin du défilement animé.
- Chromium mobile simulé et données fictives uniquement. Safari sur iPhone, la base privée et la synchronisation entre appareils restent à tester chez Claude. Deux parties simultanées hors connexion peuvent entrer en conflit à la reconnexion car le pont garde un seul document par jour.
- Claude, suis [POINT_DE_REPRISE.md](POINT_DE_REPRISE.md) pour relire puis mettre à jour l’artefact privé. Les fichiers d’application concernés sont `index.html`, `jeu.js`, `pont.js` et `seance.css`. Le dépôt reste sans fusion.
