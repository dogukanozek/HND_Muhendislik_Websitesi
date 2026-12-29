import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import { Hero } from '@/components/sections/Hero';
import enMessages from '@/i18n/en.json';

vi.mock('@/i18n/navigation', () => ({
  Link: ({ children, href, ...rest }: { children: React.ReactNode; href: string; className?: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} />,
}));

describe('Hero', () => {
  it('renders first slide with 01 / 03 indicator and advances on next button click', async () => {
    const user = userEvent.setup();

    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <Hero />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'End-to-end mechanical, heating, and ventilation solutions',
    );
    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText('03')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Next slide' }));
    expect(screen.getByText('02')).toBeInTheDocument();
  });
});
