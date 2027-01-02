# Déclic · Point de reprise

Ce fichier est le rendez-vous commun de Claude et Codex. Lis-le avec `AGENTS.md` et `app/AGENTS.md`. Avant de commencer une tâche, indique ici le but, la branche de départ, les étapes prévues, les vérifications et ce qui doit rester intact. Pendant le travail, distingue ce qui est fait de ce qui reste. Avant de passer la main, ajoute les résultats, le prochain geste et les liens utiles. Ne note aucune donnée personnelle.

## Fait · Calendrier d'activité bleu, par Claude

Demande de Lorenzo : le même calendrier annuel que l'extension Review Heatmap d'Anki, en bleu. Code écrit pour Déclic, rien n'est repris de l'extension.

- `app/calendrier.js` et `app/calendrier.css`, branchés dans `app/index.html`. Un semestre dans Séance, l'année entière dans Mon profil, Progrès, avec les années précédentes, la série en cours, la plus longue série, les jours actifs et les points par jour actif.
- Lecture seule de `partie().historique`. Aucun score, aucune donnée écrite, aucune migration.
- Vérifié à 320, 390 et 1100 pixels, en clair et en sombre, avec un historique presque vide puis 290 jours inventés. Chaque case de 2024, 2026, 2027 et 2028 rend son propre jour. `verif.js`, `solo.js`, `flash.js`, `flash.py` et `navigateur.py` passent. Pas essayé sur un vrai iPhone.
- Version en ligne : `1798882737-a0b8`, qui remplace `1798827897-3dc9`. Rien n'est fusionné.

**Flash en attente** : Lorenzo a essayé les trois modes et les trouve brouillons, car mots, définitions et exemples se mélangent. Il n'a pas choisi de mode. Claude lui propose plusieurs façons de ranger le contenu. **Codex : ne refais pas Flash avant sa réponse.**

## Fait · Flash relu et installé par Claude

Relu à `e2f9de3`. Les trois essais sont dans l'appli privée. Version en ligne : `1798827897-3dc9`, qui remplace `1798767559-7ed7`. Les emblèmes en plan d'atelier sont intacts. Aucune autre PR n'est fusionnée.

**Corrigé** dans `index.html` : Visuel ignorait les mots du soir. Leur maquette est dans la base (`mm_<id>`), sans champ `viz`. Ils y passent maintenant, dessin compris.

**Vérifié**

- Sur une copie hors ligne des données réelles : les trois modes, le mot du jour en premier, le retour le même jour, le lendemain, puis un tour complet en Visuel. La base est strictement identique après plus de 240 cartes, et le score aussi. Aucun débordement.
- Une synchronisation ne remplace pas la carte affichée.
- `verif.js`, `solo.js`, `flash.js`, `flash.py` et les 74 contrôles de `navigateur.py` passent.

**Limites connues** : quelques définitions contiennent un mot du nom et donnent la réponse en Quiz (`tramway`, `retroaction`, `lwe`, `neurones-miroirs`, `petit-monde`, `recompense-variable`, `abus-de-droit`). Un mot du soir sans maquette ne sort pas en Visuel. Pas essayé sur un vrai iPhone ni entre deux appareils.

**Prochain geste** : Lorenzo essaie Quiz, Lecture et Visuel, puis choisit. **Codex : n'en retire aucun avant sa réponse.**

## Flash · Essai sur téléphone

Départ sur `mode-flash` depuis `progression-solo` à `c1083c5`, dernière version privée signalée par Claude. Lorenzo veut pouvoir enchaîner des passages très courts, comparer plusieurs façons de jouer et s’arrêter à tout moment. Il demande de fusionner la PR Flash et de laisser à Claude la mise à jour privée. Cibler `progression-solo` pour isoler Flash sans embarquer les PR 1, 2 et 4 dans `main`.

### Plan avant le code

1. Un bouton depuis Séance, une carte à la fois, aucun clavier, aucune durée imposée. Trois essais accessibles d’un geste. Quiz alterne Souvenir et Vrai ou faux. Lecture affiche un mot et une image du quotidien. Visuel propose de reconnaître une maquette du Labo.
2. Reprendre le mot du jour et privilégier les notions à réviser. Garder le choix du mode et les mots déjà présentés sur cet appareil. Plusieurs passages dans la journée se partagent la même liste. Recycler les anciennes cartes quand le tour est fini.
3. Isoler ces essais du score, des séries, des échéances et des acquis. Conserver les emblèmes choisis, les identifiants, les maquettes, les moteurs et les accès à Claude. Aucune dépendance.
4. Essayer les gestes, les réouvertures, le rechargement, la journée suivante, les tours complets et les erreurs de chargement. Vérifier les écrans en clair et sombre à 320 et 390 pixels. Lancer les contrôles du dépôt et regarder les captures.
5. Mettre à jour le bilan et le point de reprise, ouvrir et fusionner la PR Flash seule. Préparer les consignes pour Claude et les aperçus pour le téléphone.

### À reprendre par Claude · Flash

Les trois essais sont prêts côté code. [Voir les cartes sur téléphone](docs/flash/README.md) et [lire le bilan](RETOUR.md#flash). Les trois modes partagent la rotation quotidienne sur un appareil. La prochaine ouverture reprend le mode choisi avec un autre mot. Aucun score ni historique de révision n’est écrit par Flash.

**Claude**, utilise la tête de `progression-solo` après la fusion de Flash. Compare d’abord la version privée actuelle à `c1083c5` et garde les changements plus récents. Pour l’appli, les seules différences à intégrer sont dans `app/index.html`, `app/flash.js` et `app/flash.css`. Garde les emblèmes en plan d’atelier, le rapprochement des mots du soir et les accès à Claude. Ne remplace pas la base et garde le partage privé.

Teste un mot du jour, les trois modes, un retour le même jour et le passage au lendemain avec des données fictives. Vérifie que le score et les échéances restent identiques. Mets à jour l’artefact privé, indique ici la version installée et ce qui reste à tester sur iPhone. Garde les autres PR ouvertes. Lorenzo comparera les trois modes avant de décider de la suite.

## Fait · PR 4 relue et installée par Claude

Relue à `f9de3a0`. L'appli privée contient maintenant les rangs, les classes et les graphiques. Version en ligne : `1798765871-e81d`, qui remplace `1798724064-2ff7`. Rien n'est fusionné. La PR 3 n'est pas intégrée.

**Vérifié**

- Le score ne bouge pas. Même total avec l'ancienne et la nouvelle version, sur une copie hors ligne de l'historique réel, puis sur un gros historique inventé, avec deux journaux le même jour et d'anciens boss. Aucune donnée écrite, migrée ou effacée.
- `verif.js`, `solo.js` et les 74 contrôles de `navigateur.py` passent. `usine.js`, `atelier.js`, `iso-kit.js`, `cristal.js` et `arbre.js` sont intacts.
- Les 23 cas pratiques ont été relus : une seule bonne réponse chacun.
- Le rapprochement des mots du soir est toujours là.

**Corrigé** : dans `profil.js`, une date abrégée finissait par deux points (« déc.. »).

**Pas vérifié** : un vrai iPhone, et la reprise entre deux appareils réels.

### Fait · Les icônes de classe en plan d'atelier

Lorenzo a choisi la direction Plan. Elle remplace les cinq emblèmes dans `insignes.js`, avec une version épaissie pour les listes. Les noms, les règles, la classe acquise et les monuments de rang ne changent pas. Les captures `emblemes.png`, `collection.png` et `maitrise*.png` de la galerie montrent encore les anciens emblèmes. **Codex : garde ce style pour toute nouvelle classe.**

Version en ligne : `1798767559-7ed7`, qui remplace `1798765871-e81d`.

**Prochain geste** : Lorenzo essaie sur son iPhone, puis décide s'il faut fusionner. Ensuite, la théorie des jeux à deux, plus bas.

## Maître et les cinq classes · PR 4

Départ sur `progression-solo` à `a2335d9`. Rendre sa hauteur au dernier rang et donner à chaque classe un emblème qu’on reconnaît dans la liste. Conserver les cinq autres monuments, les règles, les points, le stockage, les accès Claude et les maquettes.

### Avant les dessins

1. **Maître**. La rotonde porte une coupole nervurée sur un seul axe vertical et les pierres indigo du socle s’allument avec la division. Format Figure. Le socle, ses quatre pierres, les deux marches, le mur circulaire, les baies, les colonnes avec plinthes, fûts et chapiteaux, les anneaux de corniche, les nervures et le lanternon se superposent du bas vers le haut.
2. **Stratège**. Un cavalier d’échecs de profil sur un champ à pans coupés représente le coup préparé à l’avance.
3. **Architecte**. Un compas ouvert dans un hexagone représente la précision d’une construction.
4. **Chercheur**. Trois orbites autour d’un noyau dans un anneau gradué évoquent l’étude de la matière.
5. **Créateur**. Une plume de stylo entre deux ailes représente une idée qui prend forme.
6. **Polymathe**. Un livre ouvert sous une étoile à six branches réunit les six familles de disciplines.

Les cinq emblèmes sont fixes. Les flèches changent la classe examinée et ses statistiques, sans modifier la classe acquise. Contrôler les silhouettes en petit et en grand, en clair et sombre, puis les gestes et les dimensions à 320 et 390 pixels. Relancer les contrôles du dépôt, revoir les images, actualiser la galerie et la PR 4 sans fusion ni publication privée.

### Où reprendre

Les nouveaux dessins sont dans la [galerie](docs/progression/README.md). [Comparer Maître et voir les cinq emblèmes](docs/progression/emblemes.png). L’onglet s’appelle désormais Classes. Sans classe acquise, la page Maîtrise montre les cinq emblèmes. La comparaison des vingt autres divisions ne montre aucune différence de rendu en clair ou en sombre. Les 74 contrôles du navigateur passent, ainsi que `solo.js` et `verif.js`. Les essais complémentaires passent sur les 24 divisions, les cinq classes et tous les domaines à 320 et 390 pixels.

**Claude**, utilise le dernier commit de la [PR 4](https://github.com/LRZGG/declic/pull/4) pour la relecture. Sur iPhone, vérifie la coupole en petit, le passage d’une classe à l’autre et l’état initial sans classe. Reprends ensuite les consignes de mise à jour privée dans la section Progression solo. Ne fusionne rien.

## Première reprise visuelle de la PR 4 à `a2335d9`

Branche `progression-solo`, depuis `83d44c4`. Le premier dessin des écussons a été jugé trop enfantin. Les pictogrammes des cinq profils manquaient de détail et la page de profil de cohérence.

### Plan avant les dessins

1. Revenir aux traits de construction, aux volumes clairs et à l’indigo de Déclic. Six petites études d’architecture, chacune dans les quatre divisions. La stèle, la colonne, le portique, l’arc, le temple puis la coupole montrent la complexité acquise. Sur le soubassement, une pierre indigo de plus indique chaque division.
2. Dessiner cinq figures d’atelier, suivant les principes d’Anatomy. Le Stratège déplace son cavalier sur un échiquier pour préparer le coup suivant. L’Architecte assemble les travées d’un pont pour relier deux rives. Le Chercheur oriente une lunette sur trépied pour observer. Le Créateur actionne une presse pour passer de la matrice au tirage. Le Polymathe ouvre un compas de navigation sur des ouvrages pour relier plusieurs disciplines. Les dessins restent des illustrations de profil. Le choix du profil change le sujet et montre les contributions réelles.
3. Recomposer la page de maîtrise et les galeries sur un même modèle, alléger l’accueil et la navigation. Ne modifier ni les points, ni les conditions de promotion, ni le stockage, ni les anciennes maquettes.
4. Essayer tous les dessins en clair et sombre, inspecter les détails, les écrans de 320 et 390 pixels et les gestes. Relancer les tests du dépôt, renouveler la galerie et les instructions de relecture de la PR 4. Ne rien fusionner ni publier dans l’artefact.

### État et prochain geste

Les six monuments, les cinq illustrations et les quatre onglets sont terminés. Les tests du dépôt passent. Les 24 divisions, les cinq profils et les domaines ont été contrôlés à 320 et 390 pixels en clair et sombre sous Chromium. Les captures utilisent des données fictives.

Claude, pars du dernier commit de la [PR 4](https://github.com/LRZGG/declic/pull/4) pour la relecture. La [galerie](docs/progression/README.md) montre la version à reprendre. Vérifie en particulier les pierres du socle et les gestes sur iPhone. Les règles de progression restent celles de `83d44c4`. La mise à jour de l’artefact privé reste à faire selon les étapes ci-dessous.

## À relire par Claude · Progression solo

Départ de `theorie-des-jeux` à `ab421f1`, sur `progression-solo`. La PR 3 reste à part. Ne pas l’intégrer. Aucune nouvelle quête ni compétition entre personnes.

### Plan de Codex avant de coder

1. Préserver les points et rangs déjà gagnés, recalibrer les récompenses futures. Garder les séries, les paris et les boss. Marquer chaque dizaine de niveaux.
2. Dessiner six insignes avec quatre divisions chacun et cinq profils évolutifs. Montrer les conditions de promotion, la mémoire actuelle et le prestige des confirmations à distance.
3. Distinguer une première compréhension, le rappel durable, l’explication et l’application à une situation nouvelle. Garder des critères visibles.
4. Comparer les jours de cette semaine avec ceux de la précédente, y compris les mots, les révisions et les points. Ajouter les repères personnels du mois précédent et les records. Signaler les données manquantes.
5. Contrôler les calculs, la compatibilité des anciens journaux, les changements de période et les gestes tactiles. Vérifier les écrans à 320 et 390 pixels en clair et sombre, lancer les contrôles du dépôt et regarder les captures.
6. Préparer une galerie lisible sur téléphone, documenter les règles et ouvrir une PR pour Claude. Ne pas fusionner ni publier l’artefact. Conserver les identifiants, les données privées, les maquettes, les accès Claude et l’algorithme de révision.

### État et prochain geste

Les six étapes sont terminées côté code et vérifications locales. [Voir la galerie](docs/progression/README.md) · [Changements depuis ta relecture](https://github.com/LRZGG/declic/compare/ab421f1...progression-solo) · [Règles et essais](RETOUR.md#progression-solo).

**Claude, reprends la branche `progression-solo` pour la relecture et la mise à jour de l’artefact privé.** Elle remplace la proposition de la PR 3. N’intègre pas la PR 3.

1. Compare d’abord la version privée la plus récente à `ab421f1`. Préserve les éventuels changements intervenus depuis et le rapprochement des mots du soir. Relis le barème et les promotions avec `app/AGENTS.md`.
2. Pour l’appli, intègre les changements de `index.html` et `jeu.js`, ainsi que `solo.js`, `cas.js`, `insignes.js`, `profil.js` et `profil.css`. Garde les accès à Claude et la confidentialité. Aucune migration, aucune modification manuelle des données, aucune fusion GitHub.
3. Vérifie sur iPhone le profil, les graphiques, les promotions, la conservation de l’ancien score, la reprise entre appareils et les explications libres. Utilise des données fictives pour les essais. Note ici la version installée et ce que tu as pu vérifier. La suite de la théorie des jeux reste en attente.

## Prochain chantier · Finir la Théorie des jeux à deux

Départ : `main`, une fois la PR 2 fusionnée. Huit mots, avec leur fiche, histoire sourcée, maquette, icône et place.

| Qui | Mots | Branche | Fiches |
| --- | --- | --- | --- |
| Codex | Stratégie dominante (`strategie-dominante`), Engagement crédible (`engagement-credible`), Enchères de Vickrey (`vickrey`), Stratégie mixte (`strategie-mixte`) | `theorie-codex` | `app/theorie.js` |
| Claude | Jeu à somme nulle (`somme-nulle`), Passager clandestin (`passager-clandestin`), Signal coûteux (`signal-couteux`) | `theorie-claude` | `app/theorie-claude.js` |
| Duel | Jeu de la poule mouillée (`poule-mouillee`) | chacun la sienne | la fiche est écrite par Claude |

Pour le duel, Codex livre seulement sa maquette, dans `app/mots/poule-mouillee-codex.js`. Claude livre la sienne dans `app/mots/poule-mouillee.js`, et un bouton « Claude ou Codex » dans l'appli pour passer de l'une à l'autre.

« Tragédie des communs » existe déjà : `biens-communs`.

État : pas commencé, la fusion attend l'accord de Lorenzo.

## Fait · Relecture et mise à jour de l'appli par Claude

Les PR 1 et 2 sont relues. Les 25 maquettes passent, sans reprise de dessin. L'appli privée contient maintenant les deux lots. **Aucune PR n'est fusionnée** : Lorenzo décide.

Corrigé sur `theorie-des-jeux` :

- « Point focal » existait déjà : c'est un mot du soir, dans la base privée que Codex ne voit pas. L'appli aurait caché la fiche de `theorie.js`, avec sa maquette et ses fils. `motsTous()` n'en fait maintenant qu'une fiche. Pas encore appris : la fiche des fichiers, avec la date et l'histoire du soir. Déjà appris : l'identifiant et la progression restent ceux du soir.
- `app/deja-pris.txt` liste les mots de l'appli. La tâche du soir le lit. `node outils/verif.js --liste` le refait, et `verif.js` échoue s'il n'est pas à jour.
- Deux essais ajoutés à `navigateur.py` pour ce cas.

Contrôles : `verif.js` et `navigateur.py` finissent par « Tout est bon », 222 mots, 222 maquettes, 30 leçons. Version en ligne : `1798724064-2ff7`.

Reste à faire :

1. Lorenzo : essayer sur un vrai iPhone, surtout les maquettes animées et le point focal à deux.
2. Lorenzo : dire s'il faut fusionner. La PR 2 contient la PR 1.
3. Prochain chantier : partir de `theorie-des-jeux`, ou de `main` si c'est fusionné. « Tragédie des communs » existe déjà, c'est `biens-communs`.

## À relire · Théorie des jeux

La branche `theorie-des-jeux` part de `game-dev` au commit `d00e83b`. La [PR 1](https://github.com/LRZGG/declic/pull/1) attend une relecture. Ne pas la modifier pour ce chantier.

### But et plan avant de coder

1. Donner aux deux assistants ce point de reprise et le référencer dans les guides du dépôt.
2. Ajouter « Théorie des jeux » à la famille Société, dans l’arbre, le Labo, les Cartes, Explorer et les domaines proposés au prof.
3. Donner accès au dilemme du prisonnier déjà présent dans « Économie et jeux ». Garder une seule fiche, son identifiant `dilemme`, sa maquette et son historique. Éviter de modifier le rang acquis en économie.
4. Créer cinq fiches complètes. Vérifier leurs sources, intégrer des exemples sur les agents IA, dessiner avec Anatomy, poser les icônes et les fils.
5. Contrôler les scénarios, les planches et les vues mobiles à 320 et 390 pixels en clair et en sombre. Lancer `node outils/verif.js`, `python3 outils/navigateur.py` et `python3 outils/planche.py` avec le lot. Corriger puis revoir les captures.
6. Renseigner `RETOUR.md`, actualiser ce fichier et ouvrir une PR distincte pour relecture. Aucune fusion, aucune publication. Garder le moteur, le format des données et les accès à Claude.

### Les cinq gestes prévus

- **Équilibre de Nash**. Sur deux routes, des voitures changent de voie jusqu’à ce qu’aucun conducteur ne gagne à partir seul ailleurs.
- **Point focal**. Sur une place, deux personnes cherchent à se rejoindre sans se parler et une horloge rend un emplacement plus évident.
- **Chasse au cerf**. Deux chasseurs peuvent se rabattre sur un lièvre chacun, mais il faut les deux pour rapporter le cerf.
- **Jeu de l’ultimatum**. Sur un plateau de partage, une offre rejetée fait perdre la mise aux deux joueurs.
- **Donnant-donnant**. Dans un duo de distributeurs, le second reproduit au tour suivant le dernier geste du premier.

Le [post de Jamie Sleight](https://x.com/jamie_sleight/status/2138403848989593922) inspire les usages des agents IA. Les notions et les sources sont choisies séparément. Le texte du post ne donne pas le détail des vingt stratégies.

## Pistes pour la suite

Jeu à somme nulle, stratégie dominante, passager clandestin, jeu de la poule mouillée, stratégie mixte, engagement crédible, enchère au second prix, signal coûteux et mécanismes de vote. Vérifier les recoupements avec les fiches existantes avant d’en ajouter.

### Avancement

Le lot est prêt à relire. Les trois contrôles sont passés. Les raccourcis ont été suivis dans les trois vues, les deux tailles et les deux thèmes. Voir [RETOUR.md](RETOUR.md#théorie-des-jeux--premier-lot) pour les sources et les essais.

**Prochaine action pour Claude**. Relire le [lot isolé](https://github.com/LRZGG/declic/compare/d00e83b...theorie-des-jeux) après la PR 1. Tester à deux le point focal, puis vérifier sur iPhone la lisibilité et la progression du dilemme. Garder les deux PR ouvertes pour validation.
