import { BUSINESS_INFO } from '../data';
import { Target, Eye, ShieldCheck, Heart, Award, Users, Pill } from 'lucide-react';

export default function AboutView() {
  const milestones = [
    {
      year: '2015',
      title: 'Our Foundation',
      description: 'Ajay Medical Shop opened its doors near the Tekari Bus Stand to supply genuine, low-cost prescription medicines to the local community.'
    },
    {
      year: '2018',
      title: 'Expanding Our Scope',
      description: 'Stocked a comprehensive range of surgical instruments, medical devices (monitors, nebulizers), and premium newborn baby formulations.'
    },
    {
      year: '2021',
      title: 'Establishing Cold Chain Storage',
      description: 'Integrated advanced refrigeration with non-stop power backup. This guarantees temperature-controlled holding of critical biologicals (Insulins).'
    },
    {
      year: '2024',
      title: 'WhatsApp Ordering Launch',
      description: 'Introduced an instant prescription dispatch service on WhatsApp, easing procurement for remote rural villages surrounding Gaya and Tekari.'
    }
  ];

  const values = [
    {
      title: 'Absolute Authenticity',
      desc: 'We enforce rigorous batch validation. Every medicine, syrup, or surgical item is sourced strictly from legal corporate agents.',
      icon: ShieldCheck
    },
    {
      title: 'Empathetic Patient Care',
      desc: 'Our staff does not just sell medicines; we take our time to help elderly citizens read complex dosage sheets clearly.',
      icon: Heart
    },
    {
      title: 'Honest Fair Pricing',
      desc: 'We are committed to making healthcare affordable. We always keep pricing transparent and suggest certified generic options.',
      icon: Award
    },
    {
      title: 'Rural Community Trust',
      desc: 'Operating at Alipur, we proudly stand as the medical store that local families in Tekari rely on during critical hours.',
      icon: Users
    }
  ];

  return (
    <div id="about-page-view" className="py-12 sm:py-16 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Our Story</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1.5 tracking-tight">
            About Ajay Medical Shop
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-base leading-relaxed">
            A trusted healthcare retail landmark near Tekari Bus Stand, Alipur, Bihar, dedicated to authentic formulations and customer-first service.
          </p>
        </div>

        {/* Story Intro / Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Serving Tekari Families with Sincerity since 2015
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Ajay Medical Shop was established with a singular objective: to eliminate the risk of counterfeit or substandard medicines in the Alipur-Tekari region. Finding authentic, temperature-controlled medicines used to require traveling all the way to Gaya city.
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Over the years, we have grown into a premium multi-category pharmacy stocking everything from acute prescription medicines to diabetic care kits, orthotic joint supports, clinical consumables, and premium mother-and-baby hygiene items.
            </p>
            <div className="p-4 rounded-xl bg-[#0A8F6A]/10 border border-[#0A8F6A]/20 flex items-start space-x-3">
              <Pill className="w-5 h-5 text-[#0A8F6A] shrink-0 mt-0.5" />
              <p className="text-xs text-emerald-950 dark:text-emerald-300 leading-normal">
                <strong>Our Commitment:</strong> Every medicine strip is thoroughly inspected for expiration and batch codes. We maintain 100% genuine procurement channels with top manufacturers.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800"
              alt="Inside our medical shop"
              referrerPolicy="no-referrer"
              className="rounded-2xl shadow-xl border border-white/20 dark:border-white/10 object-cover w-full h-80"
            />
          </div>

        </div>

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          
          {/* Mission */}
          <div className="glass-card-light p-6 sm:p-8 rounded-2xl shadow-md flex items-start space-x-4">
            <div className="p-3 bg-[#0A8F6A]/10 text-[#0A8F6A] shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">Our Mission</h4>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                To improve community wellbeing in Tekari and Alipur by supplying certified, safe, and highly affordable pharmaceutical products and diagnostic medical equipment under diligent professional care.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="glass-card-light p-6 sm:p-8 rounded-2xl shadow-md flex items-start space-x-4">
            <div className="p-3 bg-[#0A8F6A]/10 text-[#0A8F6A] shrink-0">
              <Eye className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">Our Vision</h4>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                To be the primary model neighborhood healthcare store in central Bihar, praised for absolute medicine authenticity, professional service ethics, and reliable home delivery reach.
              </p>
            </div>
          </div>

        </div>

        {/* Values Grid */}
        <div className="space-y-8 pt-6">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Our Core Values</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5">The beliefs that direct our daily service to patients</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div key={idx} className="glass-card-light p-6 rounded-xl shadow-sm space-y-3.5 transform hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-[#0A8F6A]/10 text-[#0A8F6A] flex items-center justify-center">
                    <IconComp className="w-5.5 h-5.5" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base leading-tight">{val.title}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Store Timeline */}
        <div className="space-y-8 pt-6">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Our Timeline</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5">A look back at how we have grown with our patients</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Center line (hidden on mobile, visible on desktop) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800 -translate-x-1/2" />

            <div className="space-y-8 md:space-y-12">
              {milestones.map((milestone, idx) => (
                <div key={idx} className={`flex flex-col md:flex-row items-stretch ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                  
                  {/* Content block */}
                  <div className="md:w-1/2 px-0 md:px-8 flex items-center">
                    <div className="glass-card-light p-5 rounded-xl shadow-md w-full relative">
                      {/* Timeline Year badge */}
                      <span className="inline-block bg-[#0A8F6A] text-white font-mono font-extrabold text-xs px-2.5 py-1 rounded mb-2.5">
                        {milestone.year}
                      </span>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">{milestone.title}</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mt-1 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Spacer (hidden on mobile) */}
                  <div className="hidden md:flex items-center justify-center md:w-1/2 relative">
                    <div className="w-5 h-5 rounded-full bg-[#0A8F6A] border-4 border-white dark:border-slate-950 shadow-md z-10" />
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Owner Message */}
        <div className="glass-card-deep rounded-2xl shadow-xl p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-4 text-center space-y-2.5">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-4 border-[#0A8F6A]/20 shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200"
                  alt="Pharmacist Ajay Kumar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-slate-950 dark:text-white text-base">{BUSINESS_INFO.owner}</h4>
                <p className="text-xs text-[#0A8F6A] font-semibold uppercase tracking-wider">Registered Pharmacist & Owner</p>
              </div>
            </div>

            <div className="md:col-span-8 space-y-3">
              <h4 className="font-sans font-bold text-slate-900 dark:text-white text-lg tracking-tight">"Your Health is Our Sole Responsibility"</h4>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed italic">
                "We built Ajay Medical Shop on the foundation of trust. In our store, we believe that every pill matters because it affects someone’s mother, father, or child. Our pharmacists work round the clock to ensure you get authentic healthcare supplies, accurate guidance, and compassionate advice. We are proud to be your neighborhood pharmacy in Tekari and Alipur."
              </p>
              <div className="pt-3">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">With Warm Regards,</p>
                <p className="text-xs font-bold text-[#0A8F6A] mt-0.5">{BUSINESS_INFO.owner}</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
