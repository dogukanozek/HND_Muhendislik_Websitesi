import type { Service } from '@/lib/schemas';

export const servicesData: Service[] = [
  {
    id: 'svc-construction',
    slug: 'insaat-ve-taahhut',
    title: {
      tr: 'İnşaat ve Taahhüt',
      en: 'Construction & Contracting',
    },
    summary: {
      tr: 'Anahtar teslim üst yapı projeleri, kaba-ince inşaat uygulamaları ve saha yönetiminde disiplinli teslim.',
      en: 'Disciplined delivery across turnkey superstructure projects, civil works, and site management.',
    },
    capabilities: [
      { tr: 'Anahtar teslim proje yönetimi', en: 'Turnkey project management' },
      { tr: 'Betonarme ve çelik yapı uygulamaları', en: 'Reinforced concrete and steel structures' },
      { tr: 'Kalite kontrol ve iş programı takibi', en: 'Quality control and schedule governance' },
    ],
    order: 1,
    isSample: true,
  },
  {
    id: 'svc-engineering',
    slug: 'muhendislik-ve-mekanik',
    title: {
      tr: 'Mühendislik ve Mekanik',
      en: 'Engineering & Mechanical',
    },
    summary: {
      tr: 'Endüstriyel tesisler için mekanik tesisat, HVAC, proses hatları ve yapısal mühendislik koordinasyonu.',
      en: 'Mechanical installations, HVAC, process lines, and structural engineering coordination for facilities.',
    },
    capabilities: [
      { tr: 'HVAC ve enerji verimliliği çözümleri', en: 'HVAC and energy efficiency solutions' },
      { tr: 'Yangın güvenliği ve hidromekanik sistemler', en: 'Fire protection and hydromechanical systems' },
      { tr: 'BIM tabanlı disiplinler arası koordinasyon', en: 'BIM-based multidisciplinary coordination' },
    ],
    order: 2,
    isSample: true,
  },
  {
    id: 'svc-industrial',
    slug: 'endustriyel-yapilar',
    title: {
      tr: 'Endüstriyel Yapılar',
      en: 'Industrial Structures',
    },
    summary: {
      tr: 'Üretim tesisleri, lojistik depolar ve yüksek açıklıklı çelik yapılarda mühendislik odaklı çözümler.',
      en: 'Engineering-led delivery of manufacturing plants, logistics hubs, and wide-span steel structures.',
    },
    capabilities: [
      { tr: 'Yüksek açıklıklı prefabrik ve çelik depolar', en: 'Wide-span precast and steel warehouses' },
      { tr: 'Üretim hatlarına uygun zemin mühendisliği', en: 'Industrial flooring engineered for production lines' },
      { tr: 'Uluslararası güvenlik ve dayanım standartları', en: 'International safety and durability standards' },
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
      tr: 'Yapı malzemeleri, endüstriyel ekipman ve teknik sistemlerin uluslararası tedarik ve ihracat yönetimi.',
      en: 'International sourcing and export management for building materials, equipment, and technical systems.',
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
