'use client';

import { useSiteContent } from '@/hooks/use-site-content';

type Props = {
  panelOpen: boolean;
  onTogglePanel: () => void;
  drawMode: boolean;
  onToggleDrawMode: () => void;
};

export default function EditorToolbar({ panelOpen, onTogglePanel, drawMode, onToggleDrawMode }: Props) {
  const { overrides, resetOverrides } = useSiteContent();

  const handlePush = async () => {
    try {
      const res = await fetch('/api/editor/push', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(overrides),
      });
      if (res.ok) alert('✅ Modifications sauvegardées !');
      else alert('❌ Erreur lors de la sauvegarde');
    } catch {
      alert('❌ Erreur réseau');
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] flex items-center gap-3 border-b border-white/10 bg-[#0B1023] px-5 py-2.5" style={{ height: '48px' }}>
      <span className="text-xs font-bold uppercase tracking-widest text-[#00AEEF]">Studio</span>

      <div className="h-4 w-px bg-white/10" />

      {/* Toggle panel */}
      <button
        onClick={onTogglePanel}
        className={`flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition ${
          panelOpen
            ? 'bg-[#00AEEF] text-white'
            : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
        }`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="15" y1="3" x2="15" y2="21" />
        </svg>
        {panelOpen ? 'Fermer panneau' : 'Ouvrir panneau'}
      </button>

      {/* Zone draw mode */}
      <button
        onClick={onToggleDrawMode}
        className={`flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition ${
          drawMode
            ? 'bg-amber-500 text-white animate-pulse'
            : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
        }`}
        title={drawMode ? 'Cliquer-glisser sur la page pour tracer une zone' : 'Activer le tracé de zones'}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" strokeDasharray="3 2" />
          <line x1="13" y1="6" x2="21" y2="6" />
          <line x1="13" y1="12" x2="21" y2="12" />
          <line x1="13" y1="18" x2="21" y2="18" />
        </svg>
        {drawMode ? 'Tracé actif…' : 'Tracer zone'}
      </button>

      <div className="ml-auto flex items-center gap-2">
        {/* Preview in new tab */}
        <button
          onClick={() => window.open('/', '_blank')}
          className="flex items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 text-xs text-white/70 hover:bg-white/20 hover:text-white transition"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          Preview
        </button>

        {/* Save to JSON */}
        <button
          onClick={handlePush}
          className="flex items-center gap-1.5 rounded bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Sauvegarder
        </button>

        {/* Reset */}
        <button
          onClick={() => {
            if (confirm('Remettre tout à zéro ?')) resetOverrides();
          }}
          className="flex items-center gap-1.5 rounded bg-rose-700/70 px-3 py-1.5 text-xs text-white hover:bg-rose-600 transition"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="1 4 1 10 7 10" />
            <path d="M3.51 15a9 9 0 1 0 .49-3.51" />
          </svg>
          Reset
        </button>
      </div>
    </div>
  );
}
