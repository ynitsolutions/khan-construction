import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { sendEmailNotification, sendWhatsAppNotification } from '@/lib/notify';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, service, message } = body;
    if (!name || !phone) return NextResponse.json({ error: 'Name and phone required' }, { status: 400 });
    await query(
      `INSERT INTO contact_submissions (name, phone, service, message) VALUES ($1,$2,$3,$4)`,
      [name, phone, service, message]
    );

    // Send notifications (don't block response on these)
    sendEmailNotification(
      `New Contact Inquiry from ${name}`,
      `<h2>New Contact Form Submission</h2>
       <p><b>Name:</b> ${name}</p>
       <p><b>Phone:</b> ${phone}</p>
       <p><b>Service:</b> ${service || '—'}</p>
       <p><b>Message:</b> ${message || '—'}</p>`
    );
    sendWhatsAppNotification(
      `🔔 New Contact Inquiry\nName: ${name}\nPhone: ${phone}\nService: ${service || '—'}\nMessage: ${message || '—'}`
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to submit' }, { status: 500 });
  }
}

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const result = await query('SELECT * FROM contact_submissions ORDER BY created_at DESC');
  return NextResponse.json(result.rows);
}
