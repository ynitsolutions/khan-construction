import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdmin } from '@/lib/auth';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  try {
    const body = await req.json();
    const { title, description, category, location, year, image_url, image_public_id, is_featured, is_large, sort_order, is_active } = body;
    const result = await query(
      `UPDATE projects SET title=$1, description=$2, category=$3, location=$4, year=$5,
       image_url=$6, image_public_id=$7, is_featured=$8, is_large=$9, sort_order=$10,
       is_active=$11, updated_at=NOW() WHERE id=$12 RETURNING *`,
      [title, description, category, location, year, image_url, image_public_id, is_featured, is_large, sort_order, is_active, id]
    );
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  try {
    await query('DELETE FROM projects WHERE id=$1', [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}
