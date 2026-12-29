import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it } from 'vitest';
import { IntroVideoModal } from '@/components/sections/IntroVideoModal';
import enMessages from '@/i18n/en.json';

describe('IntroVideoModal', () => {
  it('opens on mount and closes when close button is clicked', async () => {
    const user = userEvent.setup();

    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <IntroVideoModal
          src="/videos/media/field-bim-mep-model.mp4"
          poster="/videos/media/field-bim-mep-model.webp"
          title="HAND Construction & Engineering — Mechanical Systems"
        />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close intro video' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
