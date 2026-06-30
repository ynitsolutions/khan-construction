import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendEmailNotification(subject: string, html: string) {
  if (!resend || !process.env.NOTIFY_EMAIL) {
    console.log('Email notification skipped — RESEND_API_KEY or NOTIFY_EMAIL not set');
    return;
  }
  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'Khan Construction <onboarding@resend.dev>',
      to: process.env.NOTIFY_EMAIL,
      subject,
      html,
    });
  } catch (err) {
    console.error('Email notification failed:', err);
  }
}

export async function sendWhatsAppNotification(message: string) {
  const phone = process.env.CALLMEBOT_PHONE;
  const apikey = process.env.CALLMEBOT_APIKEY;
  if (!phone || !apikey) {
    console.log('WhatsApp notification skipped — CALLMEBOT_PHONE or CALLMEBOT_APIKEY not set');
    return;
  }
  try {
    const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${encodeURIComponent(message)}&apikey=${apikey}`;
    await fetch(url);
  } catch (err) {
    console.error('WhatsApp notification failed:', err);
  }
}
