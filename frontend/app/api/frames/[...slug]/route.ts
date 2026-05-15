import fs from 'fs/promises';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';

const FRAME_DIR = path.join(process.cwd(), 'frames');
const MIME_TYPES: Record<string, string> = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png'
};

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug?: string[] }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug || [];
  if (slug.length === 0) {
    return NextResponse.json({ error: 'Frame name required' }, { status: 400 });
  }

  const safeName = slug.join('/');
  const resolvedPath = path.resolve(FRAME_DIR, safeName);
  if (!resolvedPath.startsWith(FRAME_DIR)) {
    return NextResponse.json({ error: 'Invalid frame path' }, { status: 400 });
  }

  try {
    const extension = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[extension] || 'application/octet-stream';
    const fileBuffer = await fs.readFile(resolvedPath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600, immutable'
      }
    });
  } catch (error) {
    return NextResponse.json({ error: 'Frame not found' }, { status: 404 });
  }
}
