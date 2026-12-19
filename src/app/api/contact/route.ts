import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactFormSchema } from '@/lib/schemas';

async function verifyTurnstileToken(token: string | undefined, secret: string): Promise<boolean> {
  if (!token) {
    return false;
  }

  const formData = new FormData();
  formData.append('secret', secret);
  formData.append('response', token);

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    return false;
  }

  const result = (await response.json()) as { success?: boolean };
  return Boolean(result.success);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'validation_failed', details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const payload = parsed.data;
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;

  if (turnstileSecret) {
    const validToken = await verifyTurnstileToken(payload.turnstileToken, turnstileSecret);
    if (!validToken) {
      return NextResponse.json({ ok: false, error: 'turnstile_failed' }, { status: 403 });
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!resendApiKey || !fromEmail || !toEmail) {
    return NextResponse.json({ ok: true, previewMode: true }, { status: 200 });
  }

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: payload.email,
      subject: `[Website] ${payload.subject}`,
      text: [
        `Name: ${payload.name}`,
        `Company: ${payload.company || '-'}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone || '-'}`,
        '',
        payload.message,
      ].join('\n'),
    });

    if (error) {
      return NextResponse.json({ ok: false, error: 'email_send_failed' }, { status: 502 });
    }

    return NextResponse.json({ ok: true, previewMode: false }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, error: 'email_service_error' }, { status: 500 });
  }
}
