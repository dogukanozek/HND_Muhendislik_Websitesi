import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { DrawLine } from '@/components/motion/DrawLine';
import { Reveal } from '@/components/motion/Reveal';
import type { Locale } from '@/i18n/routing';
import { pickLocalized } from '@/lib/format';
import type { Supplier } from '@/lib/schemas';

interface SuppliersSectionProps {
  locale: Locale;
  suppliers: Supplier[];
}

export function SuppliersSection({ locale, suppliers }: SuppliersSectionProps) {
  const t = useTranslations('home.suppliers');

  return (
    <section className="border-b border-border-subtle bg-surface-card py-20 md:py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-accent-bronze uppercase">
            {t('eyebrow')}
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight font-medium text-brand-navy md:text-4xl">
            {t('heading')}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted md:text-base">
            {t('summary')}
          </p>
        </Reveal>

        <DrawLine className="mt-8 w-full" colorClassName="bg-border-subtle" />

        <div className="mt-10 grid grid-cols-2 gap-px border border-border-subtle bg-border-subtle sm:grid-cols-3 lg:grid-cols-4">
          {suppliers.map((supplier, index) => (
            <Reveal key={supplier.id} delay={index * 0.03} className="bg-surface-base">
              <div className="group flex h-full flex-col items-center justify-center px-5 py-8 text-center transition-colors hover:bg-surface-card">
                <span
                  className="font-sans text-xl font-extrabold tracking-tight transition-transform duration-300 group-hover:scale-[1.04] md:text-2xl"
                  style={{ color: supplier.accentColor }}
                >
                  {supplier.name}
                </span>
                <span className="mt-2.5 h-px w-8 bg-border-subtle transition-colors group-hover:bg-accent-bronze" />
                <p className="mt-2.5 text-xs leading-snug text-text-muted">
                  {pickLocalized(supplier.specialty, locale)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
