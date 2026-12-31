# Les maquettes de Déclic avec Anatomy

## Ce qu'il faut savoir d'abord

Les 197 premières maquettes ont été faites par Claude avec le **kit** d'Anatomy (`app/iso-kit.js`) et une petite boîte à outils (`app/atelier.js`). Elles n'appliquent pas tout le skill. Beaucoup sont des blocs simples posés sur un socle. Tes vingt sont du même niveau.

Ne les prends donc pas comme plafond. Pour ces vingt-là, la barre est celle du skill, adaptée à un téléphone.

## À lire

1. `anatomy/SKILL.md`, surtout « The one idea that matters » et « Craft rules »
2. `anatomy/references/craft.md` : le vocabulaire des pièces et l'ordre de dessin
3. `anatomy/references/kit.md`, pour les fonctions que tu utilises
4. `anatomy/examples/dial-indicator/` : le plus petit exemple complet
5. `app/usine.js`, `app/atelier.js` et `app/AGENTS.md`

Laisse de côté WebGL, la 3D, React, l'impression et la publication.

## Quand le skill et Déclic ne disent pas la même chose

Déclic gagne :

| Le skill | Dans Déclic |
|---|---|
| Une page HTML autonome | Un fichier `app/mots/<id>.js` qui définit `machine`, joué par `usine.js` |
| 40 à 80 pièces | 25 à 60 vraies pièces. Un objet simple et juste vaut mieux qu'un objet chargé |
| Un seul accent, blanc ou noir | Gris partout. Bleu, rouge ou jaune seulement là où il faut regarder |
| Textes en anglais, cadre « Fig n » | Français simple, pas de cadre. L'appli s'en charge |
| Animation en boucle quand personne ne touche | Rien ne bouge tout seul. Le mouvement répond à un geste, puis s'arrête |
| `lathe.mjs`, `tube.mjs`, `audit.mjs`, WebGL | Pas chargés dans `usine.js`. Seules les fonctions de `app/iso-kit.js` existent, sous le nom `k` |

`usine.js` ne garde que `g`, `path`, `circle`, `ellipse`, `rect`, `line`, `polyline`, `polygon` et `text`. Il retire les styles, les identifiants, les masques et les dégradés. `verif.js` le signale.

Repères de poids : moins de 300 000 caractères par dessin, et vise 400 formes au plus quand ça s'anime, car tout est redessiné à chaque image.

Ne modifie ni `usine.js`, ni `atelier.js`, ni `iso-kit.js`, ni les maquettes existantes. Un petit outil commun manque ? Écris-le dans la maquette et signale-le dans `RETOUR.md`.

## Les quatre questions

Une maquette est prête si la réponse est oui aux quatre :

1. **L'objet se reconnaît sans lire le texte.** On voit une balance, une presse, un robinet. Pas des blocs
2. **Son mouvement est l'idée.** Si on enlève la légende, le geste explique encore le mot
3. **Le réglage réserve une surprise**, et le réglage de départ montre déjà quelque chose
4. **Le dessin tient de près.** Des pièces qui portent d'autres pièces, des traits qui finissent sur quelque chose, aucun grand vide, rien de caché devant

## Ce qui revient dans les vingt

- **Même cadrage partout.** Les vingt ont exactement la même caméra et la même hauteur, donc les objets bas flottent sous un grand vide. Cadre chaque objet
- **Du bleu qui ne veut rien dire.** `tige()` dessine toujours en bleu. C'est un défaut de l'atelier de Claude. Pour un rail ou un axe gris, prends `boite`, `cylindre` ou une pièce de `k`
- **Des socles plats** qui portent des blocs, sans mécanisme : ni axe, ni palier, ni ressort, ni bouton, ni butée
- **`k` n'est jamais utilisé.** `coil`, `knurl`, `radialTicks`, `extrude`, `sideTicks` et `wireSvg` sont déjà là

## Relecture, une par une

Les remarques disent ce qui ne va pas. L'objet qui règle le problème, c'est à toi de l'inventer.

### À repenser : l'objet ne montre pas l'idée

- `robinets` : il n'y a ni robinet, ni évier. Des piles de pièces ne montrent pas une entrée et une sortie. Regarde `stock-flux.js`, puis fais mieux, sans le refaire
- `core-loop` : trois objets en ligne. Rien ne boucle, on ne voit pas la fin nourrir le début
- `game-feel` : deux cubes sur deux rails. On voit un retard, on ne sent rien. Le mot parle de la réponse sous le doigt
- `equilibrage` : la dague et le marteau ne se reconnaissent pas, et plus de la moitié du socle est vide
- `elo-mmr` : trois piquets et une barre, à deux échelles différentes. On ne voit pas pourquoi battre un plus fort rapporte plus
- `difficulte` : quatre blocs. C'est un graphique en barres, pas une courbe qu'on grimpe
- `metajeu` : vingt pions. On lit un décompte, pas un choix qui dépend de ce que jouent les autres

### À enrichir : l'idée est bonne, l'objet est trop pauvre

- `hitbox` : la bonne idée, voir la zone à côté de la lame. Mais la lame se confond avec le reste, il faut lire pour comprendre
- `pity-timer` : les coffres se lisent. Il manque ce qui compte les essais et déclenche la garantie
- `procedural` : le terrain est réussi. Il manque la machine qui le fabrique à partir de la graine
- `rollback` : le retour en arrière se voit, mais les véhicules sont minuscules et le reste est vide
- `grind` : les rails bleus attirent l'œil plus que les lingots, et les voyages ne se font pas
- `serie` : la chaîne coupée est juste. Les maillons sont trop petits, et le joker est un cube jaune comme les autres, pas une pièce qui répare la chaîne
- `zeigarnik` : la rangée de devant cache celle du fond. Une tâche interrompue doit se reconnaître d'un coup d'œil
- `surjustification` : les crayons sont bien trouvés. Les deux groupes se ressemblent trop, et le prix n'apparaît pas
- `dark-pattern` : le parcours se comprend. Les verrous sont de simples plaques

### À garder, avec des finitions

- `i-frames` : la presse au-dessus de la frise marche bien
- `power-creep` : les épées se reconnaissent et la hausse se lit
- `coyote-time` : le saut est clair. Le personnage et le bord méritent mieux que des cubes
- `jeu-emergent` : le pont de caisses est une vraie trouvaille. Le bleu de la rivière prend trop de place

## Rendre

Pour chaque mot, dans `RETOUR.md` : gardé, enrichi ou refait, l'objet choisi, et en une phrase ce qui bouge et ce que ça veut dire.
