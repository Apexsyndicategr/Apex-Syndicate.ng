import React, { useState, useEffect, useCallback } from 'react';
import { Product, LaunchPricingInfo, OwnerSettings, CustomTab } from './types';
import { fetchProducts, fetchLaunchPricing, fetchPaymentSettings, fetchPublicSettings, trackVisitApi } from './lib/api';
import { loadClientData } from './lib/clientStore';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ApexEditor } from './pages/ApexEditor';
import { ApexEditorDemo } from './pages/ApexEditorDemo';
import { NaijaLife } from './pages/NaijaLife';
import { Strngr } from './pages/Strngr';
import { ApexAiHelper } from './pages/ApexAiHelper';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { CustomerNotifications } from './components/CustomerNotifications';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminLoginModal } from './pages/AdminLoginModal';
import { DownloadModal } from './components/DownloadModal';
import { AnimatedBackground } from './components/AnimatedBackground';
import { ApexEditorFullscreenLauncher } from './components/ApexEditorFullscreenLauncher';
import { SiteIntro } from './components/SiteIntro';
import { AuthModal, AuthMode } from './components/AuthModal';
import { AuthProvider } from './context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { FileText } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [launchPricing, setLaunchPricing] = useState<LaunchPricingInfo | null>(null);
  const [ownerSettings, setOwnerSettings] = useState<OwnerSettings | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  // Check if URL requests standalone fullscreen demo player (?demo=fullscreen or /demo)
  const [isFullscreenDemoMode, setIsFullscreenDemoMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('demo') === 'fullscreen' || window.location.pathname === '/demo';
  });
  const [paymentSettings, setPaymentSettings] = useState<{
    bankName: string;
    accountName: string;
    accountNumber: string;
    bankInstructions: string;
  } | null>(null);

  // Admin Auth State (sessionStorage so closing tab auto logs out)
  const [adminToken, setAdminToken] = useState<string | null>(
    sessionStorage.getItem('apex_admin_token')
  );
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Download Request Modal State
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Linked Account Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const handleOpenAuthModal = useCallback((mode: AuthMode = 'login') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  }, []);

  // Fetch Public Data with Resilient Real-Time Global Synchronization
  const fetchPublicData = async () => {
    try {
      const [prods, pricing, pay, pubSettings] = await Promise.all([
        fetchProducts(),
        fetchLaunchPricing('apex-editor'),
        fetchPaymentSettings(),
        fetchPublicSettings(),
      ]);

      const clientData = loadClientData();
      const mergedSettings: OwnerSettings = {
        ...clientData.settings,
        ...pubSettings,
      };

      setOwnerSettings(mergedSettings);
      setProducts(prods);
      setLaunchPricing(pricing);
      setPaymentSettings(pay);
    } catch (err) {
      console.error('Error loading public Apex Syndicate data:', err);
    }
  };

  useEffect(() => {
    // Increment visitor counter on new visit session (if not owner)
    if (!sessionStorage.getItem('apex_visited_session')) {
      sessionStorage.setItem('apex_visited_session', 'true');
      trackVisitApi().catch((e) => console.warn('Could not track visit:', e));
    }

    fetchPublicData();

    // Global real-time sync across all connected visitor devices
    const interval = setInterval(() => {
      fetchPublicData();
    }, 4000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchPublicData();
      }
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', fetchPublicData);

    return () => {
      clearInterval(interval);
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', fetchPublicData);
    };
  }, []);

  // Secret Passcode Sequence ('6872') Handler for Owner Portal Login
  useEffect(() => {
    let keyBuffer = '';
    let resetTimer: NodeJS.Timeout | null = null;

    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isInput =
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.tagName === 'SELECT' ||
          (activeEl as HTMLElement).isContentEditable);

      if (isInput) return;

      // Handle key sequence buffer (typing '6872' anywhere on page)
      if (e.key.length === 1) {
        keyBuffer = (keyBuffer + e.key).slice(-10);

        if (resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          keyBuffer = '';
        }, 3000);

        if (keyBuffer.endsWith('6872')) {
          keyBuffer = '';
          if (adminToken) {
            setActiveTab('admin');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            setIsAdminModalOpen(true);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (resetTimer) clearTimeout(resetTimer);
    };
  }, [adminToken]);

  const handleOpenDownloadModal = (product: Product) => {
    setSelectedProduct(product);
    setDownloadModalOpen(true);
  };

  const handleOpenAdminPortal = () => {
    if (adminToken) {
      setActiveTab('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsAdminModalOpen(true);
    }
  };

  const handleAdminLoginSuccess = (token: string) => {
    setAdminToken(token);
    setActiveTab('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem('apex_admin_token');
    localStorage.removeItem('apex_admin_token');
    setAdminToken(null);
    setIsAdminModalOpen(false);
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const apexEditorProduct = products.find((p) => p.id === 'apex-editor') || products[0] || null;
  const naijaLifeProduct = products.find((p) => p.id === 'naija-life') || null;
  const strngrProduct = products.find((p) => p.id === 'strngr') || null;
  const apexAiHelperProduct = products.find((p) => p.id === 'apex-ai-helper') || null;

  // Selected Custom Tab Content
  const selectedCustomTabId = activeTab.startsWith('custom-')
    ? activeTab.replace('custom-', '')
    : null;
  const currentCustomTab = ownerSettings?.customTabs?.find(
    (t) => t.id === selectedCustomTabId
  );

  // Standalone Fullscreen Demo Player View (for auto-fullscreen new tab experience)
  if (isFullscreenDemoMode) {
    return (
      <ApexEditorFullscreenLauncher
        demoUrl={ownerSettings?.apexEditorDemoUrl || 'https://apex-editor-demo.vercel.app/'}
        onExit={() => {
          setIsFullscreenDemoMode(false);
          const url = new URL(window.location.href);
          url.searchParams.delete('demo');
          const cleanPath = url.pathname === '/demo' ? '/' : url.pathname;
          const cleanQuery = url.searchParams.toString() ? `?${url.searchParams.toString()}` : '';
          window.history.replaceState({}, '', cleanPath + cleanQuery);
          setActiveTab('apex-editor-demo');
        }}
      />
    );
  }

  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col font-sans selection:bg-[#FF5500] selection:text-white relative overflow-x-hidden">
      {/* Unskippable Animated Studio Intro */}
      {showIntro && <SiteIntro onComplete={handleIntroComplete} />}

      {/* Subtle architectural studio background */}
      <AnimatedBackground />

      {/* Owner Custom Announcement Banner */}
      {ownerSettings?.showAnnouncement && ownerSettings.announcementText && activeTab !== 'admin' && (
        <div className="bg-[#FF5500] text-black font-semibold text-xs py-2 px-4 text-center tracking-wide flex items-center justify-center gap-2 relative z-50">
          <span>{ownerSettings.announcementText}</span>
        </div>
      )}

      {/* Hide Navbar & Footer when inside full Admin Dashboard view */}
      {activeTab !== 'admin' && (
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          openAdminModal={handleOpenAdminPortal}
          openAuthModal={handleOpenAuthModal}
          isAdminLoggedIn={!!adminToken}
          customTabs={ownerSettings?.customTabs}
        />
      )}

      {/* Main Page Content Body with Crisp Page Transitions */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'home' && (
              <Home
                setActiveTab={setActiveTab}
                openDownloadModal={handleOpenDownloadModal}
                openAuthModal={handleOpenAuthModal}
                launchPricing={launchPricing}
                products={products}
              />
            )}

            {activeTab === 'products' && (
              <Products
                products={products}
                openDownloadModal={handleOpenDownloadModal}
                launchPricing={launchPricing}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === 'apex-editor' && (
              <ApexEditor
                product={apexEditorProduct}
                launchPricing={launchPricing}
                openDownloadModal={handleOpenDownloadModal}
                onRefreshPricing={fetchPublicData}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === 'apex-editor-demo' && (
              <ApexEditorDemo
                product={apexEditorProduct}
                settings={ownerSettings || undefined}
                openDownloadModal={handleOpenDownloadModal}
              />
            )}

            {activeTab === 'naija-life' && (
              <NaijaLife
                product={naijaLifeProduct}
                settings={ownerSettings || undefined}
                openDownloadModal={handleOpenDownloadModal}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === 'strngr' && (
              <Strngr
                product={strngrProduct}
                settings={ownerSettings || undefined}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === 'apex-ai-helper' && (
              <ApexAiHelper
                product={apexAiHelperProduct}
                settings={ownerSettings || undefined}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === 'about' && <About />}

            {activeTab === 'contact' && <Contact />}

            {activeTab === 'notifications' && <CustomerNotifications />}

            {/* Dynamic Custom Tab View */}
            {currentCustomTab && (
              <div className="max-w-5xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
                <div className="p-8 md:p-12 rounded-2xl bg-[#111114] border border-white/[0.08]">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-[#FF5500]/10 border border-[#FF5500]/25 text-[#FF5500]">
                      <FileText className="w-6 h-6" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase">
                      {currentCustomTab.label}
                    </h1>
                  </div>
                  <div className="prose prose-invert max-w-none text-zinc-300 whitespace-pre-line leading-relaxed text-base">
                    {currentCustomTab.content}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'admin' && adminToken && (
              <AdminDashboard
                token={adminToken}
                onLogout={handleAdminLogout}
                onDataChanged={fetchPublicData}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      {activeTab !== 'admin' && (
        <Footer
          setActiveTab={setActiveTab}
          openAdminModal={handleOpenAdminPortal}
          openAuthModal={handleOpenAuthModal}
        />
      )}

      {/* Customer Download Modal */}
      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        product={selectedProduct}
        launchPricing={launchPricing}
        paymentSettings={paymentSettings}
      />

      {/* Linked Account Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authMode}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* Owner Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />
      </div>
    </AuthProvider>
  );
}
