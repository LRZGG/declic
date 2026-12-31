# Déclic : règles de travail

Pour tout assistant qui modifie cette appli. Lorenzo s'en sert sur iPhone pour apprendre. Lis ce fichier avant de toucher à quoi que ce soit.

Avant de commencer, lis et actualise `../POINT_DE_REPRISE.md` à la racine du dépôt. Note le plan, les vérifications et ce qui reste à faire pour le prochain assistant. Le plan du projet reste hors de l’appli.

## La règle numéro un

Un mot n'est jamais ajouté à moitié. Chaque mot arrive avec, dans la même mise à jour :

1. sa fiche : définition sans le mot dedans, image de la vie courante, trois domaines, prompt faible puis meilleur, phrase à dire, mot qu'on confond, question à trois choix, deux cartes, liens
2. son histoire ou son anecdote (`hist`), avec sa source (`hs`) quand elle a été vérifiée. Une belle histoire douteuse se raconte en le disant. Rien n'est inventé
3. sa maquette à manipuler, dans `mots/<id>.js`. Elle apparaît seule dans le Labo : c'est à vérifier à chaque fois
4. son icône (`GL`), sa place et ses fils (`PLACE`), et un nom court s'il est long (`COURT`), dans `arbre.js`

S'il manque un des quatre, le mot n'est pas prêt.

Une idée tirée d'un livre porte aussi `liv` (titre, auteur, année) et `sol` : Solide, Discuté, Règle d'expérience, Grille de lecture ou A mal vieilli, avec une phrase qui dit pourquoi. Un livre célèbre n'est pas une preuve. On range l'idée dans son domaine, pas dans un domaine « livres ».

## Le style

- Français simple, tutoiement, phrases courtes. Pas de tiret long, pas de flatterie, pas de remplissage
- Ton de référence : la fiche Heuristique (« Chercher ses clés… »)
- L'analogie doit être exacte jusqu'au bout, pas seulement jolie
- Dessin : isométrique, scolaire, ingénieur, minimaliste. Gris partout, la couleur seulement là où il faut regarder. Clair et sombre
- L'arbre reste en 2D, câblé à angles droits. Il a refusé la 3D pour l'arbre
- Dans l'arbre, tous les mots se voient, rangés par domaine

## Les maquettes

- L'objet est l'explication : son mouvement est l'idée. Pas de boîtes avec des flèches
- Une surprise quand on bouge un curseur. Les valeurs de départ montrent déjà l'idée
- Les nombres affichés sont calculés. Un modèle ou un chiffre inventé est annoncé dans l'explication
- Le contrat est celui de `usine.js` : `machine = { titre, explication, cadrage, reglages, boutons, etat, appuie, pas, dessine, lecture }`. Prends `mots/ancrage.js` comme modèle
- x de -116 à 116, y de -80 à 80, z de 0 à 105. Un grand x + y est devant, donc dessiné après

## Où sont les choses

- `index.html` : l'appli. `arbre.js` : icônes, domaines, planches
- `mots.js`, `pq.js`, `plus.js`, `idees.js`, `horizons.js`, `livres.js`, `classiques.js`, `jeux.js`, `theorie.js` : les fiches. Un nouveau lot va dans un nouveau fichier, chargé dans `index.html` après les autres
- `mots/` : une maquette par mot. `usine.js`, `machines.css` : le moteur des maquettes
- Un nouveau domaine se déclare à trois endroits : `window.CATS`, `DOM` et `PLACE` (`arbre.js`), et la liste des catégories dans `nouveauMot` (`index.html`)
- Les catégories se replient partout avec `pli()` et `plis()` : fondu, hauteur animée, état gardé sur l'appareil. Toute nouvelle longue liste passe par là
- Le journal est automatique, il n'a rien à cocher. `trace()` écrit dans `jr_AAAAMMJJ_…` : l = lu, r = cartes révisées, b = dont justes, m = maquette touchée, x = verdict de son explication. `suivi(id)` rassemble tout pour un mot ou une leçon
- Le mot du soir et les mots qu'il ajoute lui-même vivent dans la base, pas dans les fichiers : `mot_…`, `mach_…` et `mm_…` qui relie les deux

## Le jeu

- `jeu.js` : toutes les règles (points, niveau, rangs, série et jokers, fantôme, paris, combo, boss, badges) et les six directions du dessin (`FAM`, `RANGES`). Tout se calcule à partir du journal, des cartes et des notions apprises. On ne gagne des points qu'en apprenant vraiment
- `seance.css` habille l’accueil, les défis et les bilans. La longueur des révisions (3, 6 ou 12) reste sur cet appareil dans `declic-look.taille`. Une carte ratée revient une seule fois dans le lot. Garder toutes les tentatives dans `r` pour le calcul historique. `sr` compte les erreurs répétées sur la même carte le même jour. Le score de base et la quête de révision utilisent `r - sr`
- `pont.js` contient les parcours du Pont du jour, les questions, la revanche et le train. Garder les clés des parcours et l’ordre de leurs mots. Vérifier tout ajout avec `node outils/pont.js`
- Le pont utilise une seule entrée `jr_AAAAMMJJ_pont` par date locale, sans suffixe d’appareil. Dans `e._pont`, `cle` identifie le parcours, `jeu` garde une lettre par mot (J juste, E à reprendre, R rattrapé, F raté deux fois) et `z` est le total déjà gagné. Une bonne réponse rapporte 5 points au premier essai ou 2 en revanche. Aucun gain à la réouverture. Le pont ne valide aucune fiche
- Ce qu'il aime : voir les chiffres monter. Le score roule (`roule`), les petits nombres comptent (`data-cu`), un niveau ou un rang gagné se fête (`fete`). Ne jamais afficher un nombre inventé
- Une seule échelle de rangs, choisie par lui : Novice, Débutant avancé, Compétent, Performant, Expert, Maître. Les quatre premiers viennent du nombre de notions, Expert et Maître d'un boss battu, et ils ne se perdent pas
- Les boss (`boss()`, `epreuve()`) : `boss_<domaine>` dans la base, g = Expert, m = nombre de boss finaux gagnés, p = jour de la dernière défaite. C'est l'appli qui juge
- Les quêtes : trois par jour, gardées dans `qj`. Les primes sont notées dans le journal sous `_q0`, `_q1`, `_q2`, `_qt`. Une entrée du journal qui commence par `_` n'est pas une notion
- Dans l'appli, on dit « Explorer », jamais « cristal » : il trouve le mot nul
- `cristal.js` : le dessin, avec `three.module.min.js`. Une branche par domaine, huit au plus par direction. Cube plein : appris. Jaune : expliqué juste. Blanc et décollé : à revoir. Point pâle : pas encore vu. Les fils viennent des champs `lien` et `depend`, en indigo, à un seul virage, et ils ne bougent plus une fois tracés (il y tient). Caméra libre dans Explorer, gauche et droite seulement sur l'accueil. Les gestes passent par les événements tactiles : à tester au doigt, pas à la souris
- Un nouveau domaine s'ajoute aussi à `RANGES`. Sinon il prend la première place libre
- Le journal porte aussi les paris : p = points gagnés ou perdus, n1 et b1 = « Plutôt sûr » tentés et gagnés, n2 et b2 = « Certain », et z = points en plus (combo, quêtes, boss), c = plus long combo du jour
- Il a refusé : les robots, les visages, l'électricité, le roguelite, les boules, les formes compactes ou « en étoile serrée ». Il a choisi les cubes à plat, une direction par groupe de domaines

## À chaque mise à jour

1. Relis la version en ligne avant d'écrire par-dessus
2. Teste chaque maquette aux valeurs extrêmes, et regarde le dessin
3. Ouvre l'arbre, le Labo et les Cartes à 390 et 320 pixels, en clair et en sombre
4. Ne touche jamais à ses données : notes, cartes, progression
5. Refais `deja-pris.txt` avec `node outils/verif.js --liste`. La tâche du mot du soir le lit pour ne pas reproposer un mot. Un nouveau domaine se signale aussi à Claude, qui l'ajoute dans la tâche
6. Le mot du soir vit dans la base de Lorenzo, que Codex ne voit pas. S'il porte le même nom qu'un mot des fichiers, `motsTous()` n'en fait qu'une fiche
7. L'appli reste privée. Ne change jamais le partage
