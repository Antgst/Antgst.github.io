# Portfolio Antgst — V1

Portfolio professionnel construit avec React, Vite, Motion for React et CSS custom. Il présente le parcours, les compétences, KERNO et les réalisations publiques.

## Stack

- React
- Vite
- Motion for React
- CSS custom avec variables CSS
- Déploiement compatible GitHub Pages

## Démarrage rapide

Avec Node.js 22 et npm :

```bash
npm ci
npm run dev
```

## Validation locale (sans publication)

```bash
npm test
npm run build
npm run preview
```

Les tests Node vérifient les données des cartes, le format des liens et la présentation de KERNO sans accès au dépôt privé. Ils n'exécutent pas React et ne vérifient pas la disponibilité des liens externes.

Recette navigateur sur le site servi localement :

- Vérifier les cinq sections, le titre de la page, les liens d'ancrage et le CV.
- À 320, 375, 768 et 1440 px, vérifier l'absence de débordement horizontal et la lisibilité des cinq groupes de compétences.
- Parcourir les quatre projets au clavier (Tab, Entrée/Espace) ; vérifier l'état actif et la cohérence des textes, tags et liens affichés.
- Vérifier que KERNO est sélectionné au chargement, sans lien de dépôt ni démo publique.
- Ouvrir les liens publics vers HBnB, Simple Shell, GitHub et LinkedIn ; vérifier le téléchargement du CV et les erreurs console.
- Consigner les résultats réellement observés et les éventuelles régressions avant fusion.

## Déploiement GitHub Pages

Le workflow `.github/workflows/deploy.yml` publie sur GitHub Pages après un push sur `main` (y compris une fusion de PR) ou un déclenchement manuel. Conserver `base: "/"` pour `Antgst.github.io`.

La validation locale n'utilise ni `npm run deploy` ni `gh-pages`, ni déclenchement du workflow de déploiement. Toute fusion vers `main` exige une autorisation de publication explicite.

## Personnalisation rapide

1. Mettre à jour les liens dans `src/components/Contact.jsx`.
2. Mettre à jour les liens GitHub/Demo dans `src/data/projects.js`.
3. Le portrait utilisé est `src/assets/images/portrait-antgst.webp`.
4. Mettre à jour `public/antoine-gousset-cv-2026.pdf` et le lien CV dans `Contact.jsx` si le nom change.

## Critères couverts

- 5 sections : Hero, Parcours, Compétences, Projets, Contact.
- Projets dynamiques avec cards cliquables.
- KERNO actif par défaut.
- Textes, badges, liens et ambiance visuelle changent au clic.
- Animations courtes avec Motion for React.
- CSS responsive desktop/tablette/mobile.
- Structure modulaire et maintenable.


---

## Personnalisation Antoine — V1.1

Cette version inclut :

- LinkedIn : https://www.linkedin.com/in/antoinegousset/
- Email : ant.gousset@gmail.com
- CV : `public/antoine-gousset-cv-2026.pdf`
- HBNB : https://github.com/Antgst-Holberton/holbertonschool-hbnb
- Simple Shell : https://github.com/Antgst-Holberton/holbertonschool-simple_shell
- KERNO : présenté comme MVP entrepreneurial en développement, sans accès public au dépôt
- Déploiement cible : repo `Antgst.github.io`
