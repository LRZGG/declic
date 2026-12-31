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
