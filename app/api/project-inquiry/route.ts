import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { sendEmailNotification, sendWhatsAppNotification } from '@/lib/notify';

export async function POST(req: NextRequest) {
  try {
    const b = await req.json();
    await query(
      `INSERT INTO project_inquiries (
        full_name, mobile, whatsapp, email, city, state,
        site_address, landmark, map_link, plot_size, dimensions, facing, corner_plot,
        project_type, floors, basement, lift, parking, terrace,
        plot_area, built_area, covered_area, open_area, budget_min, budget_max, package_pref,
        services_required, cement, steel, tiles, sanitary, finish_level,
        timeline, contact_mode, site_visit_date, site_visit_time, message
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,
        $20,$21,$22,$23,$24,$25,$26,$27,$28,$29,$30,$31,$32,$33,$34,$35,$36,$37
      )`,
      [
        b.full_name, b.mobile, b.whatsapp, b.email, b.city, b.state,
        b.site_address, b.landmark, b.map_link, b.plot_size, b.dimensions, b.facing, b.corner_plot,
        b.project_type, b.floors, b.basement, b.lift, b.parking, b.terrace,
        b.plot_area, b.built_area, b.covered_area, b.open_area, b.budget_min, b.budget_max, b.package_pref,
        Array.isArray(b.services_required) ? b.services_required.join(', ') : b.services_required,
        b.cement, b.steel, b.tiles, b.sanitary, b.finish_level,
        b.timeline, b.contact_mode, b.site_visit_date, b.site_visit_time, b.message,
      ]
    );

    // Send notifications
    const servicesStr = Array.isArray(b.services_required) ? b.services_required.join(', ') : (b.services_required || '—');
    sendEmailNotification(
      `🏗️ New Project Request from ${b.full_name}`,
      `<h2>New Project Inquiry — Khan Construction</h2>
       <p><b>Name:</b> ${b.full_name}</p>
       <p><b>Mobile:</b> ${b.mobile}</p>
       <p><b>WhatsApp:</b> ${b.whatsapp || '—'}</p>
       <p><b>Email:</b> ${b.email || '—'}</p>
       <p><b>City/State:</b> ${[b.city, b.state].filter(Boolean).join(', ') || '—'}</p>
       <p><b>Project Type:</b> ${b.project_type || '—'}</p>
       <p><b>Floors:</b> ${b.floors || '—'}</p>
       <p><b>Budget:</b> ₹${b.budget_min || '—'} – ₹${b.budget_max || '—'}</p>
       <p><b>Package:</b> ${b.package_pref || '—'}</p>
       <p><b>Services:</b> ${servicesStr}</p>
       <p><b>Timeline:</b> ${b.timeline || '—'}</p>
       <p><b>Site Address:</b> ${b.site_address || '—'}</p>
       <p><b>Message:</b> ${b.message || '—'}</p>`
    );
    sendWhatsAppNotification(
      `🏗️ New Project Request!\nName: ${b.full_name}\nMobile: ${b.mobile}\nType: ${b.project_type || '—'}\nBudget: ₹${b.budget_min || '—'}-₹${b.budget_max || '—'}\nCity: ${b.city || '—'}\nTimeline: ${b.timeline || '—'}`
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Project inquiry error:', error);
    return NextResponse.json({ error: 'Failed to submit' }, { status: 500 });
  }
}

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const result = await query('SELECT * FROM project_inquiries ORDER BY created_at DESC');
  return NextResponse.json(result.rows);
}
