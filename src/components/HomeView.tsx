import React, { useState } from 'react';
import { TabType } from '../types';
import {
  BUSINESS_INFO,
  CHOOSE_US_ITEMS,
  TRUST_FACTORS,
  WORKING_PROCESS,
  TESTIMONIALS,
  FAQS,
  CATEGORIES,
  HEALTH_TIPS
} from '../data';
import {
  ShieldCheck,
  UserCheck,
  BadgeIndianRupee,
  Zap,
  FileText,
  HeartPulse,
  MapPin,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Star,
  Phone,
  ArrowRight,
  Gift,
  Calendar,
  User,
  Mail,
  Truck,
  CheckCircle2
} from 'lucide-react';

interface HomeViewProps {
  setActiveTab: (tab: TabType) => void;
  setPreSelectedMedicine: (medName: string) => void;
}

// Icon helper mapping
const IconMap: { [key: string]: any } = {
  ShieldCheck: ShieldCheck,
  UserCheck: UserCheck,
  BadgeIndianRupee: BadgeIndianRupee,
  Zap: Zap,
  FileText: FileText,
  HeartPulse: HeartPulse,
  MapPin: MapPin,
  MessageSquare: MessageSquare
};

export default function HomeView({ setActiveTab, setPreSelectedMedicine }: HomeViewProps) {
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const toggleFaq = (id: string) => {
    if (activeFaqId === id) {
      setActiveFaqId(null);
    } else {
      setActiveFaqId(id);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() && newsletterEmail.includes('@')) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const handleBlogClick = (title: string) => {
    setPreSelectedMedicine(`Inquiry related to Health Tip: "${title}"`);
    setActiveTab('order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Testimonial slider navigation helpers
  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div id="homepage-content-sections" className="space-y-16 sm:space-y-24 pb-16">
      
      {/* 1. WHY CHOOSE US SECTION */}
      <section id="why-choose-us" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-[#0A8F6A] dark:text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Why Choose Us</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-blue-950 dark:text-white mt-1 leading-tight tracking-tight">
            100% Legitimate Health Supplies under Professional Care
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2.5 text-sm sm:text-base">
            We are deeply committed to providing uncompromised healthcare retail services across Tekari and Alipur. Here is what makes us special.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CHOOSE_US_ITEMS.map((item, idx) => {
            const IconComp = IconMap[item.iconName] || ShieldCheck;
            return (
              <div
                key={idx}
                id={`choose-us-card-${idx}`}
                className="glass-card-light p-5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0A8F6A]/40 dark:hover:border-teal-400/30"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0A8F6A]/10 text-[#0A8F6A] flex items-center justify-center mb-4">
                  <IconComp className="w-5.5 h-5.5" />
                </div>
                <h3 className="font-sans font-bold text-slate-900 dark:text-white text-base leading-snug">{item.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. OUR FEATURED CATEGORIES */}
      <section id="featured-categories" className="py-12 bg-white/30 dark:bg-slate-900/10 backdrop-blur-md border-y border-white/20 dark:border-white/5 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8">
            <div className="text-center md:text-left space-y-1">
              <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Pharma Stock</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 dark:text-white tracking-tight">Featured Categories</h2>
            </div>
            <button
              onClick={() => setActiveTab('services')}
              className="mt-3 md:mt-0 flex items-center space-x-1 text-xs sm:text-sm text-[#0A8F6A] dark:text-teal-400 font-bold hover:underline cursor-pointer"
            >
              <span>View All Pharmacy Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat, idx) => (
              <div
                key={idx}
                onClick={() => setActiveTab('services')}
                className="glass-card-light p-4.5 rounded-2xl text-center hover:-translate-y-0.5 hover:border-[#0A8F6A]/45 cursor-pointer group transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-[#0A8F6A]/10 text-[#0A8F6A] flex items-center justify-center mx-auto mb-3.5 group-hover:scale-105 transition-transform">
                  <span className="font-mono text-xs font-black">+{cat.count}</span>
                </div>
                <h4 className="font-sans font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm truncate leading-tight">{cat.name}</h4>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{cat.count} Items Available</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CUSTOMERS TRUST US */}
      <section id="customer-trust" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Our Reputation</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-blue-950 dark:text-white tracking-tight leading-none">
              Why Local Customers Trust Us
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
              Serving our friends, neighbors, and local commuting families is our highest calling. Over a decade of pharma retail service in Alipur, Bihar, has taught us how to optimize stock levels and always keep critical health assets ready.
            </p>
            <div className="border-t border-slate-200/50 dark:border-slate-800/40 pt-4 flex items-center space-x-6">
              <div>
                <span className="block font-sans font-black text-3xl text-[#0A8F6A]">10+</span>
                <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">Years Active</span>
              </div>
              <div className="w-px h-10 bg-slate-200 dark:bg-slate-800" />
              <div>
                <span className="block font-sans font-black text-3xl text-[#0A8F6A]">100%</span>
                <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">Genuine Meds</span>
              </div>
              <div className="w-px h-10 bg-slate-200 dark:bg-slate-800" />
              <div>
                <span className="block font-sans font-black text-3xl text-[#0A8F6A]">5k+</span>
                <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">Patients Served</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TRUST_FACTORS.map((tf, idx) => (
              <div
                key={idx}
                className="glass-card-light p-4.5 rounded-xl space-y-1.5 hover:border-[#0A8F6A]/30 transition-all duration-300"
              >
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0A8F6A] shrink-0" />
                  <h4 className="font-bold text-slate-950 dark:text-white text-xs sm:text-sm">{tf.title}</h4>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-normal">{tf.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE WORKING PROCESS */}
      <section id="working-process" className="py-12 bg-white/30 dark:bg-slate-900/10 backdrop-blur-md border-y border-white/20 dark:border-white/5 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Easy Handover</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 dark:text-white tracking-tight">How We Work</h2>
            <p className="text-slate-400 text-xs mt-1">Four direct checkpoints to secure your daily dosage safely</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKING_PROCESS.map((wp, idx) => (
              <div key={idx} className="relative glass-card-light p-5 rounded-2xl border border-white/40 dark:border-white/10 transition-all duration-300 hover:-translate-y-0.5">
                <span className="absolute -top-4 right-4 font-mono font-black text-4xl text-slate-100/50 dark:text-slate-800">
                  {wp.step}
                </span>
                <h4 className="font-sans font-bold text-slate-900 dark:text-white text-sm sm:text-base mt-2">{wp.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5 leading-relaxed">{wp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LATEST HEALTH TIPS & BLOGS */}
      <section id="health-tips" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Awareness Center</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 dark:text-white tracking-tight">Latest Health Tips & Blog</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5">Free wellness insights curated by registered pharmacists and local doctors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HEALTH_TIPS.map((tip) => (
            <div
              key={tip.id}
              className="glass-card-light rounded-2xl overflow-hidden hover:border-[#0A8F6A]/35 hover:-translate-y-0.5 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="h-44 w-full overflow-hidden">
                  <img
                    src={tip.imageUrl}
                    alt={tip.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
                    <span>{tip.category}</span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-[#0A8F6A]" />
                      <span>{tip.date}</span>
                    </span>
                  </div>
                  <h4 className="font-sans font-bold text-slate-900 dark:text-white text-sm sm:text-base leading-snug">{tip.title}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-normal">{tip.excerpt}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-white/30 dark:border-slate-800/20">
                <span className="text-[10px] font-mono font-semibold text-slate-400 flex items-center space-x-1">
                  <User className="w-3 h-3 text-[#0A8F6A]" />
                  <span>By: {tip.author}</span>
                </span>
                <button
                  onClick={() => handleBlogClick(tip.title)}
                  className="text-xs text-[#0A8F6A] font-bold hover:underline cursor-pointer"
                >
                  Ask Question →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. NEIGHBORHOOD DELIVERY INFORMATION */}
      <section id="delivery-info" className="max-w-4xl mx-auto px-4">
        <div className="glass-card-light p-6 sm:p-8 rounded-[24px] flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
          <div className="p-4 bg-[#0A8F6A] text-white rounded-2xl shadow-lg shadow-emerald-500/10">
            <Truck className="w-8 h-8" />
          </div>
          <div className="space-y-1.5 text-center sm:text-left flex-1">
            <h4 className="font-sans font-bold text-slate-900 dark:text-white text-base">Local Home Delivery Network</h4>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
              We provide delivery services within <strong>10km</strong> of our store spanning across central <strong>Tekari</strong>, <strong>Alipur</strong> and local countryside hamlets in Gaya. Place your monthly medicine order on WhatsApp and receive it safely at your door.
            </p>
            <span className="inline-block bg-[#0A8F6A]/10 text-[#0A8F6A] text-[10px] font-bold uppercase px-2 py-0.5 rounded">
              {BUSINESS_INFO.deliveryRadius}
            </span>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS SLIDER */}
      <section id="testimonials" className="py-12 bg-white/30 dark:bg-slate-900/10 backdrop-blur-md border-y border-white/20 dark:border-white/5 shadow-inner">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          <div className="space-y-1">
            <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Patient Reviews</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 dark:text-white tracking-tight">Why Customers Trust Us</h2>
          </div>

          {/* Testimonial Active Card */}
          <div className="glass-card-deep p-6 sm:p-10 rounded-[32px] shadow-2xl relative overflow-hidden space-y-4">
            
            <div className="flex items-center justify-center space-x-1 text-yellow-400">
              {Array.from({ length: TESTIMONIALS[testimonialIndex].rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>

            <p className="text-slate-700 dark:text-slate-200 text-sm sm:text-base italic leading-relaxed">
              "{TESTIMONIALS[testimonialIndex].comment}"
            </p>

            <div className="flex flex-col items-center justify-center space-y-2 pt-2 border-t border-slate-200/50 dark:border-slate-800/20">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 shadow-sm">
                <img
                  src={TESTIMONIALS[testimonialIndex].avatar}
                  alt={TESTIMONIALS[testimonialIndex].name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-sans font-bold text-slate-900 dark:text-white text-sm">{TESTIMONIALS[testimonialIndex].name}</h4>
                <p className="text-[10px] text-slate-400 font-medium">{TESTIMONIALS[testimonialIndex].role} • {TESTIMONIALS[testimonialIndex].date}</p>
              </div>
            </div>

          </div>

          {/* Slider Controls */}
          <div className="flex items-center justify-center space-x-2.5">
            <button
              onClick={prevTestimonial}
              className="px-4 py-2 rounded-xl bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm text-slate-700 dark:text-slate-300 border border-white/40 dark:border-white/10 text-xs font-bold hover:bg-white/95 cursor-pointer transition-all"
            >
              ← Previous
            </button>
            <div className="flex items-center space-x-1.5">
              {TESTIMONIALS.map((_, idx) => (
                <span
                  key={idx}
                  className={`block w-2 h-2 rounded-full transition-all ${
                    idx === testimonialIndex ? 'bg-[#0A8F6A] w-4' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={nextTestimonial}
              className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Next →
            </button>
          </div>

        </div>
      </section>

      {/* 8. FAQ ACCORDION SECTION */}
      <section id="faq-section" className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Help & FAQs</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 dark:text-white tracking-tight">Common Questions</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Get instant answers about licenses, returns, and ordering</p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq) => {
            const isActive = activeFaqId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="glass-card-light overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-sans font-bold text-slate-900 dark:text-white text-xs sm:text-sm hover:bg-white/40 dark:hover:bg-slate-800/10 transition-colors focus:outline-none cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isActive ? (
                    <ChevronUp className="w-4.5 h-4.5 text-[#0A8F6A]" />
                  ) : (
                    <ChevronDown className="w-4.5 h-4.5 text-slate-400" />
                  )}
                </button>

                {isActive && (
                  <div className="px-5 pb-5 pt-1 text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed border-t border-white/45 dark:border-slate-800/30 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. PRESCRIPTION CHECKLIST / DOWNLOAD REMINDER */}
      <section id="prescription-reminder" className="max-w-4xl mx-auto px-4">
        <div className="bg-gradient-to-br from-[#0A8F6A] to-[#056d51] text-white rounded-[24px] p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-xs text-emerald-100 font-mono font-bold uppercase tracking-widest">Medical Guidelines</span>
            <h4 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">Prescription Submission Checklist</h4>
            <p className="text-emerald-100 text-xs sm:text-sm max-w-xl">
              To comply with Indian Pharmacy Laws (Drugs and Cosmetics Rules), make sure your uploaded prescription contains the following:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {[
              'Doctor Registered Name & Degree Signature',
              'Patient Full Name, Age & Consultation Date',
              'Explicit Medicine Name & Dosage Instructions',
              'Doctor Licensing Stamp or Letterhead Print'
            ].map((rule, idx) => (
              <div key={idx} className="flex items-center space-x-2.5 bg-white/10 p-3 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0" />
                <span className="font-semibold text-white">{rule}</span>
              </div>
            ))}
          </div>

          <div className="text-center sm:text-left">
            <button
              onClick={() => setActiveTab('order')}
              className="px-5 py-3 rounded-xl bg-white text-slate-900 font-bold hover:bg-slate-50 transition-all text-xs inline-flex items-center space-x-2 cursor-pointer shadow-md"
            >
              <span>Upload Prescription Form</span>
              <ArrowRight className="w-4 h-4 text-slate-900" />
            </button>
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER SIGNUP */}
      <section id="newsletter-signup" className="max-w-3xl mx-auto px-4 text-center">
        <div className="glass-card-deep p-6 sm:p-10 rounded-[32px] shadow-xl space-y-4">
          <div className="p-3 bg-[#0A8F6A]/10 text-[#0A8F6A] rounded-full w-fit mx-auto">
            <Mail className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-sans font-bold text-slate-900 dark:text-white text-lg tracking-tight">Join Our Health Newsletter</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm max-w-md mx-auto">
              Get weekly updates on chronic care advice, discounts on supplements, and health tips from local doctors.
            </p>
          </div>

          {newsletterSubscribed ? (
            <div className="text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm font-bold flex items-center justify-center space-x-1.5 bg-emerald-500/5 p-3 rounded-xl">
              <CheckCircle2 className="w-4.5 h-4.5 text-[#0A8F6A]" />
              <span>Subscribed successfully! Thank you for joining Ajay Medical Shop.</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#0A8F6A] hover:bg-[#0A8F6A]/90 text-white font-bold text-xs sm:text-sm transition-all shadow-md cursor-pointer whitespace-nowrap"
              >
                Subscribe Now
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 11. CONTACT CTA SEGMENT */}
      <section id="contact-cta" className="max-w-4xl mx-auto px-4">
        <div className="bg-slate-950/90 text-white rounded-[32px] p-6 sm:p-10 border border-white/10 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          {/* Accent decoration */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-[#0A8F6A]/15 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs text-[#0A8F6A] font-mono font-bold uppercase tracking-widest">Immediate Assistance</span>
            <h4 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Need Medicines Now?</h4>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md">
              Do not wait. Call our storefront team directly or drop a message on WhatsApp for instant confirmation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto z-10">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-[#0A8F6A] hover:bg-[#0A8F6A]/90 text-white font-bold text-xs sm:text-sm transition-all shadow-lg"
            >
              <Phone className="w-4 h-4 fill-white/10 shrink-0" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
            <button
              onClick={() => setActiveTab('order')}
              className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 fill-white/10 shrink-0" />
              <span>Order via WhatsApp</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
