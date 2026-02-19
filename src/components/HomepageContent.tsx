'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Lightbulb, Package, Printer, ChevronDown } from 'lucide-react';
import { useSolutions, useRealisations } from '@/hooks/use-api';
import { CarouselSlide, Realisation } from '@/types/api';
import { RealisationCard } from '@/components/RealisationCard';
import { useSiteContent } from '@/hooks/use-site-content';
import { useEditor } from '@/components/editor/EditorContext';

// Fallback carousel data
const fallbackCarouselItems: CarouselSlide[] = [
  {
    id: '1',
    title: "PLV & Présentoirs",
    subtitle: "Présentoirs de comptoir, totems, PLV de sol sur-mesure",
    imageUrl: "/image/slide-hero-plv.png",
    videoUrl: undefined,
    ctaText: "",
    ctaLink: "/solutions",
    order: 1,
    isActive: true,
    locale: 'fr',
  },
  {
    id: '2',
    title: "Nos expertises",
    subtitle: "Du prototypage à la production en série",
    imageUrl: "/image/slide-expertises.png",
    videoUrl: undefined,
    ctaText: "",
    ctaLink: "/solutions",
    order: 2,
    isActive: true,
    locale: 'fr',
  },
  {
    id: '3',
    title: "Packaging",
    subtitle: "Étuis, coffrets et conditionnements sur-mesure",
    imageUrl: "/image/slide-packaging-new.png",
    videoUrl: undefined,
    ctaText: "",
    ctaLink: "/solutions#packaging",
    order: 3,
    isActive: true,
    locale: 'fr',
  },
  {
    id: '4',
    title: "Collection Kraft",
    subtitle: "Matière brute et écologique",
    imageUrl: "/image/slide-kraft.jpg",
    videoUrl: undefined,
    ctaText: "",
    ctaLink: "/solutions",
    order: 4,
    isActive: true,
    locale: 'fr',
  },
  {
    id: '5',
    title: "PLV de sol",
    subtitle: "Présentoirs de sol, totems et displays grand format",
    imageUrl: "/image/slide-plv-displays.png",
    videoUrl: undefined,
    ctaText: "",
    ctaLink: "/realisations",
    order: 5,
    isActive: true,
    locale: 'fr',
  },
];

const localFallbackRealisations: Realisation[] = [
  {
    id: 'realisations-plv-01',
    title: 'Corner PLV cosmétique',
    description: 'Présentoir modulable éclairé, structure en bois sculpté et vitrine micro LED pour une maison de beauté premium.',
    client: 'Maison Céleste',
    category: 'PLV',
    images: ['/image/realisations/plv-01.jpg', '/image/plv/plv-eco-pharma.png'],
    featuredImage: '/image/realisations/plv-01.jpg',
    year: 2025,
    tags: ['PLV', 'Retail', 'Cosmétique'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2025-02-01T00:00:00Z',
  },
  {
    id: 'realisations-plv-02',
    title: 'Totem innovation',
    description: 'Totem tactile pour animation retail, boîtier métallique, lumière diffusée et intégration de contenus 3D.',
    client: 'Laboratoires Nova',
    category: 'PLV',
    images: ['/image/realisations/plv-02.jpg', '/image/plv/plv-multi.png'],
    featuredImage: '/image/realisations/plv-02.jpg',
    year: 2024,
    tags: ['Totem', 'Expérience', 'Digital'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2024-10-12T00:00:00Z',
  },
  {
    id: 'realisations-plv-03',
    title: 'Présentoir comptoir taupe',
    description: 'Présentoir démontable, détail kraft et gravure laser pour une collection durable en cosmétique.',
    client: 'Atelier Éclat',
    category: 'PLV',
    images: ['/image/realisations/plv-03.jpg', '/image/plv/plv-eco.png'],
    featuredImage: '/image/realisations/plv-03.jpg',
    year: 2023,
    tags: ['Comptoir', 'Durable', 'Éco'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2023-07-18T00:00:00Z',
  },
  {
    id: 'realisations-packaging-01',
    title: 'Coffrets luxe',
    description: 'Coffrets premium à fermeture aimantée et calage satiné mis au point pour une marque de parfum de niche.',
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
    title: 'Étuis pharma',
    description: 'Étuis sérigraphiés, vernis anti-rayure et pelliculage mat répondant aux exigences réglementaires.',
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
    description: 'Packaging éco-friendly avec encres végétales, fenêtre ondulée et logistique optimisée.',
    client: 'Bohème Studio',
    category: 'Packaging',
    images: ['/image/realisations/packaging-03.jpg', '/image/packaging/packaging-cosmetique-v2.png'],
    featuredImage: '/image/realisations/packaging-03.jpg',
    year: 2024,
    tags: ['Cosmétique', 'Eco', 'Innovation'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2024-05-19T00:00:00Z',
  },
  {
    id: 'realisations-print-01',
    title: 'Notice accordéon pharma',
    description: 'Notices pliées dos-carré avec vernis sélectif, pelliculage mat et conformité réglementaire BPF.',
    client: 'Maison Atelier',
    category: 'Print',
    images: ['/image/notice-accordion.jpeg', '/image/print-production.jpeg'],
    featuredImage: '/image/notice-accordion.jpeg',
    year: 2023,
    tags: ['Print', 'Notice', 'Pharma'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2023-09-28T00:00:00Z',
  },
  {
    id: 'realisations-digital-01',
    title: 'Configurateur 3D PLV',
    description: "Simulation 3D interactive de présentoirs avant fabrication — validation client accélérée, zéro surprise.",
    client: 'Collectif Pulse',
    category: 'Digital',
    images: ['/image/devis-3d-cyberpunk-v2.jpeg', '/image/devis-3d-cyberpunk.jpeg'],
    featuredImage: '/image/devis-3d-cyberpunk-v2.jpeg',
    year: 2025,
    tags: ['3D', 'Configurateur', 'PLV'],
    locale: 'fr',
    isPublished: true,
    createdAt: '2025-01-15T00:00:00Z',
  },
];

const baseSolutionCategories = [
  {
    slug: 'plv',
    title: 'PLV',
    icon: Lightbulb,
    description:
      "Présentoirs, totems, vitrines et solutions d'affichage pour mettre en valeur vos produits.",
    link: '/solutions#plv',
  },
  {
    slug: 'packaging',
    title: 'Packaging',
    icon: Package,
    description:
      'Packaging et conditionnements sur-mesure pour valoriser votre marque.',
    link: '/solutions#packaging',
  },
  {
    slug: 'print',
    title: 'Print',
    icon: Printer,
    description:
      "Solutions d'impression haute qualité pour tous vos supports de communication.",
    link: '/solutions#print',
  },
];

const faqItems = [
  {
    question: 'Quelle est votre expertise sectorielle ?',
    answer:
      'Nous accompagnons les marques de la cosmétique et de la pharmacie depuis plus de 15 ans avec des dispositifs PLV qui valorisent leurs produits sur le point de vente.',
  },
  {
    question: 'Proposez-vous des solutions sur-mesure ?',
    answer:
      'Chaque projet est co-construit avec vos équipes : design, matériaux, finitions et logistique sont adaptés à vos contraintes pour une expérience totalement personnalisée.',
  },
  {
    question: "Comment l'innovation 3D intervient-elle dans vos projets ?",
    answer:
      'Grâce à notre studio 3D et à notre simulateur interactif, vous visualisez votre PLV avant la fabrication afin de valider chaque détail en toute sérénité.',
  },
  {
    question: 'Êtes-vous engagés dans une démarche éco-responsable ?',
    answer:
      "Nous privilégions des matériaux recyclables, des circuits courts et des process optimisés pour réduire l'empreinte environnementale de vos opérations marketing.",
  },
];

type ThemePreset = {
  id: string;
  name: string;
  tagline: string;
  surface: string;
  gridTint: string;
  heroGlow: string;
  accent: string;
  accentSoft: string;
  servicePanel: string;
  carouselImages: string[];
  serviceTiles: Array<{ href: string; label: string; sub: string; img: string }>;
};

const themePresets: ThemePreset[] = [
  {
    id: 'blueprint',
    name: 'Blueprint Industriel',
    tagline: "Technique, propre, orienté bureau d'etudes",
    surface: 'bg-[radial-gradient(circle_at_20%_0%,#E8F1FF_0%,#FFFFFF_40%,#F6FAFF_100%)]',
    gridTint: 'from-[#0A2472]/10 via-transparent to-[#00AEEF]/10',
    heroGlow: 'from-[#0A2472]/20 to-[#00AEEF]/5',
    accent: '#0A2472',
    accentSoft: '#00AEEF',
    servicePanel: 'bg-[linear-gradient(135deg,#0A2472_0%,#001A58_45%,#0F2D8A_100%)]',
    carouselImages: [
      '/image/carousel-set/set-01-d4ximd.png',
      '/image/carousel-set/set-02-hemtwq.png',
      '/image/slide-kraft.jpg',
      '/image/carousel-set/set-06-qgfz32.png',
      '/image/packaging/notice-pharma.png',
    ],
    serviceTiles: [
      { href: '/solutions#plv', label: 'PLV', sub: 'Prototype & serie', img: '/image/plv/plv-multi.png' },
      { href: '/solutions#packaging', label: 'Packaging', sub: 'Cosmetique & Luxe', img: '/image/packaging/packaging-cosmetique.jpeg' },
      { href: '/solutions#packaging', label: 'Pack Pharma', sub: 'Conditionnement pharma', img: '/image/hero-buttons/btn-pack-pharma-a04252db.png' },
    ],
  },
  {
    id: 'atelier',
    name: 'Atelier Premium',
    tagline: 'Matiere, finitions, rendu haut de gamme',
    surface: 'bg-[radial-gradient(circle_at_15%_0%,#FFF4E8_0%,#FFFFFF_36%,#FFFDF8_100%)]',
    gridTint: 'from-[#8A4B08]/10 via-transparent to-[#A06B2B]/10',
    heroGlow: 'from-[#8A4B08]/15 to-[#DDAE6D]/5',
    accent: '#8A4B08',
    accentSoft: '#DDAE6D',
    servicePanel: 'bg-[linear-gradient(135deg,#553111_0%,#8A4B08_55%,#A06B2B_100%)]',
    carouselImages: [
      '/image/slide-kraft.jpg',
      '/image/packaging/packaging-luxe-coffret.png',
      '/image/packaging/packaging-cosmetique-v2.png',
      '/image/notice-accordion.jpeg',
      '/image/vitrine/vitrine-2.jpg',
    ],
    serviceTiles: [
      { href: '/solutions#plv', label: 'PLV', sub: 'Volume retail', img: '/image/plv/plv-1.jpeg' },
      { href: '/solutions#packaging', label: 'Packaging', sub: 'Coffrets premium', img: '/image/packaging/packaging-luxe-coffret.png' },
      { href: '/solutions#print', label: 'Print', sub: 'Finitions selectives', img: '/image/packaging/packaging-5.png' },
    ],
  },
  {
    id: 'lab',
    name: 'Lab Immersif',
    tagline: 'Vision 3D, design system, acceleration digitale',
    surface: 'bg-[radial-gradient(circle_at_20%_0%,#EAFBFF_0%,#F7FDFF_45%,#FFFFFF_100%)]',
    gridTint: 'from-[#003B5C]/10 via-transparent to-[#00B8D4]/10',
    heroGlow: 'from-[#003B5C]/20 to-[#00B8D4]/10',
    accent: '#003B5C',
    accentSoft: '#00B8D4',
    servicePanel: 'bg-[linear-gradient(135deg,#003B5C_0%,#005B7C_55%,#007FA3_100%)]',
    carouselImages: [
      '/image/devis-3d-cyberpunk-v2.jpeg',
      '/image/devis-3d-cyberpunk.jpeg',
      '/image/notice-cyber.jpeg',
      '/image/print-cyber.jpeg',
      '/image/vitrine/vitrine-4.jpg',
    ],
    serviceTiles: [
      { href: '/solutions#plv', label: 'PLV', sub: 'Configurable 3D', img: '/image/plv/plv-gc1.png' },
      { href: '/solutions#packaging', label: 'Packaging', sub: 'Pilotage technique', img: '/image/packaging/packaging-10.png' },
      { href: '/solutions#print', label: 'Print', sub: 'Previsualisation IA', img: '/image/devis-3d-cyberpunk-v2.jpeg' },
    ],
  },
];

// Scale et object-fit par défaut pour chaque slide (index correspond à l'ordre des carouselItems)
// Exporté pour que studio/page.tsx puisse initialiser le slider à la bonne valeur
export const CAROUSEL_DEFAULTS: { fit: string; scale: number; bg?: string }[] = [
  { fit: 'object-contain', scale: 0.85 },                    // #C1 set-01
  { fit: 'object-cover',   scale: 1.08 },                    // #C2 set-02
  { fit: 'object-cover',   scale: 1.0  },                    // #C3 slide-kraft
  { fit: 'object-cover',   scale: 1.05 },                    // #C4 set-06
  { fit: 'object-contain', scale: 1.00, bg: '#ffffff' },    // #C5 notice-pharma — fond blanc
];

// Helper for editable text props
function RefBadge({ id }: { id: string }) {
  return (
    <span className="pointer-events-none absolute -top-3 -left-1 z-[100] rounded bg-[#00AEEF] px-1 py-0.5 font-mono text-[8px] font-bold leading-none text-white shadow select-none">
      {id}
    </span>
  );
}

function editableProps(
  editorMode: boolean,
  onEdit: (key: string, value: string) => void,
  key: string,
) {
  if (!editorMode) return {};
  return {
    contentEditable: true,
    suppressContentEditableWarning: true,
    onBlur: (e: React.FocusEvent<HTMLElement>) => {
      onEdit(key, e.currentTarget.textContent || '');
    },
    className: 'outline-dashed outline-2 outline-transparent hover:outline-blue-400/50 focus:outline-blue-400 rounded cursor-text',
  };
}

type HomepageContentProps = {
  editorMode?: boolean;
};

export default function HomepageContent({ editorMode = false }: HomepageContentProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const { hero, serviceTiles, carouselImages, carouselScales } = useSiteContent();
  const editor = useEditor();

  const isEditing = editorMode && editor.editorMode;

  const presentationVideoUrl = process.env.NEXT_PUBLIC_PRESENTATION_VIDEO_URL;
  const presentationVideoPoster = process.env.NEXT_PUBLIC_PRESENTATION_VIDEO_POSTER;
  const presentationVideoType = process.env.NEXT_PUBLIC_PRESENTATION_VIDEO_TYPE ?? 'video/mp4';

  const { data: solutionsData } = useSolutions('fr');
  const { data: realisationsData, loading: realisationsLoading } = useRealisations('fr');

  const activeTheme = themePresets[0];

  const baseRealisations = Array.isArray(realisationsData) && realisationsData.length > 0
    ? realisationsData
    : localFallbackRealisations;

  const showcaseRealisations = baseRealisations
    .filter((item) => item?.isPublished)
    .sort((a, b) => {
      const aTime = a?.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b?.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    })
    .slice(0, 8);

  const themedFallbackCarouselItems = fallbackCarouselItems.map((item, index) => ({
    ...item,
    imageUrl: activeTheme.carouselImages[index] ?? item.imageUrl,
  }));

  const carouselItems = themedFallbackCarouselItems;
  const safeCarouselLength = carouselItems.length;

  const displayedSolutions = baseSolutionCategories.map((base) => {
    const match = Array.isArray(solutionsData)
      ? solutionsData.find((solution) => {
          const slug = solution?.slug?.toLowerCase();
          const title = solution?.title?.toLowerCase();
          return slug === base.slug || title === base.title.toLowerCase();
        })
      : undefined;

    return {
      id: match?.id ?? base.slug,
      title: match?.title ?? base.title,
      icon: match?.icon ?? base.icon,
      description: match?.description ?? base.description,
      link: base.link,
      order: match?.order ?? 0,
    };
  });

  useEffect(() => {
    if (safeCarouselLength === 0 || isEditing) return; // pas d'autoplay en mode studio
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % safeCarouselLength);
    }, 5000);
    return () => clearInterval(interval);
  }, [safeCarouselLength, isEditing]);

  const nextSlide = () => {
    if (safeCarouselLength === 0) return;
    setCurrentSlide((prev) => (prev + 1) % safeCarouselLength);
  };

  const prevSlide = () => {
    if (safeCarouselLength === 0) return;
    setCurrentSlide((prev) => (prev - 1 + safeCarouselLength) % safeCarouselLength);
  };

  // Shorthand for editable text
  const ep = (key: string) => editableProps(isEditing, editor.onTextEdit, key);

  return (
    <div className={`relative -mt-8 md:-mt-12 flex flex-col min-h-screen overflow-hidden ${activeTheme.surface}`}>
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-[1] h-28 md:h-36 bg-gradient-to-b from-white via-white/75 to-transparent" />
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeTheme.gridTint}`} />
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(10,36,114,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(10,36,114,0.06)_1px,transparent_1px)] [background-size:48px_48px] opacity-40" />
      <div className={`pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gradient-to-br blur-3xl ${activeTheme.heroGlow}`} />

      {/* Hero */}
      <section className="relative z-10 w-full overflow-hidden pt-4 pb-3 md:pt-5 md:pb-4">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
            {/* Image carousel */}
            <div className="relative w-full lg:w-[60%] px-3 sm:px-4 lg:px-5">
              <div className="relative mx-auto w-full max-w-[900px]">
                {carouselItems.map((item, index) => {
                  const activeSrc = carouselImages[index] ?? item?.imageUrl ?? '/image/placeholder.jpg';
                  const def = CAROUSEL_DEFAULTS[index] ?? { fit: 'object-cover', scale: 1 };
                  const finalScale = carouselScales[index] ?? def.scale;
                  return (
                  <div
                    key={item?.id ?? index}
                    className={`isolate transition-opacity duration-700 ${
                      index === currentSlide ? 'opacity-100 relative' : 'opacity-0 absolute inset-0'
                    }`}
                  >
                    <div
                      className={`relative w-full aspect-[1.54] overflow-hidden rounded-2xl border shadow-[0_24px_70px_-40px_rgba(0,11,88,0.55)] ${def.bg ? 'border-white/15 backdrop-blur-sm' : 'border-white/70 bg-white/70 backdrop-blur'}`}
                      style={def.bg ? { backgroundColor: def.bg } : undefined}
                      onContextMenu={(e) => {
                        if (isEditing) {
                          e.preventDefault();
                          editor.onImageRightClick(e, `carousel.${index}`, activeSrc);
                        }
                      }}
                    >
                      {isEditing && (
                        <>
                          <div className="pointer-events-none absolute inset-0 z-10 border-2 border-dashed border-blue-400/50 rounded-2xl" />
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              editor.onImageRightClick(e as unknown as React.MouseEvent, `carousel.${index}`, activeSrc);
                            }}
                            className="absolute bottom-3 right-3 z-20 flex items-center gap-1 rounded-md bg-black/70 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur hover:bg-black/90 transition"
                          >
                            📷 Changer
                          </button>
                        </>
                      )}
                      <Image
                        src={activeSrc}
                        alt={item?.title ?? 'Slide'}
                        width={1024}
                        height={1024}
                        priority={index === 0}
                        sizes="(max-width: 1024px) 100vw, 900px"
                        className={`w-full h-full rounded-2xl ${def.fit} object-center transition-transform duration-500`}
                        style={{ transform: `scale(${finalScale})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#000B58]/35 via-transparent to-transparent" />
                    </div>
                    {/* Caption + ref badge */}
                    <div className="relative mt-3 rounded-xl border border-[#000B58]/10 bg-white/80 p-2 text-center backdrop-blur">
                      {isEditing && <RefBadge id={`#C${index + 1}`} />}
                      {isEditing && (
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-[#000B58]/40 italic">clic droit → image</span>
                      )}
                      <span className="text-xs font-semibold" style={{ color: activeTheme.accent }}>{item?.title}</span>
                      <span className="text-xs ml-1 text-[#000B58]/50">{item?.subtitle}</span>
                    </div>
                  </div>
                  );
                })}

                <button
                  onClick={prevSlide}
                  className="absolute left-1 top-[45%] -translate-y-1/2 rounded-full border bg-white/85 p-1.5 transition-all hover:bg-white z-10"
                  style={{ borderColor: `${activeTheme.accent}33`, color: activeTheme.accent }}
                  aria-label="Slide precedent"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-1 top-[45%] -translate-y-1/2 rounded-full border bg-white/85 p-1.5 transition-all hover:bg-white z-10"
                  style={{ borderColor: `${activeTheme.accent}33`, color: activeTheme.accent }}
                  aria-label="Slide suivant"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 pt-2">
                {carouselItems.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Slide ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-8' : 'w-2'}`}
                    style={{
                      backgroundColor: index === currentSlide ? activeTheme.accent : `${activeTheme.accent}40`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Texte hero */}
            <div className="w-full lg:w-[40%] text-center py-2 lg:py-0">
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[0.25em] uppercase" style={{ color: activeTheme.accent, fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                MULTIPÔLES
              </span>
              <div className={isEditing ? 'relative mt-2' : ''}>
                {isEditing && <RefBadge id="#H1" />}
                <h1
                  className={`text-2xl sm:text-3xl md:text-4xl font-black leading-[1.1] tracking-tight mt-2 ${ep('hero.titleLine1').className || ''}`}
                  style={{ color: activeTheme.accent }}
                  {...(isEditing ? {
                    contentEditable: true,
                    suppressContentEditableWarning: true,
                    onBlur: (e: React.FocusEvent<HTMLHeadingElement>) => editor.onTextEdit('hero.titleLine1', e.currentTarget.textContent || ''),
                  } : {})}
                >
                  {hero.titleLine1}
                </h1>
              </div>
              <div className={isEditing ? 'relative mt-1' : ''}>
                {isEditing && <RefBadge id="#H2" />}
                <h2
                  className={`text-lg sm:text-xl md:text-2xl font-bold leading-tight mt-1 ${isEditing ? 'outline-dashed outline-2 outline-transparent hover:outline-blue-400/50 focus:outline-blue-400 rounded cursor-text' : ''}`}
                  style={{ color: `${activeTheme.accent}CC` }}
                  {...(isEditing ? {
                    contentEditable: true,
                    suppressContentEditableWarning: true,
                    onBlur: (e: React.FocusEvent<HTMLHeadingElement>) => editor.onTextEdit('hero.titleLine2', e.currentTarget.textContent || ''),
                  } : {})}
                >
                  {hero.titleLine2}
                </h2>
              </div>
              <div className={isEditing ? 'relative mt-4' : ''}>
                {isEditing && <RefBadge id="#H3" />}
                <p
                  className={`text-xl sm:text-2xl mt-4 leading-relaxed max-w-2xl mx-auto text-[#000B58]/65 font-medium ${isEditing ? 'outline-dashed outline-2 outline-transparent hover:outline-blue-400/50 focus:outline-blue-400 rounded cursor-text' : ''}`}
                  {...(isEditing ? {
                    contentEditable: true,
                    suppressContentEditableWarning: true,
                    onBlur: (e: React.FocusEvent<HTMLParagraphElement>) => editor.onTextEdit('hero.description', e.currentTarget.textContent || ''),
                  } : {})}
                >
                  {hero.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
                <span className="rounded-full border border-[#000B58]/15 bg-white/70 px-3 py-1 text-[#000B58]/80">Studio 3D intégré</span>
                <span className="rounded-full border border-[#000B58]/15 bg-white/70 px-3 py-1 text-[#000B58]/80">Prototypage & simulateur</span>
                <span className="rounded-full border border-[#000B58]/15 bg-white/70 px-3 py-1 text-[#000B58]/80">Production & logistique</span>
              </div>
              <div className="flex flex-wrap gap-3 justify-center mt-5">
                {isEditing ? (
                  <>
                    <span className="relative inline-flex">
                      <RefBadge id="#H4" />
                      <span
                        className="inline-flex rounded-lg px-6 py-2.5 font-semibold text-sm text-white cursor-text outline-dashed outline-2 outline-transparent hover:outline-blue-400/50 focus:outline-blue-400"
                        style={{ backgroundColor: activeTheme.accent }}
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => editor.onTextEdit('hero.primaryCta.label', e.currentTarget.textContent || '')}
                      >
                        {hero.primaryCta.label}
                      </span>
                    </span>
                    <span className="relative inline-flex">
                      <RefBadge id="#H5" />
                      <span
                        className="inline-flex rounded-lg px-6 py-2.5 font-semibold text-sm text-[#000B58] cursor-text outline-dashed outline-2 outline-transparent hover:outline-blue-400/50 focus:outline-blue-400"
                        style={{ backgroundColor: activeTheme.accentSoft }}
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) => editor.onTextEdit('hero.secondaryCta.label', e.currentTarget.textContent || '')}
                      >
                        {hero.secondaryCta.label}
                      </span>
                    </span>
                  </>
                ) : (
                  <>
                    <Link
                      href={hero.primaryCta.href}
                      className="inline-flex rounded-lg px-6 py-2.5 font-semibold text-sm text-white transition-colors"
                      style={{ backgroundColor: activeTheme.accent }}
                    >
                      {hero.primaryCta.label}
                    </Link>
                    <Link
                      href={hero.secondaryCta.href}
                      className="inline-flex rounded-lg px-6 py-2.5 font-semibold text-sm text-[#000B58] transition-colors"
                      style={{ backgroundColor: activeTheme.accentSoft }}
                    >
                      {hero.secondaryCta.label}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 boutons services */}
      <section className="relative z-10 py-3">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto">
            {serviceTiles.map((item, index) => {
              const tileContent = (
                <>
                  <div
                    className="relative aspect-[4/3] bg-[#F3F7FF] p-2 sm:p-3"
                    onContextMenu={(e) => {
                      if (isEditing) {
                        editor.onImageRightClick(e, `serviceTile.${index}`, item.img);
                      }
                    }}
                  >
                    <Image
                      src={item.img}
                      alt={item.label}
                      fill
                      sizes="(max-width: 768px) 33vw, 320px"
                      className="object-contain object-center"
                      style={{ transform: `scale(${item.imageScale ?? 1})` }}
                    />
                    {isEditing && (
                      <>
                        <div className="absolute inset-0 border-2 border-dashed border-blue-400/0 hover:border-blue-400/50 transition-colors rounded cursor-context-menu" />
                        <RefBadge id={`#S${index + 1}i`} />
                      </>
                    )}
                  </div>
                  <div className="border-t border-[#000B58]/10 px-3 py-2.5 sm:px-4 sm:py-3">
                    <div className="w-8 h-0.5 mb-2 transition-all duration-300 group-hover:w-12" style={{ backgroundColor: activeTheme.accentSoft }} />
                    {isEditing ? (
                      <div className="relative">
                        <RefBadge id={`#S${index + 1}`} />
                        <span
                          className="block text-base sm:text-lg font-black uppercase tracking-wider outline-dashed outline-2 outline-transparent hover:outline-blue-400/50 focus:outline-blue-400 rounded cursor-text"
                          style={{ color: activeTheme.accent }}
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) => editor.onTextEdit(`serviceTile.${index}.label`, e.currentTarget.textContent || '')}
                        >
                          {item.label}
                        </span>
                        <span
                          className="block text-[10px] sm:text-xs mt-0.5 text-[#000B58]/65 outline-dashed outline-2 outline-transparent hover:outline-blue-400/50 focus:outline-blue-400 rounded cursor-text"
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) => editor.onTextEdit(`serviceTile.${index}.sub`, e.currentTarget.textContent || '')}
                        >
                          {item.sub}
                        </span>
                      </div>
                    ) : (
                      <>
                        <span className="block text-base sm:text-lg font-black uppercase tracking-wider" style={{ color: activeTheme.accent }}>{item.label}</span>
                        <span className="block text-[10px] sm:text-xs mt-0.5 text-[#000B58]/65">{item.sub}</span>
                      </>
                    )}
                  </div>
                </>
              );

              if (isEditing) {
                return (
                  <div
                    key={item.label}
                    className="group overflow-hidden rounded-xl border border-white/80 bg-white/95 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  >
                    {tileContent}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group overflow-hidden rounded-xl border border-white/80 bg-white/95 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  {tileContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Realisations */}
      <section className="relative z-10 py-20">
        {isEditing && <RefBadge id="#REAL" />}
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.24em] text-[#000B58]/70">
                  Explorez nos réalisations
                </span>
                <div className="relative">
                  {isEditing && <RefBadge id="#REAL-TITRE" />}
                  <h2 className="text-3xl md:text-4xl font-bold text-[#000B58]">
                    Un aperçu de nos derniers projets
                  </h2>
                </div>
                <div className="relative">
                  {isEditing && <RefBadge id="#REAL-DESC" />}
                  <p className="mt-3 max-w-2xl text-base text-[#000B58]/70">
                    Découvrez comment nous sublimons les marques cosmétique et pharma avec des dispositifs PLV impactants. Faites défiler pour vous inspirer.
                  </p>
                </div>
              </div>
              <div className="relative self-start">
                {isEditing && <RefBadge id="#REAL-CTA1" />}
                <Link
                  href="/realisations"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#000B58] transition-colors hover:text-[#000B58]/70"
                >
                  Voir toutes nos réalisations
                  <span aria-hidden="true" className="text-base leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>

            <div className="h-px w-full bg-[#000B58]/10" />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {realisationsLoading ? (
                Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="rounded-[24px] border border-[#000B58]/10 bg-white p-4 shadow-sm">
                    <div className="h-40 rounded-2xl bg-[#000B58]/5 animate-pulse" />
                    <div className="mt-4 h-4 w-3/4 rounded-full bg-[#000B58]/10 animate-pulse" />
                    <div className="mt-3 h-4 w-1/2 rounded-full bg-[#000B58]/10 animate-pulse" />
                  </div>
                ))
              ) : showcaseRealisations.length === 0 ? (
                <div className="w-full rounded-2xl border border-dashed border-[#000B58]/20 bg-[#000B58]/5 p-8 text-center text-[#000B58]/60">
                  Aucune réalisation disponible pour le moment.
                </div>
              ) : (
                showcaseRealisations.map((realisation, index) => (
                  <div key={realisation.id ?? index} className="relative">
                    {isEditing && <RefBadge id={`#REAL-${index + 1}`} />}
                    <RealisationCard realisation={realisation} index={index} />
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-end text-sm text-[#000B58]/50">
              <div className="relative">
                {isEditing && <RefBadge id="#REAL-CTA2" />}
                <Link href="/contact" className="font-semibold text-[#000B58] hover:text-[#000B58]/70 transition-colors inline-flex items-center gap-2">
                  Discutons de votre projet
                  <span aria-hidden="true" className="text-base leading-none">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={`relative z-10 py-16 text-white ${activeTheme.servicePanel}`}>
        {isEditing && <RefBadge id="#SVC" />}
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="relative inline-block">
              {isEditing && <RefBadge id="#SVC-TITRE" />}
              <h2 className="text-3xl md:text-4xl font-bold mb-3 text-white">Nos services</h2>
            </div>
            <div className="relative">
              {isEditing && <RefBadge id="#SVC-DESC" />}
              <p className="text-lg max-w-3xl mx-auto text-white/75">
                Multi-Pôles vous accompagne dans tous vos projets de PLV, packaging et impression sur-mesure.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {displayedSolutions.map((solution, svcIdx) => {
              const Icon = solution.icon;
              return (
                <div key={solution.id} className="relative">
                  {isEditing && <RefBadge id={`#SVC-${svcIdx + 1}`} />}
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="group rounded-2xl bg-white/95 p-6 text-[#000B58] transition-all duration-300 hover:shadow-xl"
                  >
                    <div className="flex flex-col h-full">
                      <div className="mb-4">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: `${activeTheme.accentSoft}33` }}>
                          <Icon className="w-5 h-5 text-[#000B58]" />
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{solution.title}</h3>
                      <p className="text-[#000B58]/70 mb-4 flex-1 text-sm leading-relaxed">{solution.description}</p>
                      <div className="relative mt-auto">
                        {isEditing && <RefBadge id={`#SVC-${svcIdx + 1}-CTA`} />}
                        <Link
                          href={solution.link}
                          className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                          style={{ color: activeTheme.accent }}
                        >
                          En savoir plus
                          <span aria-hidden="true">&rarr;</span>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="relative z-10 py-20">
        {isEditing && <RefBadge id="#VIDEO" />}
        <div className="container mx-auto flex flex-col gap-12 px-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full max-w-xl">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#000B58]/15 bg-[#000B58]/5 px-4 py-1 text-sm font-semibold uppercase tracking-[0.18em] text-[#000B58]"
            >
              En vidéo
            </motion.span>
            <div className="relative">
              {isEditing && <RefBadge id="#VIDEO-TITRE" />}
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                viewport={{ once: true }}
                className="mt-6 text-4xl font-bold text-[#000B58]"
              >
                Découvrez Multi-Pôles en images
              </motion.h2>
            </div>
            <div className="relative">
              {isEditing && <RefBadge id="#VIDEO-DESC" />}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                viewport={{ once: true }}
                className="mt-4 text-lg leading-relaxed text-[#000B58]/70"
              >
                Plongez au cœur de notre expertise grâce à cette courte présentation.
              </motion.p>
            </div>
          </div>

          <div className="relative w-full max-w-4xl">
            {isEditing && <RefBadge id="#VIDEO-PLAYER" />}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border-2 border-[#000B58]/10 bg-[#000B58]/5 shadow-[0_30px_80px_-40px_rgba(0,11,88,0.35)]"
          >
            {presentationVideoUrl ? (
              <video
                controls
                preload="metadata"
                poster={presentationVideoPoster ?? undefined}
                className="aspect-video w-full bg-black object-cover"
              >
                <source src={presentationVideoUrl} type={presentationVideoType} />
              </video>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 bg-[#000B58]/10 p-8 text-center text-[#000B58]/70">
                <span className="text-xl font-semibold">Vidéo en cours d&apos;ajout</span>
                <p className="max-w-md text-sm">
                  Ajoutez l&apos;URL dans <code className="rounded bg-[#000B58]/10 px-2 py-1">NEXT_PUBLIC_PRESENTATION_VIDEO_URL</code>
                </p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/30" />
          </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 py-20">
        {isEditing && <RefBadge id="#FAQ" />}
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-lg border border-[#000B58]/15 bg-[#000B58]/5 px-4 py-1 text-sm font-semibold uppercase tracking-[0.18em] text-[#000B58]">
              FAQ
            </span>
            <div className="relative inline-block">
              {isEditing && <RefBadge id="#FAQ-TITRE" />}
              <h2 className="mt-6 text-4xl font-bold text-[#000B58]">Pourquoi choisir Multi-Pôles&nbsp;?</h2>
            </div>
            <p className="mt-3 text-lg text-[#000B58]/70">
              Les réponses aux questions les plus fréquentes.
            </p>
          </motion.div>

          <div className="mx-auto mt-12 max-w-4xl space-y-4">
            {faqItems.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={item.question} className="relative">
                  {isEditing && <RefBadge id={`#FAQ-${index + 1}`} />}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="rounded-2xl border border-[#000B58]/10 bg-white shadow-[0_18px_45px_-30px_rgba(0,11,88,0.45)]"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#000B58]/5"
                    >
                      <span className="text-lg font-semibold text-[#000B58]">{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#000B58] transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                      />
                    </button>
                    <div className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <div className="px-6 pb-6 text-base leading-relaxed text-[#000B58]/80">{item.answer}</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-20 text-white" style={{ backgroundColor: activeTheme.accent }}>
        {isEditing && <RefBadge id="#CTA" />}
        <div className="container mx-auto px-4 text-center">
          <div className="relative inline-block">
            {isEditing && <RefBadge id="#CTA-TITRE" />}
            <h2 className="text-4xl font-bold mb-6 text-white">
              Prêt à concrétiser votre projet ?
            </h2>
          </div>
          <div className="relative">
            {isEditing && <RefBadge id="#CTA-DESC" />}
            <p className="text-xl mb-8 max-w-2xl mx-auto text-white">
              Contactez-nous dès aujourd&apos;hui pour discuter de votre projet et obtenir un devis personnalisé.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="relative">
              {isEditing && <RefBadge id="#CTA-BTN1" />}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/devis"
                  className="bg-white text-[#000B58] px-8 py-3 rounded-md font-semibold border border-white hover:bg-white/80 transition-colors"
                >
                  Demander un devis
                </Link>
              </motion.div>
            </div>
            <div className="relative">
              {isEditing && <RefBadge id="#CTA-BTN2" />}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/contact"
                  className="bg-transparent text-white px-8 py-3 rounded-md font-semibold border border-white hover:bg-white/10 transition-colors"
                >
                  Nous contacter
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
