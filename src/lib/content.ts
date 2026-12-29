import { companyData } from '@/data/company';
import { fieldVideosData } from '@/data/field-videos';
import { projectsData } from '@/data/projects';
import { servicesData } from '@/data/services';
import { suppliersData } from '@/data/suppliers';
import { isStrictNoSample } from './env';
import {
  companyInfoSchema,
  fieldVideoSchema,
  MAX_FEATURED_PROJECTS,
  projectSchema,
  serviceSchema,
  supplierSchema,
  type CompanyInfo,
  type FieldVideoItem,
  type Project,
  type Service,
  type Supplier,
} from './schemas';

export class SampleContentError extends Error {
  constructor(entity: string) {
    super(
      `Sample content detected in "${entity}" while STRICT_NO_SAMPLE or production mode is active.`,
    );
    this.name = 'SampleContentError';
  }
}

function assertNoSampleRecords(entity: string, hasSample: boolean, env: NodeJS.ProcessEnv): void {
  if (hasSample && isStrictNoSample(env)) {
    throw new SampleContentError(entity);
  }
}

function ensureUniqueSlugs(items: ReadonlyArray<{ slug: string }>, entity: string): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.slug)) {
      throw new Error(`Duplicate slug "${item.slug}" detected in ${entity}.`);
    }
    seen.add(item.slug);
  }
}

export async function getCompanyInfo(env: NodeJS.ProcessEnv = process.env): Promise<CompanyInfo> {
  const parsed = companyInfoSchema.parse(companyData);
  const containsSample =
    parsed.isSample ||
    parsed.phoneIsSample ||
    parsed.emailIsSample ||
    parsed.foundedYearIsSample;

  assertNoSampleRecords('company', containsSample, env);
  return parsed;
}

export async function getProjects(env: NodeJS.ProcessEnv = process.env): Promise<Project[]> {
  const parsed = projectSchema.array().parse(projectsData);
  ensureUniqueSlugs(parsed, 'projects');

  const containsSample = parsed.some((project) => project.isSample);
  assertNoSampleRecords('projects', containsSample, env);

  return [...parsed].sort((a, b) => b.year - a.year || a.title.tr.localeCompare(b.title.tr));
}

export async function getFeaturedProjects(
  env: NodeJS.ProcessEnv = process.env,
): Promise<Project[]> {
  const projects = await getProjects(env);
  return projects.filter((project) => project.featured).slice(0, MAX_FEATURED_PROJECTS);
}

export async function getProjectBySlug(
  slug: string,
  env: NodeJS.ProcessEnv = process.env,
): Promise<Project | null> {
  const projects = await getProjects(env);
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function getServices(env: NodeJS.ProcessEnv = process.env): Promise<Service[]> {
  const parsed = serviceSchema.array().parse(servicesData);
  ensureUniqueSlugs(parsed, 'services');

  const containsSample = parsed.some((service) => service.isSample);
  assertNoSampleRecords('services', containsSample, env);

  return [...parsed].sort((a, b) => a.order - b.order);
}

export async function getFieldVideos(): Promise<FieldVideoItem[]> {
  return fieldVideoSchema.array().parse(fieldVideosData);
}

export async function getSuppliers(): Promise<Supplier[]> {
  return supplierSchema.array().parse(suppliersData);
}

export async function hasSampleContent(env: NodeJS.ProcessEnv = process.env): Promise<boolean> {
  if (isStrictNoSample(env)) {
    return false;
  }

  const [company, projects, services] = await Promise.all([
    getCompanyInfo(env),
    getProjects(env),
    getServices(env),
  ]);

  return (
    company.isSample ||
    company.phoneIsSample ||
    company.emailIsSample ||
    company.foundedYearIsSample ||
    projects.some((project) => project.isSample) ||
    services.some((service) => service.isSample)
  );
}
