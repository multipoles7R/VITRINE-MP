import { NextRequest, NextResponse } from 'next/server';

// ---------------------------------------------------------------------------
// LOCAL rule-based editor — no external API needed
// ---------------------------------------------------------------------------

type Patch = Record<string, unknown>;

function buildResponse(text: string, patch?: Patch) {
  const content = patch
    ? `${text}\n\`\`\`json\n${JSON.stringify(patch, null, 2)}\n\`\`\``
    : text;
  return NextResponse.json({ content: [{ text: content }] });
}

const HELP_MSG = `Champs éditables disponibles :

**Hero**
- "titre 1 = VOTRE TEXTE" → hero.titleLine1
- "titre 2 = VOTRE TEXTE" → hero.titleLine2
- "description = VOTRE TEXTE" → hero.description
- "bouton principal = VOTRE TEXTE" → hero.primaryCta.label
- "bouton secondaire = VOTRE TEXTE" → hero.secondaryCta.label
- "lien principal = /url" → hero.primaryCta.href

**Header**
- "couleur header = #RRGGBB" → headerStyle.bgColor
- "gradient on/off" → headerStyle.gradient

**Services (0, 1 ou 2)**
- "service 1 titre = TEXTE" → serviceTiles[0].label
- "service 1 sous-titre = TEXTE" → serviceTiles[0].sub
- "service 1 zoom = 1.2" → serviceTiles[0].imageScale

Exemples :
  titre 1 = PACKAGING PREMIUM
  couleur header = #0B1023
  service 2 titre = PLV & Signalétique`;

function parseTileIndex(str: string): number {
  const n = parseInt(str, 10);
  if (!isNaN(n) && n >= 1 && n <= 3) return n - 1; // "service 1" → index 0
  return -1;
}

function parseCommand(userText: string, _overrides: unknown): { reply: string; patch?: Patch } {
  const t = userText.trim().toLowerCase();

  // Help
  if (/^(aide|help|\?|quels champs|champs dispo)/.test(t)) {
    return { reply: HELP_MSG };
  }

  // --- HERO ---

  // titre 1 = ...
  const titre1 = userText.match(/titre\s*(?:1|line\s*1|hero)?\s*[:=]\s*(.+)/i);
  if (titre1 && !/titre\s*2/.test(t)) {
    const val = titre1[1].trim();
    return { reply: `✅ titleLine1 → "${val}"`, patch: { hero: { titleLine1: val } } };
  }

  // titre 2 = ...
  const titre2 = userText.match(/titre\s*(?:2|line\s*2)\s*[:=]\s*(.+)/i);
  if (titre2) {
    const val = titre2[1].trim();
    return { reply: `✅ titleLine2 → "${val}"`, patch: { hero: { titleLine2: val } } };
  }

  // description = ...
  const desc = userText.match(/(?:description|sous[- ]titre\s*hero|accroche)\s*[:=]\s*(.+)/i);
  if (desc) {
    const val = desc[1].trim();
    return { reply: `✅ description → "${val}"`, patch: { hero: { description: val } } };
  }

  // bouton principal = ...
  const cta1Label = userText.match(/bouton\s*(?:principal|primaire|devis|contact)\s*[:=]\s*(.+)/i);
  if (cta1Label) {
    const val = cta1Label[1].trim();
    return { reply: `✅ primaryCta.label → "${val}"`, patch: { hero: { primaryCta: { label: val } } } };
  }

  // bouton secondaire = ...
  const cta2Label = userText.match(/bouton\s*(?:secondaire|second)\s*[:=]\s*(.+)/i);
  if (cta2Label) {
    const val = cta2Label[1].trim();
    return { reply: `✅ secondaryCta.label → "${val}"`, patch: { hero: { secondaryCta: { label: val } } } };
  }

  // lien principal = ...
  const cta1Href = userText.match(/(?:lien|href)\s*(?:principal|primaire)?\s*[:=]\s*(\S+)/i);
  if (cta1Href) {
    const val = cta1Href[1].trim();
    return { reply: `✅ primaryCta.href → "${val}"`, patch: { hero: { primaryCta: { href: val } } } };
  }

  // --- HEADER ---

  // couleur header = #hex
  const couleur = userText.match(/couleur\s*(?:header|fond)?\s*[:=]\s*(#[0-9a-fA-F]{3,8}|\w+)/i);
  if (couleur) {
    const val = couleur[1].trim();
    return { reply: `✅ headerStyle.bgColor → "${val}"`, patch: { headerStyle: { bgColor: val } } };
  }

  // gradient on/off
  if (/gradient\s*(on|activ|oui|true)/i.test(t)) {
    return { reply: `✅ gradient activé`, patch: { headerStyle: { gradient: true } } };
  }
  if (/gradient\s*(off|desactiv|non|false)/i.test(t)) {
    return { reply: `✅ gradient désactivé`, patch: { headerStyle: { gradient: false } } };
  }

  // --- SERVICE TILES ---

  // "service N titre = ..."
  const tileTitle = userText.match(/service\s+(\d)\s+(?:titre|label|nom)\s*[:=]\s*(.+)/i);
  if (tileTitle) {
    const idx = parseTileIndex(tileTitle[1]);
    if (idx >= 0) {
      const val = tileTitle[2].trim();
      const tiles: Patch[] = [{}, {}, {}];
      tiles[idx] = { label: val };
      return { reply: `✅ serviceTiles[${idx}].label → "${val}"`, patch: { serviceTiles: tiles } };
    }
  }

  // "service N sous-titre = ..."
  const tileSub = userText.match(/service\s+(\d)\s+(?:sous[- ]titre|sub|description)\s*[:=]\s*(.+)/i);
  if (tileSub) {
    const idx = parseTileIndex(tileSub[1]);
    if (idx >= 0) {
      const val = tileSub[2].trim();
      const tiles: Patch[] = [{}, {}, {}];
      tiles[idx] = { sub: val };
      return { reply: `✅ serviceTiles[${idx}].sub → "${val}"`, patch: { serviceTiles: tiles } };
    }
  }

  // "service N zoom = 1.2"
  const tileScale = userText.match(/service\s+(\d)\s+(?:zoom|scale|taille)\s*[:=]\s*([\d.]+)/i);
  if (tileScale) {
    const idx = parseTileIndex(tileScale[1]);
    if (idx >= 0) {
      const val = parseFloat(tileScale[2]);
      const tiles: Patch[] = [{}, {}, {}];
      tiles[idx] = { imageScale: val };
      return { reply: `✅ serviceTiles[${idx}].imageScale → ${val}`, patch: { serviceTiles: tiles } };
    }
  }

  // Fallback
  return {
    reply: `Je n'ai pas compris cette commande. Tapez **aide** pour voir les champs disponibles.\n\nCommande reçue : "${userText}"`,
  };
}

export async function POST(request: NextRequest) {
  try {
    const { messages, currentOverrides } = await request.json();
    const lastUser = [...messages].reverse().find((m: { role: string }) => m.role === 'user');
    if (!lastUser) {
      return buildResponse('Aucun message reçu.');
    }

    const { reply, patch } = parseCommand(lastUser.content as string, currentOverrides);
    return buildResponse(reply, patch);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
