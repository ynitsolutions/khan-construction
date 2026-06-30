import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { uploadImage } from '@/lib/cloudinary';

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const { dataUri, folder } = body;
    if (!dataUri) return NextResponse.json({ error: 'No image data' }, { status: 400 });
    const result = await uploadImage(dataUri, folder || 'khan-construction');
    return NextResponse.json(result);
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}