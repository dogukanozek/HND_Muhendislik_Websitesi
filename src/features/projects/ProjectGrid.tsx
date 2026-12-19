'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/i18n/routing';
import type { Project } from '@/lib/schemas';
import { filterProjectsByCategory, type ProjectFilterValue } from './helpers';
import { ProjectCard } from './ProjectCard';
import { ProjectFilter } from './ProjectFilter';

interface ProjectGridProps {
  projects: Project[];
  locale: Locale;
}

export function ProjectGrid({ projects, locale }: ProjectGridProps) {
  const t = useTranslations('projectsPage');
  const [activeCategory, setActiveCategory] = useState<ProjectFilterValue>('all');

  const filtered = filterProjectsByCategory(projects, activeCategory);

  return (
    <div>
      <ProjectFilter
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {filtered.length === 0 ? (
        <div className="mt-10 border border-border-subtle bg-surface-card p-12 text-center">
          <p className="text-sm text-text-muted">{t('emptyState')}</p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
