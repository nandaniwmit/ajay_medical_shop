import { useState, useEffect } from 'react';
import { TabType } from '../types';
import { BUSINESS_INFO } from '../data';
import { Menu, X, Phone, Moon, Sun, MessageSquare, Pill } from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Header({ activeTab, setActiveTab, darkMode, setDarkMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; tab: TabType }[] = [
    { label: 'Home', tab: 'home' },
    { label: 'About Us', tab: 'about' },
    { label: 'Services', tab: 'services' },
    { label: 'Gallery', tab: 'gallery' },
    { label: 'Contact', tab: 'contact' },
    { label: 'WhatsApp Order', tab: 'order' },
  ];

  const handleNavClick = (tab: TabType) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="header-section"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/75 dark:bg-slate-950/75 backdrop-blur-lg shadow-lg py-2.5 border-b border-white/30 dark:border-white/10'
          : 'bg-white/45 dark:bg-slate-950/45 backdrop-blur-md py-4 border-b border-white/15 dark:border-white/5 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo and Shop Name */}
          <button
            id="logo-brand-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2.5 focus:outline-none text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#0A8F6A] flex items-center justify-center text-white shadow-lg shadow-emerald-500/10 group-hover:scale-105 transition-transform duration-200">
              <Pill className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="block font-sans font-bold text-lg sm:text-xl text-blue-950 dark:text-white tracking-tight leading-tight">
                {BUSINESS_INFO.name}
              </span>
              <span className="block font-mono text-[10px] text-[#0A8F6A] dark:text-[#0A8F6A] font-bold tracking-wider uppercase leading-none">
                {BUSINESS_INFO.category}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.tab}
                id={`nav-item-desktop-${item.tab}`}
                onClick={() => handleNavClick(item.tab)}
                className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeTab === item.tab
                    ? 'text-[#0A8F6A] bg-white/60 dark:bg-slate-900/50 shadow-sm border border-white/40 dark:border-white/10'
                    : 'text-slate-600 hover:text-[#0A8F6A] dark:text-slate-300 dark:hover:text-[#0A8F6A] hover:bg-white/30 dark:hover:bg-slate-800/30'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-desktop"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl bg-white/60 dark:bg-slate-900/40 border border-white/40 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-[#0A8F6A] dark:hover:text-[#0A8F6A] transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Quick Call Button */}
            <a
              id="header-call-btn"
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white/60 dark:bg-slate-900/40 border border-white/40 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-white/80 dark:hover:bg-slate-800 transition-all duration-200"
            >
              <Phone className="w-3.5 h-3.5 text-[#0A8F6A]" />
              <span>Call Store</span>
            </a>

            {/* Quick Order Button */}
            <button
              id="header-order-btn"
              onClick={() => handleNavClick('order')}
              className="flex items-center space-x-1.5 px-4.5 py-2 rounded-xl bg-[#0A8F6A] hover:bg-[#0A8F6A]/90 text-white text-xs font-bold shadow-md cursor-pointer transition-all duration-200"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-white/10" />
              <span>Order Medicines</span>
            </button>
          </div>

          {/* Mobile Actions and Burger Menu Toggle */}
          <div className="flex items-center lg:hidden space-x-2">
            {/* Mobile Dark Mode Toggle */}
            <button
              id="theme-toggle-mobile"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              id="mobile-menu-burger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-panel"
          className="lg:hidden bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 shadow-2xl absolute top-full left-0 w-full overflow-hidden transition-all duration-300 max-h-screen py-5 px-5 space-y-4"
        >
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.tab}
                id={`nav-item-mobile-${item.tab}`}
                onClick={() => handleNavClick(item.tab)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                  activeTab === item.tab
                    ? 'text-[#0A8F6A] bg-white/70 dark:bg-slate-950/40 border border-white/50 dark:border-white/10 shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-slate-800/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800 flex flex-col sm:flex-row space-y-2.5 sm:space-y-0 sm:space-x-2.5">
            <a
              id="mobile-call-link"
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-white/70 dark:bg-slate-950/40 border border-white/50 dark:border-white/10 text-slate-800 dark:text-slate-200 font-bold shadow-sm"
            >
              <Phone className="w-4 h-4 text-[#0A8F6A]" />
              <span>Call Us: {BUSINESS_INFO.phone}</span>
            </a>
            <button
              id="mobile-order-link"
              onClick={() => handleNavClick('order')}
              className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-[#0A8F6A] hover:bg-[#0A8F6A]/90 text-white font-bold shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Order via WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
