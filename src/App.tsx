import { useState, useEffect, useRef } from 'react';
import { TabType } from './types';
import { BUSINESS_INFO } from './data';
import SEOManager from './components/SEOManager';
import Header from './components/Header';
import Hero from './components/Hero';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ServicesView from './components/ServicesView';
import GalleryView from './components/GalleryView';
import ContactView from './components/ContactView';
import WhatsAppOrderForm from './components/WhatsAppOrderForm';
import Footer from './components/Footer';
import FloatingWidgets from './components/FloatingWidgets';
import LegalModal from './components/LegalModal';
import { Phone, ShieldAlert, Truck } from 'lucide-react';

export default function App() {
  // Navigation active tab (routing state)
  const [activeTab, setActiveTab] = useState<TabType>('home');

  // Theme configuration (persisted to LocalStorage)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // State to hold medicine pre-filled search inquiry
  const [preSelectedMedicine, setPreSelectedMedicine] = useState<string>('');

  // Legal Modal States
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTitle, setLegalModalTitle] = useState('');
  const [legalModalContent, setLegalModalContent] = useState('');

  // Global Tracking Engine Integration for SPA Views
  const prevPageRef = useRef<string>('Home');

  useEffect(() => {
    const TRACKING_ENDPOINT = 'https://tools.cprajapati.com/tracker/track.php';
    const urlParams = new URLSearchParams(window.location.search);
    
    const cid = urlParams.get('cid') || localStorage.getItem('wmit_active_cid');
    if (urlParams.get('cid')) {
      localStorage.setItem('wmit_active_cid', urlParams.get('cid') || '');
    }
    
    if (!cid) return;

    const visitorId = localStorage.getItem('wmit_visitor_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('wmit_visitor_id', visitorId);

    const sessionId = sessionStorage.getItem('wmit_session_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('wmit_session_id', sessionId);

    const getPageName = (tab: TabType) => {
      if (tab && tab !== 'home') {
        return tab.charAt(0).toUpperCase() + tab.slice(1);
      }
      const path = window.location.pathname;
      const segment = path.replace(/\/$/, "").split("/").pop();
      return segment ? segment.split('?')[0] : 'Home';
    };

    const currentPageName = getPageName(activeTab);

    const sendInitPayload = (pageName: string) => {
      const payload = {
        cid: cid,
        visitor_id: visitorId,
        session_id: sessionId,
        page_name: pageName,
        referrer: document.referrer || '',
        device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
        browser: navigator.userAgent,
        action: 'init'
      };
      fetch(TRACKING_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    };

    const sendExitPayload = (pageName: string) => {
      const payload = {
        cid: cid,
        session_id: sessionId,
        page_name: pageName,
        action: 'page_change'
      };
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon(TRACKING_ENDPOINT, blob);
      } else {
        fetch(TRACKING_ENDPOINT, {
          method: 'POST',
          mode: 'cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(() => {});
      }
    };

    // If it's the initial load, send init payload
    if (prevPageRef.current === currentPageName) {
      sendInitPayload(currentPageName);
    } else {
      // If navigating tabs, send exit for previous page first, then send init for the new page
      sendExitPayload(prevPageRef.current);
      const timer = setTimeout(() => {
        sendInitPayload(currentPageName);
      }, 100);
      prevPageRef.current = currentPageName;
      return () => clearTimeout(timer);
    }

    const handleLocationChange = () => {
      sendExitPayload(currentPageName);
      setTimeout(() => {
        sendInitPayload(currentPageName);
      }, 100);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('pagehide', () => sendExitPayload(currentPageName));
    
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        sendExitPayload(currentPageName);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [activeTab]);

  // Synchronize dark class to HTML document tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Handle URL hash-based direct routing
  useEffect(() => {
    const handleHashRoute = () => {
      const hash = window.location.hash.replace('#', '') as TabType;
      const validTabs: TabType[] = ['home', 'about', 'services', 'gallery', 'contact', 'order'];
      if (hash && validTabs.includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener('hashchange', handleHashRoute);
    handleHashRoute(); // check on boot
    return () => window.removeEventListener('hashchange', handleHashRoute);
  }, []);

  const openLegalModal = (title: string, content: string) => {
    setLegalModalTitle(title);
    setLegalModalContent(content);
    setLegalModalOpen(true);
  };

  const handleFloatingWhatsAppClick = () => {
    setPreSelectedMedicine('');
    setActiveTab('order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f4f8] dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans antialiased selection:bg-[#0A8F6A] selection:text-white transition-colors duration-300 relative overflow-x-hidden">
      
      {/* Frosted Glass ambient glowing blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-40 dark:opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-400 dark:bg-blue-600 blur-[130px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#0A8F6A] dark:bg-emerald-700 blur-[160px]" />
        <div className="absolute top-[40%] left-[25%] w-[35%] h-[35%] rounded-full bg-teal-300 dark:bg-teal-800 blur-[140px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* 1. Dynamic Meta and Schema Injections (SEO) */}
        <SEOManager activeTab={activeTab} />

        {/* 2. Top Emergency & Announcement Banner */}
        <div id="emergency-banner" className="bg-slate-900 text-slate-300 py-2.5 text-[10px] sm:text-xs font-semibold border-b border-slate-800 flex items-center justify-center space-x-1.5 px-4 text-center select-none">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping shrink-0" />
          <Phone className="w-3.5 h-3.5 text-teal-400" />
          <span>Emergency Store Helpline:</span>
          <a href={`tel:${BUSINESS_INFO.phone}`} className="text-white hover:underline font-bold">
            {BUSINESS_INFO.phone}
          </a>
          <span className="text-slate-600 hidden md:inline">|</span>
          <Truck className="w-3.5 h-3.5 text-teal-400 hidden md:inline" />
          <span className="hidden md:inline">Home delivery available in Tekari & Alipur (Gaya)</span>
        </div>

      {/* 3. Sticky Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* 4. Hero Banner (Renders ONLY on Home View for streamlined design layout) */}
      {activeTab === 'home' && (
        <Hero
          setActiveTab={setActiveTab}
          setPreSelectedMedicine={setPreSelectedMedicine}
        />
      )}

      {/* 5. Main Component Page Routing View */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <HomeView
            setActiveTab={setActiveTab}
            setPreSelectedMedicine={setPreSelectedMedicine}
          />
        )}
        {activeTab === 'about' && <AboutView />}
        {activeTab === 'services' && (
          <ServicesView
            setActiveTab={setActiveTab}
            setPreSelectedMedicine={setPreSelectedMedicine}
          />
        )}
        {activeTab === 'gallery' && <GalleryView />}
        {activeTab === 'contact' && <ContactView />}
        {activeTab === 'order' && (
          <WhatsAppOrderForm
            preSelectedMedicine={preSelectedMedicine}
            setPreSelectedMedicine={setPreSelectedMedicine}
          />
        )}
      </main>

      {/* 6. Professional Regulatory Footer */}
      <Footer
        setActiveTab={setActiveTab}
        openModal={openLegalModal}
      />

      {/* 7. Persistent Floating WhatsApp & Call Buttons */}
      <FloatingWidgets onWhatsAppClick={handleFloatingWhatsAppClick} />

      {/* 8. Legal Regulation Policies Dialog Modal */}
      <LegalModal
        isOpen={legalModalOpen}
        title={legalModalTitle}
        content={legalModalContent}
        onClose={() => setLegalModalOpen(false)}
      />

      </div>
    </div>
  );
}
