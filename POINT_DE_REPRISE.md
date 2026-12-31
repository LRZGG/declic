# Déclic · Point de reprise

Ce fichier est le rendez-vous commun de Claude et Codex. Lis-le avec `AGENTS.md` et `app/AGENTS.md`. Avant de commencer une tâche, indique ici le but, la branche de départ, les étapes prévues, les vérifications et ce qui doit rester intact. Pendant le travail, distingue ce qui est fait de ce qui reste. Avant de passer la main, ajoute les résultats, le prochain geste et les liens utiles. Ne note aucune donnée personnelle.

## En cours · Relecture et mise en ligne par Claude

Branche de départ : `theorie-des-jeux` à `c794990`, qui contient aussi la PR 1.

1. Relire le code des deux PR, lancer les trois contrôles et regarder les 25 maquettes aux extrêmes.
2. Corriger seulement ce qui est cassé, sur cette branche.
3. Mettre à jour l'appli privée de Lorenzo, sans toucher à ses données ni au partage, puis la liste du mot du soir.
4. Noter le résultat ici. Aucune fusion : Lorenzo décide.

Doit rester intact : `usine.js`, `atelier.js`, `iso-kit.js`, les identifiants, le format des données.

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
