import DottedMap from 'dotted-map';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout/Container';
import { DrawLine } from '@/components/motion/DrawLine';
import { Reveal } from '@/components/motion/Reveal';
import { Link } from '@/i18n/navigation';

interface RegionItem {
  label: string;
  detail: string;
}

function buildTradeMapSvg(): string {
  const map = new DottedMap({ height: 52, grid: 'diagonal' });

  // Headquarters: Istanbul
  map.addPin({
    lat: 41.0082,
    lng: 28.9784,
    svgOptions: { color: '#967A50', radius: 0.9 },
  });

  // Key regional trade corridors
  const corridorPins = [
    { lat: 52.52, lng: 13.405 }, // Berlin
    { lat: 44.4268, lng: 26.1025 }, // Bucharest
    { lat: 42.6977, lng: 23.3219 }, // Sofia
    { lat: 48.2082, lng: 16.3738 }, // Vienna
    { lat: 40.4093, lng: 49.8671 }, // Baku
    { lat: 25.2048, lng: 55.2708 }, // Dubai
  ];

  for (const pin of corridorPins) {
    map.addPin({
      lat: pin.lat,
      lng: pin.lng,
      svgOptions: { color: '#F7F6F3', radius: 0.55 },
    });
  }

  return map.getSVG({
    radius: 0.24,
    color: '#3A4A5E',
    shape: 'circle',
    backgroundColor: 'transparent',
  });
}

const TRADE_MAP_SVG = buildTradeMapSvg();

export function ForeignTradeBand() {
  const t = useTranslations('home.foreignTrade');
  const regions = t.raw('regions') as RegionItem[];

  return (
    <section className="border-b border-surface-base/10 bg-brand-navy-soft py-20 text-surface-base md:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] text-accent-bronze uppercase">
              {t('eyebrow')}
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight font-medium text-surface-base md:text-4xl">
              {t('heading')}
            </h2>
            <DrawLine className="mt-6 w-20" />
            <p className="mt-6 text-sm leading-relaxed text-surface-base/78 md:text-base">
              {t('summary')}
            </p>

            <div className="mt-8 divide-y divide-surface-base/15 border-y border-surface-base/15">
              {regions.map((region) => (
                <div key={region.label} className="py-4">
                  <p className="text-sm font-medium text-surface-base">{region.label}</p>
                  <p className="mt-1 text-xs text-surface-base/65">{region.detail}</p>
                </div>
              ))}
            </div>

            <Link
              href="/foreign-trade"
              className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-accent-bronze uppercase transition-colors hover:text-surface-base"
            >
              <span>{t('cta')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="border border-surface-base/15 bg-brand-navy/60 p-6 md:p-8">
              <div className="mb-4 flex items-center justify-between text-xs text-surface-base/65">
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 rounded-full bg-accent-bronze"
                  />
                  {t('hubLabel')}
                </span>
                <span className="tabular-nums">41.01° N, 28.98° E</span>
              </div>
              <div
                aria-label="Global trade network dotted world map"
                role="img"
                className="w-full overflow-hidden [&_svg]:h-auto [&_svg]:w-full"
                dangerouslySetInnerHTML={{ __html: TRADE_MAP_SVG }}
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
