import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { DrawLine } from '@/components/motion/DrawLine';
import { Reveal } from '@/components/motion/Reveal';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { pickLocalized } from '@/lib/format';
import type { Service } from '@/lib/schemas';

interface ServicesGridProps {
  locale: Locale;
  services: Service[];
}

export function ServicesGrid({ locale, services }: ServicesGridProps) {
  const t = useTranslations('home.services');

  return (
    <section className="border-b border-border-subtle bg-surface-card py-20 md:py-28">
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
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.14em] text-brand-navy uppercase transition-colors hover:text-accent-bronze"
          >
            <span>{t('cta')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <DrawLine className="mt-8 w-full" colorClassName="bg-border-subtle" />

        <div className="mt-10 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06} className="bg-surface-card">
              <article className="flex h-full flex-col p-7 transition-colors hover:bg-surface-base">
                <p className="text-xs font-medium tracking-[0.16em] text-accent-bronze tabular-nums">
                  0{index + 1}
                </p>
                <h3 className="mt-5 font-serif text-xl font-medium text-brand-navy">
                  {pickLocalized(service.title, locale)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {pickLocalized(service.summary, locale)}
                </p>

                <ul className="mt-6 space-y-2 border-t border-border-subtle pt-5 text-xs text-text-primary/85">
                  {service.capabilities.map((capability) => (
                    <li key={capability.en} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 bg-accent-bronze"
                      />
                      <span>{pickLocalized(capability, locale)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
