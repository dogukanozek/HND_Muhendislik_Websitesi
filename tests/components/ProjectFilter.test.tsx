import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it, vi } from 'vitest';
import { ProjectGrid } from '@/features/projects/ProjectGrid';
import enMessages from '@/i18n/en.json';
import { getProjects } from '@/lib/content';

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

describe('ProjectGrid and ProjectFilter', () => {
  it('filters projects by selected category and restores all', async () => {
    const user = userEvent.setup();
    const projects = await getProjects({ NODE_ENV: 'test', STRICT_NO_SAMPLE: 'false' });

    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <ProjectGrid projects={projects} locale="en" />
      </NextIntlClientProvider>,
    );

    expect(screen.getAllByRole('article')).toHaveLength(projects.length);

    await user.click(screen.getByRole('tab', { name: 'Foreign Trade' }));
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByText('International Mechanical Equipment Procurement')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'All' }));
    expect(screen.getAllByRole('article')).toHaveLength(projects.length);
  });
});
