# Portfolio de Zachary Miras

Mon site personnel : parcours, stack technique et projets, en français et en anglais, avec un thème sombre et un thème clair.

**[zachary-miras.dev](https://www.zachary-miras.dev)** · [version anglaise](https://www.zachary-miras.dev/en)

## Technologies

- Next.js 16 (App Router), React 19 et TypeScript
- CSS avec des variables pour les deux thèmes, Tailwind CSS v4 pour la base
- Formspree pour le formulaire de contact
- Vercel pour l'hébergement et la mesure d'audience

## Lancer le site en local

Il faut Node.js 20.9 ou plus récent.

```bash
npm install
npm run dev
```

Le site s'ouvre sur [localhost:3000](http://localhost:3000), la version anglaise sur [localhost:3000/en](http://localhost:3000/en).

Avant de mettre en ligne :

```bash
npm run lint
npm run build
```

Chaque push sur `main` est déployé par Vercel.

## Où modifier quoi

| Fichier | Contenu |
| --- | --- |
| `src/context/LanguageContext.tsx` | Tous les textes, en français et en anglais |
| `src/data/projects.ts` | Les projets, leurs liens et leurs captures |
| `src/data/metadata.ts` | Titre, description et aperçu de partage |
| `src/app/(fr)` et `src/app/en` | Les pages `/` et `/en`, avec leur image de partage |
| `src/app/globals.css` | Couleurs des deux thèmes et mise en page |
| `public/demos` | Captures des projets |
| `public/CV-Zachary-Miras.pdf` | CV ouvert depuis l'accueil et le contact |

## Licence

[MIT](LICENSE)
