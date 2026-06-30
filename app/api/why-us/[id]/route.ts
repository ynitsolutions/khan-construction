import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdmin } from '@/lib/auth';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const { title, description, icon, sort_order, is_active } = body;
  const result = await query(
    `UPDATE why_us SET title=$1, description=$2, icon=$3, sort_order=$4, is_active=$5 WHERE id=$6 RETURNING *`,
    [title, description, icon, sort_order, is_active, id]
  );
  return NextResponse.json(result.rows[0]);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  await query('DELETE FROM why_us WHERE id=$1', [id]);
  return NextResponse.json({ success: true });
}
