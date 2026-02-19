'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, FocusEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { usePathname, useSearchParams } from 'next/navigation';

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { Button } from '@/components/ui/button';

type NavLinkItem = { label: string; href: string };

type HeaderEditorConfig = {
  logoScale: number;
  logoWidthDesktop: number;
  logoWidthMobile: number;
  menuFontSize: number;
  ctaFontSize: number;
  ctaOutlineLabel: string;
  ctaPrimaryLabel: string;
  navLinks: NavLinkItem[];
  customLogoSrc: string;
  // Style visuel
  bgPreset: string;
  customBgColor: string;
  textColor: string;
};

const STORAGE_KEY = 'mp.header.simple-editor.v1';

// Presets : { background (CSS), blur, borderColor, textColor hint }
export const HEADER_BG_PRESETS: Record<string, { label: string; bg: string; blur?: boolean; border?: string; text?: string }> = {
  dark:          { label: '⬛ Noir',          bg: '#05070D', text: 'white' },
  light:         { label: '⬜ Blanc',          bg: 'linear-gradient(135deg,#ffffff 0%,#ebf4ff 100%)', border: 'rgba(10,36,114,0.12)', text: '#000B58' },
  navy:          { label: '🟦 Marine',         bg: '#000B58', text: 'white' },
  'navy-grad':   { label: '🌊 Marine dégradé', bg: 'linear-gradient(135deg,#000B58 0%,#0A2472 100%)', text: 'white' },
  'cyan-night':  { label: '✨ Cyan nuit',      bg: 'linear-gradient(135deg,#0B1023 0%,#003D5E 100%)', border: 'rgba(0,174,239,0.25)', text: 'white' },
  'purple-dark': { label: '💜 Violet sombre',  bg: 'linear-gradient(135deg,#1a0030 0%,#3b0764 100%)', text: 'white' },
  'glass-light': { label: '🔲 Verre clair',    bg: 'rgba(255,255,255,0.65)', blur: true, border: 'rgba(255,255,255,0.4)', text: '#000B58' },
  'glass-dark':  { label: '🔳 Verre sombre',   bg: 'rgba(5,7,13,0.55)', blur: true, border: 'rgba(255,255,255,0.08)', text: 'white' },
  custom:        { label: '🎨 Couleur perso',  bg: '', text: 'white' },
};

const DEFAULT_EDITOR_CONFIG: HeaderEditorConfig = {
  logoScale: 1,
  logoWidthDesktop: 300,
  logoWidthMobile: 225,
  menuFontSize: 15,
  ctaFontSize: 15,
  ctaOutlineLabel: 'Simulateur',
  ctaPrimaryLabel: 'Devis en ligne',
  navLinks: [
    { label: 'Solutions', href: '/solutions' },
    { label: 'Réalisations', href: '/realisations' },
    { label: 'Contact', href: '/contact' },
  ],
  customLogoSrc: '',
  bgPreset: 'dark',
  customBgColor: '#05070D',
  textColor: 'white',
};

function HeaderBadge({ id }: { id: string }) {
  return (
    <span style={{
      position: 'absolute', top: '-14px', left: '0', zIndex: 200,
      background: '#00AEEF', color: 'white', fontSize: '7px',
      fontFamily: 'monospace', fontWeight: 'bold', padding: '1px 4px',
      borderRadius: '3px', pointerEvents: 'none', lineHeight: 1.4, whiteSpace: 'nowrap',
    }}>
      {id}
    </span>
  );
}

const Header = () => {
  const pathname = usePathname();
  const isStudioMode = pathname?.startsWith('/studio') ?? false;
  const searchParams = useSearchParams();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorConfig, setEditorConfig] = useState<HeaderEditorConfig>(DEFAULT_EDITOR_CONFIG);
  const lastScrollY = useRef(0);
  const scrollRevealTimeout = useRef<NodeJS.Timeout | null>(null);
  const logoInputRef = useRef<HTMLInputElement | null>(null);

  const logoVariant = searchParams.get('logo') === '3' ? '3' : '1';
  const isLightLogo = logoVariant === '3';

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<HeaderEditorConfig>;
        setEditorConfig({
          ...DEFAULT_EDITOR_CONFIG,
          ...parsed,
          navLinks: parsed.navLinks?.length ? parsed.navLinks.slice(0, 5) : DEFAULT_EDITOR_CONFIG.navLinks,
        });
      }
    } catch {
      setEditorConfig(DEFAULT_EDITOR_CONFIG);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(editorConfig));
    } catch {
      // ignore
    }
  }, [editorConfig]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 10);
      const isNearTop = currentY < 80;
      const isScrollingDown = currentY > lastScrollY.current + 2;

      if (scrollRevealTimeout.current) {
        clearTimeout(scrollRevealTimeout.current);
      }

      if (isMobileMenuOpen || editorOpen) {
        setIsHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      if (isScrollingDown && !isNearTop) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }

      scrollRevealTimeout.current = setTimeout(() => {
        if (!isMobileMenuOpen && !editorOpen) {
          setIsHidden(false);
        }
      }, 240);

      lastScrollY.current = currentY;
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener('scroll', handleScroll, { passive: true } as EventListenerOptions);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollRevealTimeout.current) {
        clearTimeout(scrollRevealTimeout.current);
      }
    };
  }, [isMobileMenuOpen, editorOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      setIsHidden(false);
    }
  };

  const updateConfig = <K extends keyof HeaderEditorConfig>(key: K, value: HeaderEditorConfig[K]) => {
    setEditorConfig((prev) => ({ ...prev, [key]: value }));
  };

  const updateNavLabel = (index: number, value: string) => {
    setEditorConfig((prev) => ({
      ...prev,
      navLinks: prev.navLinks.map((item, i) => (i === index ? { ...item, label: value } : item)),
    }));
  };

  const logoSrc = useMemo(() => {
    if (editorConfig.customLogoSrc) return editorConfig.customLogoSrc;
    return isLightLogo ? '/image/logo-option-3.jpg' : '/image/logo-option-1.jpg';
  }, [editorConfig.customLogoSrc, isLightLogo]);

  // Compute header background style from preset
  const headerBgStyle = useMemo((): React.CSSProperties => {
    const preset = HEADER_BG_PRESETS[editorConfig.bgPreset] ?? HEADER_BG_PRESETS.dark;
    const bg = editorConfig.bgPreset === 'custom' ? editorConfig.customBgColor : preset.bg;
    const isBgGradient = bg.startsWith('linear-gradient') || bg.startsWith('radial-gradient');
    return {
      background: isBgGradient ? bg : undefined,
      backgroundColor: isBgGradient ? undefined : bg,
      backdropFilter: preset.blur ? 'blur(16px) saturate(180%)' : undefined,
      WebkitBackdropFilter: preset.blur ? 'blur(16px) saturate(180%)' : undefined,
      borderColor: preset.border ?? 'transparent',
    };
  }, [editorConfig.bgPreset, editorConfig.customBgColor]);

  // true = dark background → light text; false = light background → dark text
  const isDarkBg = useMemo(() => {
    const preset = HEADER_BG_PRESETS[editorConfig.bgPreset] ?? HEADER_BG_PRESETS.dark;
    return (preset.text ?? 'white') === 'white';
  }, [editorConfig.bgPreset]);

  const handleLogoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateConfig('customLogoSrc', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const editableTextProps = (onSave: (value: string) => void) => ({
    contentEditable: editorOpen,
    suppressContentEditableWarning: true,
    onBlur: (e: FocusEvent<HTMLElement>) => onSave(e.currentTarget.textContent || ''),
  });

  return (
    <>
      <button
        type="button"
        onClick={() => setEditorOpen((prev) => !prev)}
        className="fixed bottom-14 left-4 z-[1001] h-11 w-11 rounded-full bg-[#000B58] text-white shadow-lg shadow-black/30 transition hover:scale-105"
        aria-label="Activer l'éditeur"
      >
        N
      </button>

      {editorOpen && (
        <aside className="fixed bottom-28 left-4 z-[1001] w-[340px] max-h-[70vh] overflow-auto rounded-xl border border-[#0A2472]/20 bg-white p-4 shadow-2xl">
          <p className="text-sm font-semibold text-[#000B58]">Editeur header simple</p>
          <p className="mt-1 text-xs text-slate-500">Clic droit sur le logo pour le remplacer</p>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <label className="flex flex-col gap-1">
              Taille menu
              <input type="number" value={editorConfig.menuFontSize} onChange={(e) => updateConfig('menuFontSize', Number(e.target.value) || 15)} className="rounded border px-2 py-1" />
            </label>
            <label className="flex flex-col gap-1">
              Taille boutons
              <input type="number" value={editorConfig.ctaFontSize} onChange={(e) => updateConfig('ctaFontSize', Number(e.target.value) || 15)} className="rounded border px-2 py-1" />
            </label>
            <label className="flex flex-col gap-1">
              Largeur logo desktop
              <input type="number" value={editorConfig.logoWidthDesktop} onChange={(e) => updateConfig('logoWidthDesktop', Number(e.target.value) || 300)} className="rounded border px-2 py-1" />
            </label>
            <label className="flex flex-col gap-1">
              Largeur logo mobile
              <input type="number" value={editorConfig.logoWidthMobile} onChange={(e) => updateConfig('logoWidthMobile', Number(e.target.value) || 225)} className="rounded border px-2 py-1" />
            </label>
            <label className="col-span-2 flex flex-col gap-1">
              Zoom logo
              <input type="range" min="0.8" max="1.3" step="0.01" value={editorConfig.logoScale} onChange={(e) => updateConfig('logoScale', Number(e.target.value))} />
            </label>
            <label className="flex flex-col gap-1">
              Bouton 1
              <input value={editorConfig.ctaOutlineLabel} onChange={(e) => updateConfig('ctaOutlineLabel', e.target.value)} className="rounded border px-2 py-1" />
            </label>
            <label className="flex flex-col gap-1">
              Bouton 2
              <input value={editorConfig.ctaPrimaryLabel} onChange={(e) => updateConfig('ctaPrimaryLabel', e.target.value)} className="rounded border px-2 py-1" />
            </label>
          </div>

          {/* ── Style du fond ── */}
          <div className="mt-3">
            <p className="mb-1.5 text-xs font-semibold text-[#000B58]">Style du fond</p>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(HEADER_BG_PRESETS).map(([key, preset]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => updateConfig('bgPreset', key)}
                  className={`rounded px-2 py-1 text-[11px] font-medium transition-all border ${
                    editorConfig.bgPreset === key
                      ? 'border-[#000B58] bg-[#000B58] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            {editorConfig.bgPreset === 'custom' && (
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="color"
                  value={editorConfig.customBgColor}
                  onChange={(e) => updateConfig('customBgColor', e.target.value)}
                  className="h-8 w-10 cursor-pointer rounded border"
                />
                <input
                  type="text"
                  value={editorConfig.customBgColor}
                  onChange={(e) => updateConfig('customBgColor', e.target.value)}
                  className="flex-1 rounded border px-2 py-1 text-xs font-mono"
                  placeholder="#05070D"
                />
              </div>
            )}
          </div>

          <div className="mt-3 space-y-2">
            <p className="text-xs font-semibold text-[#000B58]">Liens du menu</p>
            {editorConfig.navLinks.map((item, index) => (
              <div key={`${item.href}-${index}`} className="grid grid-cols-[1fr_1fr] gap-1">
                <input
                  value={item.label}
                  onChange={(e) => updateNavLabel(index, e.target.value)}
                  className="rounded border px-2 py-1 text-xs"
                />
                <input
                  value={item.href}
                  onChange={(e) => {
                    const href = e.target.value;
                    setEditorConfig((prev) => ({
                      ...prev,
                      navLinks: prev.navLinks.map((l, i) => (i === index ? { ...l, href } : l)),
                    }));
                  }}
                  className="rounded border px-2 py-1 text-xs"
                />
              </div>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => updateConfig('customLogoSrc', '')} className="rounded bg-slate-100 px-2 py-1 text-xs">
              Logo defaut
            </button>
            <button type="button" onClick={() => setEditorConfig(DEFAULT_EDITOR_CONFIG)} className="rounded bg-rose-100 px-2 py-1 text-xs text-rose-700">
              Reset
            </button>
          </div>
        </aside>
      )}

      <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />

      <header
        className={`fixed w-full z-50 top-1 md:top-2 left-0 px-4 md:px-8 transform transition-transform duration-500 ease-out ${
          isHidden ? '-translate-y-full pointer-events-none' : 'translate-y-0'
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
          className={`relative mx-auto mt-1 md:mt-1.5 h-[3.5rem] md:h-[4rem] w-full max-w-[1400px] rounded-2xl border px-4 md:px-6 transition-all duration-300 ${
            isStudioMode ? 'outline outline-2 outline-dashed outline-[#00AEEF]/40 outline-offset-2' : 'overflow-hidden'
          } ${
            isScrolled ? 'py-0 shadow-md shadow-[#0A2472]/20 backdrop-blur-md' : 'py-0 shadow-sm shadow-black/30'
          }`}
          style={headerBgStyle}
        >
          {isStudioMode && (
            <span style={{
              position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', zIndex: 200,
              background: '#00AEEF', color: 'white', fontSize: '7px',
              fontFamily: 'monospace', fontWeight: 'bold', padding: '1px 8px',
              borderRadius: '3px', pointerEvents: 'none', lineHeight: 1.4, whiteSpace: 'nowrap',
            }}>
              #HEADER — barre de navigation complète
            </span>
          )}

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  delayChildren: 0.15,
                  staggerChildren: 0.07,
                },
              },
            }}
            className="relative z-10 flex h-full w-full items-center gap-3 md:gap-4"
          >
            <motion.div variants={{ hidden: { y: -12, opacity: 0 }, visible: { y: 0, opacity: 1 } }} className="relative flex items-center md:flex-none" style={{ width: `${editorConfig.logoWidthDesktop}px`, maxWidth: '240px' }}>
              {isStudioMode && <HeaderBadge id="#NAV-LOGO" />}
              <Link
                href="/"
                className={`relative z-10 flex h-[3.5rem] md:h-[4rem] items-center justify-start overflow-hidden ${
                  isLightLogo
                    ? 'rounded-xl bg-[linear-gradient(135deg,rgba(255,255,255,0.92)_0%,rgba(235,244,255,0.86)_100%)] border border-[#0A2472]/10'
                    : 'rounded-none'
                }`}
                style={{ width: `${editorConfig.logoWidthMobile}px`, maxWidth: '220px' }}
                onContextMenu={(e) => {
                  if (!editorOpen) return;
                  e.preventDefault();
                  logoInputRef.current?.click();
                }}
              >
                <Image
                  src={logoSrc}
                  alt="Multi-Pôles"
                  width={1600}
                  height={830}
                  className="h-full w-full object-contain"
                  style={{ transform: `scale(${editorConfig.logoScale})`, transformOrigin: 'left center' }}
                  priority
                />
              </Link>
            </motion.div>

            {/* ── Téléphone bureau ── */}
            <motion.a
              href="tel:+33143911771"
              variants={{ hidden: { y: -12, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
              className="hidden md:flex items-center gap-1.5 shrink-0 rounded-full px-2.5 py-1 transition-all hover:opacity-100"
              style={{
                color: isDarkBg ? 'rgba(255,255,255,0.82)' : '#000B58',
                opacity: 0.78,
                border: `1px solid ${isDarkBg ? 'rgba(255,255,255,0.22)' : 'rgba(0,11,88,0.22)'}`,
                textDecoration: 'none',
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
              </svg>
              <span style={{ fontSize: '16px', fontWeight: 800, letterSpacing: '0.04em', whiteSpace: 'nowrap', color: isDarkBg ? 'rgba(255,255,255,0.95)' : undefined, textShadow: isDarkBg ? '0 0 12px rgba(255,255,255,0.3)' : 'none' }}>01 43 91 17 71</span>
            </motion.a>

            <motion.div
              variants={{ hidden: { y: -12, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
              className="hidden md:flex flex-1 justify-center pointer-events-auto"
            >
              <NavigationMenuDemo
                navLinks={editorConfig.navLinks}
                menuFontSize={editorConfig.menuFontSize}
                isDark={isDarkBg}
                editorOpen={editorOpen}
                onLabelChange={updateNavLabel}
                showRefs={isStudioMode}
              />
            </motion.div>

            <motion.div
              variants={{ hidden: { y: -12, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
              className="hidden md:flex md:w-[300px] md:flex-none items-center justify-end gap-2.5"
            >
              <div className="relative">
                {isStudioMode && <HeaderBadge id="#NAV-CTA1" />}
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button asChild={!editorOpen} variant="outline" className={!isDarkBg ? 'h-9 border-[#0A2472] text-[#0A2472] hover:bg-[#0A2472]/10' : 'h-9 border-cyan-300/50 text-cyan-100 hover:bg-cyan-300/10'} style={{ fontSize: `${editorConfig.ctaFontSize}px` }}>
                    {editorOpen ? (
                      <span {...editableTextProps((v) => updateConfig('ctaOutlineLabel', v))}>{editorConfig.ctaOutlineLabel}</span>
                    ) : (
                      <Link href="/simulateur">{editorConfig.ctaOutlineLabel}</Link>
                    )}
                  </Button>
                </motion.div>
              </div>
              <div className="relative">
                {isStudioMode && <HeaderBadge id="#NAV-CTA2" />}
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button asChild={!editorOpen} className={!isDarkBg ? 'h-9 bg-[#00AEEF] text-white hover:bg-[#00AEEF]/85 border-0' : 'h-9 bg-[#00AEEF] text-white hover:bg-[#00AEEF]/90 border-0 shadow-[0_8px_20px_-12px_rgba(0,174,239,0.9)]'} style={{ fontSize: `${editorConfig.ctaFontSize}px` }}>
                    {editorOpen ? (
                      <span {...editableTextProps((v) => updateConfig('ctaPrimaryLabel', v))}>{editorConfig.ctaPrimaryLabel}</span>
                    ) : (
                      <Link href="/devis">{editorConfig.ctaPrimaryLabel}</Link>
                    )}
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* ── Badge +30 ANS — droite symétrique au logo gauche ── */}
            <motion.div
              variants={{ hidden: { y: -12, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
              className="hidden md:relative md:flex shrink-0"
              style={{ width: '3rem', height: '3rem' }}
            >
              <Image
                src="/image/30ans-logo-bw.jpg"
                alt="+30 ANS DEPUIS 1995"
                fill
                className="object-contain"
                sizes="48px"
              />
            </motion.div>

            <motion.button
              variants={{ hidden: { y: -12, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
              className={`md:hidden focus:outline-none ml-auto ${!isDarkBg ? 'text-[#0A2472]' : 'text-cyan-100'}`}
              onClick={toggleMobileMenu}
              aria-label="Ouvrir le menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </motion.button>
          </motion.div>
        </motion.div>

        <div className="relative">
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white/95 backdrop-blur shadow-lg absolute top-full left-0 right-0 py-4 border border-[#0A2472]/10 rounded-b-xl"
            >
              <div className="container mx-auto px-4 flex flex-col space-y-4">
                {editorConfig.navLinks.map((item) => (
                  <Link key={`mobile-${item.href}`} href={item.href} className="text-[#000B58] hover:text-[#000B58]/80 transition-colors font-medium">
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/simulateur"
                  className="border border-[#000B58] text-[#000B58] font-semibold px-5 py-2 rounded-md hover:bg-[#000B58]/10 transition-colors text-center"
                >
                  {editorConfig.ctaOutlineLabel}
                </Link>
                <Link
                  href="/devis"
                  className="bg-[#00AEEF] text-white font-semibold px-5 py-2 rounded-md hover:bg-[#00AEEF]/80 transition-colors text-center"
                >
                  {editorConfig.ctaPrimaryLabel}
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;

function NavigationMenuDemo({
  isDark = false,
  navLinks,
  menuFontSize,
  editorOpen,
  onLabelChange,
  showRefs = false,
}: {
  isDark?: boolean;
  navLinks: NavLinkItem[];
  menuFontSize: number;
  editorOpen: boolean;
  onLabelChange: (index: number, value: string) => void;
  showRefs?: boolean;
}) {
  return (
    <NavigationMenu>
      <NavigationMenuList className="flex-nowrap gap-1 whitespace-nowrap">
        {navLinks.map((item, index) => (
          <NavigationMenuItem key={`${item.href}-${index}`}>
            <span className="relative inline-flex">
              {showRefs && (
                <span style={{
                  position: 'absolute', top: '-14px', left: '0', zIndex: 200,
                  background: '#00AEEF', color: 'white', fontSize: '7px',
                  fontFamily: 'monospace', fontWeight: 'bold', padding: '1px 4px',
                  borderRadius: '3px', pointerEvents: 'none', lineHeight: 1.4, whiteSpace: 'nowrap',
                }}>
                  #NAV-{index + 1}
                </span>
              )}
              {editorOpen ? (
                <span
                  className={`${navigationMenuTriggerStyle()} h-9 px-3 text-[15px] ${isDark ? 'text-cyan-50' : ''}`}
                  style={{ fontSize: `${menuFontSize}px` }}
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => onLabelChange(index, e.currentTarget.textContent || '')}
                >
                  {item.label}
                </span>
              ) : (
                <NavigationMenuLink asChild className={`${navigationMenuTriggerStyle()} h-9 px-3 text-[15px] ${isDark ? 'text-cyan-50 hover:text-white hover:bg-white/10 focus:bg-white/10 focus:text-white' : ''}`} style={{ fontSize: `${menuFontSize}px` }}>
                  <Link href={item.href}>{item.label}</Link>
                </NavigationMenuLink>
              )}
            </span>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
