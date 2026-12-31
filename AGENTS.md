# Déclic : passage de relais

Tu reprends une appli d'apprentissage que Lorenzo utilise sur iPhone. Elle a été faite avec Claude, et elle reviendra à Claude ensuite. Réponds en français simple.

**Lis `app/AGENTS.md` avant de toucher à quoi que ce soit.** Il contient les règles du projet, les goûts de Lorenzo et ce qu'il a déjà refusé.

## Avant chaque chantier

Lis puis complète [POINT_DE_REPRISE.md](POINT_DE_REPRISE.md) avant de modifier le code. Écris le but, la branche, les étapes prévues et les contrôles. Actualise l’avancement et la prochaine action avant de passer la main. Garde le bilan détaillé dans `RETOUR.md`.

## Deux assistants, deux styles

Lorenzo aime les deux et veut les garder. Personne ne refait les maquettes de l'autre sans qu'il le demande.

- **Codex** : un objet réel, détaillé, qu'on reconnaît. La couleur est rare
- **Claude** : des formes simples et des couleurs franches, pour voir tout de suite où est le problème

Par défaut, chacun prend des mots différents. De temps en temps, un duel : les deux font la maquette du même mot, et Lorenzo compare. Les règles communes restent : la fiche complète, des nombres calculés, une surprise quand on bouge un curseur.

Pour travailler en même temps sans se gêner : chacun sa branche, partie de `main`, et chacun son fichier de fiches. Claude réunit les deux dans l'appli.

## Ce que c'est

- Une appli web sans framework et sans étape de construction : HTML, CSS, JavaScript, des fichiers à plat
- `app/` est la copie exacte de ce qui est en ligne. Tout ce qui est dans `app/` sera remis en ligne tel quel. N'y mets rien d'autre que l'appli
- `outils/` : les tests. `A_FAIRE.md` : ce qui reste. `RETOUR.md` : à remplir avant de rendre. `depart.json` : l'empreinte de chaque fichier au départ, ne le modifie pas

## L'essayer

    python3 -m http.server 8000 -d app

Puis ouvre http://localhost:8000 en taille iPhone (390 x 844, et 320 x 640).

Hors de claude.ai, deux choses manquent, et c'est normal :

- **la base** : l'appli garde tout dans le navigateur (`localStorage`), donc elle démarre vide
- **le prof** (Claude) : il ne répond pas. Ne le remplace pas par un autre service, et n'ajoute aucune clé

## Ce qui ne doit pas casser

1. Les accès à Claude passent par `window.claude.use('db')`, `use('user')`, `use('sample')` et `window.claude.hot`. Garde-les, et garde l'appli utilisable quand ils sont absents
2. Le format des données de Lorenzo : les identifiants (`card_…`, `pt_…`, `mt_…`, `jr_…`, `mot_…`, `boss_…`) et leurs champs. Tu peux ajouter un champ. N'en renomme pas, n'en supprime pas, et ne mets jamais un tableau dans un tableau
3. L'identifiant d'un mot ou d'une leçon ne change jamais : sa progression y est attachée
4. Tout doit rester dans `app/`, avec des chemins relatifs. Aucun appel réseau vers un autre site, sauf les polices déjà chargées. Pas de service worker
5. Pas de `npm`, pas de bundler, pas de TypeScript. Si tu penses qu'il en faut un, écris-le dans `RETOUR.md` au lieu de le faire

## Ce dépôt est public

N'y mets jamais de données de Lorenzo (notes, cartes, progression, export de sa base), ni clé, ni mot de passe, ni information personnelle. Quand `app/AGENTS.md` dit que l'appli reste privée, il parle de la version en ligne sur Claude : elle ne se partage pas. Son point sur la tâche planifiée est aussi pour Claude, pas pour toi. Note seulement tes nouveaux mots dans `RETOUR.md`.

## Vérifier

    node outils/verif.js                 # fiches, liens, icônes, maquettes : rapide, sans rien installer
    pip install playwright pillow && playwright install chromium
    python3 outils/navigateur.py         # vrais gestes au doigt, 390 et 320 pixels, clair et sombre

`verif.js` doit finir par « Tout est bon ». Lance les deux avant chaque commit. Regarde aussi les images que `navigateur.py` range dans `outils/images/`.

## Rendre le projet

1. Travaille sur une branche, avec des commits petits et bien nommés
2. Remplis `RETOUR.md` : ce qui a changé, pourquoi, ce que tu n'as pas fini, et tes doutes
3. Mets à jour `app/AGENTS.md` si une règle ou un fichier a changé
4. Ouvre une pull request vers `main`

Ne cherche pas à mettre l'appli en ligne : c'est Claude qui le fera, après avoir relu ton travail.
