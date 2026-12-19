import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default('https://example.com'),
  STRICT_NO_SAMPLE: z.enum(['true', 'false']).optional(),
  VERCEL_ENV: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  CONTACT_FROM_EMAIL: z.string().optional(),
  CONTACT_TO_EMAIL: z.string().optional(),
  TURNSTILE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().optional(),
  NEXT_PUBLIC_ANALYTICS_DOMAIN: z.string().optional(),
});

export type AppEnv = z.infer<typeof envSchema>;

export function getEnv(source: NodeJS.ProcessEnv = process.env): AppEnv {
  return envSchema.parse(source);
}

export function isStrictNoSample(source: NodeJS.ProcessEnv = process.env): boolean {
  return source.STRICT_NO_SAMPLE === 'true' || source.VERCEL_ENV === 'production';
}

export function getSiteUrl(source: NodeJS.ProcessEnv = process.env): string {
  const env = getEnv(source);
  return env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, '');
}
