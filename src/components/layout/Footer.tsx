import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { CompanyInfo } from '@/lib/schemas';
import { Container } from './Container';

interface FooterProps {
  company: CompanyInfo;
}

export function Footer({ company }: FooterProps) {
  const tNav = useTranslations('nav');
  const tFooter = useTranslations('footer');
  const tCommon = useTranslations('common');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-surface-base">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 border-b border-surface-base/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/images/brand/hand-logo-light.png"
              alt={company.shortName}
              width={852}
              height={304}
              className="h-14 w-auto"
            />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-surface-base/75">
              {tFooter('tagline')}
            </p>
            <p className="mt-6 text-xs font-medium tracking-wide text-accent-bronze uppercase">
              {company.legalName}
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-accent-bronze uppercase">
              {tFooter('navigationHeading')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-surface-base/80">
              <li>
                <Link href="/corporate" className="transition-colors hover:text-surface-base">
                  {tNav('corporate')}
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-surface-base">
                  {tNav('services')}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition-colors hover:text-surface-base">
                  {tNav('projects')}
                </Link>
              </li>
              <li>
                <Link href="/foreign-trade" className="transition-colors hover:text-surface-base">
                  {tNav('foreignTrade')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-surface-base">
                  {tNav('contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-accent-bronze uppercase">
              {tFooter('legalHeading')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-surface-base/80">
              <li>
                <Link href="/legal" className="transition-colors hover:text-surface-base">
                  {tFooter('privacy')}
                </Link>
              </li>
              <li>
                <Link href="/legal" className="transition-colors hover:text-surface-base">
                  {tFooter('cookies')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-accent-bronze uppercase">
              {tFooter('contactHeading')}
            </h2>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-surface-base/80">
              <p className="leading-relaxed">{company.address}</p>
              <p>
                <a
                  href={`tel:${company.phone.replace(/\s+/g, '')}`}
                  className="tabular-nums transition-colors hover:text-surface-base"
                >
                  {company.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${company.email}`}
                  className="transition-colors hover:text-surface-base"
                >
                  {company.email}
                </a>
              </p>
              {company.showTaxInfoInFooter && (
                <p className="pt-2 text-xs text-surface-base/60 tabular-nums">
                  {tFooter('taxOfficeLabel')}: {company.taxOffice} · {tFooter('taxNumberLabel')}:{' '}
                  {company.taxNumber}
                </p>
              )}
            </address>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-surface-base/60 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {company.legalName}. {tCommon('allRightsReserved')}
          </p>
          <p className="tabular-nums">Istanbul, TR</p>
        </div>
      </Container>
    </footer>
  );
}
