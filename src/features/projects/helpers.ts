import type { Project, ProjectCategory } from '@/lib/schemas';

export type ProjectFilterValue = 'all' | ProjectCategory;

export const PROJECT_FILTER_VALUES: readonly ProjectFilterValue[] = [
  'all',
  'construction',
  'engineering',
  'industrial',
  'foreign-trade',
];

export function filterProjectsByCategory(
  projects: readonly Project[],
  category: ProjectFilterValue,
): Project[] {
  if (category === 'all') {
    return [...projects];
  }

  return projects.filter((project) => project.category === category);
}
