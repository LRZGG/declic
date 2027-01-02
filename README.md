# Déclic

Une appli pour apprendre : du vocabulaire, des histoires, des maquettes à manipuler, des cartes à réviser et un dessin 3D qui grandit avec ce qu'on sait.

    python3 -m http.server 8000 -d app

Puis ouvre http://localhost:8000. Tout reste dans le navigateur. Le prof et la synchronisation ne marchent que dans Claude.

- [Point de reprise pour Claude et Codex](POINT_DE_REPRISE.md)
- `app/` : l'appli, en HTML, CSS et JavaScript, sans rien à installer
- `outils/` : les tests
- `AGENTS.md` : les règles pour tout assistant qui y travaille
- `A_FAIRE.md` : ce qui reste

Morceaux repris d'ailleurs, sous licence MIT : three.js (`app/three.module.min.js`) et iso-kit de Ryan (`app/iso-kit.js`).
