'use client';

import { useState } from 'react';
import { useSiteContent } from '@/hooks/use-site-content';

// ─── small primitives ────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/40">{children}</p>;
}

function TextInput({
  value,
  onChange,
  placeholder,
  multiline,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  const base =
    'w-full rounded border border-white/10 bg-black/30 px-2.5 py-1.5 text-xs text-white placeholder:text-white/20 focus:border-[#00AEEF]/50 focus:outline-none transition';
  return multiline ? (
    <textarea
      className={`${base} resize-none`}
      rows={3}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  ) : (
    <input
      className={base}
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function ColorInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 w-10 cursor-pointer rounded border border-white/10 bg-transparent"
      />
      <TextInput value={value} onChange={onChange} placeholder="#000000" />
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-xs text-white/70 select-none">
      <div
        onClick={() => onChange(!checked)}
        className={`relative h-5 w-9 rounded-full transition ${checked ? 'bg-[#00AEEF]' : 'bg-white/10'}`}
      >
        <div
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${checked ? 'left-[18px]' : 'left-0.5'}`}
        />
      </div>
      {label}
    </label>
  );
}

function RangeInput({
  value,
  onChange,
  min = 0.5,
  max = 2,
  step = 0.05,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="flex-1 accent-[#00AEEF]"
      />
      <span className="w-9 text-right text-xs text-white/50">{value.toFixed(2)}</span>
    </div>
  );
}

function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-white/5">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold uppercase tracking-widest text-white/60 hover:text-white transition"
      >
        {title}
        <span className={`transition-transform ${open ? 'rotate-0' : '-rotate-90'}`}>▾</span>
      </button>
      {open && <div className="space-y-4 px-4 pb-4">{children}</div>}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
    </div>
  );
}

// ─── Main Panel ───────────────────────────────────────────────────────────────

export default function EditorPanel({ onClose }: { onClose: () => void }) {
  const {
    hero,
    setHero,
    headerStyle,
    setHeaderStyle,
    serviceTiles,
    setServiceTile,
    setServiceTileScale,
    solutionsContent,
    setSolutionsContent,
  } = useSiteContent();

  const [activeService, setActiveService] = useState(0);
  const tile = serviceTiles[activeService];

  return (
    <div
      className="fixed right-0 z-[80] flex w-[300px] flex-col border-l border-white/10 bg-[#080e1f] shadow-2xl"
      style={{ top: '48px', height: 'calc(100vh - 48px)', fontFamily: 'system-ui, sans-serif', fontSize: '13px', lineHeight: '1.4', fontWeight: 400, color: 'white' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#00AEEF]">Éditeur</span>
        <button onClick={onClose} className="text-white/40 hover:text-white transition text-lg leading-none">&times;</button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto text-white">

        {/* ── HERO ─────────────────────────────────────────── */}
        <Section title="Hero">
          <Field label="Titre ligne 1">
            <TextInput
              value={hero.titleLine1}
              onChange={(v) => setHero({ titleLine1: v })}
              placeholder="IMPRIMERIE PLV…"
            />
          </Field>
          <Field label="Titre ligne 2">
            <TextInput
              value={hero.titleLine2}
              onChange={(v) => setHero({ titleLine2: v })}
              placeholder="EXPERTISE…"
            />
          </Field>
          <Field label="Description">
            <TextInput
              value={hero.description}
              onChange={(v) => setHero({ description: v })}
              multiline
              placeholder="Texte d'accroche…"
            />
          </Field>
          <Field label="Bouton principal — texte">
            <TextInput
              value={hero.primaryCta.label}
              onChange={(v) => setHero({ primaryCta: { ...hero.primaryCta, label: v } })}
            />
          </Field>
          <Field label="Bouton principal — lien">
            <TextInput
              value={hero.primaryCta.href}
              onChange={(v) => setHero({ primaryCta: { ...hero.primaryCta, href: v } })}
              placeholder="/realisations"
            />
          </Field>
          <Field label="Bouton secondaire — texte">
            <TextInput
              value={hero.secondaryCta.label}
              onChange={(v) => setHero({ secondaryCta: { ...hero.secondaryCta, label: v } })}
            />
          </Field>
          <Field label="Bouton secondaire — lien">
            <TextInput
              value={hero.secondaryCta.href}
              onChange={(v) => setHero({ secondaryCta: { ...hero.secondaryCta, href: v } })}
              placeholder="/devis"
            />
          </Field>
        </Section>

        {/* ── HEADER ───────────────────────────────────────── */}
        <Section title="Header" defaultOpen={false}>
          <Field label="Couleur de fond">
            <ColorInput
              value={headerStyle.bgColor}
              onChange={(v) => setHeaderStyle({ bgColor: v })}
            />
          </Field>
          <Toggle
            checked={headerStyle.gradient}
            onChange={(v) => setHeaderStyle({ gradient: v })}
            label="Dégradé actif"
          />
        </Section>

        {/* ── SOLUTIONS ────────────────────────────────────── */}
        <Section title="Page Solutions" defaultOpen={false}>
          <Field label="Titre">
            <TextInput
              value={solutionsContent.heading}
              onChange={(v) => setSolutionsContent({ heading: v })}
            />
          </Field>
          <Field label="Intro">
            <TextInput
              value={solutionsContent.intro}
              onChange={(v) => setSolutionsContent({ intro: v })}
              multiline
            />
          </Field>
        </Section>

        {/* ── CARTE DES REFS ───────────────────────────────── */}
        <Section title="Carte des refs" defaultOpen={false}>
          <div className="space-y-1.5 text-[10px] font-mono">
            {([
              ['#H1', 'Titre Hero ligne 1'],
              ['#H2', 'Titre Hero ligne 2'],
              ['#H3', 'Description / accroche'],
              ['#H4', 'Bouton principal (CTA)'],
              ['#H5', 'Bouton secondaire'],
              ['#S1i', 'Service PLV — image'],
              ['#S1', 'Service PLV — texte'],
              ['#S2i', 'Service Packaging — image'],
              ['#S2', 'Service Packaging — texte'],
              ['#S3i', 'Service Print — image'],
              ['#S3', 'Service Print — texte'],
              ['#Z*', 'Zone tracée libre'],
            ] as [string, string][]).map(([ref, desc]) => (
              <div key={ref} className="flex items-start gap-2">
                <span className="shrink-0 rounded bg-[#00AEEF] px-1 py-0.5 text-[8px] font-bold text-white leading-none">{ref}</span>
                <span className="text-white/50">{desc}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* ── SERVICES ─────────────────────────────────────── */}
        <Section title="Services (tuiles)">
          {/* Tabs */}
          <div className="flex gap-1">
            {serviceTiles.map((t, i) => (
              <button
                key={i}
                onClick={() => setActiveService(i)}
                className={`flex-1 rounded py-1 text-xs font-semibold transition ${
                  activeService === i ? 'bg-[#00AEEF] text-white' : 'bg-white/5 text-white/50 hover:bg-white/10'
                }`}
              >
                {t.label || `Tile ${i + 1}`}
              </button>
            ))}
          </div>

          <Field label="Titre">
            <TextInput
              value={tile.label}
              onChange={(v) => setServiceTile(activeService, { label: v })}
            />
          </Field>
          <Field label="Sous-titre">
            <TextInput
              value={tile.sub}
              onChange={(v) => setServiceTile(activeService, { sub: v })}
            />
          </Field>
          <Field label="Lien href">
            <TextInput
              value={tile.href}
              onChange={(v) => setServiceTile(activeService, { href: v })}
              placeholder="/solutions#plv"
            />
          </Field>
          <Field label={`Zoom image (${tile.imageScale?.toFixed(2) ?? '1.00'}×)`}>
            <RangeInput
              value={tile.imageScale ?? 1}
              onChange={(v) => setServiceTileScale(activeService, v)}
            />
          </Field>
        </Section>

      </div>
    </div>
  );
}
