import type { FieldVideoItem } from '@/lib/schemas';

export const fieldVideosData: FieldVideoItem[] = [
  {
    id: 'vid-underfloor-sanitary',
    src: '/videos/media/field-underfloor-sanitary.mp4',
    poster: '/videos/media/field-underfloor-sanitary.webp',
    category: {
      tr: 'Sıhhi & Yerden Isıtma',
      en: 'Plumbing & Underfloor',
    },
    title: {
      tr: 'Yerden Isıtma, Gömme Rezervuar ve Kollektör',
      en: 'Underfloor Heating, Cistern & Manifold',
    },
    caption: {
      tr: 'Şap öncesi boru serimi, sıhhi altyapı ve kırmızı/mavi izoleli paslanmaz kollektör bağlantısı.',
      en: 'Pre-screed piping layout, sanitary rough-in, and insulated stainless steel manifold assembly.',
    },
  },
  {
    id: 'vid-bim-mep',
    src: '/videos/media/field-bim-mep-model.mp4',
    poster: '/videos/media/field-bim-mep-model.webp',
    category: {
      tr: '3D BIM / MEP',
      en: '3D BIM / MEP',
    },
    title: {
      tr: 'Havalandırma, Yangın Sprinkler ve Atık Su Modeli',
      en: 'HVAC, Fire Sprinkler & Drainage Model',
    },
    caption: {
      tr: 'Uçtan uca mekanik koordinasyon: havalandırma kanalları, kırmızı yangın hatları ve sıhhi şaftlar.',
      en: 'End-to-end MEP coordination across ventilation ducts, fire sprinkler lines, and sanitary shafts.',
    },
  },
  {
    id: 'vid-piping-distribution',
    src: '/videos/media/field-piping-distribution.mp4',
    poster: '/videos/media/field-piping-distribution.webp',
    category: {
      tr: 'Temiz Su & Isıtma',
      en: 'Supply & Heating Lines',
    },
    title: {
      tr: 'Kılıflı Zemin Dağıtım Hatları',
      en: 'Sleeved Floor Distribution Lines',
    },
    caption: {
      tr: 'Renk kodlu sıcak/soğuk temiz su ve ısıtma hatlarında düzgün güzergah ve işçilik.',
      en: 'Color-coded hot/cold domestic supply and heating lines routed with clean geometric precision.',
    },
  },
  {
    id: 'vid-staircase-underfloor',
    src: '/videos/media/field-staircase-underfloor.mp4',
    poster: '/videos/media/field-staircase-underfloor.webp',
    category: {
      tr: 'Yerden Isıtma',
      en: 'Underfloor Heating',
    },
    title: {
      tr: 'Geniş Hacim ve Villa Yerden Isıtma Serimi',
      en: 'Large-Span Villa Underfloor Layout',
    },
    caption: {
      tr: 'Modülasyon panelli, eşit aralıklı yerden ısıtma uygulaması (döner merdivenli galeri alanı).',
      en: 'Evenly spaced underfloor heating circuits laid on insulated castellation panels.',
    },
  },
  {
    id: 'vid-underfloor-manifold',
    src: '/videos/media/field-underfloor-manifold.mp4',
    poster: '/videos/media/field-underfloor-manifold.webp',
    category: {
      tr: 'Kollektör & Debi Ayarı',
      en: 'Manifold Balancing',
    },
    title: {
      tr: 'Debi Ayarlı (Rotametreli) Kollektör Detayı',
      en: 'Flow-Meter Balanced Manifold Detail',
    },
    caption: {
      tr: 'Yerden ısıtma devreleri için hassas debi ayarlı kollektör montajı ve basınç hazırlığı.',
      en: 'Precision flow-meter manifold installation prepared for hydraulic balancing and pressure testing.',
    },
  },
];
