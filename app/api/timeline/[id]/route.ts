import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdmin } from '@/lib/auth';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const { year, title, description, icon, sort_order } = body;
  const result = await query(
    `UPDATE timeline SET year=$1, title=$2, description=$3, icon=$4, sort_order=$5 WHERE id=$6 RETURNING *`,
    [year, title, description, icon, sort_order, id]
  );
  return NextResponse.json(result.rows[0]);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  await query('DELETE FROM timeline WHERE id=$1', [id]);
  return NextResponse.json({ success: true });
}
