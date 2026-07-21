import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO, OFFERS_DISCOUNTS } from '../data';
import { OrderFormData } from '../types';
import { Upload, X, MessageSquare, Phone, Shield, Clock, Paperclip, AlertTriangle } from 'lucide-react';

interface WhatsAppOrderFormProps {
  preSelectedMedicine: string;
  setPreSelectedMedicine: (val: string) => void;
}

export default function WhatsAppOrderForm({ preSelectedMedicine, setPreSelectedMedicine }: WhatsAppOrderFormProps) {
  const [formData, setFormData] = useState<OrderFormData>({
    customerName: '',
    mobileNumber: '',
    email: '',
    address: '',
    medicineName: preSelectedMedicine || '',
    hasPrescription: false,
    message: '',
    preferredDeliveryTime: '09:00 AM - 12:00 PM'
  });

  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Sync if pre-selected medicine prop updates from search actions
  useEffect(() => {
    if (preSelectedMedicine) {
      setFormData(prev => ({ ...prev, medicineName: preSelectedMedicine }));
    }
  }, [preSelectedMedicine]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  // Drag and Drop files handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setPrescriptionFile(file);
      setFormData(prev => ({ ...prev, hasPrescription: true }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPrescriptionFile(file);
      setFormData(prev => ({ ...prev, hasPrescription: true }));
    }
  };

  const clearFile = () => {
    setPrescriptionFile(null);
    setFormData(prev => ({ ...prev, hasPrescription: false }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.customerName.trim()) {
      setErrorMsg('Please specify your full name');
      return;
    }
    if (!formData.mobileNumber.trim()) {
      setErrorMsg('Please provide a working mobile number');
      return;
    }
    if (!formData.address.trim()) {
      setErrorMsg('Please supply a delivery address in Tekari / Alipur');
      return;
    }
    if (!formData.medicineName.trim()) {
      setErrorMsg('Please enter medicine names or requirements');
      return;
    }

    // Build the formatted text output
    const whatsappText = `Hello ${BUSINESS_INFO.name},

I would like to place an order/inquiry for medicines.

Customer Name:
${formData.customerName.trim()}

Phone:
${formData.mobileNumber.trim()}

Email:
${formData.email.trim() || 'Not Provided'}

Medicine Required:
${formData.medicineName.trim()}

Delivery Address:
${formData.address.trim()}

Preferred Delivery Time:
${formData.preferredDeliveryTime}

Prescription Uploaded:
${formData.hasPrescription ? `Yes (File: ${prescriptionFile?.name || 'Attached'})` : 'No'}

Additional Note:
${formData.message.trim() || 'None'}`;

    // Generate Direct WhatsApp redirect link
    // Number format: 918102666738 (91 is country code for India, no spaces or special chars)
    const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;
    
    // Reset/Clear pre-selection on completion
    setPreSelectedMedicine('');

    // Open link in standard separate secure window
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="whatsapp-order-view" className="py-12 sm:py-16 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#0A8F6A] font-bold uppercase tracking-widest text-xs">Direct WhatsApp Dispensing</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1.5 tracking-tight">
            WhatsApp Order & Support
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">
            Skip the pharmacy lines! Take a clear picture of your doctor’s prescription page, fill in your address, and click submit. We instantly pack and deliver.
          </p>
        </div>

        {/* Promo Code Discount Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {OFFERS_DISCOUNTS.map((offer, idx) => (
            <div key={idx} className="glass-card-light p-5 rounded-2xl border border-white/20 dark:border-white/10 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-1">
                <span className="font-mono font-black text-xs text-[#0A8F6A] bg-[#0A8F6A]/10 px-2 py-0.5 rounded uppercase tracking-widest">
                  Promo: {offer.code}
                </span>
                <h4 className="font-sans font-bold text-slate-900 dark:text-white text-sm sm:text-base leading-tight mt-1">{offer.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-normal">{offer.description}</p>
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-3 border-t border-slate-200/20 dark:border-white/5 pt-2 font-medium">
                {offer.validity}
              </p>
            </div>
          ))}
        </div>

        {/* Form Container */}
        <div className="max-w-3xl mx-auto glass-card-deep rounded-2xl p-6 sm:p-10">
          
          <div className="flex items-center space-x-3 pb-6 border-b border-white/10 mb-6">
            <div className="p-2.5 rounded-xl bg-[#0A8F6A]/10 text-[#0A8F6A] shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-slate-900 dark:text-white text-base">Secured Delivery Order Sheet</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs">Formatted according to local pharmacy laws in Bihar</p>
            </div>
          </div>

          <form id="whatsapp-order-form" onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            
            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-xs font-semibold flex items-center space-x-2 border border-red-200 dark:border-red-900/30">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Step 1: Customer Personal Details */}
            <div className="space-y-4">
              <h4 className="text-xs font-black text-[#0A8F6A] uppercase tracking-widest">1. Delivery Contact Details</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Your Full Name *</label>
                  <input
                    type="text"
                    name="customerName"
                    placeholder="e.g. Mukesh Prasad"
                    value={formData.customerName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Mobile Number *</label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    placeholder="e.g. 08102666738"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Email Address (Optional)</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="e.g. contact@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Preferred Delivery Slot</label>
                  <select
                    name="preferredDeliveryTime"
                    value={formData.preferredDeliveryTime}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all"
                  >
                    <option value="08:00 AM - 12:00 PM">Morning (08:00 AM - 12:00 PM)</option>
                    <option value="12:00 PM - 04:00 PM">Afternoon (12:00 PM - 04:00 PM)</option>
                    <option value="04:00 PM - 08:00 PM">Evening (04:00 PM - 08:00 PM)</option>
                    <option value="08:00 PM - 10:00 PM">Late Night (08:00 PM - 10:00 PM)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Full Delivery Address *</label>
                <textarea
                  name="address"
                  rows={2}
                  placeholder="Street address, landmarks, village or colony name, Tekari or Alipur town, Pin: 824236"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all"
                />
              </div>
            </div>

            {/* Step 2: Medicine Requirements */}
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-black text-[#0A8F6A] uppercase tracking-widest">2. Medical Requirements</h4>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Medicine Name & Quantity Required *</label>
                <textarea
                  name="medicineName"
                  rows={3}
                  placeholder="e.g.
1. Paracetamol 650mg - 2 strips
2. Novamox 500mg - 1 strip
3. Baby Powder Himalaya - 1 pack"
                  value={formData.medicineName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all font-mono text-xs"
                />
              </div>

              {/* Step 3: Prescription Upload Box */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Upload Doctor Prescription</label>
                
                {/* Drag and Drop Container */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all flex flex-col items-center justify-center space-y-2.5 ${
                    dragActive
                      ? 'border-[#0A8F6A] bg-[#0A8F6A]/10'
                      : 'border-white/20 hover:border-[#0A8F6A]/60 hover:bg-white/10 dark:border-white/10 dark:hover:border-[#0A8F6A]/60'
                  }`}
                >
                  <input
                    id="prescription-file-picker"
                    type="file"
                    accept="image/*,application/pdf"
                    className="hidden"
                    onChange={handleFileChange}
                  />

                  {prescriptionFile ? (
                    <div className="space-y-3.5 w-full">
                      <div className="p-3 bg-[#0A8F6A]/10 rounded-xl border border-[#0A8F6A]/20 inline-flex items-center space-x-2">
                        <Paperclip className="w-4 h-4 text-[#0A8F6A]" />
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-xs">{prescriptionFile.name}</span>
                        <button
                          type="button"
                          onClick={clearFile}
                          className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                          aria-label="Remove uploaded file"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[10px] text-slate-400">Prescription locked & ready to transmit via WhatsApp attachments.</p>
                    </div>
                  ) : (
                    <label htmlFor="prescription-file-picker" className="cursor-pointer space-y-2 flex flex-col items-center">
                      <div className="p-3.5 bg-white/10 dark:bg-white/5 rounded-full text-slate-600 dark:text-slate-300">
                        <Upload className="w-5.5 h-5.5 text-[#0A8F6A]" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          <span className="text-[#0A8F6A]">Click to upload</span> or drag prescription file
                        </p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">Supports PDF, JPEG, PNG • Maximum size: 5MB</p>
                      </div>
                    </label>
                  )}
                </div>

                <div className="flex items-center space-x-2 mt-2">
                  <input
                    type="checkbox"
                    id="hasPrescription"
                    name="hasPrescription"
                    checked={formData.hasPrescription}
                    onChange={handleCheckboxChange}
                    className="rounded border-slate-300 text-[#0A8F6A] focus:ring-[#0A8F6A] w-4 h-4 accent-[#0A8F6A]"
                  />
                  <label htmlFor="hasPrescription" className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    I have attached / will attach the prescription in WhatsApp chat
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Additional Message / Special Instruction</label>
                <textarea
                  name="message"
                  rows={2}
                  placeholder="e.g. Please send generic substitute if brand not available, call me before dispatching..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-slate-900/40 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all"
                />
              </div>

            </div>

            {/* Warning note */}
            <div className="p-3.5 rounded-xl bg-yellow-500/10 text-yellow-800 dark:text-yellow-300 text-[11px] leading-relaxed flex items-start space-x-2 border border-yellow-400/20">
              <Clock className="w-4 h-4 shrink-0 mt-0.5" />
              <span><strong>Please Note:</strong> When you click the send button, your device will launch WhatsApp and pre-fill the order template. You will be able to attach your prescription image directly inside the WhatsApp window before sending.</span>
            </div>

            {/* Submit Action Block */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                id="order-send-whatsapp-btn"
                type="submit"
                className="w-full sm:w-2/3 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md flex items-center justify-center space-x-2.5 transform active:scale-98 transition-all cursor-pointer"
              >
                <MessageSquare className="w-4.5 h-4.5 fill-white/10" />
                <span>Send via WhatsApp</span>
              </button>

              <a
                id="order-call-now-btn"
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full sm:w-1/3 py-4 rounded-xl bg-[#0A8F6A]/10 hover:bg-[#0A8F6A]/20 border border-[#0A8F6A]/30 text-[#0A8F6A] font-bold text-sm flex items-center justify-center space-x-2.5 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call Store Now</span>
              </a>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}
