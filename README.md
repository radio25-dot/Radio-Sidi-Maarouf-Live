# Radio Sidi Maârouf

Site web officiel et lecteur audio en direct de **Radio Sidi Maârouf** (Casablanca, Maroc), fondée par **Aziz MUSTAPHI**.

- **Flux audio en direct** : `https://mustaphi.ai.studio//stream.mp3`
- **Compatibilité multi-plateformes** : ordinateur, tablette, iPhone/iPad (iOS Safari), Android, et application installable (PWA).

## Développement local

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
```

Les fichiers statiques prêts pour l'hébergement sont générés dans le dossier `dist/`.

## Déploiement depuis GitHub

Ce projet est une application statique Vite + React + PWA compatible avec la majorité des hébergeurs :

- **Vercel** : Importez votre dépôt GitHub — Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist`.
- **Netlify** : Connectez votre dépôt GitHub — Build command `npm run build`, Publish directory `dist`.
- **Cloudflare Pages** : Connectez votre dépôt GitHub — Build command `npm run build`, Build output directory `dist`.
- **GitHub Pages** : Publiez le contenu du dossier `dist/` via GitHub Actions.
