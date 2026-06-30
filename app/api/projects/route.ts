import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdmin } from '@/lib/auth';

export async function GET() {
  try {
    const result = await query(
      'SELECT * FROM projects WHERE is_active = true ORDER BY sort_order, created_at DESC'
    );
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const { title, description, category, location, year, image_url, image_public_id, is_featured, is_large, sort_order } = body;
    const result = await query(
      `INSERT INTO projects (title, description, category, location, year, image_url, image_public_id, is_featured, is_large, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [title, description, category, location, year, image_url, image_public_id, is_featured, is_large, sort_order || 0]
    );
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}
