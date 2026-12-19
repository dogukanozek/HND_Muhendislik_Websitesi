'use client';

import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { PROJECT_FILTER_VALUES, type ProjectFilterValue } from './helpers';

interface ProjectFilterProps {
  activeCategory: ProjectFilterValue;
  onSelectCategory: (category: ProjectFilterValue) => void;
}

export function ProjectFilter({ activeCategory, onSelectCategory }: ProjectFilterProps) {
  const tPage = useTranslations('projectsPage');
  const tCategories = useTranslations('home.categories');

  const getLabel = (value: ProjectFilterValue): string => {
    if (value === 'all') {
      return tPage('allCategories');
    }
    return tCategories(value);
  };

  return (
    <div
      role="tablist"
      aria-label="Project categories"
      className="flex flex-wrap gap-6 border-b border-border-subtle"
    >
      {PROJECT_FILTER_VALUES.map((category) => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category)}
            className={`relative pb-4 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
              isActive ? 'text-brand-navy' : 'text-text-muted hover:text-brand-navy'
            }`}
          >
            {getLabel(category)}
            {isActive && (
              <motion.span
                layoutId="project-category-underline"
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="absolute inset-x-0 -bottom-px h-0.5 bg-accent-bronze"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
