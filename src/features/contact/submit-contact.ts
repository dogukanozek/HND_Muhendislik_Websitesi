import type { ContactFormInput } from './contact-schema';

export interface SubmitContactResult {
  ok: boolean;
  previewMode?: boolean;
  error?: string;
}

export async function submitContact(payload: ContactFormInput): Promise<SubmitContactResult> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    previewMode?: boolean;
    error?: string;
  };

  if (!response.ok || !data.ok) {
    return {
      ok: false,
      error: data.error ?? 'request_failed',
    };
  }

  return {
    ok: true,
    previewMode: Boolean(data.previewMode),
  };
}
