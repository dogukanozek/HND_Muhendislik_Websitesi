import type { Project } from '@/lib/schemas';

export const projectsData: Project[] = [
  {
    id: 'prj-marmara-logistics',
    slug: 'marmara-logistics-hub',
    title: {
      tr: 'Marmara Lojistik Dağıtım Merkezi',
      en: 'Marmara Logistics Distribution Hub',
    },
    summary: {
      tr: 'Yüksek tavanlı prefabrik beton ve çelik kanopili modern lojistik ve depolama tesisi.',
      en: 'Modern high-bay precast concrete and steel canopy logistics and distribution facility.',
    },
    description: {
      tr: 'İstanbul batı aksında konumlandırılan tesis; yükleme rampaları, geniş manevra avluları ve enerji tasarruflu mekanik altyapısıyla kesintisiz operasyon için tasarlandı.',
      en: 'Positioned along Istanbul western corridor, the facility integrates recessed loading bays, expansive maneuvering yards, and energy-efficient mechanical infrastructure.',
    },
    category: 'industrial',
    location: {
      tr: 'İstanbul, Türkiye',
      en: 'Istanbul, Turkey',
    },
    year: 2025,
    areaSqm: 28500,
    client: {
      tr: 'Örnek Lojistik A.Ş.',
      en: 'Sample Logistics Corp.',
    },
    coverImage: '/images/sample/project-logistics-hub.webp',
    gallery: ['/images/sample/project-logistics-hub.webp', '/images/sample/hero-industrial.webp'],
    featured: true,
    isSample: true,
  },
  {
    id: 'prj-anatolia-plant',
    slug: 'anatolia-precision-plant',
    title: {
      tr: 'Anadolu Hassas Üretim Tesisi',
      en: 'Anatolia Precision Manufacturing Plant',
    },
    summary: {
      tr: 'Çelik cepheli üretim holü, idari cam blok ve kontrollü proses altyapısına sahip endüstriyel kampüs.',
      en: 'Industrial campus featuring steel-clad production bays, glass office wing, and controlled process utilities.',
    },
    description: {
      tr: 'Ağır sanayi üretim hatlarına uygun zemin taşıma kapasitesi, yüksek verimli havalandırma ve düzenli saha sirkülasyonu tek çatı altında birleştirildi.',
      en: 'Engineered with heavy-duty slab capacity, high-efficiency ventilation, and disciplined site circulation under a unified industrial masterplan.',
    },
    category: 'construction',
    location: {
      tr: 'Kocaeli, Türkiye',
      en: 'Kocaeli, Turkey',
    },
    year: 2024,
    areaSqm: 19400,
    client: {
      tr: 'Örnek Endüstri Grubu',
      en: 'Sample Industrial Group',
    },
    coverImage: '/images/sample/project-industrial-plant.webp',
    gallery: ['/images/sample/project-industrial-plant.webp'],
    featured: true,
    isSample: true,
  },
  {
    id: 'prj-bosphorus-hq',
    slug: 'bosphorus-corporate-campus',
    title: {
      tr: 'Kurumsal Yönetim ve Mühendislik Kampüsü',
      en: 'Corporate Headquarters & Engineering Campus',
    },
    summary: {
      tr: 'Doğal taş cephe, bronz doğrama detayları ve yüksek akustik konfora sahip merkez ofis binası.',
      en: 'Headquarters combining natural stone fins, dark bronze mullions, and refined acoustic comfort.',
    },
    description: {
      tr: 'Kurumsal kimliği ağırbaşlı mimari dille yansıtan proje; esnek ofis katları, toplantı salonları ve entegre bina otomasyon sistemleriyle teslim edildi.',
      en: 'Designed with restrained architectural language, delivering flexible office floors, executive boardrooms, and integrated building automation.',
    },
    category: 'construction',
    location: {
      tr: 'İstanbul, Türkiye',
      en: 'Istanbul, Turkey',
    },
    year: 2024,
    areaSqm: 12800,
    client: {
      tr: 'Örnek Yatırım Holding',
      en: 'Sample Investment Holding',
    },
    coverImage: '/images/sample/project-office-campus.webp',
    gallery: ['/images/sample/project-office-campus.webp', '/images/sample/about-engineering.webp'],
    featured: true,
    isSample: true,
  },
  {
    id: 'prj-trakya-energy',
    slug: 'trakya-energy-infrastructure',
    title: {
      tr: 'Trakya Enerji ve Mekanik Altyapı Tesisi',
      en: 'Thrace Energy & Mechanical Infrastructure',
    },
    summary: {
      tr: 'Modüler çelik taşıyıcı sistem, yalıtımlı boru hatları ve yüksek güvenlikli enerji dağıtım ünitesi.',
      en: 'Modular steel framing, insulated piping racks, and high-reliability energy distribution facility.',
    },
    description: {
      tr: 'Endüstriyel tesislerin kesintisiz enerji ihtiyacını karşılayan altyapı projesinde mekanik mühendislik, saha montajı ve devreye alma süreçleri uçtan uca yürütüldü.',
      en: 'End-to-end mechanical engineering, field erection, and commissioning for resilient industrial power and process distribution.',
    },
    category: 'engineering',
    location: {
      tr: 'Tekirdağ, Türkiye',
      en: 'Tekirdag, Turkey',
    },
    year: 2023,
    areaSqm: 9600,
    client: {
      tr: 'Örnek Enerji Altyapı',
      en: 'Sample Energy Infrastructure',
    },
    coverImage: '/images/sample/project-energy-facility.webp',
    gallery: ['/images/sample/project-energy-facility.webp'],
    featured: true,
    isSample: true,
  },
  {
    id: 'prj-eu-supply-program',
    slug: 'european-materials-supply-program',
    title: {
      tr: 'Avrupa Yapı Malzemeleri Tedarik Programı',
      en: 'European Building Materials Supply Program',
    },
    summary: {
      tr: 'Çok ülkeli çelik, mekanik ekipman ve cephe sistemi tedariki ile saha teslim koordinasyonu.',
      en: 'Multi-country sourcing of structural steel, mechanical units, and facade systems with site delivery.',
    },
    description: {
      tr: 'İhracat odaklı tedarik operasyonu kapsamında üretici denetimleri, gümrük süreçleri ve zamanında sevkiyat planlaması başarıyla yönetildi.',
      en: 'Managed factory inspections, customs documentation, and just-in-time logistics under an export-focused procurement mandate.',
    },
    category: 'foreign-trade',
    location: {
      tr: 'Bükreş & Sofya',
      en: 'Bucharest & Sofia',
    },
    year: 2022,
    areaSqm: 15000,
    client: {
      tr: 'Örnek Uluslararası Taahhüt',
      en: 'Sample International Contracting',
    },
    coverImage: '/images/sample/hero-industrial.webp',
    gallery: ['/images/sample/hero-industrial.webp'],
    featured: false,
    isSample: true,
  },
];
