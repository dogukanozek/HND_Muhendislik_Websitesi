import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AboutSplit } from '@/components/sections/AboutSplit';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { FieldReels } from '@/components/sections/FieldReels';
import { ForeignTradeBand } from '@/components/sections/ForeignTradeBand';
import { Hero } from '@/components/sections/Hero';
import { IntroVideoModal } from '@/components/sections/IntroVideoModal';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { StatsBand } from '@/components/sections/StatsBand';
import { SuppliersSection } from '@/components/sections/SuppliersSection';
import type { Locale } from '@/i18n/routing';
import {
  getCompanyInfo,
  getFeaturedProjects,
  getFieldVideos,
  getProjects,
  getServices,
  getSuppliers,
} from '@/lib/content';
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

  const [company, services, projects, featuredProjects, fieldVideos, suppliers, tIntro] =
    await Promise.all([
      getCompanyInfo(),
      getServices(),
      getProjects(),
      getFeaturedProjects(),
      getFieldVideos(),
      getSuppliers(),
      getTranslations({ locale: resolvedLocale, namespace: 'home.introModal' }),
    ]);

  const introVideo = fieldVideos.find((video) => video.id === 'vid-bim-mep') ?? fieldVideos[0];

  const currentYear = new Date().getFullYear();
  const experienceYears = Math.max(1, currentYear - company.foundedYear);
  const totalAreaSqm = projects.reduce((sum, project) => sum + project.areaSqm, 0);

  return (
    <>
      {introVideo && (
        <IntroVideoModal
          src={introVideo.src}
          poster={introVideo.poster}
          title={tIntro('title')}
        />
      )}
      <Hero />
      <StatsBand
        locale={resolvedLocale}
        experienceYears={experienceYears}
        completedProjects={42}
        totalAreaSqm={totalAreaSqm}
        countriesServed={8}
      />
      <AboutSplit />
      <ServicesGrid locale={resolvedLocale} services={services} />
      <FeaturedProjects locale={resolvedLocale} projects={featuredProjects} />
      <FieldReels locale={resolvedLocale} videos={fieldVideos} />
      <SuppliersSection locale={resolvedLocale} suppliers={suppliers} />
      <ForeignTradeBand />
    </>
  );
}
