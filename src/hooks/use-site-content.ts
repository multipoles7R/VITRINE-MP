import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  fallbackRealisations,
  homeHeroContent,
  homeHeaderStyle,
  homeServiceTiles,
  solutionsPageContent,
  solutionsPageItems,
} from '@/content/site-content';

const STORAGE_KEY = 'codex_site_mp_overrides';

type MergeableList<T> = Array<Partial<T>>;

const readStored = (): SiteContentOverrides => {
  if (typeof window === 'undefined') {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
};

export type SiteContentOverrides = {
  hero?: Partial<typeof homeHeroContent>;
  serviceTiles?: MergeableList<(typeof homeServiceTiles)[number]>;
  solutionsContent?: Partial<typeof solutionsPageContent>;
  solutionsItems?: MergeableList<(typeof solutionsPageItems)[number]>;
  headerStyle?: Partial<typeof homeHeaderStyle>;
  carouselImages?: string[]; // per-slide image URL overrides
  carouselScales?: number[];  // per-slide scale overrides
};

type TileWithScale = {
  imageScale?: number;
};

// ─── Event bus: all instances of useSiteContentStorage sync via a custom event ─
const SYNC_EVENT = 'site-content-sync';

function broadcastOverrides(overrides: SiteContentOverrides) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
  window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: overrides }));
}

export function useSiteContentStorage() {
  const [overrides, setOverrides] = useState<SiteContentOverrides>({});

  // Hydrate from localStorage once
  useEffect(() => {
    setOverrides(readStored());
  }, []);

  // Listen for changes from ANY instance (including self via broadcastOverrides)
  useEffect(() => {
    const handler = (e: Event) => {
      setOverrides((e as CustomEvent<SiteContentOverrides>).detail);
    };
    window.addEventListener(SYNC_EVENT, handler);
    return () => window.removeEventListener(SYNC_EVENT, handler);
  }, []);

  const updateOverrides = useCallback((updater: (prev: SiteContentOverrides) => SiteContentOverrides) => {
    setOverrides((prev) => {
      const next = updater(prev);
      broadcastOverrides(next);
      return next;
    });
  }, []);

  const resetOverrides = useCallback(() => {
    broadcastOverrides({});
    setOverrides({});
  }, []);

  return { overrides, updateOverrides, resetOverrides };
}


const mergeList = <T extends object>(
  base: ReadonlyArray<T>,
  overrides?: MergeableList<T>,
): T[] => {
  return base.map((item, index) => ({
    ...item,
    ...(overrides?.[index] ?? {}),
  }));
};

export function useSiteContent() {
  const { overrides, updateOverrides, resetOverrides } = useSiteContentStorage();

  const hero = useMemo(
    () => ({ ...homeHeroContent, ...(overrides.hero ?? {}) }),
    [overrides.hero],
  );
  const serviceTiles = useMemo(
    () => mergeList(homeServiceTiles, overrides.serviceTiles),
    [overrides.serviceTiles],
  );
  const solutionsContent = useMemo(
    () => ({ ...solutionsPageContent, ...(overrides.solutionsContent ?? {}) }),
    [overrides.solutionsContent],
  );
  const solutionsItems = useMemo(
    () => mergeList(solutionsPageItems, overrides.solutionsItems),
    [overrides.solutionsItems],
  );
  const headerStyle = useMemo(
    () => ({ ...homeHeaderStyle, ...(overrides.headerStyle ?? {}) }),
    [overrides.headerStyle],
  );

  const setHero = useCallback(
    (partial: Partial<typeof homeHeroContent>) =>
      updateOverrides((prev) => ({ ...prev, hero: { ...prev.hero, ...partial } })),
    [updateOverrides],
  );

  const setServiceTile = useCallback(
    (index: number, partial: Partial<(typeof homeServiceTiles)[number]>) =>
      updateOverrides((prev) => {
        const next = [...(prev.serviceTiles ?? [])];
        next[index] = { ...next[index], ...partial };
        return { ...prev, serviceTiles: next };
      }),
    [updateOverrides],
  );

  const setServiceTileScale = useCallback(
    (index: number, scale: number) =>
      updateOverrides((prev) => {
        const next = [...(prev.serviceTiles ?? [])];
        next[index] = { ...next[index], imageScale: scale };
        return { ...prev, serviceTiles: next };
      }),
    [updateOverrides],
  );

  const setSolutionsContent = useCallback(
    (partial: Partial<typeof solutionsPageContent>) =>
      updateOverrides((prev) => ({
        ...prev,
        solutionsContent: { ...prev.solutionsContent, ...partial },
      })),
    [updateOverrides],
  );

  const setSolutionItem = useCallback(
    (index: number, partial: Partial<(typeof solutionsPageItems)[number]>) =>
      updateOverrides((prev) => {
        const next = [...(prev.solutionsItems ?? [])];
        next[index] = { ...next[index], ...partial };
        return { ...prev, solutionsItems: next };
      }),
    [updateOverrides],
  );

  const setHeaderStyle = useCallback(
    (partial: Partial<typeof homeHeaderStyle>) =>
      updateOverrides((prev) => ({ ...prev, headerStyle: { ...prev.headerStyle, ...partial } })),
    [updateOverrides],
  );

  const carouselImages = useMemo(
    () => overrides.carouselImages ?? [],
    [overrides.carouselImages],
  );

  const setCarouselImage = useCallback(
    (index: number, url: string) =>
      updateOverrides((prev) => {
        const next = [...(prev.carouselImages ?? [])];
        next[index] = url;
        return { ...prev, carouselImages: next };
      }),
    [updateOverrides],
  );

  const carouselScales = useMemo(
    () => overrides.carouselScales ?? [],
    [overrides.carouselScales],
  );

  const setCarouselScale = useCallback(
    (index: number, scale: number) =>
      updateOverrides((prev) => {
        const next = [...(prev.carouselScales ?? [])];
        next[index] = scale;
        return { ...prev, carouselScales: next };
      }),
    [updateOverrides],
  );

  const setSolutionItemScale = useCallback(
    (index: number, scale: number) =>
      updateOverrides((prev) => {
        const next = [...(prev.solutionsItems ?? [])];
        next[index] = { ...next[index], imageScale: scale };
        return { ...prev, solutionsItems: next };
      }),
    [updateOverrides],
  );

  return {
    hero,
    serviceTiles,
    solutionsContent,
    solutionsItems,
    headerStyle,
    carouselImages,
    carouselScales,
    overrides,
    updateOverrides,
    setHero,
    setServiceTile,
    setSolutionsContent,
    setSolutionItem,
    setHeaderStyle,
    resetOverrides,
    setServiceTileScale,
    setSolutionItemScale,
    setCarouselImage,
    setCarouselScale,
    fallbackRealisations,
  };
}
