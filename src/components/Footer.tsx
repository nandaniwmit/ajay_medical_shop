import { TabType } from '../types';
import { BUSINESS_INFO, CATEGORIES } from '../data';
import { MapPin, Phone, MessageSquare, Mail, Clock, Shield } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: TabType) => void;
  openModal: (title: string, content: string) => void;
}

export default function Footer({ setActiveTab, openModal }: FooterProps) {
  const handleNavClick = (tab: TabType) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLegalClick = (title: string) => {
    let content = '';
    if (title === 'Privacy Policy') {
      content = `At Ajay Medical Shop, accessible from Sh69, near by Bus Stand, Alipur, Tekari, Bihar, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Ajay Medical Shop and how we use it. If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at ${BUSINESS_INFO.email} or call ${BUSINESS_INFO.phone}. We strictly comply with state healthcare data guidelines. We do not store or share sensitive personal prescriptions uploaded through our website; prescription files are processed purely on the client side to generate direct secure WhatsApp messages to our licensed store.`;
    } else if (title === 'Terms & Conditions') {
      content = `Welcome to Ajay Medical Shop. These terms and conditions outline the rules and regulations for the use of Ajay Medical Shop's Website. By accessing this website we assume you accept these terms and conditions. Do not continue to use our services if you do not agree to take all of the terms and conditions stated on this page. Prescription Verification: Customers are required to present a valid registered doctor prescription for all Schedule H drugs. Deliveries: We provide home deliveries within Alipur and Tekari (Gaya) within a 10km radius. Prices: Prices listed on the search catalog are representative and subject to batch variance. Payment is finalized at store handover.`;
    } else {
      content = `The medical, pharmaceutical, and health-related information provided on Ajay Medical Shop's website is for general educational and informational purposes only. It is not intended as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician, registered pharmacist, or other qualified healthcare provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website. Ajay Medical Shop does not dispense Schedule H drugs without a valid physical or digital medical prescription.`;
    }
    openModal(title, content);
  };

  return (
    <footer id="main-footer" className="bg-slate-950/80 backdrop-blur-xl text-slate-400 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Shop Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#0A8F6A] flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <span className="font-sans font-black text-xl">+</span>
              </div>
              <span className="font-sans font-bold text-xl text-white tracking-tight">
                {BUSINESS_INFO.name}
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {BUSINESS_INFO.tagline}
            </p>
            <div className="flex items-center space-x-2 text-[#0A8F6A] text-xs font-semibold bg-[#0A8F6A]/10 p-2.5 rounded-lg border border-[#0A8F6A]/30 w-fit">
              <Shield className="w-4 h-4 text-[#0A8F6A] shrink-0" />
              <span>Licensed Pharmacy • Tekari, Gaya</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-white text-base tracking-tight">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home Page', tab: 'home' as TabType },
                { label: 'About Business', tab: 'about' as TabType },
                { label: 'Pharmacy Services', tab: 'services' as TabType },
                { label: 'Product Gallery', tab: 'gallery' as TabType },
                { label: 'Contact & Location', tab: 'contact' as TabType },
                { label: 'Order on WhatsApp', tab: 'order' as TabType }
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavClick(link.tab)}
                    className="hover:text-[#0A8F6A] transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-white text-base tracking-tight">Pharma Categories</h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {CATEGORIES.slice(0, 8).map((cat, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavClick('services')}
                    className="hover:text-[#0A8F6A] transition-colors text-left text-xs text-slate-400"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours & Contact */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-white text-base tracking-tight">Working Hours</h3>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-[#0A8F6A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-300">Mon - Sat: {BUSINESS_INFO.workingHours.weekdays}</p>
                  <p className="font-semibold text-slate-300">Sunday: {BUSINESS_INFO.workingHours.sunday}</p>
                  <p className="text-[#0A8F6A] font-bold mt-1">{BUSINESS_INFO.workingHours.emergency}</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5 pt-2 border-t border-slate-800/60">
                <MapPin className="w-4 h-4 text-[#0A8F6A] shrink-0 mt-0.5" />
                <span className="text-slate-300">{BUSINESS_INFO.address}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Local Business Schemas & Meta Credits */}
        <div className="border-t border-slate-800/60 pt-8 pb-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <p className="text-slate-500">
              © {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved. Developed by{' '}
              <a
                href="https://main.webmakerit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0A8F6A] transition-colors font-semibold"
              >
                WMIT
              </a>.
            </p>
            <p className="text-slate-600 mt-1">
              Established {BUSINESS_INFO.establishedYear} • Serving Tekari & Alipur region, Gaya, Bihar.
            </p>
          </div>

          {/* Footer Policy Links */}
          <div className="flex flex-wrap gap-4 text-slate-500">
            <button onClick={() => handleLegalClick('Privacy Policy')} className="hover:text-[#0A8F6A] transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <span className="text-slate-800">|</span>
            <button onClick={() => handleLegalClick('Terms & Conditions')} className="hover:text-[#0A8F6A] transition-colors cursor-pointer">
              Terms & Conditions
            </button>
            <span className="text-slate-800">|</span>
            <button onClick={() => handleLegalClick('Medical Disclaimer')} className="hover:text-[#0A8F6A] transition-colors cursor-pointer">
              Disclaimer
            </button>
          </div>
        </div>

        {/* Healthcare Disclaimer Text */}
        <div className="mt-6 pt-4 border-t border-slate-800/40 text-[10px] text-slate-600 leading-relaxed text-center">
          <p>
            <strong>IMPORTANT LEGAL DISCLAIMER:</strong> Ajay Medical Shop is a licensed retailer of pharmaceutical drugs in Bihar. We strictly comply with the Drugs and Cosmetics Act of India. We do NOT sell or dispense Schedule H, H1, or X drugs without a valid original paper prescription signed by a registered medical practitioner. The medicine search catalog on this website is for informational query purposes only and does not constitute a solicitation or medical prescription. Prices are subject to change.
          </p>
        </div>

      </div>
    </footer>
  );
}
