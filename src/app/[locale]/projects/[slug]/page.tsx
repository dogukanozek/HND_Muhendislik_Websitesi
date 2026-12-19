import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/layout/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { Link } from '@/i18n/navigation';
import { LOCALES, type Locale } from '@/i18n/routing';
import { getProjectBySlug, getProjects } from '@/lib/content';
import { formatArea, pickLocalized } from '@/lib/format';
import { buildPageMetadata } from '@/lib/seo';

export async function generateStaticParams() {
  const projects = await getProjects();
  return LOCALES.flatMap((locale) =>
    projects.map((project) => ({
      locale,
      slug: project.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const resolvedLocale = locale as Locale;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return buildPageMetadata({
    locale: resolvedLocale,
    pathname: '/projects/[slug]',
    params: { slug: project.slug },
    title: pickLocalized(project.title, resolvedLocale),
    description: pickLocalized(project.summary, resolvedLocale),
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const resolvedLocale = locale as Locale;
  setRequestLocale(resolvedLocale);

  const [project, tPage, tCategories] = await Promise.all([
    getProjectBySlug(slug),
    getTranslations('projectsPage'),
    getTranslations('home.categories'),
  ]);

  if (!project) {
    notFound();
  }

  const specs = [
    { label: tPage('categoryLabel'), value: tCategories(project.category) },
    { label: tPage('locationLabel'), value: pickLocalized(project.location, resolvedLocale) },
    { label: tPage('yearLabel'), value: String(project.year) },
    { label: tPage('areaLabel'), value: formatArea(project.areaSqm, resolvedLocale) },
    { label: tPage('clientLabel'), value: pickLocalized(project.client, resolvedLocale) },
  ];

  return (
    <>
      <PageHeader
        eyebrow={tCategories(project.category)}
        title={pickLocalized(project.title, resolvedLocale)}
        description={pickLocalized(project.summary, resolvedLocale)}
      />

      <section className="py-16 md:py-24">
        <Container>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-brand-navy uppercase transition-colors hover:text-accent-bronze"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{tPage('backToArchive')}</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-subtle bg-brand-navy-soft">
                <Image
                  src={project.coverImage}
                  alt={pickLocalized(project.title, resolvedLocale)}
                  fill
                  priority
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover"
                />
              </div>

              <p className="mt-8 text-base leading-relaxed text-text-primary/90">
                {pickLocalized(project.description, resolvedLocale)}
              </p>

              {project.gallery.length > 1 && (
                <div className="mt-12">
                  <h2 className="font-serif text-2xl font-medium text-brand-navy">
                    {tPage('galleryHeading')}
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {project.gallery.map((imagePath, idx) => (
                      <div
                        key={imagePath}
                        className="relative aspect-[16/10] overflow-hidden border border-border-subtle bg-brand-navy-soft"
                      >
                        <Image
                          src={imagePath}
                          alt={`${pickLocalized(project.title, resolvedLocale)} ${idx + 1}`}
                          fill
                          sizes="(min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-border-subtle bg-surface-card p-7">
                <h2 className="font-serif text-xl font-medium text-brand-navy">
                  {tPage('specsHeading')}
                </h2>
                <dl className="mt-6 divide-y divide-border-subtle border-t border-border-subtle">
                  {specs.map((spec) => (
                    <div key={spec.label} className="py-4">
                      <dt className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-brand-navy tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
