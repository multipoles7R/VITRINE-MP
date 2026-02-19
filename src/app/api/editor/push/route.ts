import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

export async function POST(request: NextRequest) {
  try {
    const overrides = await request.json();
    const projectRoot = process.cwd();

    // Save main file in public/
    const mainPath = join(projectRoot, 'public', 'site-overrides.json');
    await writeFile(mainPath, JSON.stringify(overrides, null, 2), 'utf-8');

    // Save timestamped backup
    const backupDir = join(projectRoot, 'backups');
    await mkdir(backupDir, { recursive: true });
    const ts = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = join(backupDir, `site-overrides-backup-${ts}.json`);
    await writeFile(backupPath, JSON.stringify(overrides, null, 2), 'utf-8');

    return NextResponse.json({ success: true, backup: `backups/site-overrides-backup-${ts}.json` });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
