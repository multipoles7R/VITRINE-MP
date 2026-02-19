import { NextResponse } from 'next/server';
import { readdir } from 'fs/promises';
import { join } from 'path';

interface ImageEntry {
  url: string;
  filename: string;
  source: string;
}

const IMAGE_SOURCES = [
  {
    id: 'downloads',
    label: 'Téléchargements (C:)',
    path: join(process.env.USERPROFILE || 'C:\\Users\\jerem_07fes6p', 'Downloads'),
  },
  {
    id: 'dropbox-selection',
    label: 'Dropbox — Sélection prioritaire',
    path: 'E:\\Dropbox\\7_APP_SANDOX\\MULTIPOLES_SITE_REFONTE\\assets\\selection-prioritaire',
  },
];

const IMAGE_EXT = /\.(png|jpg|jpeg|webp)$/i;

export async function GET() {
  const results: ImageEntry[] = [];
  const seen = new Set<string>();

  for (const source of IMAGE_SOURCES) {
    try {
      const files = await readdir(source.path);
      const images = files
        .filter(f => IMAGE_EXT.test(f))
        .filter(f => !f.includes('(1)')) // skip duplicates
        .sort();

      for (const f of images) {
        if (!seen.has(f)) {
          seen.add(f);
          results.push({
            url: `/api/images/${encodeURIComponent(source.id + ':' + f)}`,
            filename: f,
            source: source.id,
          });
        }
      }
    } catch {
      // source not accessible, skip
    }
  }

  return NextResponse.json({
    total: results.length,
    sources: IMAGE_SOURCES.map(s => ({ id: s.id, label: s.label })),
    images: results,
  });
}
