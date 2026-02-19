# Visual Editor - Design Document

## Scope
Homepage only. The `/studio` route renders the **exact same homepage** with editing overlays on top.

## Core Features

### 1. Inline Editing (overlaid on real homepage)
- Texts: click to edit (contentEditable), blue border when active
- Images: right-click context menu → change image / resize (scale slider)
- Buttons: right-click → edit text, edit link (later)
- Header bar: color picker + gradient toggle in toolbar

### 2. Toolbar (top, above the page)
- Color picker for header bar (logo bg follows automatically)
- Gradient toggle (flat vs gradient)
- Preview button: opens homepage in new tab with overrides, no editor UI
- Push button: saves overrides to `site-overrides.json` + timestamped backup
- Reset button: clears all overrides

### 3. Right-Click Context Menu
Custom React menu replacing browser context menu in editor mode:
- Edit text (if text element)
- Change image (if image) → file picker + image library
- Resize image (if image) → scale slider
- Edit link (if button) → later

### 4. Chatbot (bottom-right widget)
- Floating chat bubble, click to expand
- Connected to Claude API (Anthropic)
- Context-aware: knows current site structure and overrides
- User says "change hero title to X" → chatbot returns JSON patch → applied live
- User validates or cancels

### 5. Data Flow
- `useSiteContent` hook (existing, extended with header overrides)
- localStorage for live editing session
- Preview: new tab reads localStorage overrides
- Push: exports to `site-overrides.json` + backup `site-overrides-backup-{timestamp}.json`
- Claude Code reads the JSON and applies changes to source code

## Files to Modify/Create
- `src/app/studio/page.tsx` — complete rewrite to render real homepage with overlays
- `src/hooks/use-site-content.ts` — add header overrides (bgColor, gradient)
- `src/components/editor/EditorToolbar.tsx` — new
- `src/components/editor/ContextMenu.tsx` — new
- `src/components/editor/ChatWidget.tsx` — new
- `src/components/editor/EditableWrapper.tsx` — new (wraps elements with edit capabilities)
- `src/app/api/editor/push/route.ts` — new (saves overrides to file)
- `src/app/api/editor/chat/route.ts` — new (proxies to Claude API)
