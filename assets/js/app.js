/* ==========================================================================
   Fazil Məmmədzadə — Glacial Architectural Portfolio Script
   Bilingual (AZ/EN), Stoksy 6-View Workbench, Lightbox, Project Filter, Snow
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
  const DEVICON = 'https://raw.githubusercontent.com/devicons/devicon/master/icons/';

  /* ------------------------------------------------------------------------
     Stoksy 6 Interactive Screens (5 Desktop + 1 Mobile)
     ------------------------------------------------------------------------ */
  const stoksyScreens = [
    {
      id: 'dashboard',
      file: 'dashboard.webp',
      route: 'app.stoksyerp.com/Dashboard',
      mobile: false,
      en: {
        title: 'Executive Dashboard',
        desc: 'Net profit margin, expense ratio, cash flow KPIs, and 30-day sales trends.'
      },
      az: {
        title: 'İdarəetmə Paneli',
        desc: 'Xalis mənfəət marjası, xərc yükü, pul axını və 30 günlük satış dinamikası.'
      }
    },
    {
      id: 'pos',
      file: 'pos-sale.webp',
      route: 'Stoksy POS Desktop (.NET 10 WPF)',
      mobile: false,
      en: {
        title: 'WPF POS Terminal',
        desc: 'Multi-cart barcode checkout, F9 instant payment, VAT, and mTLS PosGateway.'
      },
      az: {
        title: 'WPF POS Terminal',
        desc: 'Barkod axtarışı, çoxsəbətli satış, F9 sürətli ödəniş və mTLS PosGateway.'
      }
    },
    {
      id: 'stock',
      file: 'stock-balance.webp',
      route: 'app.stoksyerp.com/Warehouse/StockBalance',
      mobile: false,
      en: {
        title: 'Stock Balance',
        desc: 'Multi-branch reserved and available inventory with low-stock risk tracking.'
      },
      az: {
        title: 'Anbar Qalığı',
        desc: 'Filiallar üzrə rezerv və sərbəst qalıq, aşağı stok riski və Excel/PDF ixracı.'
      }
    },
    {
      id: 'reports',
      file: 'reports.webp',
      route: 'app.stoksyerp.com/Reports/Sales',
      mobile: false,
      en: {
        title: 'Sales Reports',
        desc: 'Net turnover, returns, VAT, average receipt, and repeat customer metrics.'
      },
      az: {
        title: 'Satış Hesabatları',
        desc: 'Xalis dövriyyə, qaytarmalar, ƏDV bölgüsü, orta çek və təkrar müştəri faizi.'
      }
    },
    {
      id: 'sales',
      file: 'sales.webp',
      route: 'app.stoksyerp.com/Sales',
      mobile: false,
      en: {
        title: 'Sales Documents',
        desc: 'Draft and completed sales ledger, branch filters, and Chromium PDF printing.'
      },
      az: {
        title: 'Satış Sənədləri',
        desc: 'Qaralama və təsdiqlənmiş satış jurnalı, filial filtrləri və Chromium PDF çapı.'
      }
    },
    {
      id: 'mobile',
      file: 'mobile-dashboard.webp',
      route: 'app.stoksyerp.com (Mobile Web)',
      mobile: true,
      en: {
        title: 'Mobile ERP View',
        desc: 'Responsive mobile interface for live monitoring across 4 languages.'
      },
      az: {
        title: 'Mobil ERP İnterfeysi',
        desc: '4 dildə canlı satış, alış və bildiriş izləməsi üçün responsiv mobil görünüş.'
      }
    }
  ];

  /* ------------------------------------------------------------------------
     Technical Matrix
     ------------------------------------------------------------------------ */
  const skillRows = [
    {
      en: { title: 'Backend & Desktop', sub: 'Core production stack' },
      az: { title: 'Backend və Masaüstü', sub: 'Əsas istehsalat texnologiyaları' },
      items: [
        { name: 'C#', icon: 'csharp/csharp-original.svg' },
        { name: '.NET 10 / 9', icon: 'dotnetcore/dotnetcore-original.svg' },
        { name: 'ASP.NET Core', icon: 'https://cdn.simpleicons.org/dotnet/8B72E8' },
        { name: 'EF Core & LINQ', icon: 'https://cdn.simpleicons.org/dotnet/60A5FA' },
        { name: 'Dapper & ADO.NET', svg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>' },
        { name: 'WPF Desktop', icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Windows-Dark.svg' },
        { name: 'Windows Forms', icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Windows-Dark.svg' },
        { name: 'ML.NET', icon: 'https://cdn.simpleicons.org/dotnet/38BDF8' },
        { name: 'C++', icon: 'cplusplus/cplusplus-original.svg' }
      ]
    },
    {
      en: { title: 'Data & Security', sub: 'Integrity & hardening' },
      az: { title: 'Verilənlər və Təhlükəsizlik', sub: 'Bütövlük və qoruma' },
      items: [
        { name: 'SQL Server', icon: 'microsoftsqlserver/microsoftsqlserver-plain.svg' },
        { name: 'SQLite', icon: 'sqlite/sqlite-original.svg' },
        { name: 'MongoDB', icon: 'mongodb/mongodb-original.svg' },
        { name: 'Supabase', icon: 'https://cdn.simpleicons.org/supabase/3ECF8E' },
        { name: 'REST API', icon: 'https://cdn.simpleicons.org/openapiinitiative/6BA539' },
        { name: 'JWT & TOTP 2FA', icon: 'https://cdn.simpleicons.org/jsonwebtokens/64748B' },
        { name: 'OWASP / ASVS', icon: 'https://cdn.simpleicons.org/owasp/64748B' },
        { name: 'mTLS Gateway', icon: 'https://cdn.simpleicons.org/letsencrypt/2B6CB0' },
        { name: 'Swagger & Scalar', icon: 'https://cdn.simpleicons.org/scalar/64748B' }
      ]
    },
    {
      en: { title: 'Frontend', sub: 'Multi-language responsive UI' },
      az: { title: 'Frontend', sub: 'Çoxdilli responsiv UI' },
      items: [
        { name: 'HTML5', icon: 'html5/html5-original.svg' },
        { name: 'CSS3', icon: 'css3/css3-original.svg' },
        { name: 'JavaScript', icon: 'javascript/javascript-original.svg' },
        { name: 'React 18', icon: 'react/react-original.svg' },
        { name: 'Tailwind CSS', icon: 'tailwindcss/tailwindcss-original.svg' },
        { name: 'Bootstrap', icon: 'bootstrap/bootstrap-original.svg' },
        { name: 'jQuery', icon: 'jquery/jquery-original.svg' },
        { name: '4-Lang i18n', icon: 'https://cdn.simpleicons.org/i18next/26A69A' }
      ]
    },
    {
      en: { title: 'Cloud & Tooling', sub: 'Linux deployment & build' },
      az: { title: 'Bulud və Alətlər', sub: 'Linux deploy və alətlər' },
      items: [
        { name: 'Docker Compose', icon: 'docker/docker-original.svg' },
        { name: 'Ubuntu Linux', icon: 'linux/linux-original.svg' },
        { name: 'Windows', icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Windows-Dark.svg' },
        { name: 'Git & GitHub', icon: 'git/git-original.svg' },
        { name: 'Caddy SSL', icon: 'https://cdn.simpleicons.org/caddy/1F88C0' },
        { name: 'OVHcloud VPS', icon: 'https://cdn.simpleicons.org/ovh/2B6CB0' },
        { name: 'Vercel', icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Vercel-Dark.svg' },
        { name: 'Visual Studio', icon: 'visualstudio/visualstudio-original.svg' },
        { name: 'VS Code', icon: 'vscode/vscode-original.svg' },
        { name: 'Obsidian', icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Obsidian-Dark.svg' },
        { name: 'Vite', icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Vite-Dark.svg' },
        { name: 'Babel', icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Babel.svg' },
        { name: 'npm', icon: 'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Npm-Dark.svg' },
        { name: 'Inno Setup', svg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v3h16v-3"/></svg>' },
        { name: 'Canva', icon: 'https://raw.githubusercontent.com/fazilmemmedzade/My-Files/main/rounded-in-photoretrica%20(1).png' }
      ]
    },
    {
      en: { title: 'AI Tools', sub: 'Development & review' },
      az: { title: 'AI Alətləri', sub: 'İnkişaf və kod baxışı' },
      items: [
        { name: 'ChatGPT', icon: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/chatgpt-icon.png' },
        { name: 'Codex', icon: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/codex-icon.png' },
        { name: 'Gemini', icon: 'https://pub-4271c874f759418fbdcd18b0e5cbe024.r2.dev/Gemini/gemini-logo.png' },
        { name: 'Agy', icon: 'https://cdn.prod.website-files.com/66e2951bf4402c4e4472ef85/6a9a6b7b6dedb44f66e4d701_com.google.antigravity.png' },
        { name: 'GitHub Copilot', icon: 'https://files.raycast.com/8tewsa7j2w46l4ux51b6h2ln1ij0' }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Selected Projects
     ------------------------------------------------------------------------ */
  const projects = [
    {
      key: 'silicon',
      category: 'game',
      name: 'Silicon Street',
      date: '2026',
      url: 'https://github.com/fazilmemmedzade/silicon-street',
      demo: 'https://fazilmemmedzade.github.io/silicon-street/',
      img: './assets/silicon-street.png?v=20261231',
      fallback: RAW_GH + 'silicon-street/main/docs/screenshots/01-main-world.png',
      tags: ['TypeScript', 'Vite', 'Canvas', 'Supabase']
    },
    {
      key: 'refactor',
      category: 'ai',
      name: 'RefactorAI',
      date: '2026',
      url: 'https://github.com/fazilmemmedzade/RefactorAI',
      demo: 'https://fazilmemmedzade.github.io/RefactorAI/',
      img: RAW_GH + 'My-Files/main/Answer.png',
      fallback: './refactorai.svg',
      tags: ['React 18', 'JavaScript', 'AI']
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
      tags: ['C#', 'Windows Forms']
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
     Certificates
     ------------------------------------------------------------------------ */
  const certificates = [
    { file: 'AspDotNetCertificate.png', date: 'Dec 2024', issuer: 'Udemy', key: 'c1' },
    { file: 'HtmlCssJsCertificate.png', date: 'Jul 2025', issuer: 'Udemy', key: 'c3' },
    { file: 'CsCertificate.png', date: 'Jun 2026', issuer: 'Udemy', key: 'c2' }
  ];

  /* ------------------------------------------------------------------------
     Bilingual Dictionary (EN / AZ)
     ------------------------------------------------------------------------ */
  const dict = {
    en: {
      pageTitle: 'Fazil Məmmədzadə, Full-Stack .NET Developer',
      skip: 'Skip to content',
      navStoksy: 'Stoksy ERP',
      navProjects: 'Projects',
      navAbout: 'About',
      navCerts: 'Certificates',
      navContact: 'Contact',
      themeLabel: 'Toggle color theme',
      menuLabel: 'Toggle menu',

      heroMeta: 'Full-Stack .NET Developer, Azerbaijan',
      heroLead: 'Building production business software, cloud APIs, and desktop systems with <strong>C#</strong>, <strong>.NET 10</strong>, and <strong>SQL Server</strong>. Creator of <strong>Stoksy</strong>.',
      heroCtaStoksy: 'Inspect Stoksy ERP',
      heroCtaContact: 'Get in Touch',

      cell1Label: 'Flagship product',
      cell1Val: 'Stoksy ERP (Live)',
      cell2Label: 'Core stack',
      cell2Val: 'C#, .NET 10, SQL Server',
      cell3Label: 'Experience',
      cell3Val: '3+ years building',

      stoksyKicker: 'Flagship production system, stoksyerp.com',
      stoksyLead: 'Multi-tenant Cloud and Offline LAN ERP, POS, CRM, and HR platform engineered from scratch on .NET 10, EF Core 10, SQL Server, WPF Desktop POS, and Docker Compose with Caddy SSL.',
      stoksyVisit: 'Open stoksyerp.com',
      stoksyDeploy: 'Madrid VPS Cloud, Offline LAN Installer, 4 Languages',
      stoksyZoom: 'Fullscreen',

      spec1Title: 'Modules & 4 Languages',
      spec1Desc: 'Sales, POS, Warehouse, Stock Counts, Finance, Debts, HR, Branches, and SuperAdmin billing in AZ, EN, RU, and TR.',
      spec2Title: 'Hybrid Cloud & LAN',
      spec2Desc: 'Running live on Ubuntu 24.04 VPS (5 Docker services, Caddy SSL) alongside a standalone Windows Inno Setup offline installer.',
      spec3Title: 'Desktop POS & PDF',
      spec3Desc: '.NET 10 WPF retail terminal connected via certificate-pinned mTLS PosGateway, plus an isolated Chromium PDF engine.',
      spec4Title: 'Security & Architecture',
      spec4Desc: 'Hardened for OWASP Top 10:2025 / ASVS 5.0 with TOTP 2FA, PBKDF2-SHA512, CSP nonces, and role-based access control.',

      projectsNum: '02 / Selected Work',
      projectsTitle: 'Other Projects',
      projectsSub: 'Web applications, online game, AI tools, and Windows desktop utilities built alongside Stoksy.',
      allRepos: 'All GitHub Repos',
      filterAll: 'All',
      filterDotnet: '.NET & Web',
      filterGame: 'Game',
      filterDesktop: 'Desktop',
      filterAi: 'AI & React',
      codeBtn: 'Code',
      demoBtn: 'Live Demo',
      desc: {
        silicon: '2D top-down online computer store and business simulator (v5.0.1) with 42-plot map, 3-floor synced Stoksy ERP shops, 8 staff roles, layered live PC builder, part-specific diagnostics, redesigned park with free S-curve Mini Aquapark, 25×25 paired skins with SVG preview, smart notifications, and major mobile/desktop optimizations.',
        refactor: 'React 18 AI developer assistant for code analysis, debugging, programming questions, and refactoring.',
        flight: 'ASP.NET Core MVC (.NET 8) flight booking system with seat selection, check-in, admin panel, and ML.NET predictions.',
        blog: 'Full blogging platform built on ASP.NET Core MVC, Entity Framework Core, and SQL Server.',
        photo: 'Windows Forms (.NET 8) desktop application for viewing, editing, resizing, and converting images.',
        degrees: 'C# Windows Forms desktop converter for Celsius, Fahrenheit, and Kelvin scales.',
        meeting: 'ASP.NET Core MVC (.NET 8) web application for meeting participant registration and attendance tracking.'
      },

      aboutNum: '03 / Profile & Stack',
      aboutTitle: 'About Me',
      aboutP1: 'I am a 16-year-old Full-Stack .NET developer and 10th-grade student from Azerbaijan, focused on backend engineering and preparing for a degree in Computer Engineering.',
      aboutP2: 'Over the past 3 years, I have focused on shipping maintainable, structured production systems rather than throwaway demos. <strong>Stoksy</strong> is the center of that work, covering real retail, warehouse, and multi-branch operations.',
      factLocation: 'Location',
      factLocationVal: 'Azerbaijan',
      factEducation: 'Education',
      factEducationVal: 'Grade 10, Computer Engineering track',
      factLanguages: 'Languages',
      factLanguagesVal: 'Azerbaijani (Native), Turkish (Fluent), English (A2), Arabic (B2-C1 Grammar)',

      certsNum: '04 / Credentials',
      certsTitle: 'Certificates',
      certZoom: 'Inspect',
      certGh: 'GitHub',
      c1: 'Web Development with ASP.NET Core',
      c2: 'C# Beginner and Advanced',
      c3: 'HTML, CSS and JavaScript',

      contactNum: '05 / Contact',
      contactTitle: 'Get in touch',
      contactText: 'Open to technical feedback on Stoksy, .NET architecture discussions, and engineering collaborations.',
      copyEmail: 'Copy',
      copiedToast: 'Email copied',
      backTop: 'Top'
    },
    az: {
      pageTitle: 'Fazil Məmmədzadə, Full-Stack .NET Proqramçı',
      skip: 'Məzmuna keç',
      navStoksy: 'Stoksy ERP',
      navProjects: 'Layihələr',
      navAbout: 'Haqqımda',
      navCerts: 'Sertifikatlar',
      navContact: 'Əlaqə',
      themeLabel: 'Temanı dəyiş',
      menuLabel: 'Menyunu aç və ya bağla',

      heroMeta: 'Full-Stack .NET Proqramçı, Azərbaycan',
      heroLead: '<strong>C#</strong>, <strong>.NET 10</strong> və <strong>SQL Server</strong> üzərində real biznes proqramları, bulud API xidmətləri və masaüstü sistemlər qururam. <strong>Stoksy</strong> platformasının müəllifiyəm.',
      heroCtaStoksy: 'Stoksy ERP ilə tanış ol',
      heroCtaContact: 'Əlaqə saxla',

      cell1Label: 'Əsas məhsul',
      cell1Val: 'Stoksy ERP (Canlı)',
      cell2Label: 'Əsas stack',
      cell2Val: 'C#, .NET 10, SQL Server',
      cell3Label: 'Təcrübə',
      cell3Val: '3+ il praktik inkişaf',

      stoksyKicker: 'Əsas canlı məhsul, stoksyerp.com',
      stoksyLead: '.NET 10, EF Core 10, SQL Server, WPF masaüstü POS və Docker Compose + Caddy SSL üzərində sıfırdan qurulmuş multi-tenant Bulud və Oflayn LAN ERP, POS, CRM və HR platforması.',
      stoksyVisit: 'stoksyerp.com saytına keç',
      stoksyDeploy: 'Madrid VPS Bulud, Oflayn LAN Quraşdırıcı, 4 Dil',
      stoksyZoom: 'Tam ekran',

      spec1Title: 'Modullar və 4 Dil',
      spec1Desc: 'AZ, EN, RU və TR dillərində Satış, POS, Anbar, Sayım, Maliyyə, Borclar, HR, Filiallar və SuperAdmin abunəlik idarəetməsi.',
      spec2Title: 'Bulud və Oflayn LAN',
      spec2Desc: 'Ubuntu 24.04 VPS üzərində 5 Docker servisi + Caddy SSL ilə canlı bulud versiyası və Windows Inno Setup oflayn quraşdırıcısı.',
      spec3Title: 'Masaüstü POS və PDF',
      spec3Desc: 'Sertifikat pinli mTLS PosGateway üzərindən işləyən .NET 10 WPF kassa terminalı və izolyasiya olunmuş Chromium PDF mühərriki.',
      spec4Title: 'Təhlükəsizlik və Arxitektura',
      spec4Desc: 'OWASP Top 10:2025 / ASVS 5.0 auditi, TOTP 2FA, PBKDF2-SHA512, CSP nonce və rol əsaslı icazə sistemi.',

      projectsNum: '02 / Seçilmiş İşlər',
      projectsTitle: 'Digər Layihələr',
      projectsSub: 'Stoksy ilə yanaşı hazırladığım veb tətbiqləri, online oyun, AI köməkçisi və Windows masaüstü proqramları.',
      allRepos: 'Bütün GitHub Repoları',
      filterAll: 'Hamısı',
      filterDotnet: '.NET və Veb',
      filterGame: 'Oyun',
      filterDesktop: 'Masaüstü',
      filterAi: 'AI və React',
      codeBtn: 'Kod',
      demoBtn: 'Canlı Demo',
      desc: {
        silicon: '42 obyektli xəritə, 3 mərtəbəli online Stoksy ERP filialları, 8 işçi rolu, qatlı canlı PC yığımı, detala özəl diaqnostika, pulsuz S-əyri Mini Aquapark sürüşkənli yeni park, SVG önizləməli 25×25 cüt skinlər, ağıllı bildiriş filtri və böyük mobil/masaüstü performans optimizasiyaları olan 2D online kompüter mağazası simulyatoru (v5.0.1).',
        refactor: 'Kod analizi, xəta tapma, proqramlaşdırma sualları və refaktorinq üçün React 18 ilə yazılmış AI köməkçi tətbiqi.',
        flight: 'Oturacaq seçimi, check-in, admin panel və ML.NET proqnozları olan ASP.NET Core MVC (.NET 8) uçuş rezervasiya sistemi.',
        blog: 'ASP.NET Core MVC, Entity Framework Core və SQL Server üzərində qurulmuş tam funksional bloq platforması.',
        photo: 'Şəkillərə baxış, redaktə, ölçüləndirmə və format çevirmə üçün .NET 8 Windows Forms masaüstü proqramı.',
        degrees: 'Selsi, Farengeyt və Kelvin arasında çevirmə aparan C# Windows Forms masaüstü aləti.',
        meeting: 'Görüş iştirakçılarının qeydiyyatı və iştirak statusu üçün ASP.NET Core MVC (.NET 8) veb tətbiqi.'
      },

      aboutNum: '03 / Profil və Stack',
      aboutTitle: 'Haqqımda',
      aboutP1: 'Azərbaycandan olan 16 yaşlı Full-Stack .NET proqramçı və 10-cu sinif şagirdiyəm. Backend proqramlaşdırmaya fokuslanır və Kompüter mühəndisliyi istiqamətinə hazırlaşıram.',
      aboutP2: 'Son 3 ildə sadəcə demo layihələr yox, strukturlaşdırılmış və real iş görən sistemlər yazmağa fokuslanmışam. Bu işin mərkəzində canlıda işləyən <strong>Stoksy</strong> ERP platforması dayanır.',
      factLocation: 'Məkan',
      factLocationVal: 'Azərbaycan',
      factEducation: 'Təhsil',
      factEducationVal: '10-cu sinif, Kompüter mühəndisliyi hədəfi',
      factLanguages: 'Dillər',
      factLanguagesVal: 'Azərbaycan (Ana dili), Türk (Sərbəst), İngilis (A2), Ərəb (B2-C1 Qrammatika)',

      certsNum: '04 / Sertifikatlar',
      certsTitle: 'Sertifikatlar',
      certZoom: 'Böyüt',
      certGh: 'GitHub',
      c1: 'ASP.NET Core ilə Veb Proqramlaşdırma',
      c2: 'C# Başlanğıc və İrəli Səviyyə',
      c3: 'HTML, CSS və JavaScript',

      contactNum: '05 / Əlaqə',
      contactTitle: 'Əlaqə saxla',
      contactText: 'Stoksy haqqında texniki rəy, .NET arxitektura müzakirələri və əməkdaşlıq üçün yaza bilərsiniz.',
      copyEmail: 'Kopyala',
      copiedToast: 'E-poçt kopyalandı',
      backTop: 'Yuxarı'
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
  let lastFocused = null;

  /* ------------------------------------------------------------------------
     Stoksy Workbench Renderer
     ------------------------------------------------------------------------ */
  function renderStoksyRail() {
    const rail = $('#stoksyRail');
    rail.innerHTML = stoksyScreens
      .map((s, i) => {
        const meta = s[lang];
        const selected = i === activeScreenIdx;
        return `<button class="stoksy-rail-btn" type="button" role="tab" aria-selected="${selected}" data-idx="${i}">
          <div class="rail-row-top">
            <span class="rail-title">${escapeHtml(meta.title)}</span>
            <span class="rail-num">0${i + 1}</span>
          </div>
          <span class="rail-desc">${escapeHtml(meta.desc)}</span>
        </button>`;
      })
      .join('');

    $$('.stoksy-rail-btn', rail).forEach((btn) => {
      btn.addEventListener('click', () => setStoksyScreen(Number(btn.dataset.idx)));
    });
  }

  function setStoksyScreen(idx, instant = false) {
    activeScreenIdx = idx;
    const screen = stoksyScreens[idx];
    const meta = screen[lang];
    const img = $('#stoksyMainImg');
    const viewport = $('#stoksyViewport');

    $$('#stoksyRail .stoksy-rail-btn').forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === idx));
    });

    $('#stoksyRoute').textContent = screen.route;
    $('#stoksyCounter').textContent = `0${idx + 1} / 0${stoksyScreens.length}`;
    viewport.classList.toggle('is-mobile-view', screen.mobile);

    const nextSrc = `./assets/stoksy/${lang}/${screen.file}`;
    if (instant || img.getAttribute('src') === nextSrc) {
      img.src = nextSrc;
      img.alt = `Stoksy ${meta.title}`;
      img.classList.remove('is-swapping');
      return;
    }

    img.classList.add('is-swapping');
    const loader = new Image();
    loader.onload = () => {
      img.src = nextSrc;
      img.alt = `Stoksy ${meta.title}`;
      img.classList.remove('is-swapping');
    };
    loader.onerror = () => {
      img.src = nextSrc;
      img.classList.remove('is-swapping');
    };
    loader.src = nextSrc;
  }

  /* ------------------------------------------------------------------------
     Other Projects Renderer
     ------------------------------------------------------------------------ */
  function renderProjects() {
    const t = dict[lang];
    const list = activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter);
    $('#projectsLedger').innerHTML = list
      .map(
        (p) => `<article class="project-item">
          <div class="project-media">
            <img loading="lazy" src="${p.img}" alt="${escapeHtml(p.name)}" onerror="this.onerror=null;this.src='${p.fallback}'">
          </div>
          <div class="project-content">
            <div class="project-row-head">
              <h3>${escapeHtml(p.name)}</h3>
              <span class="project-year">${escapeHtml(p.date)}</span>
            </div>
            <p class="project-desc">${escapeHtml(t.desc[p.key])}</p>
            <div class="project-foot">
              <div class="project-tags">${p.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
              <div class="project-links">
                <a href="${p.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.codeBtn)}</a>
                ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.demoBtn)} <svg class="icon" style="width:13px;height:13px" aria-hidden="true"><use href="#icon-arrow"/></svg></a>` : ''}
              </div>
            </div>
          </div>
        </article>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     Stack Ledger Renderer
     ------------------------------------------------------------------------ */
  function renderStack() {
    $('#stackLedger').innerHTML = skillRows
      .map((row) => {
        const meta = row[lang];
        return `<div class="stack-row">
          <div class="stack-cat">
            <h3>${escapeHtml(meta.title)}</h3>
            <small>${escapeHtml(meta.sub)}</small>
          </div>
          <div class="stack-items">
            ${row.items
              .map(
                (item) => `<span class="stack-item">${
                  item.svg
                    ? item.svg
                    : item.icon
                    ? `<img loading="lazy" width="15" height="15" src="${item.icon.startsWith('http') ? item.icon : DEVICON + item.icon}" alt="" onerror="this.remove()">`
                    : ''
                }${escapeHtml(item.name)}</span>`
              )
              .join('')}
          </div>
        </div>`;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Certificates Renderer
     ------------------------------------------------------------------------ */
  function renderCertificates() {
    const t = dict[lang];
    const ghBase = 'https://github.com/fazilmemmedzade/portfolio/blob/main/';
    const ledger = $('#certLedger');

    ledger.innerHTML = certificates
      .map(
        (c, i) => `<article class="cert-item">
          <button class="cert-frame" type="button" data-cert-idx="${i}" aria-label="${escapeHtml(t.certZoom)}: ${escapeHtml(t[c.key])}">
            <img loading="lazy" src="./${c.file}" alt="${escapeHtml(t[c.key])}">
          </button>
          <div class="cert-info">
            <div class="cert-meta">
              <span>${escapeHtml(c.issuer)}</span>
              <span>${escapeHtml(c.date)}</span>
            </div>
            <h3>${escapeHtml(t[c.key])}</h3>
            <div class="cert-links">
              <button type="button" data-cert-idx="${i}">
                <svg class="icon" style="width:14px;height:14px" aria-hidden="true"><use href="#icon-zoom"/></svg>
                <span>${escapeHtml(t.certZoom)}</span>
              </button>
              <a href="${ghBase}${c.file}" target="_blank" rel="noopener noreferrer">
                <span>${escapeHtml(t.certGh)}</span>
                <svg class="icon" style="width:13px;height:13px" aria-hidden="true"><use href="#icon-arrow"/></svg>
              </a>
            </div>
          </div>
        </article>`
      )
      .join('');

    $$('[data-cert-idx]', ledger).forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.certIdx);
        const items = certificates.map((c) => ({
          src: `./${c.file}`,
          title: dict[lang][c.key],
          caption: `${c.issuer}, ${c.date}`
        }));
        openLightbox(items, idx, btn);
      });
    });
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

  function openLightbox(items, startIdx, trigger) {
    lightboxItems = items;
    lightboxIndex = startIdx;
    lastFocused = trigger || document.activeElement;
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
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function openStoksyLightbox(trigger) {
    const items = stoksyScreens.map((s) => ({
      src: `./assets/stoksy/${lang}/${s.file}`,
      title: `Stoksy, ${s[lang].title}`,
      caption: s[lang].desc
    }));
    openLightbox(items, activeScreenIdx, trigger);
  }

  $('#stoksyViewport').addEventListener('click', (e) => openStoksyLightbox(e.currentTarget));
  $('#stoksyViewport').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openStoksyLightbox(e.currentTarget);
    }
  });
  $('#stoksyZoomBtn').addEventListener('click', (e) => openStoksyLightbox(e.currentTarget));

  lbPrev.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  });
  lbNext.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    updateLightbox();
  });
  lbClose.addEventListener('click', closeLightbox);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });

  /* ------------------------------------------------------------------------
     Language Switch
     ------------------------------------------------------------------------ */
  function setLang(next) {
    lang = dict[next] ? next : 'en';
    storage.set('portfolio-lang', lang);
    document.documentElement.lang = lang;
    const t = dict[lang];
    document.title = t.pageTitle;

    $$('[data-i18n]').forEach((el) => {
      const v = t[el.dataset.i18n];
      if (typeof v === 'string') el.textContent = v;
    });
    $$('[data-i18n-html]').forEach((el) => {
      const v = t[el.dataset.i18nHtml];
      if (typeof v === 'string') el.innerHTML = v;
    });
    $$('[data-i18n-aria]').forEach((el) => {
      const v = t[el.dataset.i18nAria];
      if (typeof v === 'string') el.setAttribute('aria-label', v);
    });

    $('#enBtn').setAttribute('aria-pressed', String(lang === 'en'));
    $('#azBtn').setAttribute('aria-pressed', String(lang === 'az'));

    renderStoksyRail();
    setStoksyScreen(activeScreenIdx, true);
    renderProjects();
    renderStack();
    renderCertificates();
  }

  $('#enBtn').addEventListener('click', () => setLang('en'));
  $('#azBtn').addEventListener('click', () => setLang('az'));

  /* ------------------------------------------------------------------------
     Project Filter
     ------------------------------------------------------------------------ */
  $$('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      $$('.filter-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderProjects();
    });
  });

  /* ------------------------------------------------------------------------
     Theme & Mobile Menu
     ------------------------------------------------------------------------ */
  const themeBtn = $('#themeBtn');
  function applyTheme(mode) {
    const isLight = mode === 'light';
    document.documentElement.classList.toggle('light', isLight);
    storage.set('portfolio-theme', isLight ? 'light' : 'dark');
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = isLight ? '#f3f5f7' : '#080a0d';
    themeBtn.setAttribute('aria-pressed', String(isLight));
  }
  applyTheme(storage.get('portfolio-theme') || 'dark');
  themeBtn.addEventListener('click', () => {
    applyTheme(document.documentElement.classList.contains('light') ? 'dark' : 'light');
  });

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
  $$('a', navLinks).forEach((a) => a.addEventListener('click', closeMenu));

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
     Copy Email
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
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
     Always-On Winter Snowfall + Live Snowdrift Accumulation (No UI Toggle)
     ------------------------------------------------------------------------ */
  const snowCanvas = $('#snowCanvas');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = null;
  let flakes = [];
  let drift = [];
  let bins = 0;

  function initSnow() {
    if (reduced) return;
    const ctx = snowCanvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const binSize = 8;
    const maxDrift = 16;

    function buildInitialDrift(count) {
      const arr = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        const t = i / Math.max(1, count - 1);
        const wave =
          Math.sin(t * Math.PI * 3.2) * 2.2 +
          Math.cos(t * Math.PI * 7.5 + 1.1) * 1.3 +
          3.4;
        arr[i] = Math.max(1.5, wave);
      }
      return arr;
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      snowCanvas.width = Math.floor(w * dpr);
      snowCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bins = Math.ceil(w / binSize) + 2;
      drift = buildInitialDrift(bins);

      const count = Math.min(92, Math.max(40, Math.floor((w * h) / 18000)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 1.2 + Math.random() * 2.1,
        vy: 0.32 + Math.random() * 0.72,
        vx: (Math.random() - 0.5) * 0.22,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.24 + Math.random() * 0.48
      }));
    }

    function depositSnow(x, amount) {
      const idx = Math.max(0, Math.min(bins - 1, Math.floor(x / binSize)));
      if (drift[idx] < maxDrift) {
        drift[idx] = Math.min(maxDrift, drift[idx] + amount);
      }
      if (idx > 0 && drift[idx] - drift[idx - 1] > 1.4) {
        const move = (drift[idx] - drift[idx - 1]) * 0.28;
        drift[idx] -= move;
        drift[idx - 1] = Math.min(maxDrift, drift[idx - 1] + move);
      }
      if (idx < bins - 1 && drift[idx] - drift[idx + 1] > 1.4) {
        const move = (drift[idx] - drift[idx + 1]) * 0.28;
        drift[idx] -= move;
        drift[idx + 1] = Math.min(maxDrift, drift[idx + 1] + move);
      }
    }

    function drawDrift(isLight) {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let i = 0; i < bins; i++) {
        const px = i * binSize;
        const py = h - drift[i];
        if (i === 0) {
          ctx.lineTo(px, py);
        } else {
          const prevX = (i - 1) * binSize;
          const prevY = h - drift[i - 1];
          const midX = (prevX + px) * 0.5;
          const midY = (prevY + py) * 0.5;
          ctx.quadraticCurveTo(prevX, prevY, midX, midY);
        }
      }
      ctx.lineTo(w, h);
      ctx.closePath();

      ctx.fillStyle = isLight ? 'rgba(255, 255, 255, 0.92)' : 'rgba(226, 236, 246, 0.85)';
      ctx.fill();

      ctx.strokeStyle = isLight ? 'rgba(130, 155, 180, 0.45)' : 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function loop() {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const isLight = document.documentElement.classList.contains('light');
      const rgb = isLight ? '72, 92, 114' : '232, 240, 248';

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.008;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.22;

        const b = Math.max(0, Math.min(bins - 1, Math.floor(f.x / binSize)));
        const floorY = h - (drift[b] || 0);

        if (f.y >= floorY) {
          depositSnow(f.x, 0.22);
          f.y = -4;
          f.x = Math.random() * w;
        }
        if (f.x > w + 4) f.x = -4;
        if (f.x < -4) f.x = w + 4;

        ctx.fillStyle = `rgba(${rgb}, ${isLight ? f.alpha * 0.55 : f.alpha})`;
        ctx.fillRect(f.x, f.y, f.size, f.size);
      }

      drawDrift(isLight);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (!rafId && !document.hidden) rafId = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        start();
      }
    });

    start();
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  $('#year').textContent = new Date().getFullYear();
  setLang(lang);
  initSnow();
})();
