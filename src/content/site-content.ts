import { Lightbulb, Package, Printer, type LucideIcon } from 'lucide-react';
import { CarouselSlide, Realisation } from '@/types/api';

export const brand = {
  name: 'Multi-Pôles',
  displayName: 'MULTIPÔLES',
  logoHeader: '/image/logo-multipoles-new.png',
  logoFooter: '/image/logo-multipoles.svg',
};

export const companyContact = {
  addressLine1: '53 rue des Deux Communes',
  addressLine2: '93100 Montreuil, France',
  phoneDisplay: '01 43 91 17 71',
  phoneHref: 'tel:+33143911771',
  email: 'contact@multi-poles.net',
  emailHref: 'mailto:contact@multi-poles.net',
};

export const navigationLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Realisations', href: '/realisations' },
  { label: 'A propos', href: '/apropos' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const;

export const headerActions = {
  simulator: { label: 'Simulateur', href: '/simulateur' },
  quote: { label: 'Devis en ligne', href: '/devis' },
};

export const footerDescription =
  "Specialiste PLV pour cosmetiques et pharmacie, nous creons des solutions d'affichage personnalisees et innovantes pour valoriser votre marque.";

export const socialLinks = {
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  facebook: 'https://facebook.com',
};

export const footerSolutionLinks = [
  { label: 'PLV', href: '/solutions#plv' },
  { label: 'Packaging', href: '/solutions#packaging' },
  { label: 'Print', href: '/solutions#print' },
] as const;

export const footerUsefulLinks = [
  { label: 'Simulateur 3D', href: '/simulateur' },
  { label: 'Realisations', href: '/realisations' },
  { label: 'Demander un devis', href: '/devis' },
  { label: 'A propos de nous', href: '/apropos' },
] as const;

export const homeHeroContent = {
  titleLine1: 'IMPRIMERIE PLV & EMBALLAGE',
  titleLine2: 'EXPERTISE COSMÉTIQUE & PHARMA',
  description:
    'Multi-Pôles conçoit, prototype et industrialise les dispositifs PLV, packaging et imprimés qui activent vos opérations retail et pharmacie depuis Montreuil, à l’interface design / production.',
  primaryCta: { label: 'Nos réalisations', href: '/realisations' },
  secondaryCta: { label: 'Demander un devis', href: '/devis' },
};

export const homeServiceTiles = [
  { href: '/solutions#plv', label: 'PLV', sub: 'Totems, présentoirs & vitrines', img: '/image/plv/plv-multi.png', imageScale: 1 },
  { href: '/solutions#packaging', label: 'Packaging', sub: 'Cosmetique & Luxe', img: '/image/packaging/packaging-cosmetique.jpeg', imageScale: 1 },
  { href: '/solutions#print', label: 'Print', sub: 'Impression offset & numérique', img: '/image/packaging/packaging-5.png', imageScale: 1 },
];

export const homeFaqItems = [
  {
    question: 'Quelle est votre expertise sectorielle ?',
    answer:
      'Nous accompagnons les marques cosmétiques et pharmaceutiques depuis plus de 15 ans en concevant des PLV, packaging et impressions réglementaires qui maximisent la visibilité en linéaire.',
  },
  {
    question: 'Proposez-vous des solutions sur-mesure ?',
    answer:
      'Chaque projet est co-construit avec vos équipes : bureaux d’études, studio 3D et ateliers assurent les choix matériaux, prototypage et suivi logistique.',
  },
  {
    question: "Comment l'innovation 3D intervient-elle dans vos projets ?",
    answer:
      'Grâce au studio 3D et au simulateur interactif, vous visualisez vos dispositifs, testez les volumes et ajustez les détails avant fabrication.',
  },
  {
    question: 'Etes-vous engages dans une demarche eco-responsable ?',
    answer:
      "Nous privilégions des matériaux recyclables, des circuits courts et des finitions responsables pour réduire l'empreinte de vos opérations marketing.",
  },
];

export const homeVideoContent = {
  badge: 'En video',
  title: 'Decouvrez Multi-Poles en images',
  description:
    'Plongez au coeur de notre expertise grace a cette courte presentation. Decouvrez comment nos equipes accompagnent vos projets PLV et packaging, de la conception a la mise en place sur vos points de vente.',
};

export const homeCtaContent = {
  title: 'Pret a concretiser votre projet ?',
  description:
    "Contactez-nous des aujourd'hui pour discuter de votre projet et obtenir un devis personnalise.",
  primaryCta: { label: 'Demander un devis', href: '/devis' },
  secondaryCta: { label: 'Nous contacter', href: '/contact' },
};

export const fallbackCarouselItems: CarouselSlide[] = [
  {
    id: '1',
    title: 'PLV & Presentoirs',
    subtitle: 'Presentoirs de comptoir, totems, PLV de sol sur-mesure',
    imageUrl: '/image/slide-hero-plv.png',
    videoUrl: undefined,
    ctaText: '',
    ctaLink: '/solutions',
    order: 1,
    isActive: true,
    locale: 'fr',
  },
  {
    id: '2',
    title: 'Nos expertises',
    subtitle: 'Du prototypage a la production en serie',
    imageUrl: '/image/slide-expertises.png',
    videoUrl: undefined,
    ctaText: '',
    ctaLink: '/solutions',
    order: 2,
    isActive: true,
    locale: 'fr',
  },
  {
    id: '3',
    title: 'Packaging',
    subtitle: 'Etuis, coffrets et conditionnements sur-mesure',
    imageUrl: '/image/slide-packaging-new.png',
    videoUrl: undefined,
    ctaText: '',
    ctaLink: '/solutions#packaging',
    order: 3,
    isActive: true,
    locale: 'fr',
  },
  {
    id: '4',
    title: 'Collection Kraft',
    subtitle: 'Matiere brute et ecologique',
    imageUrl: '/image/slide-kraft.jpg',
    videoUrl: undefined,
    ctaText: '',
    ctaLink: '/solutions',
    order: 4,
    isActive: true,
    locale: 'fr',
  },
  {
    id: '5',
    title: 'PLV de sol',
    subtitle: 'Presentoirs de sol, totems et displays grand format',
    imageUrl: '/image/slide-plv-displays.png',
    videoUrl: undefined,
    ctaText: '',
    ctaLink: '/realisations',
    order: 5,
    isActive: true,
    locale: 'fr',
  },
];

export const fallbackRealisations: Realisation[] = [
  {
    id: 'realisations-plv-01',
    title: 'Corner PLV cosmétique',
    description:
      'Présentoir modulable en volume treillis blanc, éclairage LED et étagères personnalisées pour une maison de beauté premium.',
    client: 'Maison Céleste',
    category: 'PLV',
    images: ['/image/realisations/plv-01.jpg', '/image/plv/plv-eco.png'],
    featuredImage: '/image/realisations/plv-01.jpg',
    year: 2025,
    tags: ['PLV', 'Retail', 'Cosmétique'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2025-02-01T00:00:00Z',
  },
  {
    id: 'realisations-plv-02',
    title: 'Totem solution booster',
    description:
      'Totem tactile et vitrine conique conçu pour mettre en avant des lancements éphémères avec contenu vidéo intégré.',
    client: 'Laboratoires Nova',
    category: 'PLV',
    images: ['/image/realisations/plv-02.jpg', '/image/plv/plv-multi.png'],
    featuredImage: '/image/realisations/plv-02.jpg',
    year: 2024,
    tags: ['Totem', 'Digital', 'Innovation'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2024-10-12T00:00:00Z',
  },
  {
    id: 'realisations-plv-03',
    title: 'Présentoir comptoir taupe',
    description:
      'Présentoir haut de gamme pour cosmétiques, finition kraft et gravure laser, livré en kit démontable.',
    client: 'Atelier Éclat',
    category: 'PLV',
    images: ['/image/realisations/plv-03.jpg', '/image/plv/plv-eco-pharma.png'],
    featuredImage: '/image/realisations/plv-03.jpg',
    year: 2023,
    tags: ['Comptoir', 'Kraft', 'Durable'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2023-07-18T00:00:00Z',
  },
  {
    id: 'realisations-packaging-01',
    title: 'Coffrets luxe',
    description:
      'Coffrets premium à fermeture aimantée et calage interne satin pour une gamme de parfum de niche.',
    client: 'Édition Privée',
    category: 'Packaging',
    images: ['/image/realisations/packaging-01.jpg', '/image/packaging/packaging-luxe-coffret.png'],
    featuredImage: '/image/realisations/packaging-01.jpg',
    year: 2024,
    tags: ['Packaging', 'Luxe', 'Parfum'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2024-01-09T00:00:00Z',
  },
  {
    id: 'realisations-packaging-02',
    title: 'Étuis pharma réglementés',
    description:
      'Étuis anti-contrefaçon avec zone sérigraphiée, pelliculage mat et garniture interne pour un laboratoire pharmaceutique.',
    client: 'PharmaNova',
    category: 'Packaging',
    images: ['/image/realisations/packaging-02.jpg', '/image/packaging/packaging-pharma-range.jpeg'],
    featuredImage: '/image/realisations/packaging-02.jpg',
    year: 2025,
    tags: ['Pharma', 'Sécurité', 'Normes'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2025-03-02T00:00:00Z',
  },
  {
    id: 'realisations-packaging-03',
    title: 'Packaging cosmétique recyclé',
    description:
      'Packaging écologique avec encres végétales et fenêtre ondulée pour une collection capsule de maquillage.',
    client: 'Bohème Studio',
    category: 'Packaging',
    images: ['/image/realisations/packaging-03.jpg', '/image/packaging/packaging-cosmetique-v2.png'],
    featuredImage: '/image/realisations/packaging-03.jpg',
    year: 2024,
    tags: ['Cosmétique', 'Éco', 'Innovation'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2024-05-19T00:00:00Z',
  },
  {
    id: 'realisations-print-01',
    title: 'Brochure signature',
    description:
      'Brochure corporate reliée dos carré, dorure sélective, vernis mat et papier haute grammage.',
    client: 'Maison Atelier',
    category: 'Print',
    images: ['/image/realisations/realisations-01.webp', '/image/print-production.jpeg'],
    featuredImage: '/image/realisations/realisations-01.webp',
    year: 2023,
    tags: ['Print', 'Brochure', 'Finition'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2023-09-28T00:00:00Z',
  },
  {
    id: 'realisations-print-02',
    title: 'Packaging technique digital',
    description:
      'Kit d’accueil connecté : cartes NFC, discours digital, co-branding et supports imprimés de luxe.',
    client: 'Collectif Pulse',
    category: 'Digital',
    images: ['/image/realisations/realisations-04.webp', '/image/devis-3d-cyberpunk-v2.jpeg'],
    featuredImage: '/image/realisations/realisations-04.webp',
    year: 2025,
    tags: ['Digital', 'NFC', 'Expérience'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2025-01-15T00:00:00Z',
  },
];

export type BaseSolutionCategory = {
  slug: string;
  title: string;
  icon: LucideIcon;
  description: string;
  link: string;
};

export const solutionCategories: BaseSolutionCategory[] = [
  {
    slug: 'plv',
    title: 'PLV',
    icon: Lightbulb,
    description: "Presentoirs, totems, vitrines et solutions d'affichage pour mettre en valeur vos produits.",
    link: '/solutions#plv',
  },
  {
    slug: 'packaging',
    title: 'Packaging',
    icon: Package,
    description: 'Packaging et conditionnements sur-mesure pour valoriser votre marque.',
    link: '/solutions#packaging',
  },
  {
    slug: 'print',
    title: 'Print',
    icon: Printer,
    description: "Solutions d'impression haute qualite pour tous vos supports de communication.",
    link: '/solutions#print',
  },
];

export const solutionsPageContent = {
  heading: 'Solutions PLV, Packaging & Print',
  intro:
    'De la conception à la mise en rayon : Multi-Pôles combine studio 3D, bureaux d’études et ateliers de production pour activer vos campagnes retail en cosmétique et pharma.',
  ctaTitle: 'Échangeons sur votre prochain lancement',
  ctaDescription:
    "Parlez-nous de vos contraintes (normes, volumes, délais). Nous livrons prototypes, séries courtes ou runs industriels avec validation 3D et tests qualité.",
};

export const solutionsPageItems = [
  {
    title: 'PLV sur mesure',
    description:
      "Totems digitalisés, présentoirs comptoir et vitrines modulaires façonnés dans nos ateliers (bois, carton, composites) avec intégration de lumière et motion design.",
    badge: 'PLV',
    image: '/image/hero-buttons/btn-plv-d4ximd.png',
    imageScale: 1,
  },
  {
    title: 'Packaging premium',
    description:
      'Étuis, coffrets et calages créés pour répondre aux cahiers des charges pharma + cosmétique : sérigraphie, reliure, fenêtres et Dorure.',
    badge: 'Packaging',
    image: '/image/packaging/packaging-luxe-coffret.png',
    imageScale: 1,
  },
  {
    title: 'Impression & finition',
    description:
      'Impression offset/numerique, pelliculage, vernis sélectif, gaufrage et dorure sur supports papier, carton et film pour catalogues, notices et PLV imprimée.',
    badge: 'Print',
    image: '/image/packaging/packaging-5.png',
    imageScale: 1,
  },
  {
    title: 'Activation retail & digital',
    description:
      "Expériences immersives, content marketing in-store et bornes interactives qui prolongent l'impact des lancements produit.",
    badge: 'Digital',
    image: '/image/cyber/cyber-1.png',
    imageScale: 1,
  },
];

export const homeHeaderStyle = {
  bgColor: '#05070D',
  gradient: true,
};

export type HeroContent = typeof homeHeroContent;
export type ServiceTile = (typeof homeServiceTiles)[number];
export type SolutionsContent = typeof solutionsPageContent;
export type SolutionItem = (typeof solutionsPageItems)[number];
