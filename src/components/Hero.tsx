import React, { useState } from 'react';
import { Medicine, TabType } from '../types';
import { BUSINESS_INFO, MEDICINES_DATABASE } from '../data';
import { Search, Phone, MessageSquare, MapPin, Pill, CheckCircle2, XCircle, ArrowRight, Sparkles, Percent } from 'lucide-react';

interface HeroProps {
  setActiveTab: (tab: TabType) => void;
  setPreSelectedMedicine: (medName: string) => void;
}

export default function Hero({ setActiveTab, setPreSelectedMedicine }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Medicine[]>([]);
  const [selectedMed, setSelectedMed] = useState<Medicine | null>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length > 1) {
      const filtered = MEDICINES_DATABASE.filter(med =>
        med.name.toLowerCase().includes(query.toLowerCase()) ||
        med.category.toLowerCase().includes(query.toLowerCase()) ||
        (med.indications && med.indications.toLowerCase().includes(query.toLowerCase()))
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  };

  const selectMedicine = (med: Medicine) => {
    setSelectedMed(med);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleInquireNow = (medName: string) => {
    setPreSelectedMedicine(medName);
    setActiveTab('order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="hero-banner-section" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 bg-transparent overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Quick alert banner */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/60 dark:bg-slate-900/50 backdrop-blur-md border border-white/50 dark:border-white/10 text-[#0A8F6A] dark:text-teal-400 text-xs font-bold mx-auto lg:mx-0 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0A8F6A]" />
              <span>Flat 10% Discount on First WhatsApp Order!</span>
            </div>

            <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-blue-950 dark:text-white tracking-tight leading-none">
              {BUSINESS_INFO.name}
              <span className="block text-[#0A8F6A] mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold">
                Your Trusted Pharmacy in Tekari
              </span>
            </h1>

            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Providing 100% genuine medicines, professional healthcare products, surgical supplies, infant formulations, personal hygiene essentials, and chronic care support at affordable prices with rapid local home delivery.
            </p>

            {/* Quick Badges / Trust points */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-left max-w-lg mx-auto lg:mx-0">
              {['Genuine Meds', 'Experienced Staff', 'Local Delivery', '24/7 Helpline'].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-1.5 text-xs text-slate-600 dark:text-slate-400 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#0A8F6A] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Button Layout */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
              <a
                id="hero-call-now"
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full sm:w-auto flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl bg-[#0A8F6A] hover:bg-[#0A8F6A]/90 text-white font-bold shadow-lg shadow-emerald-500/10 transform hover:-translate-y-0.5 transition-all text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call Store Now</span>
              </a>

              <button
                id="hero-whatsapp-order"
                onClick={() => setActiveTab('order')}
                className="w-full sm:w-auto flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/10 transform hover:-translate-y-0.5 transition-all text-sm cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-white/15" />
                <span>Order via WhatsApp</span>
              </button>

              <a
                id="hero-directions"
                href="https://maps.google.com/?q=Ajay+Medical+Shop+Alipur+Tekari+Bihar"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full sm:w-auto flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl bg-white/60 dark:bg-slate-800/40 backdrop-blur-md text-slate-800 dark:text-slate-100 border border-white/50 dark:border-slate-800/80 font-bold hover:bg-white/85 dark:hover:bg-slate-800 transition-all text-sm"
              >
                <MapPin className="w-4 h-4 text-[#0A8F6A] dark:text-teal-400" />
                <span>Get Directions</span>
              </a>
            </div>

          </div>

          {/* Hero Right Visuals with Live Medicine Search Box */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md glass-card-deep rounded-[32px] shadow-2xl p-6 sm:p-8 border border-white/40 dark:border-white/10">
              
              {/* Card visual badge */}
              <div className="absolute -top-3.5 -right-3.5 bg-yellow-500 text-slate-950 text-[10px] font-black uppercase px-2.5 py-1.5 rounded-lg shadow-md flex items-center space-x-1 border border-yellow-400">
                <Percent className="w-3 h-3" />
                <span>100% Genuine Guaranteed</span>
              </div>

              <div className="flex items-center space-x-2 mb-4">
                <div className="p-2 rounded-lg bg-[#0A8F6A]/10 text-[#0A8F6A]">
                  <Pill className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-slate-900 dark:text-white text-base">Instant Medicine Lookup</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">Verify current stock, pricing & generic options</p>
                </div>
              </div>

              {/* Real Search Box Input */}
              <div className="relative mb-4">
                <input
                  id="hero-medicine-search-input"
                  type="text"
                  placeholder="Type 'Paracetamol', 'Glucometer', 'Vitamin'..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] focus:border-transparent transition-all"
                />
                <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400 dark:text-slate-500" />
              </div>

              {/* Auto-suggest dropdown container */}
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-[125px] mx-6 sm:mx-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-white/50 dark:border-slate-850 rounded-xl shadow-2xl max-h-56 overflow-y-auto z-20 divide-y divide-slate-100 dark:divide-slate-800">
                  {searchResults.map((med) => (
                    <button
                      key={med.id}
                      onClick={() => selectMedicine(med)}
                      className="w-full text-left px-4 py-3 hover:bg-[#0A8F6A]/10 dark:hover:bg-white/5 flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{med.name}</p>
                        <span className="inline-block bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] px-1.5 py-0.5 rounded mt-0.5">{med.category}</span>
                      </div>
                      <span className="text-xs font-bold text-[#0A8F6A] dark:text-emerald-400">{med.price}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Empty search fallback */}
              {searchQuery.trim().length > 1 && searchResults.length === 0 && (
                <div className="p-4 text-center text-xs text-slate-500 dark:text-slate-400 bg-white/40 dark:bg-slate-800/30 backdrop-blur-md rounded-xl border border-white/20">
                  No direct listing found. Please use the button below to inquire about custom or prescription drugs.
                  <button
                    onClick={() => handleInquireNow(searchQuery)}
                    className="mt-2 text-[#0A8F6A] dark:text-teal-400 font-bold block w-full hover:underline"
                  >
                    Inquire Availability for "{searchQuery}" →
                  </button>
                </div>
              )}

              {/* Selected Medicine Info Card */}
              {selectedMed ? (
                <div className="p-4 rounded-xl bg-[#0A8F6A]/10 dark:bg-teal-950/20 border border-[#0A8F6A]/20 relative">
                  <button
                    onClick={() => setSelectedMed(null)}
                    className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                    aria-label="Clear selected medicine"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>

                  <span className="inline-block px-2 py-0.5 rounded bg-[#0A8F6A]/20 dark:bg-teal-900/60 text-[#0A8F6A] dark:text-teal-300 text-[10px] font-bold uppercase mb-2">
                    {selectedMed.dosageForm}
                  </span>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{selectedMed.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{selectedMed.description}</p>
                  
                  {selectedMed.indications && (
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-2">
                      <strong>Used for:</strong> {selectedMed.indications}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-3.5 pt-3 border-t border-teal-100/50 dark:border-teal-900/40">
                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 block uppercase">Retail Price</span>
                      <span className="text-sm font-black text-slate-900 dark:text-white">{selectedMed.price}</span>
                    </div>
                    
                    <button
                      onClick={() => handleInquireNow(selectedMed.name)}
                      className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-[#0A8F6A] hover:bg-[#0A8F6A]/90 text-white text-xs font-bold"
                    >
                      <span>Inquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                /* Default Info display if no search is conducted */
                <div className="space-y-3.5">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/60 text-xs text-slate-600 dark:text-slate-400 flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Search for common medicines like <strong>Dolo 650</strong>, <strong>Novamox</strong>, or <strong>Omron BP Monitors</strong>.</span>
                  </div>

                  <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-700 p-4 text-center">
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Looking for custom prescription formulations?</p>
                    <button
                      onClick={() => handleInquireNow('')}
                      className="mt-2.5 px-4 py-2 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-bold hover:bg-teal-100 dark:hover:bg-teal-950/70 border border-teal-200/50 dark:border-teal-900/40 transition-all cursor-pointer"
                    >
                      Upload Doctor Prescription
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
