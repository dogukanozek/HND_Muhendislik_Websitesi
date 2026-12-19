import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/layout/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProjectGrid } from '@/features/projects/ProjectGrid';
import type { Locale } from '@/i18n/routing';
import { getProjects } from '@/lib/content';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: 'projectsPage' });

  return buildPageMetadata({
    locale: resolvedLocale,
    pathname: '/projects',
    title: t('title'),
    description: t('description'),
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = locale as Locale;
  setRequestLocale(resolvedLocale);

  const [t, projects] = await Promise.all([
    getTranslations('projectsPage'),
    getProjects(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
      />
      <section className="py-16 md:py-24">
        <Container>
          <ProjectGrid projects={projects} locale={resolvedLocale} />
        </Container>
      </section>
    </>
  );
}
