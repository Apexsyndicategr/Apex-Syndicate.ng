import {
  Product,
  DownloadRequest,
  AdminNotification,
  OwnerSettings,
  ContactMessage,
  LaunchPricingInfo,
  DashboardStats,
  LaunchPhase,
} from '../types';

const STORE_KEY = 'apex_syndicate_store_data_v3';

export interface StoreData {
  products: Product[];
  requests: DownloadRequest[];
  notifications: AdminNotification[];
  settings: OwnerSettings;
  contacts: ContactMessage[];
}

export function calculateLaunchPricing(
  launchDateIso: string,
  settings?: Partial<OwnerSettings>
): LaunchPricingInfo {
  const freeDays = settings?.freeDays ?? 14;
  const earlyDays = settings?.earlyDays ?? 14;
  const earlyPrice = settings?.earlyPrice ?? 5000;
  const fullPrice = settings?.fullPrice ?? 17000;
  const isPaused = settings?.timerPaused !== false; // default true if unset

  let currentDayNumber = 0;
  let secondsRemaining = freeDays * 24 * 60 * 60;
  let activePhase: LaunchPhase = 'free';
  let currentPrice = 0;
  let phaseName = 'FREE LAUNCH ACCESS';
  let priceDisplay = 'FREE';
  let phaseEndsAt = new Date();

  const totalEarlyCutoffDays = freeDays + earlyDays;

  if (isPaused) {
    if (typeof settings?.timerPausedSecondsRemaining === 'number') {
      secondsRemaining = Math.max(0, settings.timerPausedSecondsRemaining);
    } else {
      secondsRemaining = freeDays * 24 * 60 * 60;
    }

    if (secondsRemaining >= freeDays * 24 * 60 * 60) {
      currentDayNumber = 0;
      activePhase = 'free';
      currentPrice = 0;
      phaseName = 'FREE LAUNCH ACCESS';
      priceDisplay = 'FREE';
    } else {
      const elapsedSecs = (freeDays * 24 * 60 * 60) - secondsRemaining;
      currentDayNumber = Math.max(1, Math.floor(elapsedSecs / (24 * 60 * 60)) + 1);
      if (currentDayNumber <= freeDays) {
        activePhase = 'free';
        currentPrice = 0;
        phaseName = 'FREE LAUNCH ACCESS';
        priceDisplay = 'FREE';
      } else if (currentDayNumber <= totalEarlyCutoffDays) {
        activePhase = 'early';
        currentPrice = earlyPrice ?? 5000;
        phaseName = `EARLY ACCESS — ₦${(earlyPrice ?? 5000).toLocaleString()}`;
        priceDisplay = `₦${(earlyPrice ?? 5000).toLocaleString()}`;
      } else {
        activePhase = 'full';
        currentPrice = fullPrice ?? 17000;
        phaseName = `FULL PRICE — ₦${(fullPrice ?? 17000).toLocaleString()}`;
        priceDisplay = `₦${(fullPrice ?? 17000).toLocaleString()}`;
      }
    }

    phaseEndsAt = new Date(Date.now() + secondsRemaining * 1000);
  } else {
    const launchTime = new Date(launchDateIso || Date.now()).getTime();
    const now = Date.now();
    const elapsedMs = Math.max(0, now - launchTime);
    const elapsedDays = elapsedMs / (24 * 60 * 60 * 1000);
    currentDayNumber = Math.max(1, Math.floor(elapsedDays) + 1);

    if (currentDayNumber <= freeDays) {
      activePhase = 'free';
      currentPrice = 0;
      phaseName = 'FREE LAUNCH ACCESS';
      priceDisplay = 'FREE';
      phaseEndsAt = new Date(launchTime + freeDays * 24 * 60 * 60 * 1000);
    } else if (currentDayNumber <= totalEarlyCutoffDays) {
      activePhase = 'early';
      currentPrice = earlyPrice ?? 5000;
      phaseName = `EARLY ACCESS — ₦${(earlyPrice ?? 5000).toLocaleString()}`;
      priceDisplay = `₦${(earlyPrice ?? 5000).toLocaleString()}`;
      phaseEndsAt = new Date(launchTime + totalEarlyCutoffDays * 24 * 60 * 60 * 1000);
    } else {
      activePhase = 'full';
      currentPrice = fullPrice ?? 17000;
      phaseName = `FULL PRICE — ₦${(fullPrice ?? 17000).toLocaleString()}`;
      priceDisplay = `₦${(fullPrice ?? 17000).toLocaleString()}`;
      phaseEndsAt = new Date(launchTime + 365 * 24 * 60 * 60 * 1000);
    }

    secondsRemaining = Math.max(0, Math.floor((phaseEndsAt.getTime() - now) / 1000));
  }

  return {
    launchDate: launchDateIso,
    currentDayNumber,
    activePhase,
    currentPrice,
    phaseName,
    priceDisplay,
    phaseEndsAt: phaseEndsAt.toISOString(),
    secondsRemaining,
    isPaused,
  };
}

export function getDefaultData(): StoreData {
  const defaultLaunchDate = new Date().toISOString();

  return {
    settings: {
      bankName: 'OPay',
      accountName: 'APEX SYNDICATE SOFTWARE LTD',
      accountNumber: '8082961817',
      bankInstructions:
        'Transfer the exact amount to OPay (8082961817 - APEX SYNDICATE SOFTWARE LTD). Enter your Payment Reference / Transaction ID below so the owner can verify and approve your download.',
      ownerEmail: 'apexsyndicategr@gmail.com',
      launchDateApexEditor: defaultLaunchDate,
      timerPaused: true,
      timerPausedSecondsRemaining: 14 * 24 * 60 * 60,
      portfolioVideoMode: 'blank',
      portfolioVideoUrl: '',
      devUpdates: [
        {
          id: 'update-strngr-live',
          title: 'STRNGR IS LIVE: ANONYMOUS RANDOM CHAT',
          category: 'Strngr',
          date: '2026-12-22',
          description:
            'Apex Syndicate just launched Strngr — a fast, modern Omegle-style web app for anonymous random chat with strangers. No sign-up, no downloads, just open https://strngr-as.vercel.app/ and start chatting on PC or mobile.',
          images: ['/assets/aistudio/Neon_Gradient_Chat_Bubbles_09bf86a8.png'],
          statusTag: 'LIVE NOW',
        },
        {
          id: 'update-naija-life-announce',
          title: 'NAIJA LIFE: OPEN-WORLD NIGERIA SIMULATOR',
          category: 'Naija Life',
          date: '2026-10-13',
          description:
            'Apex Syndicate officially announces NAIJA LIFE — our massive open-world life simulator inspired by the viral Lagos Life game, scaled across all 36 Nigerian states plus international travel to the UK, Canada, US, and UAE! Experience authentic street hustles, Danfo traffic, corporate titan empires, and cross-border flights. Everything is currently Coming Soon.',
          images: [
            '/images/naija_life_hero.jpg',
            '/images/naija_travel_hub.jpg',
          ],
          statusTag: 'COMING SOON',
        },
        {
          id: 'update-apex-editor-paused',
          title: 'Official Status: Development Temporarily Paused',
          category: 'Apex Editor',
          date: '2026-09-19',
          description:
            'Active development on both Apex Editor and Gangster Revolution is currently paused. However, the interactive Apex Editor Web Demo is still 100% available, online, and free to explore directly in your browser!',
          images: [
            '/images/apex_editor_demo_screenshot.jpg',
          ],
          statusTag: 'DEV PAUSED',
        },
        {
          id: 'update-demo-out-now',
          title: 'THE APEX EDITOR DEMO IS OUT NOW!',
          category: 'Apex Editor',
          date: '2026-08-20',
          description:
            'The official Apex Editor Web Demo is now LIVE! Explore the zero-latency GPU-accelerated video editing interface, AI media generation tools, 60FPS timeline workstation, and real-time Rust engine directly in your browser.',
          images: [
            '/images/apex_editor_demo_screenshot.jpg',
          ],
          statusTag: 'DEMO LIVE NOW',
        },
        {
          id: 'update-1',
          title: 'Apex Editor GPU Canvas & Rust Kernel Optimization',
          category: 'Apex Editor',
          date: '2026-08-18',
          description: 'Refactored internal syntax highlighting pipeline down to 0.4ms latency. New custom shader glowing theme engine with real-time ast parsing and memory footprint reduced by 60%.',
          images: [
            'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80',
          ],
          statusTag: 'GPU KERNEL ACTIVE',
        },
        {
          id: 'update-2',
          title: 'Gangster Revolution Open-World Downtown Turf & Vehicle Shaders',
          category: 'Gangster Revolution',
          date: '2026-08-15',
          description: 'Testing night neon lighting reflections and wet pavement ray-tracing in the downtown metropolis district. High-octane vehicle handling physics passed 60FPS stress tests.',
          images: [
            'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
          ],
          statusTag: 'RAY-TRACING PASS',
        },
        {
          id: 'update-3',
          title: 'Syndicate Launcher Architecture & Cryptographic Licensing',
          category: 'Syndicate Studio',
          date: '2026-08-10',
          description: 'Built SHA-256 automated binary verification with instant zero-tamper token generation for authorized commercial downloads.',
          images: [
            'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=1200&q=80',
          ],
          statusTag: 'SECURITY VERIFIED',
        },
      ],
      devUpdatePictures: [
        {
          id: 'pic-strngr-live',
          url: '/assets/aistudio/Neon_Gradient_Chat_Bubbles_09bf86a8.png',
          title: 'STRNGR IS LIVE: ANONYMOUS RANDOM CHAT',
          caption:
            'Talk to strangers instantly with zero sign-up at strngr-as.vercel.app.',
          category: 'Strngr',
          createdAt: 'Live Now',
        },
        {
          id: 'pic-naija-life-hero',
          url: '/images/naija_life_hero.jpg',
          title: 'NAIJA LIFE: OPEN-WORLD NIGERIA SIMULATOR',
          caption:
            'Official Announcement: Inspired by the viral Lagos Life game, scaled across all 36 Nigerian states and international travel destinations. Everything is Coming Soon.',
          category: 'Naija Life',
          createdAt: 'Coming Soon',
        },
        {
          id: 'pic-naija-travel-hub',
          url: '/images/naija_travel_hub.jpg',
          title: 'International Travel & 36 States Map Hub',
          caption:
            'Japa flight departure gates for London, Toronto, Dubai, and New York alongside real-time inter-state transit routes across Nigeria.',
          category: 'Naija Life',
          createdAt: 'Coming Soon',
        },
        {
          id: 'pic-demo-out-now',
          url: '/images/apex_editor_demo_screenshot.jpg',
          title: 'THE APEX EDITOR DEMO IS OUT NOW!',
          caption:
            'Official milestone release! Experience the full interactive Apex Editor in your browser right now — featuring real-time AI media generation, 60FPS canvas timeline, Topaz neural engine, and zero-latency Rust core.',
          category: 'Apex Editor',
          createdAt: 'Live Now',
        },
        {
          id: 'pic-1',
          url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
          title: 'Apex Editor GPU Viewport Architecture',
          caption: 'Live snapshot of the zero-latency multi-cursor Rust parsing canvas.',
          category: 'Apex Editor',
          createdAt: '2026-08-18',
        },
        {
          id: 'pic-2',
          url: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80',
          title: 'Gangster Revolution Metropolis Turf Rendering',
          caption: 'Neon ray-traced reflections in downtown syndicate territory.',
          category: 'Gangster Revolution',
          createdAt: '2026-08-15',
        },
        {
          id: 'pic-3',
          url: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80',
          title: 'Apex Kernel AST Parser Benchmark',
          caption: 'Sub-millisecond tokenization stress tests across 50,000 lines of code.',
          category: 'Apex Editor',
          createdAt: '2026-08-12',
        },
        {
          id: 'pic-4',
          url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
          title: 'Vehicular Combat Physics Mesh',
          caption: 'High-speed drift calculations and collision telemetry.',
          category: 'Gangster Revolution',
          createdAt: '2026-08-10',
        },
      ],
      autoApproveFree: false,
      adminPassword: 'xxander4325king',
      visitorCount: 28,
      demoVisitorCount: 0,
      apexEditorDemoUrl: 'https://apex-editor-demo.vercel.app/',
      naijaLifeGameUrl: 'https://naijalife-rpg.vercel.app',
      strngrAppUrl: 'https://strngr-as.vercel.app/',
      gangsterRevolutionLaunchDate: 'TBD',
      gangsterRevolutionStatus: 'PRE-ALPHA BUILD • IN DEVELOPMENT',
      gangsterSpecs: {
        minOs: 'TBD',
        minProcessor: 'TBD',
        minMemory: 'TBD',
        minGraphics: 'TBD',
        minDirectX: 'TBD',
        minStorage: 'TBD',
        recOs: 'TBD',
        recProcessor: 'TBD',
        recMemory: 'TBD',
        recGraphics: 'TBD',
        recDirectX: 'TBD',
        recStorage: 'TBD',
      },
    },
    products: [
      {
        id: 'strngr',
        slug: 'strngr',
        name: 'Strngr',
        category: 'Utilities',
        description:
          'Omegle-style anonymous random chat web app. Open the link, get paired instantly, and talk to strangers with zero sign-up.',
        fullDescription:
          'Strngr is a lightweight, anonymous random chat web app built by Apex Syndicate and inspired by the classic simplicity of Omegle. Open the app right in your browser, get matched instantly one-on-one with someone new, and chat freely or skip to the next stranger in one click. No account registration, no downloads, and smooth dark-mode performance on both desktop and mobile.',
        version: 'v1.0.0 (Live)',
        releaseDate: 'Live Now',
        isFeatured: true,
        isPublished: true,
        isComingSoon: false,
        pricingType: 'free',
        fixedPrice: 0,
        iconName: 'Globe',
        logoUrl: '/assets/aistudio/Neon_Gradient_Chat_Bubbles_09bf86a8.png',
        fileUrl: '',
        fileSize: 'Web App',
        externalUrl: 'https://strngr-as.vercel.app/',
        systemRequirements: {
          os: 'Any Modern Web Browser (PC & Mobile)',
          processor: 'Any Device',
          memory: 'Minimal',
          storage: 'None (Browser-Based)',
        },
        features: [
          'Instant One-on-One Random Stranger Matching',
          'Zero Sign-Up or Account Required',
          'Fast Next / Disconnect Controls',
          'Anonymous Browser-Based Chat Sessions',
          'Smooth Dark UI on Desktop & Mobile',
        ],
        screenshots: ['/assets/aistudio/Neon_Gradient_Chat_Bubbles_09bf86a8.png'],
        whatsNew: [
          'Strngr is now live at https://strngr-as.vercel.app/ — jump straight into a random chat with zero sign-up.',
        ],
      },
      {
        id: 'naija-life',
        slug: 'naija-life',
        name: 'Naija Life',
        category: 'Games',
        description:
          'Open-world life simulation inspired by the viral Lagos Life game, featuring all 36 Nigerian states and international travel.',
        fullDescription:
          'Naija Life is the definitive open-world Nigeria life simulator and cultural roleplaying game developed by Apex Syndicate. Inspired by the viral Lagos Life game, Naija Life expands far beyond Lagos to encompass all 36 States of the Federation plus FCT Abuja, alongside an authentic international travel system ("Japa") to the UK, Canada, US, and UAE. From navigating Danfo buses and roadside street hustles to leading corporate empires, oil conglomerates, and Nollywood stardom, experience the full grit, rhythm, humor, and ambition of modern Nigerian life. Full release arrives January 16, 2027, when the title evolves into Xavora.',
        version: 'v1.0.0 (Early Access Alpha)',
        releaseDate: 'January 16, 2027',
        isFeatured: true,
        isPublished: true,
        isComingSoon: true,
        pricingType: 'tbd',
        fixedPrice: 0,
        iconName: 'Gamepad',
        fileUrl: '',
        fileSize: 'Early Access Web',
        externalUrl: 'https://naijalife-rpg.vercel.app',
        systemRequirements: {
          os: 'PC, Mobile & Web (Played on the web)',
          processor: 'TBD',
          memory: 'TBD',
          storage: 'TBD',
        },
        features: [
          'All 36 Nigerian States + FCT Abuja Fully Explorable',
          'International Travel & "Japa" System (UK, US, Canada, UAE, Ghana)',
          'Authentic Street Hustles, Danfo Traffic & Corporate Careers',
          'Dynamic Nigerian Economy, Banking Alerts & Real Estate Empires',
          'Cultural Realism: Pidgin English Voiceovers, Street Food & Owambe Events',
          'Official Release January 16, 2027 (Name Changes to Xavora)',
        ],
        screenshots: [
          '/images/naija_life_hero.jpg',
          '/images/naija_travel_hub.jpg',
        ],
        whatsNew: [
          'Playable early access web demo is live! Official full release on January 16, 2027, when the game evolves into Xavora.',
        ],
      },
      {
        id: 'apex-editor',
        slug: 'apex-editor',
        name: 'Apex Editor',
        category: 'Editor',
        description:
          'Powerful editing built for high-performance software development, creative media, and advanced scripting.',
        fullDescription:
          'Apex Editor is the flagship software creation suite engineered by Apex Syndicate. Featuring GPU-accelerated canvas rendering, a zero-latency Rust processing core, built-in intelligent code assistance, customizable glassmorphic themes, multi-tab split workspaces, and native extension support.',
        version: 'v2.4.0 (Coming Soon)',
        releaseDate: 'Coming Soon',
        isFeatured: true,
        isPublished: true,
        isComingSoon: true,
        pricingType: 'launch',
        iconName: 'Terminal',
        fileUrl: '',
        fileSize: 'Pending Build',
        systemRequirements: {
          os: 'Windows 10/11, macOS 12+, Ubuntu 22.04+',
          processor: 'TBD',
          memory: 'TBD',
          storage: 'TBD',
        },
        features: [
          'GPU-Accelerated 60FPS Editor Core',
          'Multi-Cursor & Dual Split Workspaces',
          'Rust-Powered AST Parsing Engine',
          'Syndicate Dark Glass Cyber Architecture',
          'Native Git & Project Telemetry Integration',
          'Custom Hotkey & Extension Marketplace',
        ],
        screenshots: [
          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=1200&q=80',
        ],
        whatsNew: ['Coming Soon! Final build upload pending by owner.'],
      },
      {
        id: 'gangster-revolution',
        slug: 'gangster-revolution',
        name: 'Gangster Revolution',
        category: 'Games',
        description:
          'Next-generation open-world action game featuring intense storylines, syndicate warfare, and high-octane gameplay.',
        fullDescription:
          'Gangster Revolution is the explosive new game from Apex Syndicate. Dive into an immersive open-world city filled with syndicate turf wars, customizable vehicles, story missions, and realistic physics powered by Apex Games Engine.',
        version: 'v1.0.0 (TBD)',
        releaseDate: 'TBD',
        isFeatured: true,
        isPublished: true,
        isComingSoon: false,
        pricingType: 'tbd',
        fixedPrice: 0,
        iconName: 'Gamepad',
        fileUrl: '',
        fileSize: 'Pending Build',
        systemRequirements: {
          os: 'TBD',
          processor: 'TBD',
          memory: 'TBD',
          storage: 'TBD',
        },
        features: [
          'Expansive Open-World Metropolis',
          'Syndicate Turf Wars & Territory Control',
          'Custom Vehicle Tuning & High-Octane Physics',
          'Immersive Story Campaign & Online Syndicate Co-op',
          'GPU Ray-Tracing & Hyper-Realistic Graphics',
        ],
        screenshots: [
          'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
        ],
        whatsNew: ['In active development! Official release date and specifications are To Be Determined (TBD).'],
      },
    ],
    requests: [],
    notifications: [],
    contacts: [],
  };
}

export function loadClientData(): StoreData {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      const def = getDefaultData();
      localStorage.setItem(STORE_KEY, JSON.stringify(def));
      return def;
    }
    const parsed = JSON.parse(raw);
    if (!parsed.products || !parsed.settings) {
      const def = getDefaultData();
      localStorage.setItem(STORE_KEY, JSON.stringify(def));
      return def;
    }
    if (!parsed.settings.apexEditorDemoUrl || parsed.settings.apexEditorDemoUrl.trim() === '') {
      parsed.settings.apexEditorDemoUrl = 'https://apex-editor-demo.vercel.app/';
    }
    if (
      !parsed.settings.naijaLifeGameUrl ||
      parsed.settings.naijaLifeGameUrl.trim() === '' ||
      parsed.settings.naijaLifeGameUrl.includes('naijalife.ai.studio')
    ) {
      parsed.settings.naijaLifeGameUrl = 'https://naijalife-rpg.vercel.app';
    }
    if (!parsed.settings.strngrAppUrl || parsed.settings.strngrAppUrl.trim() === '') {
      parsed.settings.strngrAppUrl = 'https://strngr-as.vercel.app/';
    }
    // Ensure Naija Life is present in products and has up-to-date specs
    const defaultData = getDefaultData();
    const naijaProduct = defaultData.products.find((p) => p.id === 'naija-life');
    if (naijaProduct) {
      const existingIdx = parsed.products.findIndex((p: Product) => p.id === 'naija-life');
      if (existingIdx === -1) {
        parsed.products.unshift(naijaProduct);
      } else {
        parsed.products[existingIdx].systemRequirements = naijaProduct.systemRequirements;
        parsed.products[existingIdx].features = naijaProduct.features;
        parsed.products[existingIdx].externalUrl = naijaProduct.externalUrl || 'https://naijalife-rpg.vercel.app';
        if (
          !parsed.products[existingIdx].releaseDate ||
          parsed.products[existingIdx].releaseDate === 'Coming Soon' ||
          parsed.products[existingIdx].releaseDate === 'TBD'
        ) {
          parsed.products[existingIdx].releaseDate = naijaProduct.releaseDate;
        }
      }
      localStorage.setItem(STORE_KEY, JSON.stringify(parsed));
    }
    // Ensure Strngr is present in products
    const strngrProduct = defaultData.products.find((p) => p.id === 'strngr');
    if (strngrProduct) {
      const sIdx = parsed.products.findIndex((p: Product) => p.id === 'strngr');
      if (sIdx === -1) {
        parsed.products.unshift(strngrProduct);
      } else {
        parsed.products[sIdx].logoUrl = strngrProduct.logoUrl;
        parsed.products[sIdx].externalUrl = strngrProduct.externalUrl || 'https://strngr-as.vercel.app/';
      }
      localStorage.setItem(STORE_KEY, JSON.stringify(parsed));
    }
    // Ensure Strngr & Naija Life announcements are at top of devUpdates
    if (
      parsed.settings.devUpdates &&
      !parsed.settings.devUpdates.some((u: any) => u.id === 'update-naija-life-announce')
    ) {
      const naijaUpdate = defaultData.settings.devUpdates!.find(
        (u) => u.id === 'update-naija-life-announce'
      );
      if (naijaUpdate) parsed.settings.devUpdates.unshift(naijaUpdate);
      localStorage.setItem(STORE_KEY, JSON.stringify(parsed));
    }
    if (
      parsed.settings.devUpdates &&
      !parsed.settings.devUpdates.some((u: any) => u.id === 'update-strngr-live')
    ) {
      const strngrUpdate = defaultData.settings.devUpdates!.find(
        (u) => u.id === 'update-strngr-live'
      );
      if (strngrUpdate) parsed.settings.devUpdates.unshift(strngrUpdate);
      localStorage.setItem(STORE_KEY, JSON.stringify(parsed));
    }
    // Ensure Apex XI 2027 is purged if present in localStorage
    if (parsed.products.some((p: Product) => p.id === 'apex-xi-2027')) {
      parsed.products = parsed.products.filter((p: Product) => p.id !== 'apex-xi-2027');
      localStorage.setItem(STORE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch (e) {
    const def = getDefaultData();
    localStorage.setItem(STORE_KEY, JSON.stringify(def));
    return def;
  }
}

export function saveClientData(data: StoreData) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save client store data', e);
  }
}
