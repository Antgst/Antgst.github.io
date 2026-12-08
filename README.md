# Portfolio Antgst — V1

Portfolio professionnel construit avec React, Vite, Motion for React et CSS custom. Il présente le parcours, les compétences, KERNO et les réalisations publiques.

## Stack

- React
- Vite
- Motion for React
- CSS custom avec variables CSS
- Déploiement compatible GitHub Pages

## Démarrage rapide

```bash
npm install
npm run dev
```

## Build local

```bash
npm run build
npm run preview
```

## Déploiement GitHub Pages

### Cas recommandé pour `Antgst.github.io`

Gardez `base: "/"` dans `vite.config.js`, puis :

```bash
npm run build
npm run deploy
```

### Cas d'un repo projet

Exemple pour un repo `portfolio` :

```bash
VITE_BASE_PATH="/portfolio/" npm run build
npx gh-pages -d dist
```

Sur Windows PowerShell :

```powershell
$env:VITE_BASE_PATH="/portfolio/"; npm run build; npx gh-pages -d dist
```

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
