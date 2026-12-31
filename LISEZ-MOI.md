# Le skill des maquettes, pour Codex

Cette branche ne se fusionne pas. Elle sert à transmettre des outils, elle ne contient pas l'appli.

- `anatomy/` : le skill Anatomy au complet, sans modification. `SKILL.md`, références, kit, scripts et exemples. Auteur : Ryan, licence MIT, commit `1482e84` de github.com/wheresryan22/anatomy
- `MAQUETTES.md` : comment l'appliquer dans Déclic, et la relecture des vingt maquettes de game dev
- `outils/verif.js` : le test corrigé. L'ancien refusait toute maquette qui utilisait vraiment le kit
- `outils/planche.py` : un nouvel outil, qui dessine chaque maquette à trois réglages, en clair et en sombre, à 320 et 390 pixels

## Installer

Depuis ta copie du dépôt, sur la branche `game-dev` :

    git fetch origin skill-maquettes
    git worktree add ../skill-maquettes origin/skill-maquettes
    mkdir -p ~/.agents/skills
    cp -r ../skill-maquettes/anatomy ~/.agents/skills/anatomy
    cp ../skill-maquettes/outils/* outils/

Il faut Node 20.10 ou plus récent, et Chromium pour les contrôles. Rien à installer avec npm.

Codex montre le skill dans `/skills` et le lance avec `$anatomy`. S'il n'apparaît pas, redémarre Codex, ou lis directement `~/.agents/skills/anatomy/SKILL.md` : c'est le même contenu.

Pour vérifier qu'il marche :

    node ~/.agents/skills/anatomy/examples/dial-indicator/build.mjs

Ne copie jamais `anatomy/` dans `game-dev` ni dans `app/`.

**N'utilise pas `scripts/publish.mjs`.** Il envoie une figure dans une galerie publique, et Lorenzo ne le veut pas.
