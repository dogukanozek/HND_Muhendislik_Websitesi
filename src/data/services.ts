import type { Service } from '@/lib/schemas';

export const servicesData: Service[] = [
  {
    id: 'svc-boiler-gas',
    slug: 'kazan-dairesi-ve-dogalgaz',
    title: {
      tr: 'Kazan Dairesi ve Doğalgaz',
      en: 'Boiler Rooms & Natural Gas',
    },
    summary: {
      tr: 'Yüksek kapasiteli yer tipi ve kaskad kazan dairesi kurulumu, doğalgaz tesisatı ve periyodik bakım-servis hizmetleri.',
      en: 'Turnkey floor-standing and cascade boiler room installation, natural gas piping, and scheduled maintenance services.',
    },
    capabilities: [
      { tr: 'Kazan Dairesi Kurulumu', en: 'Boiler room installation' },
      { tr: 'Kazan Bakım ve Servis Hizmetleri', en: 'Boiler maintenance & service' },
      { tr: 'Doğalgaz Tesisatı', en: 'Natural gas piping systems' },
      { tr: 'Brülör, boyler ve baca montajı', en: 'Burner, calorifier & flue assembly' },
    ],
    order: 1,
    isSample: true,
  },
  {
    id: 'svc-heating-plumbing',
    slug: 'yerden-isitma-ve-sihhi-tesisat',
    title: {
      tr: 'Isıtma ve Sıhhi Tesisat',
      en: 'Heating & Plumbing Systems',
    },
    summary: {
      tr: 'Konut ve ticari yapılar için yerden ısıtma, sıhhi temiz su ve atık su (pis su) tesisatlarında temiz ve dengeli uygulama.',
      en: 'Precision underfloor heating, domestic water supply, and drainage installations for residential and commercial spaces.',
    },
    capabilities: [
      { tr: 'Yerden Isıtma Tesisatı', en: 'Underfloor heating systems' },
      { tr: 'Sıhhi Tesisat', en: 'Sanitary & domestic water piping' },
      { tr: 'Atık Su (Pis Su) Tesisatı', en: 'Waste & drainage systems' },
      { tr: 'Debi ayarlı kollektör montajı', en: 'Flow-balanced manifold assembly' },
    ],
    order: 2,
    isSample: true,
  },
  {
    id: 'svc-hvac-fire',
    slug: 'havalandirma-ve-yangin-sistemleri',
    title: {
      tr: 'Havalandırma ve Yangın',
      en: 'Ventilation & Fire Protection',
    },
    summary: {
      tr: 'Uçtan uca mekanik tesisat koordinasyonu kapsamında havalandırma kanalları, yangın sprinkler hatları ve 3D MEP modelleme.',
      en: 'HVAC ducting, fire sprinkler networks, and 3D MEP coordination as part of end-to-end mechanical contracting.',
    },
    capabilities: [
      { tr: 'Havalandırma Tesisatı', en: 'HVAC & ventilation systems' },
      { tr: 'Yangın Sprinkler Tesisatı', en: 'Fire sprinkler installations' },
      { tr: '3D BIM / MEP proje koordinasyonu', en: '3D BIM / MEP coordination' },
      { tr: 'Uçtan uca mekanik tesisat taahhüdü', en: 'End-to-end mechanical contracting' },
    ],
    order: 3,
    isSample: true,
  },
  {
    id: 'svc-foreign-trade',
    slug: 'dis-ticaret-ve-tedarik',
    title: {
      tr: 'Dış Ticaret ve Tedarik',
      en: 'Foreign Trade & Procurement',
    },
    summary: {
      tr: 'Mekanik ekipman, yapı malzemeleri ve teknik sistemlerin uluslararası tedarik ve ihracat yönetimi.',
      en: 'International sourcing and export management for mechanical equipment, building materials, and technical systems.',
    },
    capabilities: [
      { tr: 'Küresel üretici ağı ve teknik satın alma', en: 'Global supplier network and technical sourcing' },
      { tr: 'Gümrük, lojistik ve kalite denetim süreçleri', en: 'Customs, logistics, and quality inspection workflows' },
      { tr: 'Proje bazlı çok ülkeli tedarik planlaması', en: 'Project-based multi-country procurement planning' },
    ],
    order: 4,
    isSample: true,
  },
];
