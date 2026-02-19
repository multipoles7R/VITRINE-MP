## Plan de refonte - Multi-Poles (Version Codex)

### Objectif
Refaire le site en gardant le meme agencement global, sans toucher a l'original, avec un code plus propre et un process simple de changement de contenu.

### Perimetre valide
- Base source locale detectee: `C:\Users\jerem_07fes6p\multipoles-frontend`
- Copie de travail: `C:\Users\jerem_07fes6p\MP version codex`
- Contexte consulte:
  - `E:\Dropbox\7_APP_SANDOX\MULTIPOLES_SITE_REFONTE`
  - `E:\Dropbox\1💼_MULTIPOLES\Maquette site web MP`

### Contraintes prises en compte
- Ne pas modifier le site original.
- Garder la structure des pages et l'agencement.
- Limiter la dependance aux contenus hardcodes.
- Ancien site encore valable sauf la partie "digital".

### Execution en 5 phases

#### Phase 1 - Base propre (fait)
- Clonage du projet en espace dedie.
- Isolation des contenus dans `src/content/site-content.ts`.
- Home, Header, Footer, Solutions relies a cette source unique.

#### Phase 2 - Contenu metier (a faire)
- Integrer le contenu valide de `www.multi-poles.net` (hors digital).
- Verifier coherence des sections:
  - PLV
  - Packaging
  - Print
  - Realisations

#### Phase 3 - Media et image pipeline (a faire)
- Normaliser noms/poids/formats d'images.
- Definir une convention:
  - Hero: 16:9
  - Cartes produit: 4:3
  - Galerie: webp + fallback
- Mettre en place checklist de remplacement image.

#### Phase 4 - Industrialisation contenu (a faire)
- Option A: garder `site-content.ts` (simple et rapide).
- Option B: migrer vers JSON/Notion/API (edition non-tech).
- Ajouter script de validation des chemins image.

#### Phase 5 - Stabilisation et livraison (a faire)
- Test responsive (mobile/tablette/desktop).
- Test perf et SEO de base.
- Recette pages critiques:
  - `/`
  - `/solutions`
  - `/realisations`
  - `/contact`
  - `/devis`

### Process edition ultra simple
Voir `CONTENT_EDITING.md` pour changer textes/images sans toucher aux composants.
