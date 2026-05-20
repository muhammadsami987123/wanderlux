import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const startedAt = Date.now();
  let db: { ok: boolean; latencyMs?: number; error?: string } = { ok: false };

  try {
    const t0 = Date.now();
    await prisma.$queryRaw`SELECT 1`;
    db = { ok: true, latencyMs: Date.now() - t0 };
  } catch (err) {
    db = { ok: false, error: err instanceof Error ? err.message : 'Unknown DB error' };
  }

  return NextResponse.json({
    status: db.ok ? 'ok' : 'degraded',
    db,
    uptimeMs: Date.now() - startedAt,
    env: process.env.NODE_ENV,
  });
}
