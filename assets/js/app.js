/* ==========================================================================
   Fazil Məmmədzadə Portfolio — Interactive Script
   Bilingual (AZ/EN), Stoksy Showcase, Lightbox, Project Filters, Winter Snow
   ========================================================================== */

(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, val) {
      try { localStorage.setItem(key, val); } catch {}
    }
  };

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  const RAW_GH = 'https://raw.githubusercontent.com/fazilmemmedzade/';

  /* ------------------------------------------------------------------------
     Stoksy Flagship Data
     ------------------------------------------------------------------------ */
  const stoksyScreens = [
    {
      id: 'dashboard',
      file: 'dashboard.webp',
      url: 'app.stoksyerp.com/Dashboard',
      icon: '#icon-grid',
      en: {
        tab: 'Dashboard',
        title: 'Executive ERP Dashboard',
        caption: 'Real-time net profit margin, expense ratio, cash flow KPIs, and 30-day sales/purchase trend analytics.'
      },
      az: {
        tab: 'İdarəetmə Paneli',
        title: 'ERP İdarəetmə Paneli',
        caption: 'Real vaxtda xalis mənfəət marjası, xərc yükü, pul axını göstəriciləri və 30 günlük satış/alış analitikası.'
      }
    },
    {
      id: 'pos',
      file: 'pos-sale.webp',
      url: 'Stoksy POS Desktop · WPF .NET 10',
      icon: '#icon-monitor',
      en: {
        tab: 'WPF POS Terminal',
        title: 'Desktop POS Checkout (WPF)',
        caption: 'Multi-cart retail terminal with barcode search, instant F9 checkout, VAT calculation, and mTLS PosGateway sync.'
      },
      az: {
        tab: 'WPF POS Terminal',
        title: 'Masaüstü POS Kassa (WPF)',
        caption: 'Barkod axtarışı, çoxsəbətli satış, F9 sürətli ödəniş, ƏDV hesablaması və mTLS PosGateway sinxronizasiyası.'
      }
    },
    {
      id: 'stock',
      file: 'stock-balance.webp',
      url: 'app.stoksyerp.com/Warehouse/StockBalance',
      icon: '#icon-layers',
      en: {
        tab: 'Stock Balance',
        title: 'Multi-Warehouse Inventory',
        caption: 'Track reserved vs. available quantities across branches, minimum stock risk alerts, and Excel/PDF exports.'
      },
      az: {
        tab: 'Anbar Qalığı',
        title: 'Çoxfiliallı Anbar Uçotu',
        caption: 'Filiallar üzrə rezerv və sərbəst qalıqların izlənməsi, aşağı stok xəbərdarlıqları və Excel/PDF ixracı.'
      }
    },
    {
      id: 'reports',
      file: 'reports.webp',
      url: 'app.stoksyerp.com/Reports/Sales',
      icon: '#icon-chart',
      en: {
        tab: 'Sales Reports',
        title: 'Financial & Sales Analytics',
        caption: 'Period-based net sales, returns, VAT breakdown, average receipt value, repeat customer rate, and CSV/Excel exports.'
      },
      az: {
        tab: 'Satış Hesabatları',
        title: 'Maliyyə və Satış Hesabatları',
        caption: 'Dövr üzrə xalis satış, qaytarmalar, ƏDV bölgüsü, orta satış çeki, təkrar müştəri faizi və CSV/Excel ixracı.'
      }
    },
    {
      id: 'sales',
      file: 'sales.webp',
      url: 'app.stoksyerp.com/Sales',
      icon: '#icon-file',
      en: {
        tab: 'Sales & Orders',
        title: 'Sales Documents & Workflows',
        caption: 'Structured sales ledger with draft/completed documents, branch filtering, payment tracking, and Chromium PDF printing.'
      },
      az: {
        tab: 'Satış Sənədləri',
        title: 'Satış Sənədləri və Axın',
        caption: 'Qaralama və təsdiqlənmiş satış jurnalı, filial filtrləri, ödəniş nəzarəti və Chromium PDF çapı.'
      }
    }
  ];

  /* ------------------------------------------------------------------------
     Skills Matrix Data
     ------------------------------------------------------------------------ */
  const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';

  const skillGroups = [
    {
      id: 'backend',
      icon: '#icon-server',
      en: { title: 'Backend & Desktop Systems', sub: 'Core production stack' },
      az: { title: 'Backend və Masaüstü Sistemlər', sub: 'Əsas istehsalat texnologiyaları' },
      items: [
        { name: 'C#', icon: 'csharp/csharp-original.svg' },
        { name: '.NET 10 / 9', icon: 'dotnetcore/dotnetcore-original.svg' },
        { name: 'ASP.NET Core' },
        { name: 'EF Core & LINQ' },
        { name: 'Dapper & ADO.NET' },
        { name: 'WPF Desktop' },
        { name: 'Windows Forms' },
        { name: 'ML.NET' },
        { name: 'C++ (RFO)', icon: 'cplusplus/cplusplus-original.svg' }
      ]
    },
    {
      id: 'data',
      icon: '#icon-database',
      en: { title: 'Databases & Security', sub: 'Data integrity & hardening' },
      az: { title: 'Verilənlər Bazası və Təhlükəsizlik', sub: 'Məlumat bütövlüyü və qoruma' },
      items: [
        { name: 'SQL Server', icon: 'microsoftsqlserver/microsoftsqlserver-plain.svg' },
        { name: 'SQLite', icon: 'sqlite/sqlite-original.svg' },
        { name: 'MongoDB', icon: 'mongodb/mongodb-original.svg' },
        { name: 'REST API' },
        { name: 'JWT & TOTP 2FA' },
        { name: 'OWASP / ASVS' },
        { name: 'mTLS Gateway' },
        { name: 'Swagger & Scalar' }
      ]
    },
    {
      id: 'frontend',
      icon: '#icon-layout',
      en: { title: 'Frontend & Interface', sub: 'Responsive multi-language UI' },
      az: { title: 'Frontend və İnterfeys', sub: 'Responsiv və çoxdilli UI' },
      items: [
        { name: 'HTML5', icon: 'html5/html5-original.svg' },
        { name: 'CSS3', icon: 'css3/css3-original.svg' },
        { name: 'JavaScript', icon: 'javascript/javascript-original.svg' },
        { name: 'React 18', icon: 'react/react-original.svg' },
        { name: 'Tailwind CSS', icon: 'tailwindcss/tailwindcss-original.svg' },
        { name: 'Bootstrap', icon: 'bootstrap/bootstrap-original.svg' },
        { name: 'jQuery', icon: 'jquery/jquery-original.svg' },
        { name: '4-Lang i18n' }
      ]
    },
    {
      id: 'devops',
      icon: '#icon-terminal',
      en: { title: 'Cloud, Linux & Tooling', sub: 'Deployment & automation' },
      az: { title: 'Bulud, Linux və Alətlər', sub: 'Deploy və avtomatlaşdırma' },
      items: [
        { name: 'Docker Compose', icon: 'docker/docker-original.svg' },
        { name: 'Linux (Ubuntu)', icon: 'linux/linux-original.svg' },
        { name: 'Git & GitHub', icon: 'git/git-original.svg' },
        { name: 'Caddy SSL' },
        { name: 'OVHcloud VPS' },
        { name: 'Visual Studio', icon: 'visualstudio/visualstudio-original.svg' },
        { name: 'VS Code', icon: 'vscode/vscode-original.svg' },
        { name: 'Vite & Inno Setup' }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Other Projects Data
     ------------------------------------------------------------------------ */
  const otherProjects = [
    {
      key: 'refactor',
      category: 'ai',
      name: 'RefactorAI',
      date: '2026',
      url: 'https://github.com/fazilmemmedzade/RefactorAI',
      demo: 'https://fazilmemmedzade.github.io/RefactorAI/',
      img: RAW_GH + 'My-Files/main/Answer.png',
      fallback: './refactorai.svg',
      tags: ['React 18', 'JavaScript', 'AI Assistant']
    },
    {
      key: 'flight',
      category: 'dotnet',
      name: 'FlightBooking',
      date: '2026',
      url: 'https://github.com/fazilmemmedzade/FlightBooking',
      img: RAW_GH + 'My-Files/main/FlightBooking.png',
      fallback: './flight-booking.svg',
      tags: ['ASP.NET Core', '.NET 8', 'ML.NET']
    },
    {
      key: 'blog',
      category: 'dotnet',
      name: 'BlogApp',
      date: '2025',
      url: 'https://github.com/fazilmemmedzade/BlogApp',
      img: RAW_GH + 'My-Files/main/BlogApp.png',
      fallback: './blog-app.svg',
      tags: ['ASP.NET Core MVC', 'EF Core', 'SQL Server']
    },
    {
      key: 'photo',
      category: 'desktop',
      name: 'Honey Photo',
      date: 'Jun 2026',
      url: 'https://github.com/fazilmemmedzade/HoneyPhoto',
      img: RAW_GH + 'HoneyPhoto/master/Annotation%202026-06-30%2008394533.png',
      fallback: './honey-photo.svg',
      tags: ['C#', '.NET 8', 'Windows Forms']
    },
    {
      key: 'degrees',
      category: 'desktop',
      name: 'Honey Degrees',
      date: 'Mar 2025',
      url: 'https://github.com/fazilmemmedzade/Temperature_Transducer',
      img: RAW_GH + 'Temperature_Transducer/main/Annotation%202026-06-30%2008371333.png',
      fallback: './honey-degrees.svg',
      tags: ['C#', 'Windows Forms', 'Desktop Utility']
    },
    {
      key: 'meeting',
      category: 'dotnet',
      name: 'MeetingApp',
      date: '2025',
      url: 'https://github.com/fazilmemmedzade/MeetingApp',
      img: RAW_GH + 'My-Files/main/Meeting4.png',
      fallback: './meeting-app.svg',
      tags: ['ASP.NET Core', '.NET 8', 'MVC']
    }
  ];

  /* ------------------------------------------------------------------------
     Certificates Data
     ------------------------------------------------------------------------ */
  const certificates = [
    {
      file: 'AspDotNetCertificate.png',
      date: 'Dec 2024',
      issuer: 'Udemy',
      key: 'c1'
    },
    {
      file: 'HtmlCssJsCertificate.png',
      date: 'Jul 2025',
      issuer: 'Udemy',
      key: 'c3'
    },
    {
      file: 'CsCertificate.png',
      date: 'Jun 2026',
      issuer: 'Udemy',
      key: 'c2'
    }
  ];

  /* ------------------------------------------------------------------------
     Bilingual Dictionary (EN / AZ)
     ------------------------------------------------------------------------ */
  const dict = {
    en: {
      pageTitle: 'Fazil Məmmədzadə · Full-Stack .NET Developer',
      skip: 'Skip to main content',
      navHome: 'Home',
      navStoksy: 'Stoksy ERP',
      navAbout: 'About',
      navSkills: 'Skills',
      navProjects: 'Projects',
      navCerts: 'Certificates',
      navContact: 'Contact',
      snowLabel: 'Toggle snow effect',
      themeLabel: 'Toggle light and dark theme',
      menuLabel: 'Toggle navigation menu',

      heroStatus: 'Full-Stack .NET Developer · Azerbaijan',
      heroGreeting: 'Hello, I am',
      heroLead: 'I build production-grade business software, cloud APIs, and desktop applications with <strong>C#</strong>, <strong>.NET 10</strong>, <strong>ASP.NET Core</strong>, and <strong>SQL Server</strong>. Creator of <strong>Stoksy</strong>, a live multi-tenant ERP & POS platform.',
      heroCtaStoksy: 'Explore Stoksy ERP',
      heroCtaProjects: 'Other Projects',
      heroCtaContact: 'Get in Touch',
      winterEdition: 'Winter Edition',

      metricExpNum: '3+ yrs',
      metricExpLabel: 'Hands-on .NET & Web',
      metricLiveNum: 'LIVE',
      metricLiveLabel: 'stoksyerp.com in Cloud',
      metricTestsNum: '174+',
      metricTestsLabel: 'Automated ERP Tests',

      stoksyFlagship: 'FLAGSHIP PRODUCT',
      stoksyLive: 'LIVE PRODUCTION',
      stoksySummary: 'A complete multi-tenant Cloud & Offline LAN ERP, POS, CRM, and HR platform engineered from scratch on .NET 10, EF Core 10, SQL Server, WPF Desktop POS, and Docker Compose with Caddy SSL.',
      stoksyVisit: 'Visit stoksyerp.com',
      stoksyMeta: 'Cloud (Madrid VPS) · Offline LAN Installer · 4 Languages',
      stoksyZoomHint: 'Click any screen to zoom',
      stoksyExpand: 'Zoom',
      stoksyMobileLabel: 'Mobile Web ERP · 4 Languages',
      stoksyMobileTitle: 'Stoksy Mobile Dashboard',
      stoksyMobileCaption: 'Responsive mobile ERP view designed for business owners to monitor live sales, purchases, and alerts on the go.',

      pillar1Title: 'Multi-Tenant ERP & 4 Languages',
      pillar1Desc: 'Full AZ, EN, RU, and TR localization covering Sales, Warehouse, Stock Counts, Finance, Debts, HR, Branches, and SuperAdmin billing.',
      pillar2Title: 'Hybrid Cloud & Offline LAN',
      pillar2Desc: 'Deployed on Ubuntu 24.04 VPS with 5 Docker services + Caddy SSL, alongside a standalone Windows Inno Setup offline installer.',
      pillar3Title: 'WPF POS & mTLS Gateway',
      pillar3Desc: 'Dedicated .NET 10 Windows POS terminal paired with certificate-pinned PosGateway and an isolated Chromium PDF printing engine.',
      pillar4Title: 'Security & Quality Audited',
      pillar4Desc: 'Hardened against OWASP Top 10:2025 / ASVS 5.0 with TOTP 2FA, PBKDF2-SHA512 hashing, CSP nonces, RBAC, and 174+ passing tests.',

      aboutKicker: 'About Me',
      aboutTitle: 'Engineering real products early',
      aboutP1: 'I am a 16-year-old Full-Stack .NET developer and 10th-grade student from Azerbaijan (Sumgayit / Absheron), preparing for a future in Computer Engineering while competing in Informatics Olympiad (RFO, C++) preparation.',
      aboutP2: 'Over the last 3 years, I have focused on going beyond toy demos to ship structured, maintainable systems. My flagship work, <strong>Stoksy</strong>, handles real-world retail, warehouse, debt, and multi-branch operations in production.',
      langAz: 'Azerbaijani',
      langAzLvl: 'Native',
      langTr: 'Turkish',
      langTrLvl: 'Fluent',
      langEn: 'English',
      langEnLvl: 'Technical / A2',
      langAr: 'Arabic',
      langArLvl: 'Grammar B2-C1',

      stat1Label: 'Location',
      stat1Val: 'Azerbaijan',
      stat1Sub: 'Absheron / Sumgayit',
      stat2Label: 'Education & Goal',
      stat2Val: 'Grade 10',
      stat2Sub: 'Computer Engineering track',
      stat3Label: 'Algorithms',
      stat3Val: 'RFO · C++',
      stat3Sub: 'Informatics Olympiad prep',
      stat4Label: 'Core Focus',
      stat4Val: '.NET 10',
      stat4Sub: 'Backend, ERP & Desktop',

      skillsKicker: 'Tech Stack',
      skillsTitle: 'Technologies & tools I build with',
      skillsSubtitle: 'From multi-layered ASP.NET Core backends and SQL Server schemas to WPF desktop terminals and Dockerized Linux deployments.',

      projectsKicker: 'More Work',
      projectsTitle: 'Selected projects',
      projectsSubtitle: 'Web applications, AI utilities, and Windows desktop tools built alongside Stoksy.',
      allRepos: 'All GitHub Repos',
      filterAll: 'All',
      filterDotnet: '.NET & Web',
      filterDesktop: 'Desktop',
      filterAi: 'AI & React',
      codeBtn: 'Source Code',
      demoBtn: 'Live Demo',
      desc: {
        refactor: 'AI-powered developer assistant built with React 18 for programming questions, code analysis, debugging, and refactoring.',
        flight: 'Full ASP.NET Core MVC (.NET 8) flight reservation system featuring seat selection, check-in, admin panel, and ML.NET predictions.',
        blog: 'Complete blogging platform on ASP.NET Core MVC, Entity Framework Core, and SQL Server with profiles, follows, likes, and comments.',
        photo: 'Windows Forms (.NET 8) desktop utility for fast image viewing, basic editing, resizing, and format conversion.',
        degrees: 'Clean C# Windows Forms desktop converter between Celsius, Fahrenheit, and Kelvin scales.',
        meeting: 'Structured ASP.NET Core MVC (.NET 8) web app for meeting participant registration and attendance management.'
      },

      expKicker: 'Capabilities',
      expTitle: 'Engineering focus & workflow',
      exp1Tag: '01 / BACKEND & ARCHITECTURE',
      exp1Title: 'ASP.NET Core & Business Logic',
      exp1Desc: 'Designing clean layered APIs, multi-tenant authorization, TOTP 2FA authentication, audit trails, and reliable financial calculations.',
      exp2Tag: '02 / DATA & INFRASTRUCTURE',
      exp2Title: 'SQL Server & Linux Deployment',
      exp2Desc: 'Schema design with EF Core & Dapper, automated backups, Docker Compose orchestration, Caddy HTTPS, and zero-warning releases.',
      exp3Tag: '03 / INTERFACES & DESKTOP',
      exp3Title: 'Web UI & WPF Applications',
      exp3Desc: 'Responsive multi-language interfaces in HTML/CSS/JS and React, plus high-speed Windows desktop tools in WPF and WinForms.',

      wf1t: 'Architecture',
      wf1: 'Model business rules, edge cases, and database relations cleanly before writing code.',
      wf2t: 'Implementation',
      wf2: 'Build strongly typed APIs, services, and responsive UI with clear boundaries.',
      wf3t: 'Hardening & Tests',
      wf3: 'Verify security controls, permissions, and automated test coverage.',
      wf4t: 'Production & Polish',
      wf4: 'Ship to Linux VPS / installers and refine performance from real feedback.',

      certKicker: 'Credentials',
      certTitle: 'Certificates & continuous learning',
      certLabel: 'UDEMY CERTIFICATE',
      viewCertZoom: 'Inspect',
      viewCertGh: 'GitHub File',
      c1: 'Web Development with ASP.NET Core',
      c2: 'C# Beginner and Advanced',
      c3: 'HTML, CSS and JavaScript',

      contactKicker: 'Contact',
      contactTitle: 'Let’s build something solid',
      contactText: 'Open to technical feedback on Stoksy, .NET engineering discussions, collaborations, and developer connections.',
      copyEmail: 'Copy',
      copiedToast: 'Email copied to clipboard',
      footerNote: 'Crafted in an Arctic Winter palette · Zero frameworks, pure HTML/CSS/JS.',
      backTop: 'Back to top'
    },
    az: {
      pageTitle: 'Fazil Məmmədzadə · Full-Stack .NET Proqramçı',
      skip: 'Əsas məzmuna keç',
      navHome: 'Ana səhifə',
      navStoksy: 'Stoksy ERP',
      navAbout: 'Haqqımda',
      navSkills: 'Bacarıqlar',
      navProjects: 'Layihələr',
      navCerts: 'Sertifikatlar',
      navContact: 'Əlaqə',
      snowLabel: 'Qar effektini aç və ya bağla',
      themeLabel: 'Açıq və tünd temanı dəyiş',
      menuLabel: 'Menyunu aç və ya bağla',

      heroStatus: 'Full-Stack .NET Proqramçı · Azərbaycan',
      heroGreeting: 'Salam, mən',
      heroLead: '<strong>C#</strong>, <strong>.NET 10</strong>, <strong>ASP.NET Core</strong> və <strong>SQL Server</strong> üzərində real biznes proqramları, bulud API xidmətləri və masaüstü tətbiqlər hazırlayıram. Canlıda işləyən multi-tenant ERP və POS platforması olan <strong>Stoksy</strong> layihəsinin müəllifiyəm.',
      heroCtaStoksy: 'Stoksy ERP ilə tanış ol',
      heroCtaProjects: 'Digər Layihələr',
      heroCtaContact: 'Əlaqə saxla',
      winterEdition: 'Qış Teması',

      metricExpNum: '3+ il',
      metricExpLabel: 'Praktiki .NET və Veb',
      metricLiveNum: 'CANLI',
      metricLiveLabel: 'stoksyerp.com Buludda',
      metricTestsNum: '174+',
      metricTestsLabel: 'Avtomatlaşdırılmış Test',

      stoksyFlagship: 'ƏSAS MƏHSUL',
      stoksyLive: 'CANLI SİSTEM',
      stoksySummary: '.NET 10, EF Core 10, SQL Server, WPF masaüstü POS və Docker Compose + Caddy SSL üzərində sıfırdan qurulmuş multi-tenant Bulud və Oflayn LAN ERP, POS, CRM və HR platforması.',
      stoksyVisit: 'stoksyerp.com saytına keç',
      stoksyMeta: 'Bulud (Madrid VPS) · Oflayn LAN Quraşdırıcı · 4 Dil',
      stoksyZoomHint: 'Böyütmək üçün ekrana klikləyin',
      stoksyExpand: 'Böyüt',
      stoksyMobileLabel: 'Mobil Veb ERP · 4 Dildə',
      stoksyMobileTitle: 'Stoksy Mobil İdarəetmə Paneli',
      stoksyMobileCaption: 'Sahibkarların istənilən yerdən canlı satış, alış və bildirişləri izləməsi üçün hazırlanan responsiv mobil ERP interfeysi.',

      pillar1Title: 'Multi-Tenant ERP və 4 Dil',
      pillar1Desc: 'AZ, EN, RU və TR dillərində tam lokallaşdırma; Satış, Anbar, Sayım, Maliyyə, Borclar, HR, Filiallar və SuperAdmin abunəlik idarəetməsi.',
      pillar2Title: 'Hibrid: Bulud və Oflayn LAN',
      pillar2Desc: 'Ubuntu 24.04 VPS üzərində 5 Docker servisi + Caddy SSL ilə canlı bulud versiyası və Windows Inno Setup ilə oflayn lokal quraşdırıcı.',
      pillar3Title: 'WPF POS və mTLS Gateway',
      pillar3Desc: '.NET 10 Windows POS kassa proqramı, sertifikat pinli PosGateway əlaqəsi və izolyasiya olunmuş Chromium PDF çap mühərriki.',
      pillar4Title: 'Təhlükəsizlik və Keyfiyyət',
      pillar4Desc: 'OWASP Top 10:2025 / ASVS 5.0 auditi, TOTP 2FA, PBKDF2-SHA512 şifrələmə, CSP nonce, RBAC icazələr və 174+ keçən test.',

      aboutKicker: 'Haqqımda',
      aboutTitle: 'Erkən yaşdan real məhsullar qururam',
      aboutP1: 'Azərbaycandan (Abşeron / Sumqayıt) olan 16 yaşlı Full-Stack .NET proqramçı və 10-cu sinif şagirdiyəm. Kompüter mühəndisliyi istiqamətinə hazırlaşır, paralel olaraq C++ ilə Respublika Fənn Olimpiadasına (RFO, İnformatika) çalışıram.',
      aboutP2: 'Son 3 ildə sadəcə sınaq layihələri ilə kifayətlənməyib, strukturlaşdırılmış və real iş görən sistemlər hazırlamağa fokuslanmışam. Əsas məhsulum olan <strong>Stoksy</strong> real mağaza, anbar, borc və filial əməliyyatları üçün canlıda işləyir.',
      langAz: 'Azərbaycan',
      langAzLvl: 'Ana dili',
      langTr: 'Türk',
      langTrLvl: 'Sərbəst',
      langEn: 'İngilis',
      langEnLvl: 'Texniki / A2',
      langAr: 'Ərəb',
      langArLvl: 'Qrammatika B2-C1',

      stat1Label: 'Məkan',
      stat1Val: 'Azərbaycan',
      stat1Sub: 'Abşeron / Sumqayıt',
      stat2Label: 'Təhsil və Hədəf',
      stat2Val: '10-cu sinif',
      stat2Sub: 'Kompüter mühəndisliyi',
      stat3Label: 'Alqoritmlər',
      stat3Val: 'RFO · C++',
      stat3Sub: 'İnformatika olimpiadası',
      stat4Label: 'Əsas İstiqamət',
      stat4Val: '.NET 10',
      stat4Sub: 'Backend, ERP və Desktop',

      skillsKicker: 'Texniki Stack',
      skillsTitle: 'İstifadə etdiyim texnologiyalar',
      skillsSubtitle: 'Çoxqatlı ASP.NET Core backend və SQL Server arxitekturasından WPF masaüstü terminallarına və Docker Linux serverlərinə qədər.',

      projectsKicker: 'Digər İşlər',
      projectsTitle: 'Seçilmiş layihələr',
      projectsSubtitle: 'Stoksy ilə yanaşı hazırladığım veb tətbiqləri, AI alətləri və Windows masaüstü proqramları.',
      allRepos: 'Bütün GitHub Repoları',
      filterAll: 'Hamısı',
      filterDotnet: '.NET və Veb',
      filterDesktop: 'Masaüstü',
      filterAi: 'AI və React',
      codeBtn: 'Mənbə Kodu',
      demoBtn: 'Canlı Demo',
      desc: {
        refactor: 'Proqramlaşdırma sualları, kod analizi, xəta tapma və refaktorinq üçün React 18 ilə hazırlanmış AI köməkçi veb tətbiqi.',
        flight: 'Oturacaq seçimi, check-in, admin panel və ML.NET proqnozları olan ASP.NET Core MVC (.NET 8) uçuş rezervasiya sistemi.',
        blog: 'Yazılar, istifadəçi profilləri, izləmə, bəyənmə və şərhlər olan ASP.NET Core MVC, EF Core və SQL Server bloq platforması.',
        photo: 'Şəkillərə sürətli baxış, redaktə, ölçüləndirmə və format çevirmə üçün .NET 8 Windows Forms masaüstü proqramı.',
        degrees: 'Selsi, Farengeyt və Kelvin vahidləri arasında çevirmə aparan C# Windows Forms masaüstü aləti.',
        meeting: 'Görüş iştirakçılarının qeydiyyatı və iştirak statusunun idarə edilməsi üçün ASP.NET Core MVC (.NET 8) veb tətbiqi.'
      },

      expKicker: 'İstiqamətlər',
      expTitle: 'Mühəndislik yanaşmam və iş prosesi',
      exp1Tag: '01 / BACKEND VƏ ARXİTEKTURA',
      exp1Title: 'ASP.NET Core və Biznes Məntiqi',
      exp1Desc: 'Təmiz qatlı API servisləri, multi-tenant yetkiləndirmə, TOTP 2FA qorunması, audit qeydləri və dəqiq maliyyə hesablamaları.',
      exp2Tag: '02 / DATA VƏ İNFRASTRUKTUR',
      exp2Title: 'SQL Server və Linux Deploy',
      exp2Desc: 'EF Core və Dapper ilə data modelləşdirmə, avtomatik yedəkləmə, Docker Compose orkestrasiyası, Caddy SSL və xətasız Release build.',
      exp3Tag: '03 / İNTERFEYS VƏ MASAÜSTÜ',
      exp3Title: 'Veb UI və WPF Tətbiqləri',
      exp3Desc: 'HTML/CSS/JS və React ilə responsiv çoxdilli interfeyslər, həmçinin WPF və Windows Forms üzərində sürətli masaüstü proqramlar.',

      wf1t: 'Arxitektura',
      wf1: 'Kod yazmazdan əvvəl biznes qaydalarını, istisna halları və baza əlaqələrini planlayıram.',
      wf2t: 'Tətbiqetmə',
      wf2: 'Aydın sərhədlərə malik API, servis qatları və responsiv interfeys qururam.',
      wf3t: 'Təhlükəsizlik və Test',
      wf3: 'İcazələri, təhlükəsizlik yoxlamalarını və avtomatlaşdırılmış testləri təsdiqləyirəm.',
      wf4t: 'Canlı Yayım',
      wf4: 'Linux VPS və ya quraşdırıcı ilə canlıya çıxarıb real rəylərlə təkmilləşdirirəm.',

      certKicker: 'Sertifikatlar',
      certTitle: 'Sertifikatlar və davamlı öyrənmə',
      certLabel: 'UDEMY SERTİFİKATI',
      viewCertZoom: 'Böyüt',
      viewCertGh: 'GitHub Faylı',
      c1: 'ASP.NET Core ilə Veb Proqramlaşdırma',
      c2: 'C# Başlanğıc və İrəli Səviyyə',
      c3: 'HTML, CSS və JavaScript',

      contactKicker: 'Əlaqə',
      contactTitle: 'Faydalı işlər üçün əlaqə saxlayın',
      contactText: 'Stoksy haqqında texniki rəy, .NET mühəndisliyi müzakirələri, əməkdaşlıq və tanışlıq üçün yazmaqdan çəkinməyin.',
      copyEmail: 'Kopyala',
      copiedToast: 'E-poçt ünvanı kopyalandı',
      footerNote: 'Qış estetikası ilə hazırlanıb · Təmiz HTML, CSS və JavaScript.',
      backTop: 'Yuxarı qayıt'
    }
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let lang = storage.get('portfolio-lang');
  if (!dict[lang]) {
    lang = (navigator.language || '').toLowerCase().startsWith('az') ? 'az' : 'en';
  }
  let activeScreenIdx = 0;
  let activeFilter = 'all';
  let lightboxItems = [];
  let lightboxIndex = 0;
  let lastFocusedEl = null;

  /* ------------------------------------------------------------------------
     Reveal Observer
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px -12px 0px' }
  );

  function observeReveals() {
    $$('.reveal:not(.visible)').forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Renderers
     ------------------------------------------------------------------------ */
  function renderStoksyTabs() {
    const container = $('#stoksyTabs');
    container.innerHTML = stoksyScreens
      .map((s, idx) => {
        const meta = s[lang];
        const selected = idx === activeScreenIdx;
        return `<button class="stoksy-tab" type="button" role="tab" aria-selected="${selected}" data-screen-idx="${idx}">
          <svg class="icon" aria-hidden="true"><use href="${s.icon}"/></svg>
          <span>${escapeHtml(meta.tab)}</span>
        </button>`;
      })
      .join('');

    $$('.stoksy-tab', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.screenIdx);
        setActiveStoksyScreen(idx);
      });
    });
  }

  function setActiveStoksyScreen(idx, instant = false) {
    activeScreenIdx = idx;
    const screen = stoksyScreens[idx];
    const meta = screen[lang];
    const imgEl = $('#stoksyMainImg');
    const urlEl = $('#stoksyBrowserUrl');
    const titleEl = $('#stoksyCaptionTitle');
    const descEl = $('#stoksyCaptionDesc');
    const stepEl = $('#stoksyStepCount');

    $$('#stoksyTabs .stoksy-tab').forEach((btn, i) => {
      btn.setAttribute('aria-selected', String(i === idx));
    });

    const targetSrc = `./assets/stoksy/${lang}/${screen.file}`;
    urlEl.textContent = screen.url;
    titleEl.textContent = meta.title;
    descEl.textContent = meta.caption;
    stepEl.textContent = `0${idx + 1} / 0${stoksyScreens.length}`;

    if (instant || imgEl.getAttribute('src') === targetSrc) {
      imgEl.src = targetSrc;
      imgEl.alt = `Stoksy ${meta.title}`;
      imgEl.classList.remove('is-swapping');
    } else {
      imgEl.classList.add('is-swapping');
      const pre = new Image();
      pre.onload = () => {
        imgEl.src = targetSrc;
        imgEl.alt = `Stoksy ${meta.title}`;
        imgEl.classList.remove('is-swapping');
      };
      pre.onerror = () => {
        imgEl.src = targetSrc;
        imgEl.classList.remove('is-swapping');
      };
      pre.src = targetSrc;
    }

    const mobileImg = $('#stoksyMobileImg');
    mobileImg.src = `./assets/stoksy/${lang}/mobile-dashboard.webp`;
    mobileImg.alt = dict[lang].stoksyMobileTitle;
  }

  function renderSkills() {
    const grid = $('#skillsGrid');
    grid.innerHTML = skillGroups
      .map((g, i) => {
        const t = g[lang];
        return `<article class="frost-card skill-group reveal" style="--d:${(i % 2) * 0.08}s">
          <div class="skill-group-head">
            <div class="skill-icon-box"><svg class="icon" aria-hidden="true"><use href="${g.icon}"/></svg></div>
            <div>
              <h3>${escapeHtml(t.title)}</h3>
              <small>${escapeHtml(t.sub)}</small>
            </div>
          </div>
          <div class="skill-tags">
            ${g.items
              .map(
                (item) => `<span class="skill-pill">${
                  item.icon
                    ? `<img loading="lazy" width="18" height="18" src="${DEVICON}${item.icon}" alt="" onerror="this.remove()">`
                    : ''
                }${escapeHtml(item.name)}</span>`
              )
              .join('')}
          </div>
        </article>`;
      })
      .join('');
    observeReveals();
  }

  function renderProjects() {
    const t = dict[lang];
    const filtered = activeFilter === 'all' ? otherProjects : otherProjects.filter((p) => p.category === activeFilter);
    const grid = $('#projectsGrid');

    grid.innerHTML = filtered
      .map(
        (p, i) => `<article class="frost-card project-card reveal" style="--d:${(i % 3) * 0.07}s">
          <div class="project-thumb">
            <img loading="lazy" src="${p.img}" alt="${escapeHtml(p.name)}" onerror="this.onerror=null;this.src='${p.fallback}'">
            <span class="project-date">${escapeHtml(p.date)}</span>
          </div>
          <div class="project-body">
            <h3>${escapeHtml(p.name)}</h3>
            <p>${escapeHtml(t.desc[p.key])}</p>
            <div class="project-tags">${p.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
            <div class="project-links">
              <a href="${p.url}" target="_blank" rel="noopener noreferrer">
                <svg class="icon" style="width:15px;height:15px" aria-hidden="true"><use href="#icon-github"/></svg>
                <span>${escapeHtml(t.codeBtn)}</span>
              </a>
              ${
                p.demo
                  ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer">
                      <span>${escapeHtml(t.demoBtn)}</span>
                      <svg class="icon" style="width:14px;height:14px" aria-hidden="true"><use href="#icon-arrow"/></svg>
                    </a>`
                  : ''
              }
            </div>
          </div>
        </article>`
      )
      .join('');

    observeReveals();
  }

  function renderCertificates() {
    const t = dict[lang];
    const ghBase = 'https://github.com/fazilmemmedzade/portfolio/blob/main/';
    const grid = $('#certGrid');

    grid.innerHTML = certificates
      .map(
        (c, i) => `<article class="frost-card cert-card reveal" style="--d:${i * 0.08}s">
          <button class="cert-preview" type="button" data-cert-idx="${i}" aria-label="${escapeHtml(t.viewCertZoom)}: ${escapeHtml(t[c.key])}">
            <img loading="lazy" src="./${c.file}" alt="${escapeHtml(t[c.key])}">
          </button>
          <div class="cert-body">
            <div class="cert-meta">
              <span>0${i + 1} · ${escapeHtml(t.certLabel)}</span>
              <span>${escapeHtml(c.date)}</span>
            </div>
            <h3>${escapeHtml(t[c.key])}</h3>
            <div class="cert-actions">
              <button type="button" data-cert-idx="${i}">
                <svg class="icon" style="width:15px;height:15px" aria-hidden="true"><use href="#icon-zoom"/></svg>
                <span>${escapeHtml(t.viewCertZoom)}</span>
              </button>
              <a href="${ghBase}${c.file}" target="_blank" rel="noopener noreferrer">
                <span>${escapeHtml(t.viewCertGh)}</span>
                <svg class="icon" style="width:14px;height:14px" aria-hidden="true"><use href="#icon-arrow"/></svg>
              </a>
            </div>
          </div>
        </article>`
      )
      .join('');

    $$('[data-cert-idx]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.certIdx);
        const items = certificates.map((c) => ({
          src: `./${c.file}`,
          title: dict[lang][c.key],
          caption: `${c.issuer} · ${c.date}`
        }));
        openLightbox(items, idx, btn);
      });
    });

    observeReveals();
  }

  /* ------------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------------ */
  const lb = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbTitle = $('#lbTitle');
  const lbCaption = $('#lbCaption');
  const lbPrev = $('#lbPrev');
  const lbNext = $('#lbNext');
  const lbClose = $('#lbClose');

  function openLightbox(items, startIndex, triggerEl) {
    lightboxItems = items;
    lightboxIndex = startIndex;
    lastFocusedEl = triggerEl || document.activeElement;
    updateLightbox();
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function updateLightbox() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbCaption.textContent = item.caption || '';
    const multi = lightboxItems.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
  }

  function closeLightbox() {
    if (!lb.classList.contains('open')) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function buildStoksyLightboxItems() {
    const list = stoksyScreens.map((s) => ({
      src: `./assets/stoksy/${lang}/${s.file}`,
      title: `Stoksy · ${s[lang].title}`,
      caption: s[lang].caption
    }));
    list.push({
      src: `./assets/stoksy/${lang}/mobile-dashboard.webp`,
      title: dict[lang].stoksyMobileTitle,
      caption: dict[lang].stoksyMobileCaption
    });
    return list;
  }

  $('#stoksyViewport').addEventListener('click', (e) => {
    openLightbox(buildStoksyLightboxItems(), activeScreenIdx, e.currentTarget);
  });

  $('#stoksyViewport').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(buildStoksyLightboxItems(), activeScreenIdx, e.currentTarget);
    }
  });

  $('#stoksyExpandBtn').addEventListener('click', (e) => {
    openLightbox(buildStoksyLightboxItems(), activeScreenIdx, e.currentTarget);
  });

  $('#stoksyPhoneBtn').addEventListener('click', (e) => {
    const items = buildStoksyLightboxItems();
    openLightbox(items, items.length - 1, e.currentTarget);
  });

  lbPrev.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  });

  lbNext.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    updateLightbox();
  });

  lbClose.addEventListener('click', closeLightbox);
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLightbox();
  });

  /* ------------------------------------------------------------------------
     Language Switching
     ------------------------------------------------------------------------ */
  function setLang(nextLang) {
    lang = dict[nextLang] ? nextLang : 'en';
    storage.set('portfolio-lang', lang);
    document.documentElement.lang = lang;
    const t = dict[lang];
    document.title = t.pageTitle;

    $$('[data-i18n]').forEach((el) => {
      const val = t[el.dataset.i18n];
      if (typeof val === 'string') el.textContent = val;
    });

    $$('[data-i18n-html]').forEach((el) => {
      const val = t[el.dataset.i18nHtml];
      if (typeof val === 'string') el.innerHTML = val;
    });

    $$('[data-i18n-aria]').forEach((el) => {
      const val = t[el.dataset.i18nAria];
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    $('#enBtn').setAttribute('aria-pressed', String(lang === 'en'));
    $('#azBtn').setAttribute('aria-pressed', String(lang === 'az'));

    renderStoksyTabs();
    setActiveStoksyScreen(activeScreenIdx, true);
    renderSkills();
    renderProjects();
    renderCertificates();
  }

  $('#enBtn').addEventListener('click', () => setLang('en'));
  $('#azBtn').addEventListener('click', () => setLang('az'));

  /* ------------------------------------------------------------------------
     Project Filter Buttons
     ------------------------------------------------------------------------ */
  $$('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      $$('.filter-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderProjects();
    });
  });

  /* ------------------------------------------------------------------------
     Theme Toggle (Dark Nordic Night / Light Winter Morning)
     ------------------------------------------------------------------------ */
  const themeBtn = $('#themeBtn');
  function applyTheme(mode) {
    const isLight = mode === 'light';
    document.documentElement.classList.toggle('light', isLight);
    storage.set('portfolio-theme', isLight ? 'light' : 'dark');
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = isLight ? '#edf4fc' : '#040b16';
    themeBtn.setAttribute('aria-pressed', String(isLight));
  }

  applyTheme(storage.get('portfolio-theme') || 'dark');
  themeBtn.addEventListener('click', () => {
    applyTheme(document.documentElement.classList.contains('light') ? 'dark' : 'light');
  });

  /* ------------------------------------------------------------------------
     Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  const navLinks = $('#navLinks');
  const menuBtn = $('#menuBtn');

  function closeMenu() {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  $$('a', navLinks).forEach((link) => link.addEventListener('click', closeMenu));

  /* Global Keyboard Shortcuts */
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      closeLightbox();
    } else if (lb.classList.contains('open') && lightboxItems.length > 1) {
      if (e.key === 'ArrowRight') {
        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
        updateLightbox();
      } else if (e.key === 'ArrowLeft') {
        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        updateLightbox();
      }
    }
  });

  /* ------------------------------------------------------------------------
     Copy Email + Toast
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  $('#copyEmailBtn').addEventListener('click', async () => {
    const email = 'fazilmmmdzad48@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(dict[lang].copiedToast);
  });

  /* ------------------------------------------------------------------------
     Scroll Progress & Nav Spy
     ------------------------------------------------------------------------ */
  const progressBar = $('#scrollProgress');
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const doc = document.documentElement;
          const max = doc.scrollHeight - doc.clientHeight;
          progressBar.style.width = max > 0 ? `${(doc.scrollTop / max) * 100}%` : '0%';
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  const navItems = $$('#navLinks a[href^="#"]');
  const sectionMap = new Map(navItems.map((a) => [a.getAttribute('href').slice(1), a]));

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((a) => a.classList.remove('active'));
          const active = sectionMap.get(entry.target.id);
          if (active) active.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -52% 0px' }
  );

  sectionMap.forEach((_, id) => {
    const sec = document.getElementById(id);
    if (sec) spy.observe(sec);
  });

  /* ------------------------------------------------------------------------
     Atmospheric Winter Snow Canvas (No Christmas motifs, pure calm winter)
     ------------------------------------------------------------------------ */
  const snowCanvas = $('#snowCanvas');
  const snowBtn = $('#snowBtn');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let snowEnabled = !prefersReduced && storage.get('portfolio-snow') !== 'off';
  let snowRaf = null;
  let flakes = [];

  function syncSnowButton() {
    document.documentElement.classList.toggle('snow-off', !snowEnabled);
    snowBtn.setAttribute('aria-pressed', String(snowEnabled));
  }

  function initSnow() {
    const ctx = snowCanvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      snowCanvas.width = Math.floor(width * dpr);
      snowCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(82, Math.max(36, Math.floor((width * height) / 19000)));
      flakes = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 2.2,
        vy: 0.25 + Math.random() * 0.65,
        vx: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.22 + Math.random() * 0.45
      }));
    }

    function tick() {
      if (!snowEnabled || document.hidden) {
        snowRaf = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.classList.contains('light');
      const rgb = isLight ? '56, 132, 198' : '222, 242, 255';

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.008;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.22;

        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${isLight ? f.alpha * 0.55 : f.alpha})`;
        ctx.fill();
      }

      snowRaf = requestAnimationFrame(tick);
    }

    function start() {
      if (snowEnabled && !snowRaf && !document.hidden) {
        snowRaf = requestAnimationFrame(tick);
      }
    }

    function stop() {
      if (snowRaf) {
        cancelAnimationFrame(snowRaf);
        snowRaf = null;
      }
      ctx.clearRect(0, 0, width, height);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (snowRaf) {
          cancelAnimationFrame(snowRaf);
          snowRaf = null;
        }
      } else {
        start();
      }
    });

    snowBtn.addEventListener('click', () => {
      snowEnabled = !snowEnabled;
      storage.set('portfolio-snow', snowEnabled ? 'on' : 'off');
      syncSnowButton();
      if (snowEnabled) start();
      else stop();
    });

    syncSnowButton();
    start();
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  $('#year').textContent = new Date().getFullYear();
  setLang(lang);
  initSnow();
  observeReveals();
})();
