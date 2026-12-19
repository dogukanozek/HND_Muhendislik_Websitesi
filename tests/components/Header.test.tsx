import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import { Header } from '@/components/layout/Header';
import enMessages from '@/i18n/en.json';

vi.mock('@/i18n/navigation', () => ({
  Link: ({
    children,
    href,
    locale,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
    locale?: string;
    className?: string;
    onClick?: () => void;
    'aria-current'?: 'true' | undefined;
  }) => (
    <a href={locale ? `/${locale}${href === '/' ? '' : href}` : href} {...rest}>
      {children}
    </a>
  ),
  usePathname: () => '/',
}));

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} />,
}));

function renderHeader() {
  return render(
    <NextIntlClientProvider locale="en" messages={enMessages}>
      <Header locale="en" />
    </NextIntlClientProvider>,
  );
}

describe('Header', () => {
  it('renders five primary navigation links and language switcher', () => {
    renderHeader();

    expect(screen.getByRole('link', { name: 'Corporate' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Services' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Foreign Trade' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'TR' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'EN' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Request a Quote' })).toBeInTheDocument();
  });

  it('opens mobile menu on button click and closes on Escape', async () => {
    const user = userEvent.setup();
    renderHeader();

    const openButton = screen.getByRole('button', { name: 'Open menu' });
    expect(openButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(openButton);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
  });
});
