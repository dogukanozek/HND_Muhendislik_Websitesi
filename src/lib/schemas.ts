import { z } from 'zod';

export const MAX_FEATURED_PROJECTS = 4;
export const MAX_TITLE_LENGTH = 70;
export const MAX_SUMMARY_LENGTH = 160;

export const SLUG_REGEX = /^[a-z0-9-]+$/;
export const TAX_NUMBER_REGEX = /^\d{10}$/;
export const IMAGE_PATH_REGEX = /^\/[a-z0-9/_-]+\.(webp|avif|jpg|png)$/;

export const localizedStringSchema = z.object({
  tr: z.string().trim().min(1),
  en: z.string().trim().min(1),
});

export const localizedTitleSchema = z.object({
  tr: z.string().trim().min(1).max(MAX_TITLE_LENGTH),
  en: z.string().trim().min(1).max(MAX_TITLE_LENGTH),
});

export const localizedSummarySchema = z.object({
  tr: z.string().trim().min(1).max(MAX_SUMMARY_LENGTH),
  en: z.string().trim().min(1).max(MAX_SUMMARY_LENGTH),
});

export const projectCategorySchema = z.enum([
  'construction',
  'engineering',
  'industrial',
  'foreign-trade',
]);

export const imagePathSchema = z
  .string()
  .regex(IMAGE_PATH_REGEX, 'Image path must be lowercase ASCII with .webp, .avif, .jpg, or .png');

export const companyInfoSchema = z.object({
  legalName: z.string().trim().min(1),
  shortName: z.string().trim().min(1),
  address: z.string().trim().min(1),
  city: z.string().trim().min(1),
  taxOffice: z.string().trim().min(1),
  taxNumber: z.string().regex(TAX_NUMBER_REGEX, 'Tax number (VKN) must be exactly 10 digits'),
  phone: z.string().trim().min(5),
  phoneIsSample: z.boolean(),
  email: z.string().email(),
  emailIsSample: z.boolean(),
  foundedYear: z.number().int().min(1900).max(2100),
  foundedYearIsSample: z.boolean(),
  showTaxInfoInFooter: z.boolean().default(false),
  isSample: z.boolean(),
});

export const projectMetricSchema = z.object({
  completedProjects: z.number().int().nonnegative(),
  totalAreaSqm: z.number().int().nonnegative(),
  countriesServed: z.number().int().nonnegative(),
});

export const projectSchema = z.object({
  id: z.string().trim().min(1),
  slug: z.string().regex(SLUG_REGEX, 'Slug must contain only lowercase ASCII letters, digits, and hyphens'),
  title: localizedTitleSchema,
  summary: localizedSummarySchema,
  description: localizedStringSchema,
  category: projectCategorySchema,
  location: localizedStringSchema,
  year: z.number().int().min(1950).max(2100),
  areaSqm: z.number().int().positive(),
  client: localizedStringSchema,
  coverImage: imagePathSchema,
  gallery: z.array(imagePathSchema).min(1),
  featured: z.boolean(),
  isSample: z.boolean(),
});

export const serviceSchema = z.object({
  id: z.string().trim().min(1),
  slug: z.string().regex(SLUG_REGEX, 'Slug must contain only lowercase ASCII letters, digits, and hyphens'),
  title: localizedTitleSchema,
  summary: localizedSummarySchema,
  capabilities: z.array(localizedStringSchema).min(1),
  order: z.number().int().nonnegative(),
  isSample: z.boolean(),
});

export const fieldVideoSchema = z.object({
  id: z.string().trim().min(1),
  src: z.string().regex(/^\/videos\/[a-z0-9/_-]+\.mp4$/),
  poster: imagePathSchema,
  category: localizedStringSchema,
  title: localizedStringSchema,
  caption: localizedStringSchema,
});

export const supplierSchema = z.object({
  id: z.string().trim().min(1),
  name: z.string().trim().min(1),
  specialty: localizedStringSchema,
  accentColor: z.string().trim().min(1),
});

export const contactFormSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(2000),
  consent: z.literal(true),
  turnstileToken: z.string().trim().min(1).optional(),
});

export type LocalizedString = z.infer<typeof localizedStringSchema>;
export type ProjectCategory = z.infer<typeof projectCategorySchema>;
export type CompanyInfo = z.infer<typeof companyInfoSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type FieldVideoItem = z.infer<typeof fieldVideoSchema>;
export type Supplier = z.infer<typeof supplierSchema>;
export type ContactFormInput = z.infer<typeof contactFormSchema>;
