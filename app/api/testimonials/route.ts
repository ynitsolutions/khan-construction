import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdmin } from '@/lib/auth';

export async function GET() {
  const result = await query('SELECT * FROM testimonials WHERE is_active=true ORDER BY sort_order');
  return NextResponse.json(result.rows);
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  const { client_name, client_location, review, rating, sort_order } = body;
  const result = await query(
    `INSERT INTO testimonials (client_name, client_location, review, rating, sort_order) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [client_name, client_location, review, rating || 5, sort_order || 0]
  );
  return NextResponse.json(result.rows[0]);
}
