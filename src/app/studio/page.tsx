'use client';

import { Suspense, useState, useRef, useCallback } from 'react';
import HomepageContent, { CAROUSEL_DEFAULTS } from '@/components/HomepageContent';
import ContextMenu from '@/components/editor/ContextMenu';
import { EditorProvider } from '@/components/editor/EditorContext';
import ZoneDrawer from '@/components/editor/ZoneDrawer';
import { useSiteContent } from '@/hooks/use-site-content';

type ContextMenuState = {
  x: number;
  y: number;
  visible: boolean;
  targetType: 'image' | 'text' | null;
  imageKey: string;
  currentSrc: string;
  currentScale: number;
};

const defaultCtxMenu: ContextMenuState = {
  x: 0, y: 0, visible: false, targetType: null, imageKey: '', currentSrc: '', currentScale: 1,
};

export default function StudioPage() {
  return <Suspense><StudioPageInner /></Suspense>;
}

function StudioPageInner() {
  const siteContent = useSiteContent();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [ctxMenu, setCtxMenu] = useState<ContextMenuState>(defaultCtxMenu);
  const [drawMode, setDrawMode] = useState(false);

  const handleTextEdit = useCallback(
    (key: string, value: string) => {
      const parts = key.split('.');
      if (parts[0] === 'hero') {
        if (parts.length === 3) {
          const ctaKey = parts[1] as 'primaryCta' | 'secondaryCta';
          const existing = (siteContent.hero as Record<string, unknown>)[ctaKey] as Record<string, unknown>;
          siteContent.setHero({ [ctaKey]: { ...existing, [parts[2]]: value } });
        } else {
          siteContent.setHero({ [parts[1]]: value });
        }
      } else if (parts[0] === 'serviceTile') {
        siteContent.setServiceTile(Number(parts[1]), { [parts[2]]: value });
      }
    },
    [siteContent],
  );

  const handleImageRightClick = useCallback(
    (e: React.MouseEvent, imageKey: string, currentSrc: string) => {
      e.preventDefault();
      const parts = imageKey.split('.');
      let scale = 1;
      if (parts[0] === 'serviceTile') scale = siteContent.serviceTiles[Number(parts[1])]?.imageScale ?? 1;
      else if (parts[0] === 'carousel') {
        const idx = Number(parts[1]);
        scale = siteContent.carouselScales[idx] ?? CAROUSEL_DEFAULTS[idx]?.scale ?? 1;
      }
      setCtxMenu({ x: e.clientX, y: e.clientY, visible: true, targetType: 'image', imageKey, currentSrc, currentScale: scale });
    },
    [siteContent.serviceTiles, siteContent.carouselScales],
  );

  const handleResizeImage = useCallback(
    (scale: number) => {
      const parts = ctxMenu.imageKey.split('.');
      if (parts[0] === 'serviceTile') siteContent.setServiceTileScale(Number(parts[1]), scale);
      else if (parts[0] === 'carousel') siteContent.setCarouselScale(Number(parts[1]), scale);
      setCtxMenu((prev) => ({ ...prev, currentScale: scale }));
    },
    [ctxMenu.imageKey, siteContent],
  );

  const handleChangeImage = useCallback(() => fileInputRef.current?.click(), []);

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const parts = ctxMenu.imageKey.split('.');
      if (parts[0] === 'serviceTile') siteContent.setServiceTile(Number(parts[1]), { img: reader.result });
      else if (parts[0] === 'carousel') siteContent.setCarouselImage(Number(parts[1]), reader.result);
    };
    reader.readAsDataURL(file);
    setCtxMenu((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div className="min-h-screen">

      {/* ── Barre studio en bas ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-[1000] flex items-center gap-3 border-t border-white/10 bg-[#0B1023]/95 px-5 backdrop-blur"
        style={{ height: '44px', fontFamily: 'system-ui, sans-serif', fontSize: '12px' }}
      >
        <span style={{ color: '#00AEEF', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '11px' }}>
          Studio
        </span>

        <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)' }} />

        {/* Tracer zone */}
        <button
          onClick={() => setDrawMode((d) => !d)}
          style={{
            padding: '4px 10px',
            borderRadius: '4px',
            fontSize: '11px',
            fontWeight: 600,
            cursor: 'pointer',
            border: 'none',
            background: drawMode ? '#f59e0b' : 'rgba(255,255,255,0.1)',
            color: 'white',
            animation: drawMode ? 'pulse 1s infinite' : 'none',
          }}
        >
          {drawMode ? '✏️ Tracé actif — glisser pour délimiter' : 'Tracer zone'}
        </button>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px', alignItems: 'center' }}>
          {/* Preview */}
          <button
            onClick={() => window.open('/', '_blank')}
            style={{ padding: '4px 10px', borderRadius: '4px', fontSize: '11px', cursor: 'pointer', border: 'none', background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}
          >
            Preview ↗
          </button>
          {/* Sauvegarder */}
          <button
            onClick={async () => {
              const res = await fetch('/api/editor/push', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(siteContent.overrides) });
              alert(res.ok ? '✅ Sauvegardé' : '❌ Erreur');
            }}
            style={{ padding: '4px 12px', borderRadius: '4px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', border: 'none', background: '#16a34a', color: 'white' }}
          >
            Sauvegarder
          </button>
          {/* Reset */}
          <button
            onClick={() => { if (confirm('Tout remettre à zéro ?')) siteContent.resetOverrides(); }}
            style={{ padding: '4px 10px', borderRadius: '4px', fontSize: '11px', cursor: 'pointer', border: 'none', background: 'rgba(200,50,50,0.5)', color: 'white' }}
          >
            Reset
          </button>
        </div>
      </div>

      {/* ── Site plein écran (la barre studio est en bas) ── */}
      <div style={{ paddingBottom: '44px' }}>
        <EditorProvider
          value={{ editorMode: true, onTextEdit: handleTextEdit, onImageRightClick: handleImageRightClick }}
        >
          <HomepageContent editorMode />
        </EditorProvider>
      </div>

      <ZoneDrawer active={drawMode} onDone={() => setDrawMode(false)} />

      <ContextMenu
        x={ctxMenu.x}
        y={ctxMenu.y}
        visible={ctxMenu.visible}
        targetType={ctxMenu.targetType}
        currentScale={ctxMenu.currentScale}
        onClose={() => setCtxMenu((prev) => ({ ...prev, visible: false }))}
        onChangeImage={handleChangeImage}
        onResizeImage={handleResizeImage}
      />

      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelected} />
    </div>
  );
}
