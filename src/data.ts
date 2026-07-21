import { Medicine, Testimonial, FAQItem, GalleryItem, HealthTip } from './types';

export const BUSINESS_INFO = {
  name: 'Ajay Medical Shop',
  tagline: 'Your Trusted Medical Store for Genuine Medicines & Healthcare Needs',
  category: 'Pharmacy | Medical Store',
  address: 'Sh69, near by Bus Stand, Alipur, Tekari, Bihar 824236',
  phone: '08102666738',
  phoneFormatted: '+918102666738',
  whatsappNumber: '918102666738', // for direct WhatsApp links
  email: 'ajaymedicaltekari@gmail.com',
  workingHours: {
    weekdays: '08:00 AM - 10:00 PM',
    sunday: '08:00 AM - 08:00 PM',
    emergency: '24/7 Available on Call'
  },
  owner: 'Ajay Kumar',
  establishedYear: '2015',
  deliveryRadius: 'Home delivery within 10km in Tekari and Alipur towns'
};

export const CHOOSE_US_ITEMS = [
  {
    title: '100% Genuine Medicines',
    description: 'We source directly from licensed pharmaceutical companies & authorized distributors to ensure maximum safety.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Experienced Staff',
    description: 'Our qualified team helps you understand dosages, side effects, and correct usage of your prescribed medicines.',
    iconName: 'UserCheck'
  },
  {
    title: 'Affordable Prices',
    description: 'We offer fair pricing, special discounts on chronic medicines, and provide quality generic alternatives.',
    iconName: 'BadgeIndianRupee'
  },
  {
    title: 'Fast Service',
    description: 'Minimal waiting times in store. Send your prescription beforehand on WhatsApp and keep your packet ready for pickup.',
    iconName: 'Zap'
  },
  {
    title: 'Prescription Medicines',
    description: 'Full range of therapeutic medicines for chronic illness, acute symptoms, diabetes, cardiac, and respiratory care.',
    iconName: 'FileText'
  },
  {
    title: 'Healthcare Products',
    description: 'Supplying surgical bands, orthopedic belts, baby nutrition, personal hygiene products, and wellness accessories.',
    iconName: 'HeartPulse'
  },
  {
    title: 'Trusted Local Pharmacy',
    description: 'Operating in Alipur, near Tekari Bus Stand, we are the go-to neighborhood medical store for families.',
    iconName: 'MapPin'
  },
  {
    title: 'Easy WhatsApp Support',
    description: 'Order your health essentials directly by taking a photo of your prescription and sending it over WhatsApp.',
    iconName: 'MessageSquare'
  }
];

export const SERVICES = [
  {
    id: 'prescription',
    title: 'Prescription Medicines',
    shortDesc: 'Dispensing accurate dosage under guidance of qualified staff.',
    fullDesc: 'We stock an extensive range of life-saving prescription drugs for cardiology, neurology, diabetes, nephrology, oncology, and general medicines. All drug batches are scanned for expiry dates.',
    iconName: 'FileText',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'otc',
    title: 'OTC Medicines',
    shortDesc: 'Over-the-counter essentials for immediate relief.',
    fullDesc: 'Browse our fully stocked OTC counter containing quick relief solutions for cold, fever, cough, acidity, digestive troubles, pain management, and common household allergies.',
    iconName: 'Pill',
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'supplements',
    title: 'Health Supplements',
    shortDesc: 'Vitamins, proteins, and immunity boosters.',
    fullDesc: 'Vitamins (A, B-Complex, C, D3, E), Multi-vitamins, Whey proteins, energy powders, pediatric growth supplements, and premium herbal immunity formulas from certified brands.',
    iconName: 'Apple',
    imageUrl: 'https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'babycare',
    title: 'Baby Care Products',
    shortDesc: 'Gentle products for your little one.',
    fullDesc: 'Baby skin care powders, baby washes, diapers, infant formula, feeding bottles, pediatric rehydration salts, and gentle rash creams from Himalaya, Johnson’s, and Mamypoko.',
    iconName: 'Baby',
    imageUrl: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'personalcare',
    title: 'Personal Care Products',
    shortDesc: 'Daily skin, hair, and hygiene essentials.',
    fullDesc: 'Dermatologist-recommended skin creams, antiseptics, herbal shampoos, oral hygiene kits, sanitary care, and daily wellness items to keep your family healthy and fresh.',
    iconName: 'Sparkles',
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'medicaldevices',
    title: 'Medical Equipment',
    shortDesc: 'Monitors, testing kits, and home care devices.',
    fullDesc: 'Premium digital Blood Pressure monitors, Blood Glucose testing meters (Glucometers), Nebulizers for asthma care, Pulse Oximeters, digital thermometers, and steam inhalers.',
    iconName: 'Activity',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'surgical',
    title: 'Surgical Supplies',
    shortDesc: 'Bandages, surgical tapes, and dressing materials.',
    fullDesc: 'Sterilized bandages, cotton rolls, surgical gloves, adhesive bandages, antiseptic solutions, wound dressings, syringes, IV sets, and professional clinic diagnostic supplies.',
    iconName: 'HeartPulse',
    imageUrl: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'firstaid',
    title: 'First Aid Products',
    shortDesc: 'Emergency response kits for home and vehicles.',
    fullDesc: 'Pre-assembled, fully compliant first aid boxes for schools, homes, factories, and commercial vehicles containing burn ointments, band-aids, scissors, and antiseptics.',
    iconName: 'BriefcaseMedical',
    imageUrl: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'diabetic',
    title: 'Diabetic Care',
    shortDesc: 'Insulin, test strips, and sugar-free foods.',
    fullDesc: 'Specialized diabetic support: cool storage for insulin vials & pens, diabetic socks, sugar-free nutrition drinks, sweetener drops, and replacement lancets & test strips.',
    iconName: 'Droplet',
    imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'homecare',
    title: 'Healthcare Essentials',
    shortDesc: 'Orthopedic supports and mobility gear.',
    fullDesc: 'Providing high-durability knee caps, lumbar waist belts, cervical collars, ankle braces, walking sticks, walker aids, and adult diapers for senior care.',
    iconName: 'TrendingUp',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800'
  }
];

export const CATEGORIES = [
  { name: 'Tablets', count: 18, code: 'tablets' },
  { name: 'Capsules', count: 12, code: 'capsules' },
  { name: 'Syrups', count: 15, code: 'syrups' },
  { name: 'Injection', count: 8, code: 'injection' },
  { name: 'Medical Equipment', count: 14, code: 'equipment' },
  { name: 'Protein Supplements', count: 9, code: 'protein' },
  { name: 'Vitamins', count: 16, code: 'vitamins' },
  { name: 'Skin Care', count: 22, code: 'skincare' },
  { name: 'Baby Products', count: 19, code: 'baby' },
  { name: 'Personal Hygiene', count: 24, code: 'hygiene' },
  { name: 'Orthopedic Support', count: 11, code: 'ortho' },
  { name: 'Diabetic Care', count: 13, code: 'diabetic' }
];

export const MEDICINES_DATABASE: Medicine[] = [
  {
    id: '1',
    name: 'Paracetamol 650mg (Dolo)',
    category: 'Tablets',
    description: 'Effective analgesic and antipyretic medicine for relieving mild to moderate fever and body aches.',
    price: '₹30 per strip',
    dosageForm: 'Tablet',
    available: true,
    indications: 'Fever, Body pain, Headache'
  },
  {
    id: '2',
    name: 'Amoxicillin Capsules 500mg (Novamox)',
    category: 'Capsules',
    description: 'Broad-spectrum penicillin antibiotic used to treat bacterial infections of ears, throat, and respiratory tract.',
    price: '₹105 per strip',
    dosageForm: 'Capsule',
    available: true,
    indications: 'Bacterial Infections, Throat infection'
  },
  {
    id: '3',
    name: 'Metformin 500mg (Glycomet)',
    category: 'Tablets',
    description: 'First-line medication for the treatment of type 2 diabetes, helping control blood sugar levels.',
    price: '₹22 per strip',
    dosageForm: 'Tablet',
    available: true,
    indications: 'Type 2 Diabetes, Blood Sugar Control'
  },
  {
    id: '4',
    name: 'Pantoprazole 40mg (Pantocid)',
    category: 'Tablets',
    description: 'Proton pump inhibitor that reduces the amount of acid produced in the stomach, treating reflux and ulcers.',
    price: '₹75 per strip',
    dosageForm: 'Tablet',
    available: true,
    indications: 'Acidity, Heartburn, Gastric Ulcers'
  },
  {
    id: '5',
    name: 'Azithromycin 500mg (Azithral)',
    category: 'Tablets',
    description: 'High potency antibiotic used for treating respiratory tract, sinus, skin, and throat infections.',
    price: '₹120 per pack',
    dosageForm: 'Tablet',
    available: true,
    indications: 'Throat pain, Bronchitis, Pneumonia'
  },
  {
    id: '6',
    name: 'Multivitamin with Zinc (Zincovit)',
    category: 'Vitamins',
    description: 'Daily nutritional health supplement containing vitamins, essential minerals, and zinc to boost immunity.',
    price: '₹110 per strip',
    dosageForm: 'Tablet',
    available: true,
    indications: 'Immunity support, Weakness, Daily nutrition'
  },
  {
    id: '7',
    name: 'Dr. Johns Cough Relief Syrup',
    category: 'Syrups',
    description: 'Soothes dry cough, wet cough, sore throat irritation, and decongests airways without causing drowsiness.',
    price: '₹95 per bottle',
    dosageForm: 'Syrup',
    available: true,
    indications: 'Dry & Wet Cough, Sore Throat'
  },
  {
    id: '8',
    name: 'Digital Blood Pressure Monitor (Omron)',
    category: 'Medical Equipment',
    description: 'Highly accurate automatic digital blood pressure monitor with cuff for tracking systemic hypertension at home.',
    price: '₹1,999 each',
    dosageForm: 'Equipment',
    available: true,
    indications: 'Hypertension monitoring, Heart rate check'
  },
  {
    id: '9',
    name: 'Accu-Chek Active Glucometer',
    category: 'Diabetic Care',
    description: 'Easy-to-use blood sugar testing machine with digital display and memory function. Includes lancets and testing strips.',
    price: '₹1,250 per kit',
    dosageForm: 'Equipment',
    available: true,
    indications: 'Diabetic sugar testing, Blood Glucose levels'
  },
  {
    id: '10',
    name: 'Insulin Glargine Pen (Lantus)',
    category: 'Diabetic Care',
    description: 'Long-acting basal insulin analogue injection used to control high blood sugar in adult patients with diabetes.',
    price: '₹680 per pen',
    dosageForm: 'Injection',
    available: true,
    indications: 'Diabetes Mellitus, Daily insulin'
  },
  {
    id: '11',
    name: 'Baby Powder (Himalaya Herbals)',
    category: 'Baby Products',
    description: 'Mild, hypoallergenic baby powder with olive oil and almond extract to keep baby’s skin dry, soft, and rash-free.',
    price: '₹140 per pack',
    dosageForm: 'Other',
    available: true,
    indications: 'Infant skin care, Rash prevention'
  },
  {
    id: '12',
    name: 'Moisturizing Skin Cream (Cetaphil)',
    category: 'Skin Care',
    description: 'Dermatologist recommended non-greasy moisturizing cream for sensitive, dry skin, providing long lasting hydration.',
    price: '₹390 per tub',
    dosageForm: 'Ointment',
    available: true,
    indications: 'Dry Skin, Skin repair, Hydration'
  },
  {
    id: '13',
    name: 'Cetirizine 10mg (Alerid)',
    category: 'Tablets',
    description: 'Antihistamine tablet that provides quick relief from runny nose, watery eyes, sneezing, and skin allergy reactions.',
    price: '₹18 per strip',
    dosageForm: 'Tablet',
    available: true,
    indications: 'Allergies, Sneezing, Hives, Hay fever'
  },
  {
    id: '14',
    name: 'Knee Support Brace (Tynor)',
    category: 'Orthopedic Support',
    description: 'Offers optimal compression, warm therapeutic holding, and joint support for knee arthritis and sports rehabilitation.',
    price: '₹340 each',
    dosageForm: 'Equipment',
    available: true,
    indications: 'Knee Pain, Joint arthritis, Injury support'
  },
  {
    id: '15',
    name: 'Calcium + Vitamin D3 (Shelcal 500)',
    category: 'Vitamins',
    description: 'Essential calcium supplement to support bone mineral density, joint structure, and muscle strength.',
    price: '₹90 per strip',
    dosageForm: 'Tablet',
    available: true,
    indications: 'Bone weakness, Calcium deficiency, Joint pain'
  },
  {
    id: '16',
    name: 'Protein Supplement Drink (Protinex)',
    category: 'Protein Supplements',
    description: 'High-protein nutritional powder drink with multiple vitamins and iron to enhance energy, strength, and immunity.',
    price: '₹420 per jar',
    dosageForm: 'Other',
    available: true,
    indications: 'Protein deficiency, Physical fatigue, Muscle loss'
  },
  {
    id: '17',
    name: 'Oral Rehydration Salts (ORS W.H.O. Formula)',
    category: 'Syrups', // or daily items
    description: 'Electrolyte replacement mixture used to treat dehydration caused by excessive heat, diarrhea, or vomiting.',
    price: '₹20 per sachet',
    dosageForm: 'Other',
    available: true,
    indications: 'Dehydration, Diarrhea, Heat stroke'
  }
];

export const TRUST_FACTORS = [
  {
    title: 'Experienced Pharmacy',
    subtitle: 'Over 10 years of professional medical retail experience in Gaya/Tekari region.'
  },
  {
    title: 'Quality Medicines',
    subtitle: 'We only stock certified genuine medicines with reliable batch tags and clear expiration records.'
  },
  {
    title: 'Quick Service',
    subtitle: 'No long queues. Fast checkout, instant item search, and digital pre-ordering.'
  },
  {
    title: 'Friendly Staff',
    subtitle: 'Our dedicated support staff assists you in reading complex prescriptions with care.'
  },
  {
    title: 'Reasonable Pricing',
    subtitle: 'Maximum discount options on chronic prescriptions, wellness kits, and surgical gear.'
  },
  {
    title: 'Convenient Location',
    subtitle: 'Located right near the Alipur Tekari Bus Stand, making pickup easy for commuters.'
  }
];

export const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Visit Store or Order Online',
    description: 'Drop by our physical store near Tekari Bus Stand, or fill our easy WhatsApp form to specify your requirements.'
  },
  {
    step: '02',
    title: 'Share Prescription',
    description: 'Upload a picture of your doctor’s prescription. Our expert staff deciphers and prepares your medicine pack.'
  },
  {
    step: '03',
    title: 'Get Medicines Verified',
    description: 'We perform a triple-check on medicine names, brands, batch numbers, and expiry dates before handover.'
  },
  {
    step: '04',
    title: 'Easy Local Payment',
    description: 'Pay quickly using Google Pay, PhonePe, UPI, cash on pickup, or standard offline mobile wallets.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Kumar Mehta',
    role: 'Local Teacher, Alipur',
    rating: 5,
    comment: 'Ajay Medical Shop has been our family pharmacy for the last 6 years. Their medicines are always genuine, and the owner is extremely polite and helps explain the dosage for my elderly parents.',
    date: 'June 20, 2026',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't2',
    name: 'Anjali Kumari',
    role: 'Homemaker, Tekari',
    rating: 5,
    comment: 'I always buy baby diaper packs and milk formulas here. Prices are cheaper than other stores in Tekari, and ordering via WhatsApp beforehand saves so much of my time when going out.',
    date: 'July 2, 2026',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't3',
    name: 'Dr. Amit Verma',
    role: 'Consulting Physician, Gaya',
    rating: 5,
    comment: 'As a practicing doctor, I highly recommend Ajay Medical Shop to my patients in Alipur and Tekari. They strictly sell legitimate, uncompromised medicines from top-tier brands and maintain superb cold chain facilities for insulins.',
    date: 'May 12, 2026',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't4',
    name: 'Suresh Yadav',
    role: 'Retired Government Officer',
    rating: 5,
    comment: 'I take regular medicines for hypertension and diabetes. Ajay Medical Shop gives me consistent monthly discounts and always reminds me when my stock is running out. Truly trustworthy local store!',
    date: 'April 28, 2026',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't5',
    name: 'Pooja Singh',
    role: 'College Student, Alipur',
    rating: 4,
    comment: 'Super fast service! I went there to buy a pulse oximeter and multivitamin tablets. The staff instantly retrieved them from shelves, and they accept all UPI apps like PhonePe and Paytm. Clean and modern store.',
    date: 'June 15, 2026',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't6',
    name: 'Manoj Prasad',
    role: 'Business Owner, Tekari',
    rating: 5,
    comment: 'Even during critical emergency times late at night, I called their helpline and they quickly arranged the oxygen masks and surgical supplies. Excellent service and highly dedicated owners.',
    date: 'July 5, 2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    category: 'Ordering',
    question: 'How can I order medicines online from Ajay Medical Shop?',
    answer: 'You can easily order by clicking the "WhatsApp Order" button on our website. Just upload a photograph of your doctor’s prescription, fill in your delivery details, and click "Send via WhatsApp" to instantly submit it to us.'
  },
  {
    id: 'faq2',
    category: 'Medicines',
    question: 'Are all your medicines genuine and authenticated?',
    answer: 'Absolutely. 100% of our products are procured directly from certified manufacturer agents or state-licensed wholesale distributors. We never deal with unvouched secondary brokers.'
  },
  {
    id: 'faq3',
    category: 'Delivery',
    question: 'Do you provide home delivery in Alipur and Tekari?',
    answer: 'Yes, we provide fast local delivery within a 10km radius of our Alipur store (including nearby Tekari villages). Delivery is usually free for monthly chronic prescriptions or orders above ₹500.'
  },
  {
    id: 'faq4',
    category: 'Prescriptions',
    question: 'Is a prescription mandatory to buy medicines?',
    answer: 'For Scheduled H and therapeutic drugs (such as high-potency antibiotics, psychiatric, and cardiac drugs), a valid registered doctor prescription is legally mandatory. Over-The-Counter (OTC) drugs like basic painkillers or vitamins do not require prescriptions.'
  },
  {
    id: 'faq5',
    category: 'Payments',
    question: 'What payment methods do you accept?',
    answer: 'We support all major digital payments: Google Pay (GPay), PhonePe, Paytm, BHIM UPI, standard Credit/Debit cards, cash on pickup, and local bank transfers.'
  },
  {
    id: 'faq6',
    category: 'Return Policy',
    question: 'Can I return unused or excess medicines?',
    answer: 'Yes, we accept returns on unopened, fully intact medicine strips or bottles within 7 days of purchase, provided the printed batch number and expiration date are clearly visible. Injections, refrigerated medicines, and opened strips cannot be returned for safety reasons.'
  },
  {
    id: 'faq7',
    category: 'Refrigeration',
    question: 'How do you store sensitive medicines like Insulin?',
    answer: 'We maintain professional medical-grade refrigerators with continuous backup power. This guarantees that cold-chain drugs like insulins and vaccines are kept strictly between 2°C and 8°C.'
  },
  {
    id: 'faq8',
    category: 'Substitution',
    question: 'Do you offer generic substitutes?',
    answer: 'Yes, upon request and with your consent, our trained staff can provide bio-equivalent generic medicines from top Indian manufacturers (like Cipla, Mankind, or Lupin) which contain the identical chemical formulation at a fraction of the cost.'
  },
  {
    id: 'faq9',
    category: 'Store Hours',
    question: 'What are your working hours?',
    answer: 'We are open from 08:00 AM to 10:00 PM on Monday through Saturday, and from 08:00 AM to 08:00 PM on Sundays. For late-night emergency medicinal needs, you can call our phone helpline directly.'
  },
  {
    id: 'faq10',
    category: 'Discounts',
    question: 'Do you offer any special discounts?',
    answer: 'We offer up to 10% to 15% flat discount on regular monthly medicine orders for chronic illnesses (Diabetes, Hypertension, Thyroid). First-time orders via WhatsApp also qualify for special introductory savings!'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Modern Store Front',
    category: 'store',
    imageUrl: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800',
    description: 'Clean, professional healthcare setup of Ajay Medical Shop located conveniently on Sh69 Alipur, Tekari.'
  },
  {
    id: 'g2',
    title: 'Highly Stocked Medicine Shelves',
    category: 'medicines',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    description: 'Fully organized medicine aisles sorted alphabetically for rapid retrieval and expiry checking.'
  },
  {
    id: 'g3',
    title: 'Quality Wellness Products',
    category: 'products',
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=800',
    description: 'Extensive inventory of premium brand OTC medicines, dietary supplements, and daily healthcare goods.'
  },
  {
    id: 'g4',
    title: 'Precision Medical Monitors',
    category: 'equipment',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800',
    description: 'We stock calibrated digital Blood Pressure cuffs, Glucometers, and temperature sensors.'
  },
  {
    id: 'g5',
    title: 'Sterile Surgical Materials',
    category: 'equipment',
    imageUrl: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=800',
    description: 'Certified first aid rolls, gauze tapes, safety masks, and surgical protection gear for clinical safety.'
  },
  {
    id: 'g6',
    title: 'Healthy Family Support',
    category: 'customers',
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800',
    description: 'Helping parents and senior citizens secure their daily vitamins and medical support goods comfortably.'
  }
];

export const HEALTH_TIPS: HealthTip[] = [
  {
    id: 'ht1',
    title: 'Managing High Blood Pressure: Key Lifestyle Choices',
    excerpt: 'Hypertension is a quiet condition. Learn how low-sodium diets and daily routines help control your BP levels.',
    content: 'Managing hypertension requires a combination of timely medication and consistent habit monitoring. Reduce daily salt intake, perform 30 minutes of mild walking, stay hydrated, and measure your BP twice a week using a calibrated digital blood pressure cuff. Stocking correct medicines is essential; never skip doses.',
    category: 'Hypertension',
    readTime: '3 min read',
    date: 'July 10, 2026',
    author: 'Dr. R. K. Prasad',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ht2',
    title: 'The Critical Importance of Completing Antibiotic Courses',
    excerpt: 'Stopping antibiotics midway when you feel better can build chronic drug-resistance in your body. Read why.',
    content: 'Many patients stop taking antibiotics as soon as their fever subsides or throat pain vanishes. This is highly dangerous as stronger bacteria might survive, leading to aggressive superbug mutations and drug resistance. Always adhere to the 3-day or 5-day cycle exactly as prescribed by your doctor.',
    category: 'Antibiotics',
    readTime: '4 min read',
    date: 'June 28, 2026',
    author: 'Pharmacist Ajay Kumar',
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ht3',
    title: 'Essential Vaccines and Care Guidelines for Infants',
    excerpt: 'A clean checklist of essential nutritional items and skin safety protocols to protect newborn health.',
    content: 'Infants need extreme hygiene care. Use paraben-free baby wipes, hypoallergenic powders, and maintain immunization records. Keep an emergency baby hydration fluid and a digital thermometer handy in your cabinet to check pediatric temperatures instantly.',
    category: 'Baby Care',
    readTime: '5 min read',
    date: 'May 15, 2026',
    author: 'Priyanka Sen (Pediatric Nurse)',
    imageUrl: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=600'
  }
];

export const OFFERS_DISCOUNTS = [
  {
    code: 'AJAYNEW',
    title: 'WhatsApp Order Offer',
    description: 'Get Flat 10% Off on your first order placed via WhatsApp. Use the code AJAYNEW inside the comments!',
    validity: 'Valid for new customers in Tekari & Alipur'
  },
  {
    code: 'CHRONIC15',
    title: 'Monthly Prescription Savings',
    description: 'Enjoy 15% Flat Discount on lifetime chronic medicines (Diabetes, Heart Care, Blood Pressure) on standing monthly refills.',
    validity: 'Free Home Delivery included for order values above ₹1000'
  }
];
