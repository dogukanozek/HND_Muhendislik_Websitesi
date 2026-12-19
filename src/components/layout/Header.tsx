'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import type { AppPathname, Locale } from '@/i18n/routing';
import { Container } from './Container';

interface NavItem {
  href: Exclude<AppPathname, '/projects/[slug]' | '/legal'>;
  labelKey: 'corporate' | 'services' | 'projects' | 'foreignTrade' | 'contact';
}

const NAV_ITEMS: NavItem[] = [
  { href: '/corporate', labelKey: 'corporate' },
  { href: '/services', labelKey: 'services' },
  { href: '/projects', labelKey: 'projects' },
  { href: '/foreign-trade', labelKey: 'foreignTrade' },
  { href: '/contact', labelKey: 'contact' },
];

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const otherLocale: Locale = locale === 'tr' ? 'en' : 'tr';

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface-base/95">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-baseline gap-2.5 text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-bronze"
        >
          <span className="font-serif text-2xl font-semibold tracking-tight">
            {tCommon('brandShort')}
          </span>
          <span className="hidden text-[11px] font-medium tracking-[0.18em] text-text-muted uppercase sm:inline">
            Mühendislik
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors hover:text-brand-navy ${
                  isActive ? 'text-brand-navy' : 'text-text-muted'
                }`}
              >
                {tNav(item.labelKey)}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-accent-bronze"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <div
            className="flex items-center gap-1.5 text-xs font-medium tracking-wider"
            aria-label={tCommon('languageSwitcherLabel')}
          >
            <Link
              href={pathname === '/projects/[slug]' ? '/projects' : pathname}
              locale="tr"
              className={locale === 'tr' ? 'text-brand-navy underline underline-offset-4' : 'text-text-muted hover:text-brand-navy'}
              aria-current={locale === 'tr' ? 'true' : undefined}
            >
              TR
            </Link>
            <span className="text-border-subtle" aria-hidden="true">
              /
            </span>
            <Link
              href={pathname === '/projects/[slug]' ? '/projects' : pathname}
              locale="en"
              className={locale === 'en' ? 'text-brand-navy underline underline-offset-4' : 'text-text-muted hover:text-brand-navy'}
              aria-current={locale === 'en' ? 'true' : undefined}
            >
              EN
            </Link>
          </div>

          <Link
            href="/contact"
            className="border border-brand-navy px-4 py-2 text-xs font-medium tracking-wider text-brand-navy uppercase transition-colors hover:bg-brand-navy hover:text-surface-base"
          >
            {tCommon('requestQuote')}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? tCommon('closeMenu') : tCommon('openMenu')}
          className="inline-flex h-10 w-10 items-center justify-center border border-border-subtle text-brand-navy lg:hidden"
        >
          {isMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </Container>

      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border-subtle bg-surface-card lg:hidden"
        >
          <Container className="flex flex-col py-5">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="border-b border-border-subtle py-3.5 text-sm font-medium text-text-primary last:border-b-0"
                >
                  {tNav(item.labelKey)}
                </Link>
              ))}
            </nav>

            <div className="mt-5 flex items-center justify-between gap-4 border-t border-border-subtle pt-4">
              <Link
                href={pathname === '/projects/[slug]' ? '/projects' : pathname}
                locale={otherLocale}
                onClick={() => setIsMenuOpen(false)}
                className="text-xs font-semibold tracking-wider text-brand-navy uppercase underline underline-offset-4"
              >
                {otherLocale.toUpperCase()}
              </Link>

              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="border border-brand-navy bg-brand-navy px-4 py-2 text-xs font-medium tracking-wider text-surface-base uppercase"
              >
                {tCommon('requestQuote')}
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
