import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from '@/features/contact/ContactForm';
import enMessages from '@/i18n/en.json';

function renderForm() {
  return render(
    <NextIntlClientProvider locale="en" messages={enMessages}>
      <ContactForm />
    </NextIntlClientProvider>,
  );
}

describe('ContactForm', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows validation errors when submitted empty', async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByRole('button', { name: 'Send Inquiry' }));

    expect(await screen.findByText('Please enter at least 2 characters for your name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByText('Please check the consent box to proceed.')).toBeInTheDocument();
  });

  it('submits valid payload and renders preview success message', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true, previewMode: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    renderForm();

    await user.type(screen.getByLabelText(/Full Name/i), 'Deniz Kaya');
    await user.type(screen.getByLabelText(/Business Email/i), 'deniz@example.com');
    await user.type(screen.getByLabelText(/Subject/i), 'Industrial Proposal');
    await user.type(screen.getByLabelText(/Message/i), 'We need a structural proposal for a warehouse.');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Send Inquiry' }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    expect(
      await screen.findByText('Your message has been received. Our team will respond shortly.'),
    ).toBeInTheDocument();
  });

  it('renders error alert when API responds with failure', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: false, error: 'email_send_failed' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    renderForm();

    await user.type(screen.getByLabelText(/Full Name/i), 'Deniz Kaya');
    await user.type(screen.getByLabelText(/Business Email/i), 'deniz@example.com');
    await user.type(screen.getByLabelText(/Subject/i), 'Industrial Proposal');
    await user.type(screen.getByLabelText(/Message/i), 'We need a structural proposal for a warehouse.');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Send Inquiry' }));

    expect(
      await screen.findByText(
        'An error occurred while sending your message. Please verify your details and try again.',
      ),
    ).toBeInTheDocument();
  });
});
