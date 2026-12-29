import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import enMessages from '@/i18n/en.json';
import { getFeaturedProjects } from '@/lib/content';

vi.mock('@/i18n/navigation', () => ({
  Link: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string | { pathname: string; params?: { slug: string } };
    className?: string;
  }) => {
    const resolved =
      typeof href === 'string'
        ? href
        : href.params
          ? href.pathname.replace('[slug]', href.params.slug)
          : href.pathname;
    return (
      <a href={resolved} {...rest}>
        {children}
      </a>
    );
  },
}));

vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} />,
}));

describe('FeaturedProjects', () => {
  it('renders up to four signature project cards with links', async () => {
    const projects = await getFeaturedProjects({ NODE_ENV: 'test', STRICT_NO_SAMPLE: 'false' });

    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <FeaturedProjects locale="en" projects={projects} />
      </NextIntlClientProvider>,
    );

    const articles = screen.getAllByRole('article');
    expect(articles).toHaveLength(projects.length);
    expect(articles.length).toBeLessThanOrEqual(4);
    expect(
      screen.getByText('Multi-Unit Cascade Boiler Room & Gas Infrastructure'),
    ).toBeInTheDocument();
  });
});
