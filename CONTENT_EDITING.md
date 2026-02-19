## Modifier textes et images rapidement

Toutes les modifications principales sont centralisees dans:

`src/content/site-content.ts`

### 1) Changer le logo
- Header: `brand.logoHeader`
- Footer: `brand.logoFooter`

### 2) Changer les textes de la home
- Bloc hero: `homeHeroContent`
- FAQ: `homeFaqItems`
- CTA final: `homeCtaContent`
- Bloc video: `homeVideoContent`

### 3) Changer les images "produits" / "background"
- Carousel home: `fallbackCarouselItems[].imageUrl`
- Tuiles services home: `homeServiceTiles[].img`
- Cartes solutions: `solutionsPageItems[].image`

### 4) Changer menu et CTA
- Navigation: `navigationLinks`
- Boutons header: `headerActions`

### 5) Changer contact / footer
- Coordonnees: `companyContact`
- Reseaux: `socialLinks`

## Ajouter une nouvelle image
1. Copier l'image dans `public/image/...` (ou sous-dossier adapte).
2. Mettre a jour le chemin dans `src/content/site-content.ts`.
3. Relancer le serveur dev (`npm run dev`).

## Regle simple
- Toujours modifier `src/content/site-content.ts` en premier.
- Eviter de toucher le JSX des pages sauf pour une nouvelle section.
