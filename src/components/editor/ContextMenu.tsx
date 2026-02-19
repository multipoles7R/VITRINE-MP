'use client';

import { useEffect, useRef } from 'react';

type ContextMenuProps = {
  x: number;
  y: number;
  visible: boolean;
  targetType: 'image' | 'text' | null;
  onClose: () => void;
  onChangeImage: () => void;
  onResizeImage: (scale: number) => void;
  currentScale: number;
};

export default function ContextMenu({
  x,
  y,
  visible,
  targetType,
  onClose,
  onChangeImage,
  onResizeImage,
  currentScale,
}: ContextMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    if (visible) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div
      ref={ref}
      style={{ top: y, left: x }}
      className="fixed z-[80] min-w-[200px] rounded-lg border border-white/20 bg-[#0B1023] p-2 shadow-2xl"
    >
      {targetType === 'image' && (
        <>
          <button
            onClick={onChangeImage}
            className="w-full rounded px-3 py-1.5 text-left text-sm text-white hover:bg-white/10 transition"
          >
            Changer l&apos;image
          </button>
          <div className="px-3 py-2">
            <label className="text-xs text-white/60">Echelle</label>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.05"
              value={currentScale}
              onChange={(e) => onResizeImage(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-xs text-white/40">{Math.round(currentScale * 100)}%</span>
          </div>
        </>
      )}
      {targetType === 'text' && (
        <p className="px-3 py-1.5 text-xs text-white/50">
          Cliquez sur le texte pour l&apos;editer directement
        </p>
      )}
    </div>
  );
}
