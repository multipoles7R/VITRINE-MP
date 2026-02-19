import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import { join } from 'path';

const SOURCE_PATHS: Record<string, string> = {
  'downloads': join(process.env.USERPROFILE || 'C:\\Users\\jerem_07fes6p', 'Downloads'),
  'dropbox-selection': 'E:\\Dropbox\\7_APP_SANDOX\\MULTIPOLES_SITE_REFONTE\\assets\\selection-prioritaire',
};

const CONTENT_TYPES: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;
  const decoded = decodeURIComponent(filename);

  // Parse "source:filename" format
  const colonIdx = decoded.indexOf(':');
  if (colonIdx === -1) {
    return NextResponse.json({ error: 'Invalid format' }, { status: 400 });
  }

  const sourceId = decoded.slice(0, colonIdx);
  const fname = decoded.slice(colonIdx + 1);

  // Validate source
  const basePath = SOURCE_PATHS[sourceId];
  if (!basePath) {
    return NextResponse.json({ error: 'Unknown source' }, { status: 404 });
  }

  // Security: prevent path traversal
  if (fname.includes('..') || fname.includes('/') || fname.includes('\\')) {
    return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
  }

  const filePath = join(basePath, fname);
  const ext = fname.split('.').pop()?.toLowerCase() || '';
  const contentType = CONTENT_TYPES[ext] || 'application/octet-stream';

  try {
    const buffer = await readFile(filePath);

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
}
