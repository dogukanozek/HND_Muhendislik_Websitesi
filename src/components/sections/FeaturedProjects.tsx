import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { DrawLine } from '@/components/motion/DrawLine';
import { Reveal } from '@/components/motion/Reveal';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { formatArea, pickLocalized } from '@/lib/format';
import type { Project } from '@/lib/schemas';

interface FeaturedProjectsProps {
  locale: Locale;
  projects: Project[];
}

export function FeaturedProjects({ locale, projects }: FeaturedProjectsProps) {
  const t = useTranslations('home.featuredProjects');
  const tCategories = useTranslations('home.categories');

  return (
    <section className="border-b border-border-subtle bg-surface-base py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.2em] text-accent-bronze uppercase">
              {t('eyebrow')}
            </p>
            <h2 className="mt-4 max-w-xl font-serif text-3xl leading-tight font-medium text-brand-navy md:text-4xl">
              {t('heading')}
            </h2>
          </Reveal>

          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.14em] text-brand-navy uppercase transition-colors hover:text-accent-bronze"
          >
            <span>{t('cta')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <DrawLine className="mt-8 w-full" colorClassName="bg-border-subtle" />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.07}>
              <article className="group flex h-full flex-col border border-border-subtle bg-surface-card">
                <Link
                  href={{ pathname: '/projects/[slug]', params: { slug: project.slug } }}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-brand-navy-soft"
                >
                  <Image
                    src={project.coverImage}
                    alt={pickLocalized(project.title, locale)}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-[0.14em] uppercase">
                    <span className="text-accent-bronze">{tCategories(project.category)}</span>
                    <span className="text-text-muted tabular-nums">
                      {project.year} · {formatArea(project.areaSqm, locale)}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl leading-snug font-medium text-brand-navy">
                    <Link
                      href={{ pathname: '/projects/[slug]', params: { slug: project.slug } }}
                      className="transition-colors hover:text-accent-bronze"
                    >
                      {pickLocalized(project.title, locale)}
                    </Link>
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
                    {pickLocalized(project.summary, locale)}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                    <span className="text-xs text-text-muted">
                      {pickLocalized(project.location, locale)}
                    </span>
                    <Link
                      href={{ pathname: '/projects/[slug]', params: { slug: project.slug } }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-brand-navy uppercase transition-colors hover:text-accent-bronze"
                    >
                      <span>{t('viewDetail')}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
