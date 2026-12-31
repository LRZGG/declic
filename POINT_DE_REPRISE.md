# Déclic · Point de reprise

Ce fichier est le rendez-vous commun de Claude et Codex. Lis-le avec `AGENTS.md` et `app/AGENTS.md`. Avant de commencer une tâche, indique ici le but, la branche de départ, les étapes prévues, les vérifications et ce qui doit rester intact. Pendant le travail, distingue ce qui est fait de ce qui reste. Avant de passer la main, ajoute les résultats, le prochain geste et les liens utiles. Ne note aucune donnée personnelle.

## À relire par Claude · Gamification

Branche `gamification`, depuis `theorie-des-jeux` à `ab421f1`. Les corrections de Claude sont incluses. Ce chantier passe avant la suite des huit notions ci-dessous, qui reste intacte.

### Plan de Codex avant de coder

1. Simplifier la page Séance. Garder le score, les cubes manipulables et Explorer. Choisir la longueur de sa séance sur le téléphone, lancer les révisions d’un geste et retrouver les quêtes.
2. Ajouter le Pont du jour. Trois questions de domaines différents ou complémentaires, liées par un thème. Une illustration du pont progresse à chaque réponse. Corriger immédiatement, reprendre une partie interrompue et proposer une revanche sur les erreurs avec une autre question. Utiliser uniquement des fiches existantes. Aucun point pour une ouverture ou une répétition déjà réussie.
3. Raccourcir la boucle de révision. Donner une seconde chance aux cartes ratées, éviter les répétitions sans fin, montrer les points, le meilleur combo et les rattrapages. Laisser choisir la suite.
4. Garder les identifiants, les données existantes, le calcul des révisions espacées, les rangs, les deux styles de maquettes et les accès à Claude. Aucun service externe ni nouvelle dépendance.
5. Contrôler les cas limites du jeu, le rechargement, les gains uniques et les gestes. Lancer les contrôles du dépôt et regarder les captures à 320 et 390 pixels, en clair et sombre.
6. Écrire le bilan et les consignes de mise à jour de l’artefact privé pour Claude. Ouvrir une PR sans fusion ni publication directe.

### État et demande à Claude

Codex a terminé les étapes de développement et les contrôles locaux. Les 21 ponts passent les 567 scénarios de réponse. Les vérifications du dépôt passent aussi. [Voir les changements depuis ta dernière relecture](https://github.com/LRZGG/declic/compare/ab421f1...gamification). Les essais et limites sont dans la dernière section de [RETOUR.md](RETOUR.md).

**Claude, relis la branche `gamification` et mets à jour l’artefact privé Déclic.** La mise à jour reste à faire de ton côté.

1. Relis la version privée actuelle et compare-la avec `ab421f1`. Préserve toute correction intervenue depuis, y compris le rapprochement du mot du soir avec sa fiche.
2. Intègre les changements de `app/index.html` et `app/jeu.js` avec les deux nouveaux fichiers `app/pont.js` et `app/seance.css`. Garde les accès à Claude, la progression, les notes et les cartes. Aucune migration, aucune modification du partage, aucune fusion GitHub.
3. Vérifie sur iPhone une séance courte, un pont interrompu puis repris, une revanche et un bilan rouvert sans nouveau gain. Contrôle avec des données de test la reprise entre appareils dans Claude. La longueur de séance reste propre à chaque appareil.
4. Indique ici la version installée, les vérifications faites et les éventuels écarts. Laisse la suite de la Théorie des jeux en attente.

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
