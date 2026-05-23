export const translations = {
  nav: {
    about: { tr: 'Hakkımda', en: 'About' },
    services: { tr: 'Hizmetler', en: 'Services' },
    portfolio: { tr: 'Portföy', en: 'Portfolio' },
    contact: { tr: 'İletişim', en: 'Contact' },
    cta: { tr: 'Çalışalım', en: "Let's Talk" },
  },
  hero: {
    label: {
      tr: '📍 İzmir, Türkiye — Uzaktan çalışmaya açık',
      en: '📍 İzmir, Turkey — Open to remote work',
    },
    line1: { tr: 'İşi analiz et,', en: 'Analyse the process,' },
    line2: { tr: 'sistemi kur,', en: 'build the system,' },
    line3: { tr: 'otomasyonu çalıştır.', en: 'run the automation.' },
    desc: {
      tr: 'Business Analyst + Yazılım Geliştirici. Süreç analizinden otomatize edilmiş iş akışlarına, SaaS ürün geliştirmesine kadar tam yığın çözümler üretiyorum.',
      en: 'Business Analyst + Software Developer. I deliver end-to-end solutions spanning process analysis, automated workflows, and SaaS product development.',
    },
    tags: {
      tr: ['BA & Sistem Analizi', 'n8n Otomasyon', 'Veeva Vault', 'Flutter / Dart', 'MCP Entegrasyon', 'GxP / KVKK'],
      en: ['BA & Systems Analysis', 'n8n Automation', 'Veeva Vault', 'Flutter / Dart', 'MCP Integration', 'GxP / KVKK'],
    },
    viewPortfolio: { tr: 'Portföyü İncele', en: 'View Portfolio' },
    getInTouch: { tr: 'İletişime Geç', en: 'Get in Touch' },
    cardFile: { tr: 'profil.json', en: 'profile.json' },
    stats: {
      experience: { value: '5+', tr: 'Yıl Deneyim', en: 'Yrs Experience' },
      projects: { value: '20+', tr: 'Teslim Edilen Proje', en: 'Projects Delivered' },
      products: { value: '2', tr: 'Ürün Geliştirme', en: 'Products Built' },
      docs: { value: '667', tr: 'Migrate Doküman', en: 'Docs Migrated' },
    },
    skills: {
      ba: { tr: 'İş Analizi', en: 'Business Analysis', pct: 95 },
      automation: { tr: 'Otomasyon / n8n', en: 'Automation / n8n', pct: 88 },
      veeva: { tr: 'Veeva Vault / GxP', en: 'Veeva Vault / GxP', pct: 90 },
      flutter: { tr: 'Flutter / Dart', en: 'Flutter / Dart', pct: 75 },
    },
  },
  about: {
    badge: { tr: '🎯 Müşteri Odaklı', en: '🎯 Client-Focused' },
    title: { tr: 'Merhaba, ben', en: "Hi, I'm" },
    name: 'Derin',
    p1: {
      tr: 'İzmir merkezli <strong>Business Analyst</strong> ve <strong>Yazılım Geliştirici</strong>. Teknik ekipler ile iş paydaşları arasındaki köprüyü kuruyorum — süreçleri analiz ediyorum, sistemleri tasarlıyorum ve otomasyon ile gerçeğe dönüştürüyorum.',
      en: 'İzmir-based <strong>Business Analyst</strong> and <strong>Software Developer</strong>. I bridge technical teams and business stakeholders — analysing processes, designing systems, and turning them into reality through automation.',
    },
    p2: {
      tr: 'JTI gibi global firmalar için <strong>Veeva Vault</strong> eQMS implementasyonu, GxP uyumlu sistem geliştirme ve FDA 21 CFR Part 11 denetim süreçlerinde deneyim sahibiyim. Aynı zamanda <strong>SplitPay</strong> ve benzeri SaaS ürünleri sıfırdan geliştirdim.',
      en: 'I have hands-on experience in <strong>Veeva Vault</strong> eQMS implementation for global firms like JTI, GxP-compliant system development, and FDA 21 CFR Part 11 audit processes. I also built SaaS products like <strong>SplitPay</strong> from scratch.',
    },
    chips: {
      location: { tr: 'İzmir, Türkiye', en: 'İzmir, Turkey' },
      company: 'Siskon Yazılım',
      remote: { tr: 'Uzaktan Müsait', en: 'Remote Available' },
      bilingual: { tr: 'TR / EN İkidilli', en: 'Bilingual TR / EN' },
      compliance: 'GxP · KVKK · FDA',
      veeva: 'Veeva Vault Certified',
    },
  },
  services: {
    eyebrow: { tr: 'Hizmetler', en: 'Services' },
    title: { tr: 'Size nasıl <em>değer katarım?</em>', en: 'How I <em>add value</em>' },
    sub: { tr: 'Analiz, geliştirme ve otomasyon — üçü bir arada.', en: 'Analysis, development and automation — all in one.' },
    items: [
      {
        icon: '📊',
        iconBg: 'rgba(91,127,255,0.12)',
        title: { tr: 'İş Analizi & Proje Yönetimi', en: 'Business Analysis & PM' },
        desc: {
          tr: 'Gereksinim analizi, süreç modelleme, kullanıcı hikayeleri ve kabul kriterleri. Teknik ekip ile iş birimleri arasındaki tüm iletişimi yönetiyorum.',
          en: 'Requirements analysis, process modelling, user stories and acceptance criteria. I manage all communication between technical teams and business stakeholders.',
        },
        tags: ['BPMN', 'UML', 'Jira', 'Azure DevOps', 'Figma'],
      },
      {
        icon: '⚡',
        iconBg: 'rgba(0,212,170,0.12)',
        title: { tr: 'Otomasyon & AI Pipeline', en: 'Automation & AI Pipeline' },
        desc: {
          tr: 'n8n ile iş akışı otomasyonu, MCP entegrasyonu, toplantı transkriptinden aksiyon çıkarma ve AI destekli süreç optimizasyonu.',
          en: 'Workflow automation with n8n, MCP integration, action extraction from meeting transcripts and AI-powered process optimisation.',
        },
        tags: ['n8n', 'MCP', 'Claude API', 'Webhook', 'OpenAI'],
      },
      {
        icon: '🏥',
        iconBg: 'rgba(245,166,35,0.12)',
        title: { tr: 'Veeva Vault & GxP Danışmanlık', en: 'Veeva Vault & GxP Consulting' },
        desc: {
          tr: 'DMS, QMS, CAPA ve Change Control implementasyonu. FDA 21 CFR Part 11 denetim izi, IQ/OQ/PQ validasyonu ve kullanıcı eğitimi.',
          en: 'DMS, QMS, CAPA and Change Control implementation. FDA 21 CFR Part 11 audit trail, IQ/OQ/PQ validation and user training.',
        },
        tags: ['Veeva Vault', 'GxP', 'FDA 21 CFR 11', 'Vault Loader'],
      },
      {
        icon: '📱',
        iconBg: 'rgba(255,95,126,0.12)',
        title: { tr: 'Mobil & SaaS Geliştirme', en: 'Mobile & SaaS Development' },
        desc: {
          tr: 'Flutter ile cross-platform mobil uygulama, .NET API backend, SQL Server entegrasyonu ve SaaS ürün lifecycle yönetimi.',
          en: 'Cross-platform mobile app with Flutter, .NET API backend, SQL Server integration and SaaS product lifecycle management.',
        },
        tags: ['Flutter', '.NET API', 'SQL Server', 'WebSocket'],
      },
      {
        icon: '🔌',
        iconBg: 'rgba(91,127,255,0.12)',
        title: { tr: 'Sistem Entegrasyonu', en: 'System Integration' },
        desc: {
          tr: 'POS ve kasa sistemleriyle API entegrasyonu, WMS ve Track & Trace sistemleri için özel köprü servisleri.',
          en: 'API integration with POS and cashier systems, custom bridge services for WMS and Track & Trace systems.',
        },
        tags: ['REST API', 'Webhook', 'POS Bridge', 'WMS'],
      },
      {
        icon: '📝',
        iconBg: 'rgba(0,212,170,0.12)',
        title: { tr: 'Teknik Dokümantasyon', en: 'Technical Documentation' },
        desc: {
          tr: 'BRD, FRD, kullanıcı kılavuzları, iş kural dökümanları ve KB makaleleri. İngilizce ve Türkçe profesyonel teknik yazarlık.',
          en: 'BRD, FRD, user guides, business rule documents and KB articles. Professional technical writing in English and Turkish.',
        },
        tags: ['BRD / FRD', 'TR / EN', 'Knowledge Base', 'Wiki'],
      },
    ],
  },
  portfolio: {
    eyebrow: { tr: 'Portföy', en: 'Portfolio' },
    title: { tr: 'Seçilmiş <em>çalışmalar</em>', en: 'Selected <em>work</em>' },
    arrow: { tr: 'Detayları gör →', en: 'View details →' },
    items: [
      {
        featured: true,
        emoji: '💳',
        logo: 'SplitPay',
        logoVersion: 'v1.0 · 2026',
        type: { tr: 'SaaS Ürün', en: 'SaaS Product' },
        typeBg: 'rgba(245,166,35,0.1)',
        typeColor: '#F5A623',
        year: '2025–2026',
        title: 'SplitPay — Müşteri Sadakat & CRM Platformu',
        desc: {
          tr: 'Restoran, kafe, bar ve pub işletmeleri için geliştirilmiş tam yığın CRM ve sadakat platformu. Admin paneli + müşteri PWA + puan sistemi + kampanya motoru + POS entegrasyonu. Sıfırdan tasarım, geliştirme, dokümantasyon ve müşteri teklifi süreçlerinin tamamı.',
          en: 'Full-stack CRM and loyalty platform built for restaurants, cafes, bars and pubs. Admin panel + customer PWA + points system + campaign engine + POS integration. End-to-end design, development, documentation and client proposal process.',
        },
        stack: ['Flutter', '.NET API', 'SQL Server', 'WebSocket', 'FCM', 'Netgsm', 'Kerzz POS'],
      },
      {
        emoji: '🏥',
        type: { tr: 'GxP Implementasyon', en: 'GxP Implementation' },
        typeBg: 'rgba(245,166,35,0.1)',
        typeColor: '#F5A623',
        year: '2024–2025',
        title: 'JTI — eQMS Veeva Vault Implementasyonu',
        desc: {
          tr: 'Japan Tobacco International için global eQMS implementasyonu. DMS, QMS, CAPA ve Change Control workstream\'leri. 667 doküman, 3 site, sıfır hata ile migrate edildi.',
          en: 'Global eQMS implementation for Japan Tobacco International. DMS, QMS, CAPA and Change Control workstreams. 667 documents migrated across 3 sites with zero errors.',
        },
        stack: ['Veeva Vault', 'GxP', 'FDA 21 CFR 11', 'Vault Loader'],
        visualBg: 'linear-gradient(135deg,#0F1E33,#1C2333)',
        patternColor: '#F5A623',
      },
      {
        emoji: '📦',
        type: { tr: 'Mobil Uygulama', en: 'Mobile App' },
        typeBg: 'rgba(0,212,170,0.1)',
        typeColor: '#00D4AA',
        year: '2024',
        title: { tr: 'Flutter WMS & Track & Trace Sistemi', en: 'Flutter WMS & Track & Trace System' },
        desc: {
          tr: 'Üretim tesisi için Flutter tabanlı mobil depo yönetim sistemi ve ürün izleme uygulaması. .NET API ve SQL Server backend entegrasyonu.',
          en: 'Flutter-based mobile warehouse management system and product tracking application for a manufacturing facility. .NET API and SQL Server backend integration.',
        },
        stack: ['Flutter', '.NET', 'SQL Server', 'REST API'],
        visualBg: 'linear-gradient(135deg,#0A1628,#1C2333)',
        patternColor: '#00D4AA',
      },
      {
        emoji: '⚡',
        type: { tr: 'Otomasyon', en: 'Automation' },
        typeBg: 'rgba(91,127,255,0.1)',
        typeColor: '#5B7FFF',
        year: '2025',
        title: 'n8n AI Automation Pipeline',
        desc: {
          tr: 'Toplantı transkriptinden aksiyon çıkarma, kullanıcı hikayesi oluşturma ve test senaryosu üretme için n8n otomasyonları. MCP Prompt Evaluator uygulaması.',
          en: 'n8n automations for action extraction from meeting transcripts, user story generation and test scenario creation. MCP Prompt Evaluator application.',
        },
        stack: ['n8n', 'Claude API', 'OpenAI', 'Python', 'Streamlit'],
        visualBg: 'linear-gradient(135deg,#0F0F1A,#1A1A2E)',
        patternColor: '#5B7FFF',
      },
    ],
  },
  process: {
    eyebrow: { tr: 'Çalışma Süreci', en: 'How I Work' },
    title: { tr: 'Birlikte <em>nasıl ilerleriz?</em>', en: 'How we <em>move forward?</em>' },
    steps: [
      {
        num: '01',
        color: '#5B7FFF',
        title: { tr: 'Keşif & Analiz', en: 'Discovery & Analysis' },
        desc: { tr: 'Mevcut durumu, hedefleri ve kısıtları anlıyorum. Paydaş görüşmeleri ve süreç haritalama.', en: 'Understanding current state, goals and constraints. Stakeholder interviews and process mapping.' },
      },
      {
        num: '02',
        color: '#00D4AA',
        title: { tr: 'Tasarım & Planlama', en: 'Design & Planning' },
        desc: { tr: 'Çözüm mimarisini, kullanıcı akışlarını ve kabul kriterlerini tanımlıyorum.', en: 'Defining solution architecture, user flows and acceptance criteria.' },
      },
      {
        num: '03',
        color: '#F5A623',
        title: { tr: 'Geliştirme & Test', en: 'Build & Test' },
        desc: { tr: 'İteratif geliştirme, UAT ve geri bildirim döngüsü. Şeffaf iletişim.', en: 'Iterative development, UAT and feedback loop. Transparent communication throughout.' },
      },
      {
        num: '04',
        color: '#FF5F7E',
        title: { tr: 'Teslim & Destek', en: 'Delivery & Support' },
        desc: { tr: 'Canlıya alma, eğitim ve devam eden destek. Proje sonrası iletişim açık kalır.', en: 'Go-live, training and ongoing support. Communication stays open after project close.' },
      },
    ],
  },
  tools: {
    eyebrow: { tr: 'Teknoloji Yığını', en: 'Tech Stack' },
    title: { tr: 'Kullandığım <em>araçlar</em>', en: 'My <em>toolbox</em>' },
    groups: [
      {
        title: { tr: 'Analiz & Yönetim', en: 'Analysis & Management' },
        items: [
          { icon: '📋', name: 'Jira / Azure DevOps', level: { tr: 'Uzman', en: 'Expert' }, lvlClass: 'exp' },
          { icon: '🎨', name: 'Figma / Balsamiq', level: { tr: 'Uzman', en: 'Expert' }, lvlClass: 'exp' },
          { icon: '📊', name: 'BPMN / UML', level: { tr: 'Uzman', en: 'Expert' }, lvlClass: 'exp' },
          { icon: '📄', name: 'Notion', level: { tr: 'Uzman', en: 'Expert' }, lvlClass: 'exp' },
          { icon: '📈', name: 'SQL / SQL Server', level: { tr: 'İleri', en: 'Advanced' }, lvlClass: 'mid' },
        ],
      },
      {
        title: { tr: 'Geliştirme & Otomasyon', en: 'Development & Automation' },
        items: [
          { icon: '📱', name: 'Flutter / Dart', level: { tr: 'İleri', en: 'Advanced' }, lvlClass: 'mid' },
          { icon: '⚡', name: 'n8n Automation', level: { tr: 'Uzman', en: 'Expert' }, lvlClass: 'exp' },
          { icon: '🤖', name: 'Claude / OpenAI API', level: { tr: 'Uzman', en: 'Expert' }, lvlClass: 'exp' },
          { icon: '🔗', name: 'REST API / Webhook', level: { tr: 'Uzman', en: 'Expert' }, lvlClass: 'exp' },
          { icon: '🐍', name: 'Python / Streamlit', level: { tr: 'İleri', en: 'Advanced' }, lvlClass: 'mid' },
        ],
      },
      {
        title: { tr: 'GxP & Compliance', en: 'GxP & Compliance' },
        items: [
          { icon: '🏥', name: 'Veeva Vault', level: { tr: 'Uzman', en: 'Expert' }, lvlClass: 'exp' },
          { icon: '📜', name: 'FDA 21 CFR Part 11', level: { tr: 'Uzman', en: 'Expert' }, lvlClass: 'exp' },
          { icon: '🔒', name: 'KVKK / GDPR', level: { tr: 'İleri', en: 'Advanced' }, lvlClass: 'mid' },
          { icon: '✅', name: 'IQ / OQ / PQ', level: { tr: 'İleri', en: 'Advanced' }, lvlClass: 'mid' },
          { icon: '📁', name: 'Vault Loader / VQL', level: { tr: 'Deneyimli', en: 'Experienced' }, lvlClass: 'adv' },
        ],
      },
    ],
  },
  contact: {
    eyebrow: { tr: 'İletişim', en: 'Contact' },
    title: { tr: 'Birlikte çalışalım', en: "Let's work together" },
    sub: {
      tr: 'Proje fikriniz mi var? BA, otomasyon veya Veeva konularında destek mi lazım? Mesaj bırakın, 24 saat içinde döneyim.',
      en: "Have a project idea? Need support with BA, automation or Veeva? Drop a message and I'll get back within 24 hours.",
    },
    email: { label: { tr: 'E-posta Gönder', en: 'Send Email' }, href: 'mailto:derinsezgiin@gmail.com' },
    linkedin: { label: 'LinkedIn', href: 'https://linkedin.com/in/' },
    github: { label: 'GitHub', href: 'https://github.com/derinsezgin' },
    phone: { label: { tr: 'Ara', en: 'Call' }, href: 'tel:+905493155868' },
  },
  footer: {
    copy: { tr: 'Tüm hakları saklıdır', en: 'All rights reserved' },
  },
} as const

export type Lang = 'tr' | 'en'
export type Translations = typeof translations
