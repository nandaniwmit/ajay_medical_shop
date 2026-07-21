export type TabType = 'home' | 'about' | 'services' | 'gallery' | 'contact' | 'order';

export interface Medicine {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  dosageForm: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Equipment' | 'Surgical' | 'Ointment' | 'Other';
  available: boolean;
  indications?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'store' | 'medicines' | 'equipment' | 'customers' | 'products';
  imageUrl: string;
  description: string;
}

export interface HealthTip {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  imageUrl: string;
}

export interface OrderFormData {
  customerName: string;
  mobileNumber: string;
  email: string;
  address: string;
  medicineName: string;
  hasPrescription: boolean;
  message: string;
  preferredDeliveryTime: string;
}
