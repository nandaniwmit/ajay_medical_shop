import { useState, useEffect } from 'react';
import { BUSINESS_INFO } from '../data';
import { Phone, ChevronUp, MessageCircle } from 'lucide-react';

interface FloatingWidgetsProps {
  onWhatsAppClick: () => void;
}

export default function FloatingWidgets({ onWhatsAppClick }: FloatingWidgetsProps) {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.scrollY > 400) {
        setShowScroll(true);
      } else if (showScroll && window.scrollY <= 400) {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="floating-widgets-container" className="fixed bottom-6 right-6 z-40 flex flex-col items-center space-y-3.5">
      
      {/* Back to Top Button */}
      {showScroll && (
        <button
          id="scroll-to-top-btn"
          onClick={scrollToTop}
          className="p-3 rounded-full bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 animate-bounce cursor-pointer"
          aria-label="Scroll back to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Direct Call Button (Mobile Shortcut) */}
      <a
        id="floating-call-btn"
        href={`tel:${BUSINESS_INFO.phone}`}
        className="p-4 rounded-full bg-[#0A8F6A] hover:bg-[#087a5a] text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 border border-white/10"
        aria-label="Call pharmacy hotline"
      >
        <Phone className="w-5.5 h-5.5 animate-pulse" />
      </a>

      {/* Floating WhatsApp Quick Link */}
      <button
        id="floating-whatsapp-btn"
        onClick={onWhatsAppClick}
        className="p-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 border border-emerald-400/20 cursor-pointer"
        aria-label="Order on WhatsApp"
      >
        <MessageCircle className="w-6.5 h-6.5 fill-white/10" />
      </button>

    </div>
  );
}
