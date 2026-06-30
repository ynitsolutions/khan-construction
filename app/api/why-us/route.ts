import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdmin } from '@/lib/auth';

export async function GET() {
  const result = await query('SELECT * FROM why_us WHERE is_active=true ORDER BY sort_order');
  return NextResponse.json(result.rows);
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  const { title, description, icon, sort_order } = body;
  const result = await query(
    `INSERT INTO why_us (title, description, icon, sort_order) VALUES ($1,$2,$3,$4) RETURNING *`,
    [title, description, icon, sort_order || 0]
  );
  return NextResponse.json(result.rows[0]);
}
