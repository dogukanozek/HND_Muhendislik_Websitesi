import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/layout/Container';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getFeaturedProjects, getServices } from '@/lib/content';
import { formatArea, pickLocalized } from '@/lib/format';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'metadata' });

  return buildPageMetadata({
    locale: resolvedLocale,
    pathname: '/',
    title: t('title'),
    description: t('description'),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  setRequestLocale(resolvedLocale);

  const [tHome, services, featuredProjects] = await Promise.all([
    getTranslations('home'),
    getServices(),
    getFeaturedProjects(),
  ]);

  return (
    <div>
      <section className="border-b border-border-subtle bg-brand-navy py-24 text-surface-base md:py-32">
        <Container>
          <p className="text-xs font-medium tracking-[0.2em] text-accent-bronze uppercase">
            {tHome('eyebrow')}
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-tight font-medium tracking-tight md:text-5xl">
            {tHome('heading')}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-surface-base/80 md:text-lg">
            {tHome('summary')}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="border border-surface-base bg-surface-base px-6 py-3 text-xs font-semibold tracking-wider text-brand-navy uppercase transition-colors hover:bg-transparent hover:text-surface-base"
            >
              {tHome('primaryCta')}
            </Link>
            <Link
              href="/corporate"
              className="border border-surface-base/40 px-6 py-3 text-xs font-semibold tracking-wider text-surface-base uppercase transition-colors hover:border-surface-base"
            >
              {tHome('secondaryCta')}
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <p className="text-xs font-medium tracking-[0.16em] text-text-muted uppercase">
            {tHome('statusNote')}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article key={service.id} className="bg-surface-card p-6">
                <h2 className="font-serif text-lg font-medium text-brand-navy">
                  {pickLocalized(service.title, resolvedLocale)}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {pickLocalized(service.summary, resolvedLocale)}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="border border-border-subtle bg-surface-card p-5"
              >
                <p className="text-[11px] font-medium tracking-[0.14em] text-accent-bronze uppercase tabular-nums">
                  {project.year} · {formatArea(project.areaSqm, resolvedLocale)}
                </p>
                <h3 className="mt-2 font-serif text-base font-medium text-brand-navy">
                  {pickLocalized(project.title, resolvedLocale)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  {pickLocalized(project.location, resolvedLocale)}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
