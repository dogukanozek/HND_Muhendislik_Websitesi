import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { formatArea, pickLocalized } from '@/lib/format';
import type { Project } from '@/lib/schemas';

interface ProjectCardProps {
  project: Project;
  locale: Locale;
}

export function ProjectCard({ project, locale }: ProjectCardProps) {
  const tCategories = useTranslations('home.categories');
  const tFeatured = useTranslations('home.featuredProjects');

  return (
    <article className="group flex h-full flex-col border border-border-subtle bg-surface-card">
      <Link
        href={{ pathname: '/projects/[slug]', params: { slug: project.slug } }}
        className="relative aspect-[16/10] w-full overflow-hidden bg-brand-navy-soft"
      >
        <Image
          src={project.coverImage}
          alt={pickLocalized(project.title, locale)}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-[0.14em] uppercase">
          <span className="text-accent-bronze">{tCategories(project.category)}</span>
          <span className="text-text-muted tabular-nums">
            {project.year} · {formatArea(project.areaSqm, locale)}
          </span>
        </div>

        <h2 className="mt-3 font-serif text-xl leading-snug font-medium text-brand-navy">
          <Link
            href={{ pathname: '/projects/[slug]', params: { slug: project.slug } }}
            className="transition-colors hover:text-accent-bronze"
          >
            {pickLocalized(project.title, locale)}
          </Link>
        </h2>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-text-muted">
          {pickLocalized(project.summary, locale)}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
          <span className="text-xs text-text-muted">{pickLocalized(project.location, locale)}</span>
          <Link
            href={{ pathname: '/projects/[slug]', params: { slug: project.slug } }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-brand-navy uppercase transition-colors hover:text-accent-bronze"
          >
            <span>{tFeatured('viewDetail')}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
