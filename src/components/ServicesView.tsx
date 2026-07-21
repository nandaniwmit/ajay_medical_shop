import { useState } from 'react';
import { TabType } from '../types';
import { SERVICES, BUSINESS_INFO } from '../data';
import { FileText, Pill, Apple, Baby, Sparkles, Activity, HeartPulse, BriefcaseMedical, Droplet, TrendingUp, ChevronDown, ChevronUp, MessageSquare, Phone } from 'lucide-react';

interface ServicesViewProps {
  setActiveTab: (tab: TabType) => void;
  setPreSelectedMedicine: (medName: string) => void;
}

// Map string icon names to Lucide elements
const IconMap: { [key: string]: any } = {
  FileText: FileText,
  Pill: Pill,
  Apple: Apple,
  Baby: Baby,
  Sparkles: Sparkles,
  Activity: Activity,
  HeartPulse: HeartPulse,
  BriefcaseMedical: BriefcaseMedical,
  Droplet: Droplet,
  TrendingUp: TrendingUp
};

export default function ServicesView({ setActiveTab, setPreSelectedMedicine }: ServicesViewProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  const handleServiceInquiry = (serviceTitle: string) => {
    setPreSelectedMedicine(`Inquiry about ${serviceTitle} service`);
    setActiveTab('order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="services-page-view" className="py-12 sm:py-16 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Our Offerings</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1.5 tracking-tight">
            Pharmacy Services & Healthcare Needs
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-base leading-relaxed">
            We are more than just a medical store. Ajay Medical Shop offers specialized counters, direct wholesale pricing, and expert guidance on all healthcare items.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          {SERVICES.map((service) => {
            const IconComp = IconMap[service.iconName] || Pill;
            const isExpanded = expandedId === service.id;

            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="glass-card-light rounded-2xl shadow-md overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-[#0A8F6A]/30 dark:hover:border-[#0A8F6A]/20 transition-all duration-300"
              >
                <div>
                  {/* Card Image banner */}
                  <div className="h-44 w-full overflow-hidden relative">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                      <div className="flex items-center space-x-2.5 text-white">
                        <div className="p-2 rounded-lg bg-[#0A8F6A] flex items-center justify-center text-white">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <h3 className="font-sans font-bold text-lg leading-tight tracking-tight">{service.title}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-3">
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-medium">
                      {service.shortDesc}
                    </p>

                    {/* Expandable full descriptions */}
                    {isExpanded && (
                      <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3 animate-fade-in">
                        {service.fullDesc}
                      </p>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 pb-6 pt-1 flex items-center justify-between border-t border-white/10 mt-auto bg-[#0A8F6A]/5">
                  <button
                    onClick={() => toggleExpand(service.id)}
                    className="flex items-center space-x-1 text-xs text-[#0A8F6A] font-bold hover:underline focus:outline-none cursor-pointer"
                  >
                    <span>{isExpanded ? 'Show Less' : 'View Full Details'}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => handleServiceInquiry(service.title)}
                    className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-[#0A8F6A] hover:bg-[#087a5a] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-white/10" />
                    <span>Inquire Now</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Special delivery / availability banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-xs text-[#0A8F6A] font-mono font-bold uppercase tracking-widest">Local Reach</span>
            <h4 className="text-xl sm:text-2xl font-extrabold tracking-tight">Need Urgent Baby Care or Diabetic Supplies?</h4>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
              We provide delivery within Alipur and Tekari. If you are unable to find any critical clinical items on our search bar, contact us immediately. We can source them for you.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-[#0A8F6A] hover:bg-[#087a5a] text-white font-black text-xs sm:text-sm transition-all"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Call Helpline</span>
            </a>
            <button
              onClick={() => handleServiceInquiry('Urgent Healthcare supplies')}
              className="flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 fill-white/10" />
              <span>WhatsApp Inquiry</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
