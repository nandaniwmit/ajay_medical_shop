import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[\s-+]/g, '').slice(-10))) {
      tempErrors.phone = 'Please enter a valid 10-digit mobile number';
    }

    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) tempErrors.message = 'Please type a brief inquiry message';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Simulate submission success
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', phone: '', email: '', message: '' });
    setIsSubmitted(false);
    setErrors({});
  };

  return (
    <div id="contact-page-view" className="py-12 sm:py-16 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1.5 tracking-tight">
            Contact Ajay Medical Shop
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">
            Have a question about medicine availability, orthopedic support gear, or local deliveries? Reach out to our physical counter or send us a digital inquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Contact Details Left Column */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Store Location & Details</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                We are situated right next to the local bus hub, making medicine pickup extremely convenient for commuters from Alipur, Tekari, Gaya, and surrounding villages.
              </p>

              <div className="space-y-4">
                
                {/* Address Card */}
                <div className="flex items-start space-x-3.5 p-4 rounded-xl glass-card-light">
                  <div className="p-2.5 rounded-lg bg-[#0A8F6A]/10 text-[#0A8F6A] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-950 dark:text-white text-sm">Physical Address</h4>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">{BUSINESS_INFO.address}</p>
                    <a
                      href="https://maps.google.com/?q=Ajay+Medical+Shop+Alipur+Tekari+Bihar"
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="text-[#0A8F6A] text-xs font-bold hover:underline mt-2 inline-block"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="flex items-start space-x-3.5 p-4 rounded-xl glass-card-light">
                  <div className="p-2.5 rounded-lg bg-[#0A8F6A]/10 text-[#0A8F6A] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-950 dark:text-white text-sm">Store Helpline (Click to Call)</h4>
                    <p className="mt-1">
                      <a href={`tel:${BUSINESS_INFO.phone}`} className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-[#0A8F6A]">
                        {BUSINESS_INFO.phone}
                      </a>
                    </p>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-bold uppercase mt-1.5 inline-block">
                      Emergency Support Available
                    </span>
                  </div>
                </div>

                {/* Email Card */}
                <div className="flex items-start space-x-3.5 p-4 rounded-xl glass-card-light">
                  <div className="p-2.5 rounded-lg bg-[#0A8F6A]/10 text-[#0A8F6A] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-950 dark:text-white text-sm">Email Inbox</h4>
                    <p className="mt-1">
                      <a href={`mailto:${BUSINESS_INFO.email}`} className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:text-[#0A8F6A]">
                        {BUSINESS_INFO.email}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Working Hours Card */}
                <div className="flex items-start space-x-3.5 p-4 rounded-xl glass-card-light">
                  <div className="p-2.5 rounded-lg bg-[#0A8F6A]/10 text-[#0A8F6A] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-950 dark:text-white text-sm">Operational Timings</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Mon - Sat: {BUSINESS_INFO.workingHours.weekdays} <br />
                      Sunday: {BUSINESS_INFO.workingHours.sunday}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Contact Inquiry Form Right Column */}
          <div className="lg:col-span-7 glass-card-deep rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
            {isSubmitted ? (
              <div id="contact-success-panel" className="text-center space-y-4 py-8 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-[#0A8F6A] mx-auto shadow-md">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Inquiry Received Successfully!</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>! We have registered your inquiry details in our client sheet. Our representative Ajay Kumar will review your message and contact you shortly at <strong>{formData.phone}</strong>.
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-xl bg-[#0A8F6A]/10 text-[#0A8F6A] font-bold hover:bg-[#0A8F6A]/20 text-xs cursor-pointer border border-[#0A8F6A]/30"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form id="contact-inquiry-form" onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Send a Quick Message</h3>
                  <p className="text-slate-400 text-xs mt-0.5">Please fill correct credentials for quick callbacks</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Your Full Name *</label>
                    <input
                      id="contact-form-name"
                      type="text"
                      name="name"
                      placeholder="e.g. Rahul Kumar"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all ${
                        errors.name ? 'border-red-500 focus:ring-red-500' : 'border-white/20 dark:border-white/10'
                      }`}
                    />
                    {errors.name && <p className="text-red-500 text-[10px] font-bold">{errors.name}</p>}
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Mobile Number *</label>
                    <input
                      id="contact-form-phone"
                      type="tel"
                      name="phone"
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all ${
                        errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-white/20 dark:border-white/10'
                      }`}
                    />
                    {errors.phone && <p className="text-red-500 text-[10px] font-bold">{errors.phone}</p>}
                  </div>
                </div>

                {/* Email field (Optional) */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Email Address (Optional)</label>
                  <input
                    id="contact-form-email"
                    type="email"
                    name="email"
                    placeholder="e.g. rahul@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all ${
                      errors.email ? 'border-red-500 focus:ring-red-500' : 'border-white/20 dark:border-white/10'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-[10px] font-bold">{errors.email}</p>}
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Inquiry / Requirements Message *</label>
                  <textarea
                    id="contact-form-message"
                    name="message"
                    rows={4}
                    placeholder="Describe which medicines or health equipment you are inquiring about..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all ${
                      errors.message ? 'border-red-500 focus:ring-red-500' : 'border-white/20 dark:border-white/10'
                    }`}
                  />
                  {errors.message && <p className="text-red-500 text-[10px] font-bold">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  id="contact-form-submit-btn"
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#0A8F6A] hover:bg-[#0A8F6A]/95 text-white font-bold text-xs sm:text-sm shadow-md flex items-center justify-center space-x-2 cursor-pointer transform active:scale-98 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Offline Inquiry</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Embedded Google Map Section */}
        <div id="google-map-iframe-container" className="space-y-4 pt-4">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <h3 className="font-sans font-bold text-slate-900 dark:text-white text-lg tracking-tight">
              Interactive Store Street View Map
            </h3>
          </div>
          <div className="w-full h-96 rounded-2xl overflow-hidden shadow-md border border-white/20 dark:border-white/10 bg-slate-100">
            {/* Standard embedded map for Tekari Alipur region (Bihar, India) */}
            <iframe
              id="gmaps-location-embed"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3615.115865612301!2d84.832961!3d24.939213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398cb3d7907fdb7b%3A0xe54d39c09fc18f3a!2sAlipur%2C%20Tekari%2C%20Bihar%20824236!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer"
              title="Ajay Medical Shop Map Location"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
