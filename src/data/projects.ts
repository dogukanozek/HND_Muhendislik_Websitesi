import type { Project } from '@/lib/schemas';

export const projectsData: Project[] = [
  {
    id: 'prj-cascade-boiler-room',
    slug: 'kaskad-kazan-dairesi-kurulumu',
    title: {
      tr: 'Çoklu Kaskad Kazan Dairesi ve Doğalgaz Altyapısı',
      en: 'Multi-Unit Cascade Boiler Room & Gas Infrastructure',
    },
    summary: {
      tr: 'Paslanmaz baca kolektörlü duvar tipi kaskad sistemler, sarı doğalgaz dağıtım hatları ve ana kolektör montajı.',
      en: 'Wall-mounted cascade boiler arrays with stainless flue headers, natural gas lines, and primary manifold assembly.',
    },
    description: {
      tr: 'Merkezi ısıtma ihtiyacı yüksek yapılar için sıralı duvar tipi kaskad kazan grupları, paslanmaz çelik baca bağlantıları, doğalgaz emniyet hatları ve denge kaplı ana kolektör sistemleri uçtan uca kurularak devreye alındı.',
      en: 'End-to-end installation and commissioning of wall-mounted cascade boiler banks, stainless steel flue collectors, natural gas safety lines, and hydraulic separator manifolds for high-demand central heating.',
    },
    category: 'engineering',
    location: {
      tr: 'İstanbul, Türkiye',
      en: 'Istanbul, Turkey',
    },
    year: 2026,
    areaSqm: 12500,
    client: {
      tr: 'Kurumsal Merkezi Isıtma Projesi',
      en: 'Commercial Central Heating Project',
    },
    coverImage: '/images/media/cascade-boiler-room-1.webp',
    gallery: [
      '/images/media/cascade-boiler-room-1.webp',
      '/images/media/cascade-boiler-room-2.webp',
      '/images/media/cascade-gas-line.webp',
      '/images/media/cascade-wall-array.webp',
      '/images/media/cascade-steel-frame.webp',
    ],
    featured: true,
    isSample: true,
  },
  {
    id: 'prj-industrial-boiler-plant',
    slug: 'yer-tipi-kazan-dairesi-ve-servis',
    title: {
      tr: 'Yüksek Kapasiteli Yer Tipi Kazan ve Brülör Tesisi',
      en: 'High-Capacity Floor Boiler & Burner Plant',
    },
    summary: {
      tr: 'Çiftli endüstriyel kazanlar, brülör devreye alma, boyler tank grupları ve kontrol paneli bakım-servis uygulamaları.',
      en: 'Twin industrial floor boilers, burner commissioning, calorifier tank banks, and control panel maintenance.',
    },
    description: {
      tr: 'Yüksek ısıl kapasiteli kazan dairelerinde yer tipi kazan montajı, brülör ayarları, üçlü boyler/akümülasyon tankı bağlantıları, genleşme tankı entegrasyonu ve periyodik kontrol paneli bakım hizmetleri gerçekleştirildi.',
      en: 'Floor-standing boiler erection, burner tuning, triple calorifier storage tank piping, expansion vessel integration, and scheduled control panel servicing for high-load mechanical rooms.',
    },
    category: 'industrial',
    location: {
      tr: 'İstanbul, Türkiye',
      en: 'Istanbul, Turkey',
    },
    year: 2025,
    areaSqm: 18400,
    client: {
      tr: 'Endüstriyel Tesis Mekanik Uygulama',
      en: 'Industrial Facility Mechanical Works',
    },
    coverImage: '/images/media/industrial-twin-boilers.webp',
    gallery: [
      '/images/media/industrial-twin-boilers.webp',
      '/images/media/green-boilers-burners.webp',
      '/images/media/boiler-room-wide.webp',
      '/images/media/boyler-tank-group.webp',
      '/images/media/boiler-control-panel.webp',
      '/images/media/burner-unit-detail.webp',
    ],
    featured: true,
    isSample: true,
  },
  {
    id: 'prj-tual-reference',
    slug: 'tual-adalar-ve-bahcekent',
    title: {
      tr: 'Tual Adalar ve Tual Bahçekent Referansı',
      en: 'Tual Adalar & Tual Bahcekent Reference',
    },
    summary: {
      tr: 'Büyük ölçekli konut projeleri kapsamında mekanik tesisat, sıhhi/atık su ve ısıtma altyapısı referans çalışması.',
      en: 'Mechanical contracting, sanitary/drainage piping, and heating infrastructure reference across large-scale residential developments.',
    },
    description: {
      tr: 'Emlak Konut güvenceli Tual Adalar ve Tual Bahçekent projeleri ölçeğindeki konut yapılarında merkezi ısıtma, sıhhi tesisat, atık su (pis su) ve yerden ısıtma disiplinleri kapsamında edinilen saha deneyimi ve referans.',
      en: 'Field experience and reference covering central heating, sanitary water supply, drainage, and underfloor heating disciplines in large-scale residential developments including Tual Adalar and Tual Bahcekent.',
    },
    category: 'construction',
    location: {
      tr: 'İstanbul, Türkiye',
      en: 'Istanbul, Turkey',
    },
    year: 2025,
    areaSqm: 32000,
    client: {
      tr: 'Tual Adalar & Tual Bahçekent',
      en: 'Tual Adalar & Tual Bahcekent',
    },
    coverImage: '/images/media/boiler-room-installation.webp',
    gallery: [
      '/images/media/boiler-room-installation.webp',
      '/images/media/collector-cascade-manifold.webp',
      '/images/media/wall-boiler-unit.webp',
    ],
    featured: true,
    isSample: true,
  },
  {
    id: 'prj-underfloor-collector',
    slug: 'yerden-isitma-ve-kollektor-uygulamalari',
    title: {
      tr: 'Yerden Isıtma, Sıhhi Tesisat ve Kollektör Sistemleri',
      en: 'Underfloor Heating, Plumbing & Manifold Systems',
    },
    summary: {
      tr: 'Modülasyon panelli yerden ısıtma serimi, debi ayarlı paslanmaz kollektörler ve kılıflı temiz su dağıtım hatları.',
      en: 'Insulated panel underfloor heating, flow-balanced stainless manifolds, and sleeved domestic water distribution lines.',
    },
    description: {
      tr: 'Konut, villa ve ticari mekanlarda şap öncesi yerden ısıtma panelleri, oksijen bariyerli boru serimi, debi ayarlı (rotametreli) kollektör dolapları, gömme rezervuar ve sıhhi/pis su tesisatı uygulamaları tamamlandı.',
      en: 'Pre-screed underfloor heating panel layout, oxygen-barrier piping, flow-meter stainless manifolds, concealed cistern frames, and domestic/drainage plumbing completed across residential and commercial interiors.',
    },
    category: 'engineering',
    location: {
      tr: 'İstanbul, Türkiye',
      en: 'Istanbul, Turkey',
    },
    year: 2026,
    areaSqm: 8600,
    client: {
      tr: 'Konut ve Villa Uygulamaları',
      en: 'Residential & Villa Installations',
    },
    coverImage: '/images/media/underfloor-heating-panel.webp',
    gallery: [
      '/images/media/underfloor-heating-panel.webp',
      '/images/media/manifold-cabinet-vertical.webp',
      '/images/media/collector-riser-vertical.webp',
      '/images/media/collector-cascade-manifold.webp',
    ],
    featured: true,
    isSample: true,
  },
  {
    id: 'prj-hasirli-esenyurt',
    slug: 'hasirli-esenyurt-mekanik-referans',
    title: {
      tr: 'Hasırlı Konya Mutfağı — Esenyurt Şube',
      en: 'Hasirli Konya Mutfagi — Esenyurt Branch',
    },
    summary: {
      tr: 'Ticari mutfak ve geniş salon hacmine sahip restoran şubesi için mekanik tesisat ve iklimlendirme referansı.',
      en: 'Mechanical contracting and climate comfort reference for a full-service commercial kitchen and dining venue.',
    },
    description: {
      tr: 'Hasırlı Konya Mutfağı Esenyurt Şube referansı kapsamında yoğun kullanımlı ticari mutfak, geniş salon, teras ve mescit alanlarının ısıtma, havalandırma ve sıhhi tesisat ihtiyaçları koordineli şekilde desteklendi.',
      en: 'Coordinated heating, ventilation, and plumbing execution supporting high-traffic commercial kitchen, dining halls, terrace, and prayer room zones for the Hasirli Esenyurt branch.',
    },
    category: 'construction',
    location: {
      tr: 'Esenyurt, İstanbul',
      en: 'Esenyurt, Istanbul',
    },
    year: 2024,
    areaSqm: 2400,
    client: {
      tr: 'Hasırlı Konya Mutfağı',
      en: 'Hasirli Konya Mutfagi',
    },
    coverImage: '/images/media/bim-hvac-ducts.webp',
    gallery: ['/images/media/bim-hvac-ducts.webp', '/images/media/bim-fire-sprinkler.webp'],
    featured: false,
    isSample: true,
  },
  {
    id: 'prj-mep-procurement',
    slug: 'uluslararasi-mekanik-ekipman-tedariki',
    title: {
      tr: 'Uluslararası Mekanik Ekipman ve Malzeme Tedariki',
      en: 'International Mechanical Equipment Procurement',
    },
    summary: {
      tr: 'Kazan, brülör, kollektör, vana grubu ve tesisat malzemelerinin çok ülkeli tedarik ve ihracat koordinasyonu.',
      en: 'Multi-country sourcing and export coordination of boilers, burners, manifolds, valves, and mechanical materials.',
    },
    description: {
      tr: 'Dış ticaret operasyonları kapsamında mekanik tesisat ekipmanları, endüstriyel boru-vana grupları ve yapı malzemelerinin teknik şartname uyumluluk kontrolleri, gümrük ve saha teslim lojistiği yönetilmektedir.',
      en: 'Managing specification compliance, customs documentation, and site delivery logistics for mechanical plant equipment, industrial piping/valve assemblies, and building materials under our foreign trade operations.',
    },
    category: 'foreign-trade',
    location: {
      tr: 'İstanbul & Avrupa',
      en: 'Istanbul & Europe',
    },
    year: 2024,
    areaSqm: 15000,
    client: {
      tr: 'Uluslararası Tedarik Operasyonları',
      en: 'International Procurement Operations',
    },
    coverImage: '/images/media/boiler-room-wide.webp',
    gallery: ['/images/media/boiler-room-wide.webp', '/images/media/bim-fire-sprinkler.webp'],
    featured: false,
    isSample: true,
  },
];
