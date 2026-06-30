import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdmin } from '@/lib/auth';

export async function GET() {
  const result = await query('SELECT key, value FROM site_settings');
  const settings: Record<string, string> = {};
  result.rows.forEach((row) => { settings[row.key] = row.value; });
  return NextResponse.json(settings);
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  // body is { key: value, ... }
  for (const [key, value] of Object.entries(body)) {
    await query(
      `INSERT INTO site_settings (key, value, updated_at) VALUES ($1,$2,NOW())
       ON CONFLICT (key) DO UPDATE SET value=$2, updated_at=NOW()`,
      [key, value]
    );
  }
  return NextResponse.json({ success: true });
}
