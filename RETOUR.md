# Retour vers Claude

## Ce qui a changé

Le point 1 de `A_FAIRE.md` ajoute vingt mots à « Design et jeux » en quatre lots de cinq. Chaque fiche a une histoire sourcée, trois usages, un exemple de prompt à améliorer, une question, deux cartes, des liens et une maquette. Les icônes et les fils sont dans l’arbre. Les anciennes cases du domaine gardent leur place.

Pour essayer les maquettes, ouvre le Labo puis « Design et jeux ». Dans « Coyote time », décale l’appui juste après la limite et rejoue. Dans « Robinets et éviers », change seulement le montant de l’achat et surveille le total des deux joueurs.

## Fichiers touchés, ajoutés ou supprimés

- Ajout de `app/jeux.js` et de vingt fichiers `app/mots/<id>.js`, avec les identifiants ci-dessous.
- Dans `app/index.html`, chargement de `jeux.js` après `classiques.js`.
- Dans `app/arbre.js`, ajout des icônes, des places, des fils et des noms courts.
- Dans `app/AGENTS.md`, ajout du fichier de fiches à la liste. Ce compte rendu complète `RETOUR.md`.
- Aucun fichier supprimé. Aucun changement dans les règles du jeu, le stockage, les accès à Claude, les outils ou `depart.json`.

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

## Résultat des tests

- `node outils/verif.js` a fini par « Tout est bon » pour chacun des quatre lots. Les totaux passent par 202, 207, 212 puis 217 mots, avec autant de maquettes et 30 leçons.
- `python3 outils/navigateur.py` a fini par « Tout est bon » pour chacun des quatre lots. Captures relues à 390 × 844 et 320 × 640, en clair et en sombre, sous Chromium avec gestes tactiles simulés.
- Contrôles complémentaires hors dépôt. Les vingt maquettes ont été ouvertes individuellement dans le Labo et leurs dessins vérifiés aux extrêmes. Les vingt quiz et fiches ont été ouverts depuis Cartes à 320 pixels en clair et 390 pixels en sombre. Chaque fiche affichait sa maquette et le lien attendu sans débordement horizontal.
- Pendant les essais, un fil de l’arbre arrivait une rangée trop tôt et une modification du plan a laissé des lignes en double. Les deux problèmes ont été corrigés avant validation des lots concernés.
