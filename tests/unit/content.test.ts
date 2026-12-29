import { describe, expect, it } from 'vitest';
import {
  getCompanyInfo,
  getFeaturedProjects,
  getProjectBySlug,
  getProjects,
  getServices,
  hasSampleContent,
  SampleContentError,
} from '@/lib/content';
import { MAX_FEATURED_PROJECTS } from '@/lib/schemas';

const previewEnv: NodeJS.ProcessEnv = {
  NODE_ENV: 'test',
  STRICT_NO_SAMPLE: 'false',
};

describe('content adapter', () => {
  it('returns projects sorted by year descending', async () => {
    const projects = await getProjects(previewEnv);
    expect(projects.length).toBeGreaterThan(0);

    for (let i = 1; i < projects.length; i += 1) {
      const previous = projects[i - 1];
      const current = projects[i];
      expect(previous!.year).toBeGreaterThanOrEqual(current!.year);
    }
  });

  it('caps featured projects to MAX_FEATURED_PROJECTS and includes only featured items', async () => {
    const featured = await getFeaturedProjects(previewEnv);
    expect(featured.length).toBeLessThanOrEqual(MAX_FEATURED_PROJECTS);
    expect(featured.every((project) => project.featured)).toBe(true);
  });

  it('returns matching project by slug and null when missing', async () => {
    const found = await getProjectBySlug('kaskad-kazan-dairesi-kurulumu', previewEnv);
    expect(found).not.toBeNull();
    expect(found?.slug).toBe('kaskad-kazan-dairesi-kurulumu');

    const missing = await getProjectBySlug('non-existent-project', previewEnv);
    expect(missing).toBeNull();
  });

  it('returns ordered services', async () => {
    const services = await getServices(previewEnv);
    expect(services).toHaveLength(4);
    expect(services[0]!.order).toBeLessThan(services[3]!.order);
  });

  it('throws SampleContentError when STRICT_NO_SAMPLE=true', async () => {
    const strictEnv: NodeJS.ProcessEnv = { NODE_ENV: 'test', STRICT_NO_SAMPLE: 'true' };

    await expect(getCompanyInfo(strictEnv)).rejects.toThrow(SampleContentError);
    await expect(getProjects(strictEnv)).rejects.toThrow(SampleContentError);
    await expect(getServices(strictEnv)).rejects.toThrow(SampleContentError);
  });

  it('allows sample content on VERCEL_ENV=production unless STRICT_NO_SAMPLE=true', async () => {
    const vercelDemoEnv: NodeJS.ProcessEnv = { NODE_ENV: 'production', VERCEL_ENV: 'production' };
    await expect(hasSampleContent(vercelDemoEnv)).resolves.toBe(true);

    const vercelStrictEnv: NodeJS.ProcessEnv = {
      NODE_ENV: 'production',
      VERCEL_ENV: 'production',
      STRICT_NO_SAMPLE: 'true',
    };
    await expect(getCompanyInfo(vercelStrictEnv)).rejects.toThrow(SampleContentError);
    await expect(getProjects(vercelStrictEnv)).rejects.toThrow(SampleContentError);
  });

  it('reports sample content presence accurately in preview mode', async () => {
    await expect(hasSampleContent(previewEnv)).resolves.toBe(true);
  });
});
