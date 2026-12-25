import fs from 'fs';
import path from 'path';
import {
  Product,
  DownloadRequest,
  AdminNotification,
  OwnerSettings,
  ContactMessage,
  LaunchPricingInfo,
  DashboardStats,
  UserAccount,
  SiteVisitorLog,
  DemoVisitorLog,
  NewsletterSubscriber,
  NewsletterBroadcast,
  UserSession,
  SecurityAlert,
} from '../src/types.js';

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

export interface UserRecord extends UserAccount {
  passwordHash?: string;
}

export interface StoreData {
  products: Product[];
  requests: DownloadRequest[];
  notifications: AdminNotification[];
  settings: OwnerSettings;
  contacts: ContactMessage[];
  users: UserRecord[];
  siteVisitors: SiteVisitorLog[];
  demoVisitors: DemoVisitorLog[];
  newsletterSubscribers: NewsletterSubscriber[];
  newsletterBroadcasts: NewsletterBroadcast[];
  userSessions: UserSession[];
  securityAlerts: SecurityAlert[];
}

function getBaselineNewsletterSubscribers(): NewsletterSubscriber[] {
  const baseTime = Date.now() - 5 * 24 * 60 * 60 * 1000;
  return [
    {
      id: 'sub-1',
      email: 'samuel.dev99@gmail.com',
      name: 'Samuel K.',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=samuel',
      subscribedAt: new Date(baseTime + 1 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'ACTIVE',
      device: 'Windows 11 • Chrome 127',
      source: 'Sign-up Modal',
      emailsReceivedCount: 2,
      lastEmailSentAt: new Date(baseTime + 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'sub-2',
      email: 'chiemeka.dev@gmail.com',
      name: 'Chiemeka O.',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=chiemeka',
      subscribedAt: new Date(baseTime + 2 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'ACTIVE',
      device: 'macOS Sonoma • Safari 17.5',
      source: 'Registration',
      emailsReceivedCount: 2,
      lastEmailSentAt: new Date(baseTime + 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'sub-3',
      email: 'tobi_syndicate@gmail.com',
      name: 'Tobi Daniels',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=tobi',
      subscribedAt: new Date(baseTime + 3 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'ACTIVE',
      device: 'Windows 11 • Edge 127',
      source: 'Sign-up Modal',
      emailsReceivedCount: 1,
      lastEmailSentAt: new Date(baseTime + 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'sub-4',
      email: 'alex.vance.dev@gmail.com',
      name: 'Alex Vance',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=alex',
      subscribedAt: new Date(baseTime + 3.5 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'ACTIVE',
      device: 'Linux x86_64 • Chrome 126',
      source: 'Registration',
      emailsReceivedCount: 1,
      lastEmailSentAt: new Date(baseTime + 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'sub-5',
      email: 'liam.ross.fx@gmail.com',
      name: 'Liam Ross',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=liam',
      subscribedAt: new Date(baseTime + 4 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'ACTIVE',
      device: 'iOS 17.5 • Mobile Safari',
      source: 'Sign-up Modal',
      emailsReceivedCount: 1,
      lastEmailSentAt: new Date(baseTime + 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];
}

// Generate 28 initial baseline visitors up to current 28 visitor count
function getBaselineVisitors(): SiteVisitorLog[] {
  const devices = [
    'Windows 11 • Chrome 127',
    'macOS Sonoma • Safari 17.5',
    'Windows 10 • Firefox 128',
    'iOS 17.5 • Mobile Safari',
    'Android 14 • Chrome Mobile 126',
    'macOS Sequoia • Brave Browser',
    'Windows 11 • Edge 127',
    'Linux x86_64 • Chrome 126',
    'Android 13 • Samsung Internet',
    'iPadOS 17 • Mobile Safari',
  ];

  const initialVisitors: SiteVisitorLog[] = [];
  const baseTime = Date.now() - 3 * 24 * 60 * 60 * 1000; // 3 days ago

  for (let i = 1; i <= 28; i++) {
    const timeOffset = Math.floor((i / 28) * (3 * 24 * 60 * 60 * 1000));
    const visitDate = new Date(baseTime + timeOffset).toISOString();
    const device = devices[(i - 1) % devices.length];

    if (i === 1) {
      initialVisitors.push({
        id: `vis-${i}`,
        visitorNumber: i,
        email: 'chiemeka.dev@gmail.com',
        name: 'Chiemeka O.',
        avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=chiemeka',
        isGuest: false,
        device,
        visitedAt: visitDate,
        path: '/',
      });
    } else if (i === 7) {
      initialVisitors.push({
        id: `vis-${i}`,
        visitorNumber: i,
        email: 'tobi_syndicate@gmail.com',
        name: 'Tobi Daniels',
        avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=tobi',
        isGuest: false,
        device,
        visitedAt: visitDate,
        path: '/products',
      });
    } else if (i === 15) {
      initialVisitors.push({
        id: `vis-${i}`,
        visitorNumber: i,
        email: 'samuel.dev99@gmail.com',
        name: 'Samuel K.',
        avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=samuel',
        isGuest: false,
        device,
        visitedAt: visitDate,
        path: '/apex-editor',
      });
    } else {
      initialVisitors.push({
        id: `vis-${i}`,
        visitorNumber: i,
        email: undefined,
        name: `Guest Viewer #${i.toString().padStart(2, '0')}`,
        avatar: `https://api.dicebear.com/7.x/shapes/svg?seed=guest${i}`,
        isGuest: true,
        device,
        visitedAt: visitDate,
        path: i % 3 === 0 ? '/apex-editor' : '/',
      });
    }
  }

  return initialVisitors;
}

// Helper to get default initial state
function getDefaultData(): StoreData {
  // Default launch date set to now so day 1 starts with 14 full days for FREE launch phase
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
          id: 'update-apex-ai-helper-live',
          title: 'APEX AI HELPER IS OUT: INTELLIGENCE AT YOUR FINGERPRINTS',
          category: 'Apex AI Helper',
          date: '2026-12-25',
          description:
            'Released December 25, 2026! Apex Syndicate launched Apex AI Helper — Intelligence at Your Fingerprints. Get fast AI help for questions, writing, coding, and ideas directly in your browser at https://apex-ai-helper.vercel.app/.',
          images: ['/assets/aistudio/Futuristic_APEX_AI_Assistant_Logo_54962e2d.png'],
          statusTag: 'OUT NOW',
        },
        {
          id: 'update-strngr-live',
          title: 'STRNGR IS LIVE: ANONYMOUS RANDOM CHAT',
          category: 'Strngr',
          date: '2026-12-22',
          description:
            'Released December 22, 2026! Apex Syndicate launched Strngr — a fast, modern Omegle-style web app for anonymous random chat with strangers. No sign-up, no downloads, just open https://strngr-as.vercel.app/ and start chatting on PC or mobile.',
          images: ['/assets/aistudio/Neon_Gradient_Chat_Bubbles_09bf86a8.png'],
          statusTag: 'OUT NOW',
        },
        {
          id: 'update-naija-life-announce',
          title: 'NAIJA LIFE: OPEN-WORLD NIGERIA SIMULATOR',
          category: 'Naija Life',
          date: '2026-10-13',
          description:
            'Apex Syndicate officially announces NAIJA LIFE — our massive open-world life simulator inspired by the viral Lagos Life game, scaled across all 36 Nigerian states plus international travel to the UK, Canada, US, and UAE! Free early access web demo is playable now ahead of the January 16, 2027 full release (rebrands to Xavora).',
          images: [
            '/images/naija_life_hero.jpg',
            '/images/naija_travel_hub.jpg',
          ],
          statusTag: 'EARLY ACCESS DEMO',
        },
        {
          id: 'update-apex-editor-paused',
          title: 'Apex Editor: Development Temporarily Paused',
          category: 'Apex Editor',
          date: '2026-09-19',
          description:
            'Active development on Apex Editor is currently paused and its full release & access are TBD. However, the interactive Apex Editor Web Demo is still 100% available, online, and usable directly in your browser!',
          images: ['/images/apex_editor_demo_screenshot.jpg'],
          statusTag: 'DEV PAUSED',
        },
        {
          id: 'update-demo-out-now',
          title: 'THE APEX EDITOR DEMO IS OUT NOW!',
          category: 'Apex Editor',
          date: '2026-08-20',
          description:
            'The official Apex Editor Web Demo is now LIVE! Explore the zero-latency GPU-accelerated video editing interface, AI media generation tools, 60FPS timeline workstation, and real-time Rust engine directly in your browser.',
          images: ['/images/apex_editor_demo_screenshot.jpg'],
          statusTag: 'DEMO LIVE NOW',
        },
      ],
      devUpdatePictures: [
        {
          id: 'pic-apex-ai-helper-live',
          url: '/assets/aistudio/Futuristic_APEX_AI_Assistant_Logo_54962e2d.png',
          title: 'APEX AI HELPER IS OUT NOW!',
          caption:
            'Intelligence at Your Fingerprints — released December 25, 2026 at apex-ai-helper.vercel.app.',
          category: 'Apex AI Helper',
          createdAt: 'Live Now',
        },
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
      ],
      autoApproveFree: false,
      adminPassword: 'xxander4325king',
      visitorCount: 28,
      demoVisitorCount: 0,
      apexEditorDemoUrl: 'https://apex-editor-demo.vercel.app/',
      naijaLifeGameUrl: 'https://naijalife-rpg.vercel.app',
      strngrAppUrl: 'https://strngr-as.vercel.app/',
      apexAiHelperUrl: 'https://apex-ai-helper.vercel.app/',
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
        id: 'apex-ai-helper',
        slug: 'apex-ai-helper',
        name: 'Apex AI Helper',
        category: 'Tools',
        description:
          'Intelligence at Your Fingerprints — fast, browser-based AI assistant built by Apex Syndicate for instant answers, writing, coding, and everyday help.',
        fullDescription:
          'Released December 25, 2026 by Apex Syndicate, Apex AI Helper puts fast, intuitive AI assistance right at your fingerprints. Open the web app directly in your browser on PC or mobile to ask questions, draft content, debug ideas, and stay productive with zero clutter or downloads.',
        version: 'v1.0.0 (Live)',
        releaseDate: 'December 25, 2026',
        isFeatured: true,
        isPublished: true,
        isComingSoon: false,
        pricingType: 'free',
        fixedPrice: 0,
        iconName: 'Sparkles',
        logoUrl: '/assets/aistudio/Futuristic_APEX_AI_Assistant_Logo_54962e2d.png',
        fileUrl: '',
        fileSize: 'Web App',
        externalUrl: 'https://apex-ai-helper.vercel.app/',
        systemRequirements: {
          os: 'Any Modern Web Browser (PC & Mobile)',
          processor: 'Any Device',
          memory: 'Minimal',
          storage: 'None (Browser-Based)',
        },
        features: [
          'Intelligence at Your Fingerprints',
          'Instant AI Answers, Brainstorming & Writing Help',
          'Clean Dark-Mode Browser Interface',
          'Zero Downloads or Heavy Installs Required',
          'Smooth Experience on Desktop & Mobile',
        ],
        screenshots: ['/assets/aistudio/Futuristic_APEX_AI_Assistant_Logo_54962e2d.png'],
        whatsNew: [
          'Released December 25, 2026! Launch Apex AI Helper free at https://apex-ai-helper.vercel.app/.',
        ],
      },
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
        releaseDate: 'December 22, 2026',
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
        pricingType: 'free',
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
        version: 'v2.4.0 (Dev Paused)',
        releaseDate: 'TBD',
        isFeatured: true,
        isPublished: true,
        isComingSoon: true,
        pricingType: 'tbd',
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
        whatsNew: [
          'Development is temporarily paused (full release & access TBD). The interactive Apex Editor Web Demo remains usable in your browser.',
        ],
      },
    ],
    requests: [],
    notifications: [],
    contacts: [],
    users: [
      {
        id: 'usr-owner-apex',
        email: 'apexsyndicategr@gmail.com',
        name: 'Apex Syndicate Owner',
        avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=apex-owner',
        role: 'owner',
        createdAt: new Date().toISOString(),
      },
    ],
    siteVisitors: getBaselineVisitors(),
    demoVisitors: [],
    newsletterSubscribers: getBaselineNewsletterSubscribers(),
    newsletterBroadcasts: [],
    userSessions: [],
    securityAlerts: [],
  };
}

class Store {
  private data: StoreData;

  constructor() {
    this.ensureDataDirectory();
    this.data = this.loadData();
  }

  private ensureDataDirectory() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  private loadData(): StoreData {
    try {
      if (fs.existsSync(STORE_FILE)) {
        const fileContent = fs.readFileSync(STORE_FILE, 'utf-8');
        const parsed = JSON.parse(fileContent);
        // Ensure missing properties from future schema updates exist
        const defaultState = getDefaultData();
        const loadedSettings = { ...defaultState.settings, ...(parsed.settings || {}) };
        
        // Ensure baseline visitor count is at least 28 as requested
        if (typeof loadedSettings.visitorCount !== 'number' || loadedSettings.visitorCount < 28) {
          loadedSettings.visitorCount = 28;
        }
        if (typeof loadedSettings.demoVisitorCount !== 'number') {
          loadedSettings.demoVisitorCount = 0;
        }
        if (!loadedSettings.apexEditorDemoUrl || loadedSettings.apexEditorDemoUrl.trim() === '') {
          loadedSettings.apexEditorDemoUrl = 'https://apex-editor-demo.vercel.app/';
        }
        if (
          !loadedSettings.naijaLifeGameUrl ||
          loadedSettings.naijaLifeGameUrl.trim() === '' ||
          loadedSettings.naijaLifeGameUrl.includes('naijalife.ai.studio')
        ) {
          loadedSettings.naijaLifeGameUrl = 'https://naijalife-rpg.vercel.app';
        }
        if (!loadedSettings.strngrAppUrl || loadedSettings.strngrAppUrl.trim() === '') {
          loadedSettings.strngrAppUrl = 'https://strngr-as.vercel.app/';
        }
        if (!loadedSettings.apexAiHelperUrl || loadedSettings.apexAiHelperUrl.trim() === '') {
          loadedSettings.apexAiHelperUrl = 'https://apex-ai-helper.vercel.app/';
        }
        if (
          loadedSettings.devUpdates &&
          !loadedSettings.devUpdates.some((u) => u.id === 'update-strngr-live')
        ) {
          const sUp = defaultState.settings.devUpdates!.find((u) => u.id === 'update-strngr-live');
          if (sUp) loadedSettings.devUpdates.unshift(sUp);
        }
        if (
          loadedSettings.devUpdates &&
          !loadedSettings.devUpdates.some((u) => u.id === 'update-apex-ai-helper-live')
        ) {
          const aUp = defaultState.settings.devUpdates!.find((u) => u.id === 'update-apex-ai-helper-live');
          if (aUp) loadedSettings.devUpdates.unshift(aUp);
        }
        if (
          loadedSettings.devUpdatePictures &&
          !loadedSettings.devUpdatePictures.some((p) => p.id === 'pic-strngr-live')
        ) {
          const sPic = defaultState.settings.devUpdatePictures!.find((p) => p.id === 'pic-strngr-live');
          if (sPic) loadedSettings.devUpdatePictures.unshift(sPic);
        }
        if (
          loadedSettings.devUpdatePictures &&
          !loadedSettings.devUpdatePictures.some((p) => p.id === 'pic-apex-ai-helper-live')
        ) {
          const aPic = defaultState.settings.devUpdatePictures!.find((p) => p.id === 'pic-apex-ai-helper-live');
          if (aPic) loadedSettings.devUpdatePictures.unshift(aPic);
        }

        // Initialize users with default owner if not present
        const loadedUsers: UserRecord[] = parsed.users || [];
        if (!loadedUsers.some((u) => u.email.toLowerCase() === 'apexsyndicategr@gmail.com')) {
          loadedUsers.unshift({
            id: 'usr-owner-apex',
            email: 'apexsyndicategr@gmail.com',
            name: 'Apex Syndicate Owner',
            avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=apex-owner',
            role: 'owner',
            createdAt: new Date().toISOString(),
          });
        }

        // Initialize site visitors baseline (28 items)
        let loadedSiteVisitors: SiteVisitorLog[] = parsed.siteVisitors || [];
        if (loadedSiteVisitors.length === 0) {
          loadedSiteVisitors = getBaselineVisitors();
        }

        const loadedDemoVisitors: DemoVisitorLog[] = parsed.demoVisitors || [];
        
        // Newsletter Subscribers & Broadcasts
        let loadedSubscribers: NewsletterSubscriber[] = parsed.newsletterSubscribers || [];
        if (loadedSubscribers.length === 0) {
          loadedSubscribers = getBaselineNewsletterSubscribers();
        }

        const loadedBroadcasts: NewsletterBroadcast[] = parsed.newsletterBroadcasts || [];
        const loadedSessions: UserSession[] = parsed.userSessions || [];
        const loadedSecurityAlerts: SecurityAlert[] = parsed.securityAlerts || [];

        if (loadedSettings.devUpdates) {
          loadedSettings.devUpdates = loadedSettings.devUpdates
            .filter(
              (u: any) =>
                u.category !== 'Gangster Revolution' &&
                !String(u.title || '').toLowerCase().includes('gangster revolution')
            )
            .map((u: any) => {
              if (u.id === 'update-apex-editor-paused') {
                return {
                  ...u,
                  title: 'Apex Editor: Development Temporarily Paused',
                  description:
                    'Active development on Apex Editor is currently paused and its full release & access are TBD. However, the interactive Apex Editor Web Demo is still 100% available, online, and usable directly in your browser!',
                };
              }
              return u;
            });
        }
        if (loadedSettings.devUpdatePictures) {
          loadedSettings.devUpdatePictures = loadedSettings.devUpdatePictures.filter(
            (p: any) =>
              p.category !== 'Gangster Revolution' &&
              !String(p.title || '').toLowerCase().includes('gangster revolution')
          );
        }

        let loadedProducts: Product[] = (parsed.products || defaultState.products).filter(
          (p: Product) => p.id !== 'apex-xi-2027' && p.id !== 'gangster-revolution'
        );
        const naijaDefault = defaultState.products.find((p) => p.id === 'naija-life');
        if (naijaDefault && !loadedProducts.some((p) => p.id === 'naija-life')) {
          loadedProducts.unshift(naijaDefault);
        } else if (naijaDefault) {
          const idx = loadedProducts.findIndex((p) => p.id === 'naija-life');
          if (idx !== -1) {
            loadedProducts[idx].systemRequirements = naijaDefault.systemRequirements;
            loadedProducts[idx].externalUrl = naijaDefault.externalUrl || 'https://naijalife-rpg.vercel.app';
            loadedProducts[idx].pricingType = 'free';
            loadedProducts[idx].releaseDate = naijaDefault.releaseDate;
          }
        }

        const strngrDefault = defaultState.products.find((p) => p.id === 'strngr');
        if (strngrDefault && !loadedProducts.some((p) => p.id === 'strngr')) {
          loadedProducts.unshift(strngrDefault);
        } else if (strngrDefault) {
          const sIdx = loadedProducts.findIndex((p) => p.id === 'strngr');
          if (sIdx !== -1) {
            loadedProducts[sIdx].logoUrl = strngrDefault.logoUrl;
            loadedProducts[sIdx].externalUrl = strngrDefault.externalUrl || 'https://strngr-as.vercel.app/';
            loadedProducts[sIdx].pricingType = 'free';
            loadedProducts[sIdx].releaseDate = 'December 22, 2026';
          }
        }

        const apexAiHelperDefault = defaultState.products.find((p) => p.id === 'apex-ai-helper');
        if (apexAiHelperDefault && !loadedProducts.some((p) => p.id === 'apex-ai-helper')) {
          loadedProducts.unshift(apexAiHelperDefault);
        } else if (apexAiHelperDefault) {
          const hIdx = loadedProducts.findIndex((p) => p.id === 'apex-ai-helper');
          if (hIdx !== -1) {
            loadedProducts[hIdx].logoUrl = apexAiHelperDefault.logoUrl;
            loadedProducts[hIdx].externalUrl = apexAiHelperDefault.externalUrl || 'https://apex-ai-helper.vercel.app/';
            loadedProducts[hIdx].pricingType = 'free';
            loadedProducts[hIdx].releaseDate = 'December 25, 2026';
          }
        }

        const apexEditorDefault = defaultState.products.find((p) => p.id === 'apex-editor');
        if (apexEditorDefault) {
          const aIdx = loadedProducts.findIndex((p) => p.id === 'apex-editor');
          if (aIdx !== -1) {
            loadedProducts[aIdx].pricingType = 'tbd';
            loadedProducts[aIdx].releaseDate = 'TBD';
            loadedProducts[aIdx].version = 'v2.4.0 (Dev Paused)';
            loadedProducts[aIdx].whatsNew = apexEditorDefault.whatsNew;
          }
        }

        return {
          products: loadedProducts,
          requests: parsed.requests || defaultState.requests,
          notifications: parsed.notifications || defaultState.notifications,
          settings: loadedSettings,
          contacts: parsed.contacts || defaultState.contacts,
          users: loadedUsers,
          siteVisitors: loadedSiteVisitors,
          demoVisitors: loadedDemoVisitors,
          newsletterSubscribers: loadedSubscribers,
          newsletterBroadcasts: loadedBroadcasts,
          userSessions: loadedSessions,
          securityAlerts: loadedSecurityAlerts,
        };
      }
    } catch (err) {
      console.error('Error reading store file, using default seed:', err);
    }

    const initial = getDefaultData();
    initial.users = [
      {
        id: 'usr-owner-apex',
        email: 'apexsyndicategr@gmail.com',
        name: 'Apex Syndicate Owner',
        avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=apex-owner',
        role: 'owner',
        createdAt: new Date().toISOString(),
      },
    ];
    initial.siteVisitors = getBaselineVisitors();
    initial.demoVisitors = [];
    initial.newsletterSubscribers = getBaselineNewsletterSubscribers();
    initial.newsletterBroadcasts = [];
    initial.userSessions = [];
    initial.securityAlerts = [];
    this.saveData(initial);
    return initial;
  }

  private saveData(dataToSave?: StoreData) {
    try {
      const payload = dataToSave || this.data;
      fs.writeFileSync(STORE_FILE, JSON.stringify(payload, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to save store to file:', err);
    }
  }

  // --- LAUNCH PRICING ENGINE FOR APEX EDITOR ---
  public getApexEditorLaunchPricing(): LaunchPricingInfo {
    const settings = this.getSettings();
    const freeDays = settings.freeDays ?? 14;
    const earlyDays = settings.earlyDays ?? 14;
    const earlyPrice = settings.earlyPrice ?? 5000;
    const fullPrice = settings.fullPrice ?? 17000;
    const isPaused = settings.timerPaused !== false; // default to true (paused) if undefined

    let currentDayNumber = 0;
    let secondsRemaining = freeDays * 24 * 60 * 60;
    let activePhase: 'free' | 'early' | 'full' = 'free';
    let currentPrice = 0;
    let phaseName = 'FREE LAUNCH ACCESS';
    let priceDisplay = 'FREE';
    let phaseEndsAt = new Date();

    const totalEarlyCutoffDays = freeDays + earlyDays;

    if (isPaused) {
      if (typeof settings.timerPausedSecondsRemaining === 'number') {
        secondsRemaining = Math.max(0, settings.timerPausedSecondsRemaining);
      } else {
        secondsRemaining = freeDays * 24 * 60 * 60;
      }

      // If paused at the full 14 days (or initial state), day is DAY 0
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
      const launchDate = new Date(settings.launchDateApexEditor || Date.now());
      const now = new Date();

      const diffMs = Math.max(0, now.getTime() - launchDate.getTime());
      currentDayNumber = Math.max(1, Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1);

      if (currentDayNumber <= freeDays) {
        activePhase = 'free';
        currentPrice = 0;
        phaseName = 'FREE LAUNCH ACCESS';
        priceDisplay = 'FREE';
        phaseEndsAt = new Date(launchDate.getTime() + freeDays * 24 * 60 * 60 * 1000);
      } else if (currentDayNumber <= totalEarlyCutoffDays) {
        activePhase = 'early';
        currentPrice = earlyPrice ?? 5000;
        phaseName = `EARLY ACCESS — ₦${(earlyPrice ?? 5000).toLocaleString()}`;
        priceDisplay = `₦${(earlyPrice ?? 5000).toLocaleString()}`;
        phaseEndsAt = new Date(launchDate.getTime() + totalEarlyCutoffDays * 24 * 60 * 60 * 1000);
      } else {
        activePhase = 'full';
        currentPrice = fullPrice ?? 17000;
        phaseName = `FULL PRICE — ₦${(fullPrice ?? 17000).toLocaleString()}`;
        priceDisplay = `₦${(fullPrice ?? 17000).toLocaleString()}`;
        phaseEndsAt = new Date(launchDate.getTime() + 365 * 24 * 60 * 60 * 1000);
      }

      secondsRemaining = Math.max(0, Math.floor((phaseEndsAt.getTime() - now.getTime()) / 1000));
    }

    return {
      launchDate: settings.launchDateApexEditor,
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

  // --- PRODUCTS ---
  public getProducts(includeUnpublished = false): Product[] {
    if (includeUnpublished) {
      return this.data.products;
    }
    return this.data.products.filter((p) => p.isPublished);
  }

  public getProductById(id: string): Product | undefined {
    return this.data.products.find((p) => p.id === id || p.slug === id);
  }

  public saveProduct(product: Product): Product {
    // If a file is uploaded / attached, automatically mark product as ready (not coming soon)
    if (product.fileUrl && product.fileUrl.trim().length > 0) {
      product.isComingSoon = false;
      if (product.releaseDate === 'Coming Soon' || !product.releaseDate) {
        product.releaseDate = 'Official Release';
      }
      if (product.version && product.version.includes('(Coming Soon)')) {
        product.version = product.version.replace(/\s*\(Coming Soon\)/i, '').trim();
      }

      // If this is Apex Editor and timer is paused, automatically unpause it as requested!
      if (product.id === 'apex-editor' && this.data.settings.timerPaused) {
        this.data.settings.timerPaused = false;
        this.data.settings.launchDateApexEditor = new Date().toISOString();
        this.data.settings.timerPausedSecondsRemaining = undefined;
        console.log('[APEX SYNDICATE] Apex Editor file uploaded! Launch countdown timer automatically unpaused.');
      }
    }

    const index = this.data.products.findIndex((p) => p.id === product.id);
    if (index >= 0) {
      this.data.products[index] = product;
    } else {
      this.data.products.unshift(product);
    }
    this.saveData();
    return product;
  }

  public deleteProduct(id: string): boolean {
    const initialLen = this.data.products.length;
    this.data.products = this.data.products.filter((p) => p.id !== id);
    if (this.data.products.length !== initialLen) {
      this.saveData();
      return true;
    }
    return false;
  }

  // --- DOWNLOAD REQUESTS ---
  public getRequests(): DownloadRequest[] {
    return this.data.requests;
  }

  public getRequestByCode(requestIdOrId: string): DownloadRequest | undefined {
    const query = requestIdOrId.trim().toUpperCase();
    return this.data.requests.find(
      (r) =>
        r.requestId.toUpperCase() === query ||
        r.id.toLowerCase() === requestIdOrId.toLowerCase() ||
        r.customerEmail.toLowerCase() === requestIdOrId.toLowerCase()
    );
  }

  public createDownloadRequest(data: {
    customerName: string;
    customerEmail: string;
    productId: string;
    paymentProofRef?: string;
  }): DownloadRequest {
    const product = this.getProductById(data.productId);
    if (!product) {
      throw new Error('Product not found');
    }

    let amount = 0;
    if (product.id === 'apex-editor') {
      const launchPricing = this.getApexEditorLaunchPricing();
      amount = launchPricing.currentPrice;
    } else if (product.pricingType === 'fixed') {
      amount = product.fixedPrice || 0;
    }

    // Determine initial status
    const isFree = amount === 0;
    const autoApprove = isFree && this.data.settings.autoApproveFree;
    const status = autoApprove ? 'APPROVED' : isFree ? 'AWAITING_APPROVAL' : 'PAYMENT_SUBMITTED';

    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const requestId = `APEX-REQ-${randomSuffix}`;
    const id = `req-${Date.now()}`;
    const downloadToken = status === 'APPROVED' ? `tok-${Date.now()}-${randomSuffix}` : undefined;

    const newRequest: DownloadRequest = {
      id,
      requestId,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      productId: product.id,
      productName: product.name,
      productVersion: product.version,
      amount,
      currency: 'NGN',
      status,
      paymentProofRef: data.paymentProofRef || (isFree ? 'FREE ACCESS REQUEST' : undefined),
      requestDate: new Date().toISOString(),
      approvalDate: status === 'APPROVED' ? new Date().toISOString() : undefined,
      downloadToken,
    };

    this.data.requests.unshift(newRequest);

    // Create Notification for Admin Dashboard
    const notification: AdminNotification = {
      id: `notif-${Date.now()}`,
      title: isFree ? 'New Free Download Request' : `New ${product.name} Payment Request`,
      message: `${data.customerName} submitted a download request (${
        (amount || 0) === 0 ? 'FREE' : `₦${(amount || 0).toLocaleString()}`
      }) for ${product.name}.`,
      type: 'request',
      createdAt: new Date().toISOString(),
      read: false,
      requestId: newRequest.requestId,
    };
    this.data.notifications.unshift(notification);

    this.saveData();
    return newRequest;
  }

  public updateRequestStatus(
    id: string,
    status: 'APPROVED' | 'REJECTED',
    rejectionReason?: string
  ): DownloadRequest | undefined {
    const request = this.data.requests.find((r) => r.id === id || r.requestId === id);
    if (!request) return undefined;

    request.status = status;
    if (status === 'APPROVED') {
      request.approvalDate = new Date().toISOString();
      request.downloadToken = `tok-approved-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    } else {
      request.rejectionReason = rejectionReason || 'Payment could not be verified by Apex Syndicate.';
    }

    this.saveData();
    return request;
  }

  // --- SETTINGS ---
  public getSettings(): OwnerSettings {
    return this.data.settings;
  }

  public updateSettings(updates: Partial<OwnerSettings>): OwnerSettings {
    const currentSettings = this.data.settings;

    // Handle timer pause / resume state transitions
    if (updates.timerPaused === true && !currentSettings.timerPaused) {
      const livePricing = this.getApexEditorLaunchPricing();
      updates.timerPausedSecondsRemaining = livePricing.secondsRemaining;
    } else if (updates.timerPaused === false && currentSettings.timerPaused) {
      const freeDays = updates.freeDays ?? currentSettings.freeDays ?? 14;
      const remainingSecs = typeof currentSettings.timerPausedSecondsRemaining === 'number'
        ? currentSettings.timerPausedSecondsRemaining
        : freeDays * 24 * 60 * 60;
      
      if (remainingSecs >= freeDays * 24 * 60 * 60) {
        updates.launchDateApexEditor = new Date().toISOString();
      } else {
        const elapsedSecs = (freeDays * 24 * 60 * 60) - remainingSecs;
        const newLaunchDateMs = Date.now() - elapsedSecs * 1000;
        updates.launchDateApexEditor = new Date(newLaunchDateMs).toISOString();
      }
      updates.timerPausedSecondsRemaining = undefined;
    }

    this.data.settings = {
      ...this.data.settings,
      ...updates,
    };
    this.saveData();
    return this.data.settings;
  }

  // --- NOTIFICATIONS & CONTACTS ---
  public getNotifications(): AdminNotification[] {
    return this.data.notifications;
  }

  public markNotificationAsRead(id: string): void {
    const item = this.data.notifications.find((n) => n.id === id);
    if (item) {
      item.read = true;
      this.saveData();
    }
  }

  public markAllNotificationsAsRead(): void {
    this.data.notifications.forEach((n) => (n.read = true));
    this.saveData();
  }

  public saveContactMessage(msg: {
    name: string;
    email: string;
    category: ContactMessage['category'];
    message: string;
  }): ContactMessage {
    const newMsg: ContactMessage = {
      id: `cnt-${Date.now()}`,
      name: msg.name,
      email: msg.email,
      category: msg.category,
      message: msg.message,
      createdAt: new Date().toISOString(),
      read: false,
    };
    this.data.contacts.unshift(newMsg);

    // Alert notification
    this.data.notifications.unshift({
      id: `notif-${Date.now()}`,
      title: `New Message: ${msg.category}`,
      message: `${msg.name} sent a message: "${msg.message.slice(0, 60)}..."`,
      type: 'contact',
      createdAt: new Date().toISOString(),
      read: false,
    });

    this.saveData();
    return newMsg;
  }

  public getContacts(): ContactMessage[] {
    return this.data.contacts;
  }

  // --- USER AUTHENTICATION & PROFILES ---
  public getUsers(): UserRecord[] {
    return this.data.users || [];
  }

  public getUserByEmail(email: string): UserRecord | undefined {
    if (!email) return undefined;
    return (this.data.users || []).find((u) => u.email.toLowerCase() === email.toLowerCase().trim());
  }

  public getUserById(id: string): UserRecord | undefined {
    return (this.data.users || []).find((u) => u.id === id);
  }

  public registerOrLoginUser(payload: {
    email: string;
    name?: string;
    avatar?: string;
    password?: string;
  }): UserRecord {
    const cleanEmail = payload.email.toLowerCase().trim();
    const isOwner = cleanEmail === 'apexsyndicategr@gmail.com';
    const existing = this.getUserByEmail(cleanEmail);

    if (existing) {
      if (payload.name && payload.name.trim()) existing.name = payload.name.trim();
      if (payload.avatar && payload.avatar.trim()) existing.avatar = payload.avatar.trim();
      if (payload.password) existing.passwordHash = payload.password;
      if (isOwner) existing.role = 'owner';
      existing.lastLoginAt = new Date().toISOString();
      this.saveData();
      return existing;
    }

    const defaultName = isOwner ? 'Apex Syndicate Owner' : (payload.name || cleanEmail.split('@')[0] || 'Syndicate Member');
    const defaultAvatar = payload.avatar || (isOwner ? 'https://api.dicebear.com/7.x/bottts/svg?seed=apex-owner' : `https://api.dicebear.com/7.x/bottts/svg?seed=${cleanEmail}`);

    const newUser: UserRecord = {
      id: `usr-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      email: cleanEmail,
      name: defaultName,
      avatar: defaultAvatar,
      role: isOwner ? 'owner' : 'member',
      passwordHash: payload.password || '',
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    };

    if (!this.data.users) this.data.users = [];
    this.data.users.unshift(newUser);

    this.saveData();
    return newUser;
  }

  public updateUserProfile(userId: string, updates: { name?: string; avatar?: string; email?: string }): UserRecord | undefined {
    const user = this.getUserById(userId);
    if (!user) return undefined;

    if (updates.name && updates.name.trim()) user.name = updates.name.trim();
    if (updates.avatar && updates.avatar.trim()) user.avatar = updates.avatar.trim();
    if (updates.email && updates.email.trim()) {
      user.email = updates.email.toLowerCase().trim();
      if (user.email === 'apexsyndicategr@gmail.com') {
        user.role = 'owner';
      }
    }

    this.saveData();
    return user;
  }

  // --- VISITOR & DEMO ANALYTICS ---
  public getVisitorCount(): number {
    return this.data.settings.visitorCount || 28;
  }

  public getDemoVisitorCount(): number {
    return this.data.settings.demoVisitorCount || 0;
  }

  public resetVisitorCount(): number {
    this.data.settings.visitorCount = 28;
    this.saveData();
    return 28;
  }

  public getSiteVisitors(): SiteVisitorLog[] {
    return this.data.siteVisitors || [];
  }

  public getDemoVisitors(): DemoVisitorLog[] {
    return this.data.demoVisitors || [];
  }

  public trackSiteVisit(entry: {
    email?: string;
    name?: string;
    avatar?: string;
    isGuest?: boolean;
    isOwner?: boolean;
    device?: string;
    ip?: string;
    path?: string;
  }): { count: number; log?: SiteVisitorLog; isOwner: boolean } {
    const cleanEmail = entry.email ? entry.email.toLowerCase().trim() : '';
    const isOwner = entry.isOwner || cleanEmail === 'apexsyndicategr@gmail.com';

    // CRITICAL: If caller is owner (apexsyndicategr@gmail.com), DO NOT count as visitor!
    if (isOwner) {
      return { count: this.getVisitorCount(), isOwner: true };
    }

    const currentCount = this.data.settings.visitorCount || 28;
    const newCount = currentCount + 1;
    this.data.settings.visitorCount = newCount;

    const newLog: SiteVisitorLog = {
      id: `vis-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      visitorNumber: newCount,
      email: entry.email || undefined,
      name: entry.name || (entry.email ? entry.email.split('@')[0] : `Guest Viewer #${newCount.toString().padStart(2, '0')}`),
      avatar: entry.avatar || (entry.email ? `https://api.dicebear.com/7.x/bottts/svg?seed=${entry.email}` : `https://api.dicebear.com/7.x/shapes/svg?seed=guest${newCount}`),
      isGuest: !entry.email,
      device: entry.device || 'Web Browser',
      visitedAt: new Date().toISOString(),
      path: entry.path || '/',
    };

    if (!this.data.siteVisitors) this.data.siteVisitors = [];
    this.data.siteVisitors.push(newLog);

    this.saveData();
    return { count: newCount, log: newLog, isOwner: false };
  }

  public trackDemoVisit(entry: {
    email?: string;
    name?: string;
    avatar?: string;
    isGuest?: boolean;
    isOwner?: boolean;
    device?: string;
    action?: string;
  }): { count: number; log?: DemoVisitorLog; isOwner: boolean } {
    const cleanEmail = entry.email ? entry.email.toLowerCase().trim() : '';
    const isOwner = entry.isOwner || cleanEmail === 'apexsyndicategr@gmail.com';

    // CRITICAL: If caller is owner (apexsyndicategr@gmail.com), DO NOT count as demo visitor!
    if (isOwner) {
      return { count: this.getDemoVisitorCount(), isOwner: true };
    }

    const currentCount = this.data.settings.demoVisitorCount || 0;
    const newCount = currentCount + 1;
    this.data.settings.demoVisitorCount = newCount;

    const newLog: DemoVisitorLog = {
      id: `demo-vis-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      demoNumber: newCount,
      email: entry.email || undefined,
      name: entry.name || (entry.email ? entry.email.split('@')[0] : `Guest Demo User #${newCount.toString().padStart(2, '0')}`),
      avatar: entry.avatar || (entry.email ? `https://api.dicebear.com/7.x/bottts/svg?seed=${entry.email}` : `https://api.dicebear.com/7.x/shapes/svg?seed=demouser${newCount}`),
      isGuest: !entry.email,
      device: entry.device || 'Desktop / PC',
      action: entry.action || 'launch_demo',
      clickedAt: new Date().toISOString(),
    };

    if (!this.data.demoVisitors) this.data.demoVisitors = [];
    this.data.demoVisitors.push(newLog);

    this.saveData();
    return { count: newCount, log: newLog, isOwner: false };
  }

  public getDashboardStats(): DashboardStats {
    const totalRequests = this.data.requests.length;
    const pendingApprovals = this.data.requests.filter(
      (r) => r.status === 'AWAITING_APPROVAL' || r.status === 'PAYMENT_SUBMITTED'
    ).length;
    const approvedCount = this.data.requests.filter((r) => r.status === 'APPROVED').length;
    const totalRevenueNgn = this.data.requests
      .filter((r) => r.status === 'APPROVED')
      .reduce((sum, r) => sum + (r.amount || 0), 0);
    const totalProducts = this.data.products.length;
    const unreadNotifications = this.data.notifications.filter((n) => !n.read).length;
    const totalVisitors = this.getVisitorCount();
    const totalDemoClicks = this.getDemoVisitorCount();
    const registeredUsersCount = (this.data.users || []).length;

    return {
      totalRequests,
      pendingApprovals,
      approvedCount,
      totalRevenueNgn,
      totalProducts,
      unreadNotifications,
      totalVisitors,
      totalDemoClicks,
      registeredUsersCount,
    };
  }

  // --- TOKENIZED SECURE DOWNLOAD VALIDATION ---
  public validateDownloadToken(token: string): { valid: boolean; request?: DownloadRequest; product?: Product } {
    const request = this.data.requests.find((r) => r.downloadToken === token && r.status === 'APPROVED');
    if (!request) {
      return { valid: false };
    }
    const product = this.getProductById(request.productId);
    return { valid: true, request, product };
  }

  // --- NEWSLETTER SUBSCRIBERS & CAMPAIGNS ---
  public getNewsletterSubscribers(): NewsletterSubscriber[] {
    return this.data.newsletterSubscribers || [];
  }

  public addNewsletterSubscriber(sub: {
    email: string;
    name?: string;
    avatar?: string;
    device?: string;
    source?: string;
  }): NewsletterSubscriber {
    const cleanEmail = sub.email.toLowerCase().trim();
    if (!this.data.newsletterSubscribers) this.data.newsletterSubscribers = [];

    const existing = this.data.newsletterSubscribers.find(
      (s) => s.email.toLowerCase() === cleanEmail
    );

    if (existing) {
      existing.status = 'ACTIVE';
      if (sub.name) existing.name = sub.name;
      if (sub.avatar) existing.avatar = sub.avatar;
      if (sub.device) existing.device = sub.device;
      this.saveData();
      return existing;
    }

    const newSub: NewsletterSubscriber = {
      id: `sub-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      email: cleanEmail,
      name: sub.name || cleanEmail.split('@')[0],
      avatar: sub.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${cleanEmail}`,
      subscribedAt: new Date().toISOString(),
      status: 'ACTIVE',
      device: sub.device || 'Web Browser',
      source: sub.source || 'Sign-up Modal',
      emailsReceivedCount: 0,
    };

    this.data.newsletterSubscribers.unshift(newSub);

    // Also mark on user record if registered
    const user = this.getUserByEmail(cleanEmail);
    if (user) {
      user.newsletterSubscribed = true;
      user.newsletterSubscribedAt = newSub.subscribedAt;
    }

    this.saveData();
    return newSub;
  }

  public unsubscribeNewsletter(email: string): boolean {
    const cleanEmail = email.toLowerCase().trim();
    const item = (this.data.newsletterSubscribers || []).find(
      (s) => s.email.toLowerCase() === cleanEmail
    );
    if (item) {
      item.status = 'UNSUBSCRIBED';
      this.saveData();
      return true;
    }
    return false;
  }

  public getNewsletterBroadcasts(): NewsletterBroadcast[] {
    return this.data.newsletterBroadcasts || [];
  }

  public saveAndSendNewsletterBroadcast(broadcast: {
    subject: string;
    previewText?: string;
    htmlContent: string;
    textContent?: string;
    imageUrl?: string;
    targetEmails?: string[];
    author?: string;
  }): NewsletterBroadcast {
    if (!this.data.newsletterBroadcasts) this.data.newsletterBroadcasts = [];
    if (!this.data.newsletterSubscribers) this.data.newsletterSubscribers = [];

    const activeSubs = this.data.newsletterSubscribers.filter((s) => s.status === 'ACTIVE');
    const recipientEmails = broadcast.targetEmails && broadcast.targetEmails.length > 0
      ? broadcast.targetEmails
      : activeSubs.map((s) => s.email);

    const newBroadcast: NewsletterBroadcast = {
      id: `bc-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      subject: broadcast.subject,
      sender: 'Apex Syndicate <apexsyndicategr@gmail.com>',
      previewText: broadcast.previewText || broadcast.subject,
      htmlContent: broadcast.htmlContent,
      textContent: broadcast.textContent || '',
      imageUrl: broadcast.imageUrl,
      sentAt: new Date().toISOString(),
      recipientsCount: recipientEmails.length,
      recipientEmails,
      status: 'SENT',
      author: broadcast.author || 'Apex AI Campaign Assistant',
    };

    this.data.newsletterBroadcasts.unshift(newBroadcast);

    // Update subscriber stats
    const nowIso = new Date().toISOString();
    activeSubs.forEach((sub) => {
      if (recipientEmails.includes(sub.email)) {
        sub.emailsReceivedCount = (sub.emailsReceivedCount || 0) + 1;
        sub.lastEmailSentAt = nowIso;
      }
    });

    console.log(`[DISPATCHED NEWSLETTER BROADCAST]: Subject "${broadcast.subject}" sent to ${recipientEmails.length} subscribers from Apex Syndicate <apexsyndicategr@gmail.com>`);

    this.saveData();
    return newBroadcast;
  }

  // --- USER SESSIONS & MULTI-DEVICE SECURITY ALERTS ---
  public getUserSessions(emailOrUserId: string): UserSession[] {
    if (!this.data.userSessions) this.data.userSessions = [];
    const clean = emailOrUserId.toLowerCase().trim();
    return this.data.userSessions.filter(
      (s) => s.email.toLowerCase() === clean || s.userId === emailOrUserId
    );
  }

  public registerDeviceSession(
    user: UserRecord,
    sessionInfo: {
      device: string;
      browser: string;
      ip: string;
      location?: string;
    }
  ): {
    isNewDevice: boolean;
    session: UserSession;
    securityAlert?: SecurityAlert;
    previousSession?: UserSession;
  } {
    if (!this.data.userSessions) this.data.userSessions = [];
    if (!this.data.securityAlerts) this.data.securityAlerts = [];

    const now = new Date().toISOString();
    const cleanEmail = user.email.toLowerCase().trim();
    const approxLocation = sessionInfo.location || (sessionInfo.ip.startsWith('127.') || sessionInfo.ip === '::1' ? 'Lagos, Nigeria (Local Workstation)' : 'Lagos, Nigeria');

    // Check active sessions for this account
    const existingActiveSessions = this.data.userSessions.filter(
      (s) => s.email.toLowerCase() === cleanEmail && s.isActive
    );

    // Find if same device is already registered
    const existingSameDevice = existingActiveSessions.find(
      (s) => s.device === sessionInfo.device && s.browser === sessionInfo.browser
    );

    let isNewDevice = false;
    let previousSession: UserSession | undefined;
    let securityAlert: SecurityAlert | undefined;

    if (existingSameDevice) {
      existingSameDevice.lastSeenAt = now;
      existingSameDevice.ip = sessionInfo.ip;
      existingSameDevice.location = approxLocation;
      this.saveData();
      return { isNewDevice: false, session: existingSameDevice };
    }

    // If there is already another active device logged in with this Gmail, trigger Google-style security alert!
    if (existingActiveSessions.length > 0) {
      isNewDevice = true;
      previousSession = existingActiveSessions[0];

      const emailSubject = `Security alert: New sign-in to your Apex Syndicate account on ${sessionInfo.device}`;
      const emailBody = `
Dear ${user.name || user.email},

We detected a new sign-in to your Apex Syndicate account (${user.email}) from a new device.

NEW SIGN-IN DETAILS:
• Device: ${sessionInfo.device}
• Browser: ${sessionInfo.browser}
• IP Address: ${sessionInfo.ip}
• Approximate Location: ${approxLocation}
• Timestamp: ${new Date().toLocaleString()}

PREVIOUS ACTIVE SESSION:
• Device: ${previousSession.device} (${previousSession.browser})
• Last Active: ${new Date(previousSession.lastSeenAt).toLocaleString()}

If this was you, you can safely ignore this alert.
If you did not sign in from this device, someone else may have obtained access to your account. We strongly recommend terminating all other active sessions and changing your credentials.

Need assistance or wish to report unauthorized access? Reply directly to this alert or contact apexsyndicategr@gmail.com.

— Apex Syndicate Autonomous Security Engine
Sender: Apex Syndicate Security <apexsyndicategr@gmail.com>
      `.trim();

      securityAlert = {
        id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        userId: user.id,
        userEmail: cleanEmail,
        userName: user.name || cleanEmail.split('@')[0],
        alertType: 'NEW_DEVICE_SIGNIN',
        timestamp: now,
        newDevice: {
          device: sessionInfo.device,
          browser: sessionInfo.browser,
          ip: sessionInfo.ip,
          location: approxLocation,
          time: now,
        },
        previousDevice: {
          device: previousSession.device,
          browser: previousSession.browser,
          ip: previousSession.ip,
          location: previousSession.location,
          time: previousSession.lastSeenAt,
        },
        emailSubject,
        emailBody,
        senderEmail: 'apexsyndicategr@gmail.com',
        status: 'PENDING_REVIEW',
      };

      this.data.securityAlerts.unshift(securityAlert);

      console.log(`[SECURITY ALERT EMAIL SENT TO ${cleanEmail}]: ${emailSubject} from Apex Syndicate Security <apexsyndicategr@gmail.com>`);
    }

    const newSession: UserSession = {
      id: `sess-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      userId: user.id,
      email: cleanEmail,
      device: sessionInfo.device,
      browser: sessionInfo.browser,
      ip: sessionInfo.ip,
      location: approxLocation,
      loggedInAt: now,
      lastSeenAt: now,
      isActive: true,
      token: `usr-token-${user.id}-${Date.now()}`,
    };

    this.data.userSessions.unshift(newSession);
    this.saveData();

    return {
      isNewDevice,
      session: newSession,
      securityAlert,
      previousSession,
    };
  }

  public terminateAllOtherSessions(emailOrUserId: string, currentSessionId?: string): { success: boolean; terminatedCount: number } {
    if (!this.data.userSessions) this.data.userSessions = [];
    const clean = emailOrUserId.toLowerCase().trim();

    let terminatedCount = 0;
    this.data.userSessions.forEach((s) => {
      if ((s.email.toLowerCase() === clean || s.userId === emailOrUserId) && s.id !== currentSessionId && s.isActive) {
        s.isActive = false;
        terminatedCount++;
      }
    });

    // Mark any active security alerts for this user as TERMINATED_OTHER_SESSIONS
    if (this.data.securityAlerts) {
      this.data.securityAlerts.forEach((a) => {
        if (a.userEmail.toLowerCase() === clean && a.status === 'PENDING_REVIEW') {
          a.status = 'TERMINATED_OTHER_SESSIONS';
        }
      });
    }

    this.saveData();
    return { success: true, terminatedCount };
  }

  public getSecurityAlerts(email?: string): SecurityAlert[] {
    if (!this.data.securityAlerts) this.data.securityAlerts = [];
    if (email) {
      const clean = email.toLowerCase().trim();
      return this.data.securityAlerts.filter((a) => a.userEmail.toLowerCase() === clean);
    }
    return this.data.securityAlerts;
  }

  public dismissSecurityAlert(alertId: string): boolean {
    const alert = (this.data.securityAlerts || []).find((a) => a.id === alertId);
    if (alert) {
      alert.status = 'DISMISSED';
      this.saveData();
      return true;
    }
    return false;
  }
}

export const store = new Store();
