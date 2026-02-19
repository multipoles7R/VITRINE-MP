'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

type Zone = {
  id: string;      // e.g. "#Z1"
  x: number;       // px from left of viewport
  y: number;       // px from top of viewport
  w: number;
  h: number;
  label: string;   // custom label
};

type DrawState = {
  active: boolean;
  startX: number;
  startY: number;
  curX: number;
  curY: number;
};

const STORAGE_KEY = 'codex_site_mp_zones';

function loadZones(): Zone[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
  } catch { return []; }
}

function saveZones(zones: Zone[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(zones));
}

const COLORS = ['#00AEEF', '#f59e0b', '#10b981', '#f43f5e', '#8b5cf6', '#ec4899'];

export default function ZoneDrawer({ active, onDone }: { active: boolean; onDone?: () => void }) {
  const [zones, setZones] = useState<Zone[]>([]);
  const [draw, setDraw] = useState<DrawState>({ active: false, startX: 0, startY: 0, curX: 0, curY: 0 });
  const [editingId, setEditingId] = useState<string | null>(null);
  const counterRef = useRef(0);

  // Load from localStorage once
  useEffect(() => {
    const stored = loadZones();
    setZones(stored);
    if (stored.length > 0) {
      counterRef.current = stored.reduce((max, z) => {
        const n = parseInt(z.id.replace('#Z', ''), 10);
        return Math.max(max, n);
      }, 0);
    }
  }, []);

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!active) return;
      setDraw({ active: true, startX: e.clientX, startY: e.clientY, curX: e.clientX, curY: e.clientY });
    },
    [active],
  );

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!draw.active) return;
      setDraw((prev) => ({ ...prev, curX: e.clientX, curY: e.clientY }));
    },
    [draw.active],
  );

  const onMouseUp = useCallback(
    (e: React.MouseEvent) => {
      if (!draw.active) return;
      const x = Math.min(draw.startX, e.clientX);
      const y = Math.min(draw.startY, e.clientY);
      const w = Math.abs(e.clientX - draw.startX);
      const h = Math.abs(e.clientY - draw.startY);
      setDraw({ active: false, startX: 0, startY: 0, curX: 0, curY: 0 });
      if (w < 20 || h < 20) return; // too small, ignore
      counterRef.current += 1;
      const id = `#Z${counterRef.current}`;
      const newZone: Zone = { id, x, y, w, h, label: '' };
      const updated = [...zones, newZone];
      setZones(updated);
      saveZones(updated);
      setEditingId(id);
      onDone?.();
    },
    [draw, zones, onDone],
  );

  const deleteZone = (id: string) => {
    const updated = zones.filter((z) => z.id !== id);
    setZones(updated);
    saveZones(updated);
    if (editingId === id) setEditingId(null);
  };

  const updateLabel = (id: string, label: string) => {
    const updated = zones.map((z) => (z.id === id ? { ...z, label } : z));
    setZones(updated);
    saveZones(updated);
  };

  const clearAll = () => {
    setZones([]);
    saveZones([]);
    counterRef.current = 0;
    setEditingId(null);
  };

  // Draw preview rect
  const previewRect = draw.active
    ? {
        x: Math.min(draw.startX, draw.curX),
        y: Math.min(draw.startY, draw.curY),
        w: Math.abs(draw.curX - draw.startX),
        h: Math.abs(draw.curY - draw.startY),
      }
    : null;

  return (
    <>
      {/* Invisible overlay for capturing mouse when drawing */}
      {active && (
        <div
          className="fixed inset-0 z-[200]"
          style={{ cursor: 'crosshair' }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
        />
      )}

      {/* Preview rect while drawing */}
      {previewRect && (
        <div
          className="pointer-events-none fixed z-[201] border-2 border-dashed border-[#00AEEF] bg-[#00AEEF]/10"
          style={{ left: previewRect.x, top: previewRect.y, width: previewRect.w, height: previewRect.h }}
        />
      )}

      {/* Render existing zones */}
      {zones.map((zone, i) => {
        const color = COLORS[i % COLORS.length];
        return (
          <div
            key={zone.id}
            className="pointer-events-none fixed z-[199]"
            style={{ left: zone.x, top: zone.y, width: zone.w, height: zone.h }}
          >
            {/* Border */}
            <div
              className="absolute inset-0 border-2 border-dashed"
              style={{ borderColor: color }}
            />
            {/* Badge */}
            <span
              className="pointer-events-auto absolute -top-3 -left-1 cursor-pointer rounded px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none text-white shadow"
              style={{ backgroundColor: color }}
              onClick={() => setEditingId(editingId === zone.id ? null : zone.id)}
            >
              {zone.id}
            </span>
            {/* Label if set */}
            {zone.label && (
              <span
                className="absolute -bottom-5 left-0 text-[9px] font-mono text-white/60 leading-none whitespace-nowrap"
              >
                {zone.label}
              </span>
            )}
          </div>
        );
      })}

      {/* Popover for editing zone label */}
      {editingId && (() => {
        const zone = zones.find((z) => z.id === editingId);
        if (!zone) return null;
        return (
          <div
            className="fixed z-[210] rounded-lg border border-white/10 bg-[#0B1023] p-3 shadow-xl"
            style={{ left: Math.min(zone.x + zone.w + 8, window.innerWidth - 200), top: zone.y }}
          >
            <p className="mb-2 text-[10px] font-bold text-[#00AEEF]">{zone.id}</p>
            <input
              autoFocus
              className="mb-2 w-40 rounded border border-white/10 bg-black/30 px-2 py-1 text-xs text-white placeholder:text-white/30 focus:outline-none"
              placeholder="Label (optionnel)"
              value={zone.label}
              onChange={(e) => updateLabel(zone.id, e.target.value)}
            />
            <div className="flex gap-1">
              <button
                onClick={() => setEditingId(null)}
                className="flex-1 rounded bg-white/10 py-1 text-[10px] text-white hover:bg-white/20 transition"
              >
                OK
              </button>
              <button
                onClick={() => deleteZone(zone.id)}
                className="flex-1 rounded bg-rose-700/70 py-1 text-[10px] text-white hover:bg-rose-600 transition"
              >
                Suppr
              </button>
            </div>
          </div>
        );
      })()}

      {/* Clear all button — only if zones exist */}
      {zones.length > 0 && !active && (
        <button
          onClick={clearAll}
          className="fixed bottom-6 left-6 z-[210] rounded bg-[#0B1023]/90 border border-white/10 px-2.5 py-1.5 text-[10px] text-white/50 hover:text-white hover:bg-rose-700/50 transition"
        >
          Supprimer toutes les zones
        </button>
      )}
    </>
  );
}
