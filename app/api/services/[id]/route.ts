import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdmin } from '@/lib/auth';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  try {
    const body = await req.json();
    const { title, description, icon, image_url, image_public_id, is_featured, sort_order, is_active } = body;
    const result = await query(
      `UPDATE services SET title=$1, description=$2, icon=$3, image_url=$4, image_public_id=$5,
       is_featured=$6, sort_order=$7, is_active=$8, updated_at=NOW() WHERE id=$9 RETURNING *`,
      [title, description, icon, image_url, image_public_id, is_featured, sort_order, is_active, id]
    );
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to update service' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  try {
    await query('DELETE FROM services WHERE id=$1', [id]);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to delete service' }, { status: 500 });
  }
}
