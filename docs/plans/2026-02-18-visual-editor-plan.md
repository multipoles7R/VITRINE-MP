# Visual Editor — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a visual editor at `/studio` that renders the real homepage with inline editing overlays, a toolbar, right-click context menus, and a Claude-powered chatbot.

**Architecture:** Extract homepage body into a shared `<HomepageContent>` component with an `editorMode` prop. When active, text elements become `contentEditable`, images respond to right-click context menus, and a toolbar + chatbot widget overlay the page. All edits flow through the existing `useSiteContent` hook (localStorage). Push exports to a JSON file for Claude Code to apply.

**Tech Stack:** Next.js 15, React 19, TailwindCSS 4, Framer Motion 12, Anthropic Claude API (chat endpoint)

---

## Task 1: Extend `useSiteContent` with header overrides

**Files:**
- Modify: `src/hooks/use-site-content.ts`
- Modify: `src/content/site-content.ts`

**Step 1: Add header default content to site-content.ts**

Add after `homeCtaContent`:

```typescript
export const homeHeaderStyle = {
  bgColor: '#05070D',
  gradient: true,
};
```

**Step 2: Extend SiteContentOverrides type**

In `use-site-content.ts`, add to the `SiteContentOverrides` type:

```typescript
export type SiteContentOverrides = {
  hero?: Partial<typeof homeHeroContent>;
  serviceTiles?: MergeableList<(typeof homeServiceTiles)[number]>;
  solutionsContent?: Partial<typeof solutionsPageContent>;
  solutionsItems?: MergeableList<(typeof solutionsPageItems)[number]>;
  headerStyle?: Partial<typeof homeHeaderStyle>;
};
```

**Step 3: Add headerStyle getter and setter to useSiteContent**

```typescript
const headerStyle = useMemo(
  () => ({ ...homeHeaderStyle, ...(overrides.headerStyle ?? {}) }),
  [overrides.headerStyle],
);

const setHeaderStyle = useCallback(
  (partial: Partial<typeof homeHeaderStyle>) =>
    updateOverrides((prev) => ({ ...prev, headerStyle: { ...prev.headerStyle, ...partial } })),
  [updateOverrides],
);
```

Return `headerStyle` and `setHeaderStyle` from the hook.

**Step 4: Commit**

```bash
git add src/hooks/use-site-content.ts src/content/site-content.ts
git commit -m "feat: extend useSiteContent with headerStyle overrides"
```

---

## Task 2: Create EditorContext

**Files:**
- Create: `src/components/editor/EditorContext.tsx`

**Step 1: Create the context**

```typescript
'use client';

import { createContext, useContext } from 'react';

type EditorContextValue = {
  editorMode: boolean;
  onTextEdit: (key: string, value: string) => void;
  onImageRightClick: (e: React.MouseEvent, imageKey: string, currentSrc: string) => void;
};

const EditorContext = createContext<EditorContextValue>({
  editorMode: false,
  onTextEdit: () => {},
  onImageRightClick: () => {},
});

export const EditorProvider = EditorContext.Provider;
export const useEditor = () => useContext(EditorContext);
```

**Step 2: Commit**

```bash
git add src/components/editor/EditorContext.tsx
git commit -m "feat: create EditorContext for inline editing state"
```

---

## Task 3: Extract HomepageContent from page.tsx

**Files:**
- Create: `src/components/HomepageContent.tsx`
- Modify: `src/app/page.tsx`

This is the largest task. The goal is to move the JSX body of `page.tsx` into a reusable component.

**Step 1: Create `HomepageContent.tsx`**

Move the full homepage JSX (the `<main>` and all sections) into a new component:

```typescript
'use client';
// All existing imports from page.tsx (framer-motion, Image, Link, hooks, etc.)
import { useEditor } from '@/components/editor/EditorContext';

type HomepageContentProps = {
  editorMode?: boolean;
};

export default function HomepageContent({ editorMode = false }: HomepageContentProps) {
  // All existing state/hooks from page.tsx
  const { hero, serviceTiles, ... } = useSiteContent();
  const editor = useEditor();

  // Full homepage JSX — identical to current page.tsx
  // BUT: when editorMode is true, text elements get contentEditable
  // and images get onContextMenu handlers (wired through EditorContext)
  return (
    <main>
      {/* ... exact same sections ... */}
    </main>
  );
}
```

Key modifications when `editorMode` is true:
- Hero title elements: add `contentEditable suppressContentEditableWarning onBlur={...}`
- Hero description: same treatment
- Hero CTA labels: same treatment
- Service tile labels/descriptions: same treatment
- Images: add `onContextMenu={(e) => editor.onImageRightClick(e, key, src)}`
- All editable elements get a subtle `outline-dashed outline-blue-400/40` on hover in editor mode

**Step 2: Simplify page.tsx to use HomepageContent**

```typescript
'use client';
import HomepageContent from '@/components/HomepageContent';

export default function Home() {
  return <HomepageContent />;
}
```

**Step 3: Verify the homepage renders identically**

Run: `npm run dev` → navigate to `http://localhost:3003/`
Expected: No visual changes. Exact same page as before.

**Step 4: Commit**

```bash
git add src/components/HomepageContent.tsx src/app/page.tsx
git commit -m "refactor: extract HomepageContent for reuse in studio editor"
```

---

## Task 4: Create EditorToolbar

**Files:**
- Create: `src/components/editor/EditorToolbar.tsx`

**Step 1: Build the toolbar component**

Fixed bar above the page with:
- Color picker input for header background (`input type="color"`)
- Gradient toggle (checkbox/switch)
- Preview button → `window.open('/', '_blank')`
- Push button → `fetch('/api/editor/push', { method: 'POST', body: JSON.stringify(overrides) })`
- Reset button → `resetOverrides()`

```typescript
'use client';

import { useSiteContent } from '@/hooks/use-site-content';

export default function EditorToolbar() {
  const { headerStyle, setHeaderStyle, overrides, resetOverrides } = useSiteContent();

  const handlePush = async () => {
    const res = await fetch('/api/editor/push', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(overrides),
    });
    if (res.ok) alert('Overrides sauvegardées !');
    else alert('Erreur lors de la sauvegarde');
  };

  return (
    <div className="sticky top-0 z-[60] flex items-center gap-4 border-b border-white/10 bg-[#0B1023] px-6 py-3">
      <span className="text-xs font-semibold uppercase tracking-widest text-[#00AEEF]/70">Studio</span>

      <label className="flex items-center gap-2 text-xs text-white/70">
        Header
        <input
          type="color"
          value={headerStyle.bgColor}
          onChange={(e) => setHeaderStyle({ bgColor: e.target.value })}
          className="h-7 w-10 cursor-pointer rounded border border-white/20 bg-transparent"
        />
      </label>

      <label className="flex items-center gap-2 text-xs text-white/70">
        <input
          type="checkbox"
          checked={headerStyle.gradient}
          onChange={(e) => setHeaderStyle({ gradient: e.target.checked })}
        />
        Dégradé
      </label>

      <div className="ml-auto flex gap-2">
        <button onClick={() => window.open('/', '_blank')} className="rounded bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20">
          Preview
        </button>
        <button onClick={handlePush} className="rounded bg-[#00AEEF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#00AEEF]/80">
          Push
        </button>
        <button onClick={resetOverrides} className="rounded bg-rose-600/80 px-3 py-1.5 text-xs text-white hover:bg-rose-600">
          Reset
        </button>
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add src/components/editor/EditorToolbar.tsx
git commit -m "feat: create EditorToolbar with color picker, preview, push, reset"
```

---

## Task 5: Create ContextMenu

**Files:**
- Create: `src/components/editor/ContextMenu.tsx`

**Step 1: Build the context menu**

A floating menu that appears on right-click over editable elements. Positioned at mouse coordinates.

```typescript
'use client';

import { useState, useEffect, useRef } from 'react';

type ContextMenuProps = {
  x: number;
  y: number;
  visible: boolean;
  targetType: 'image' | 'text' | 'button' | null;
  onClose: () => void;
  onChangeImage: () => void;
  onResizeImage: (scale: number) => void;
  currentScale: number;
};

export default function ContextMenu({ x, y, visible, targetType, onClose, onChangeImage, onResizeImage, currentScale }: ContextMenuProps) {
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
    <div ref={ref} style={{ top: y, left: x }} className="fixed z-[80] min-w-[200px] rounded-lg border border-white/20 bg-[#0B1023] p-2 shadow-2xl">
      {targetType === 'image' && (
        <>
          <button onClick={onChangeImage} className="w-full rounded px-3 py-1.5 text-left text-sm text-white hover:bg-white/10">
            Changer l'image
          </button>
          <div className="px-3 py-2">
            <label className="text-xs text-white/60">Échelle</label>
            <input
              type="range" min="0.5" max="1.5" step="0.05"
              value={currentScale}
              onChange={(e) => onResizeImage(Number(e.target.value))}
              className="w-full"
            />
            <span className="text-xs text-white/40">{Math.round(currentScale * 100)}%</span>
          </div>
        </>
      )}
      {targetType === 'text' && (
        <p className="px-3 py-1.5 text-xs text-white/50">Cliquez sur le texte pour l'éditer directement</p>
      )}
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add src/components/editor/ContextMenu.tsx
git commit -m "feat: create ContextMenu for image/text right-click editing"
```

---

## Task 6: Create Push API route

**Files:**
- Create: `src/app/api/editor/push/route.ts`

**Step 1: Build the API route**

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

export async function POST(request: NextRequest) {
  try {
    const overrides = await request.json();
    const projectRoot = process.cwd();
    const dir = join(projectRoot, 'public');

    // Save main file
    const mainPath = join(dir, 'site-overrides.json');
    await writeFile(mainPath, JSON.stringify(overrides, null, 2), 'utf-8');

    // Save timestamped backup
    const backupDir = join(projectRoot, 'backups');
    await mkdir(backupDir, { recursive: true });
    const ts = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = join(backupDir, `site-overrides-backup-${ts}.json`);
    await writeFile(backupPath, JSON.stringify(overrides, null, 2), 'utf-8');

    return NextResponse.json({ success: true, backup: backupPath });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
```

**Step 2: Commit**

```bash
git add src/app/api/editor/push/route.ts
git commit -m "feat: add /api/editor/push route for saving overrides + backup"
```

---

## Task 7: Create Chat API route

**Files:**
- Create: `src/app/api/editor/chat/route.ts`

**Step 1: Build the Claude proxy route**

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not set' }, { status: 500 });
  }

  const { messages, currentOverrides } = await request.json();

  const systemPrompt = `Tu es l'assistant éditeur du site Multi-Pôles. L'utilisateur te demande des modifications visuelles sur la page d'accueil. Tu dois répondre avec un JSON patch quand on te demande un changement.

L'état actuel des overrides est:
${JSON.stringify(currentOverrides, null, 2)}

Les champs éditables sont:
- hero.titleLine1, hero.titleLine2, hero.description
- hero.primaryCta.label, hero.primaryCta.href
- hero.secondaryCta.label, hero.secondaryCta.href
- serviceTiles[0-2].label, .sub, .img, .imageScale
- headerStyle.bgColor (hex color), headerStyle.gradient (boolean)

Quand l'utilisateur demande un changement, réponds avec:
1. Un texte court confirmant le changement
2. Un bloc JSON entre \`\`\`json et \`\`\` contenant le patch partiel à appliquer (même structure que les overrides)

Exemple: "Change le titre en PACKAGING PREMIUM"
Réponse: "Voici la modification :" suivi de \`\`\`json{"hero":{"titleLine1":"PACKAGING PREMIUM"}}\`\`\``;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      system: systemPrompt,
      messages,
    }),
  });

  const data = await response.json();
  return NextResponse.json(data);
}
```

**Step 2: Commit**

```bash
git add src/app/api/editor/chat/route.ts
git commit -m "feat: add /api/editor/chat route proxying to Claude API"
```

---

## Task 8: Create ChatWidget

**Files:**
- Create: `src/components/editor/ChatWidget.tsx`

**Step 1: Build the chat bubble + expandable panel**

Floating bubble in bottom-right corner. Click to expand into a chat panel. Messages sent to `/api/editor/chat`. When response contains a JSON block, extract it and offer "Appliquer" / "Annuler" buttons.

```typescript
'use client';

import { useState, useRef, useEffect } from 'react';
import { useSiteContent } from '@/hooks/use-site-content';

type Message = { role: 'user' | 'assistant'; content: string };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingPatch, setPendingPatch] = useState<Record<string, any> | null>(null);
  const { overrides, updateOverrides } = useSiteContent();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/editor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
          currentOverrides: overrides,
        }),
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || 'Erreur de réponse';
      setMessages((prev) => [...prev, { role: 'assistant', content: text }]);

      // Extract JSON patch from response
      const jsonMatch = text.match(/```json\s*([\s\S]*?)```/);
      if (jsonMatch) {
        try {
          setPendingPatch(JSON.parse(jsonMatch[1]));
        } catch { /* invalid JSON, ignore */ }
      }
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Erreur de connexion' }]);
    } finally {
      setLoading(false);
    }
  };

  const applyPatch = () => {
    if (!pendingPatch) return;
    updateOverrides((prev) => deepMerge(prev, pendingPatch));
    setPendingPatch(null);
  };

  return (
    <>
      {/* Bubble */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#00AEEF] text-white shadow-lg shadow-[#00AEEF]/30 hover:scale-105 transition"
      >
        {open ? '✕' : '💬'}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-[70] flex h-[480px] w-[380px] flex-col rounded-2xl border border-white/10 bg-[#0B1023] shadow-2xl">
          <div className="border-b border-white/10 px-4 py-3">
            <p className="text-sm font-semibold text-white">Assistant Éditeur</p>
            <p className="text-xs text-white/50">Demandez des modifications en langage naturel</p>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`text-sm ${msg.role === 'user' ? 'text-right' : ''}`}>
                <span className={`inline-block max-w-[85%] rounded-xl px-3 py-2 ${
                  msg.role === 'user'
                    ? 'bg-[#00AEEF] text-white'
                    : 'bg-white/10 text-white/90'
                }`}>
                  {msg.content.replace(/```json[\s\S]*?```/g, '[patch JSON]')}
                </span>
              </div>
            ))}
            {loading && <p className="text-xs text-white/40 animate-pulse">Réflexion...</p>}
          </div>

          {pendingPatch && (
            <div className="border-t border-white/10 px-4 py-2 flex gap-2">
              <button onClick={applyPatch} className="flex-1 rounded bg-emerald-600 py-1.5 text-xs font-semibold text-white">
                Appliquer
              </button>
              <button onClick={() => setPendingPatch(null)} className="flex-1 rounded bg-white/10 py-1.5 text-xs text-white">
                Annuler
              </button>
            </div>
          )}

          <div className="border-t border-white/10 p-3">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ex: change le titre hero en..."
                className="flex-1 rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/30"
              />
              <button onClick={sendMessage} disabled={loading} className="rounded-lg bg-[#00AEEF] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
                →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Deep merge utility
function deepMerge(target: any, source: any): any {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}
```

**Step 2: Commit**

```bash
git add src/components/editor/ChatWidget.tsx
git commit -m "feat: create ChatWidget with Claude API integration"
```

---

## Task 9: Rewrite studio/page.tsx — the visual editor page

**Files:**
- Modify: `src/app/studio/page.tsx` (complete rewrite)

This is the integration task. The studio page renders:
1. `<EditorToolbar />` fixed at top
2. `<HomepageContent editorMode />` — the real homepage with editing overlays
3. `<ContextMenu />` — appears on right-click
4. `<ChatWidget />` — floating bottom-right
5. `<input type="file" />` hidden, triggered by context menu for image changes

**Step 1: Build the complete studio page**

The page wires together:
- `useSiteContent()` for all override state
- `EditorProvider` wrapping `HomepageContent`
- ContextMenu state (position, visibility, target)
- File input for image uploads
- All onTextEdit/onImageRightClick callbacks

```typescript
'use client';

import { Suspense, useState, useRef, useCallback } from 'react';
import HomepageContent from '@/components/HomepageContent';
import EditorToolbar from '@/components/editor/EditorToolbar';
import ContextMenu from '@/components/editor/ContextMenu';
import ChatWidget from '@/components/editor/ChatWidget';
import { EditorProvider } from '@/components/editor/EditorContext';
import { useSiteContent } from '@/hooks/use-site-content';

type ContextMenuState = {
  x: number; y: number; visible: boolean;
  targetType: 'image' | 'text' | null;
  imageKey: string; currentSrc: string; currentScale: number;
};

export default function StudioPage() {
  return (
    <Suspense>
      <StudioPageInner />
    </Suspense>
  );
}

function StudioPageInner() {
  const siteContent = useSiteContent();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [ctxMenu, setCtxMenu] = useState<ContextMenuState>({
    x: 0, y: 0, visible: false, targetType: null,
    imageKey: '', currentSrc: '', currentScale: 1,
  });

  const handleTextEdit = useCallback((key: string, value: string) => {
    // Parse key like "hero.titleLine1" or "serviceTile.0.label"
    const parts = key.split('.');
    if (parts[0] === 'hero') {
      if (parts.length === 3) {
        // nested: hero.primaryCta.label
        siteContent.setHero({
          [parts[1]]: { ...(siteContent.hero as any)[parts[1]], [parts[2]]: value },
        });
      } else {
        siteContent.setHero({ [parts[1]]: value });
      }
    } else if (parts[0] === 'serviceTile') {
      siteContent.setServiceTile(Number(parts[1]), { [parts[2]]: value });
    }
  }, [siteContent]);

  const handleImageRightClick = useCallback((e: React.MouseEvent, imageKey: string, currentSrc: string) => {
    e.preventDefault();
    // Determine current scale from key
    let scale = 1;
    const parts = imageKey.split('.');
    if (parts[0] === 'serviceTile') {
      scale = siteContent.serviceTiles[Number(parts[1])].imageScale ?? 1;
    }
    setCtxMenu({ x: e.clientX, y: e.clientY, visible: true, targetType: 'image', imageKey, currentSrc, currentScale: scale });
  }, [siteContent]);

  const handleResizeImage = useCallback((scale: number) => {
    const parts = ctxMenu.imageKey.split('.');
    if (parts[0] === 'serviceTile') {
      siteContent.setServiceTileScale(Number(parts[1]), scale);
    }
    setCtxMenu((prev) => ({ ...prev, currentScale: scale }));
  }, [ctxMenu.imageKey, siteContent]);

  const handleChangeImage = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const parts = ctxMenu.imageKey.split('.');
      if (parts[0] === 'serviceTile') {
        siteContent.setServiceTile(Number(parts[1]), { img: reader.result });
      }
    };
    reader.readAsDataURL(file);
    setCtxMenu((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div className="min-h-screen bg-[#05060D]">
      <EditorToolbar />

      <EditorProvider value={{
        editorMode: true,
        onTextEdit: handleTextEdit,
        onImageRightClick: handleImageRightClick,
      }}>
        <HomepageContent editorMode />
      </EditorProvider>

      <ContextMenu
        x={ctxMenu.x} y={ctxMenu.y}
        visible={ctxMenu.visible}
        targetType={ctxMenu.targetType}
        currentScale={ctxMenu.currentScale}
        onClose={() => setCtxMenu((prev) => ({ ...prev, visible: false }))}
        onChangeImage={handleChangeImage}
        onResizeImage={handleResizeImage}
      />

      <ChatWidget />

      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelected} />
    </div>
  );
}
```

**Step 2: Verify the studio page works**

Run: `npm run dev` → navigate to `http://localhost:3003/studio`
Expected:
- Homepage renders identically but with toolbar at top
- Text elements show blue dashed outline on hover, become editable on click
- Right-click on images shows context menu with scale slider
- Chat bubble visible in bottom-right
- Preview button opens `/` in new tab
- Push button saves JSON to disk

**Step 3: Commit**

```bash
git add src/app/studio/page.tsx
git commit -m "feat: rewrite studio page as visual editor with overlays"
```

---

## Task 10: Wire editor mode into HomepageContent

**Files:**
- Modify: `src/components/HomepageContent.tsx`

This task adds the actual editing affordances to the homepage content when in editor mode.

**Step 1: Add editor-mode styles and behaviors**

For each editable text element, conditionally add:
```typescript
const editor = useEditor();

// For text elements:
{editor.editorMode ? (
  <h2
    contentEditable
    suppressContentEditableWarning
    onBlur={(e) => editor.onTextEdit('hero.titleLine1', e.currentTarget.textContent || '')}
    className="... outline-dashed outline-2 outline-transparent hover:outline-blue-400/50 focus:outline-blue-400"
  >
    {hero.titleLine1}
  </h2>
) : (
  <h2 className="...">{hero.titleLine1}</h2>
)}

// For images:
<div onContextMenu={(e) => editor.editorMode && editor.onImageRightClick(e, `serviceTile.${index}`, tile.img)}>
  <Image ... />
</div>
```

Apply this pattern to:
- `hero.titleLine1` (h2)
- `hero.titleLine2` (h3)
- `hero.description` (p)
- `hero.primaryCta.label` (button text)
- `hero.secondaryCta.label` (button text)
- `serviceTiles[i].label` (h3)
- `serviceTiles[i].sub` (p)
- All homepage images (service tiles)

**Step 2: Commit**

```bash
git add src/components/HomepageContent.tsx
git commit -m "feat: wire contentEditable and image right-click into editor mode"
```

---

## Task 11: Add .env.local with Anthropic key

**Files:**
- Create: `.env.local` (gitignored)
- Modify: `.env.example`

**Step 1: Add ANTHROPIC_API_KEY to .env.example**

```
ANTHROPIC_API_KEY=sk-ant-...
```

**Step 2: Create .env.local with real key**

The user must provide their Anthropic API key. Ask before creating this file.

**Step 3: Commit .env.example only**

```bash
git add .env.example
git commit -m "docs: add ANTHROPIC_API_KEY to env example"
```

---

## Task 12: Final integration test

**Steps:**
1. `npm run dev` → open `http://localhost:3003/`
2. Verify homepage works normally (no regressions)
3. Open `http://localhost:3003/studio`
4. Click on hero title → edit text → blur → verify change persists
5. Right-click on service tile image → context menu appears → adjust scale slider
6. Change header color in toolbar → verify visual change
7. Click Preview → new tab opens with changes applied
8. Click Push → verify `public/site-overrides.json` and `backups/` created
9. Open chat widget → type "change le titre en TEST" → verify JSON patch
10. Click Reset → verify all overrides cleared

---

## Execution Order & Dependencies

```
Task 1 (useSiteContent) ─────┐
Task 2 (EditorContext) ───────┤
Task 6 (Push API) ────────────┤
Task 7 (Chat API) ────────────┤
                               ├──→ Task 3 (HomepageContent) ──→ Task 10 (wire editor) ──→ Task 9 (studio page) ──→ Task 12
Task 4 (EditorToolbar) ───────┤
Task 5 (ContextMenu) ─────────┤
Task 8 (ChatWidget) ──────────┤
Task 11 (.env) ────────────────┘
```

Tasks 1, 2, 4, 5, 6, 7, 8, 11 are independent and can be done in parallel.
Task 3 depends on Task 2.
Task 10 depends on Tasks 2, 3.
Task 9 depends on Tasks 2, 3, 4, 5, 8, 10.
Task 12 depends on everything.
