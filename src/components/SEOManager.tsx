import { useEffect } from 'react';
import { TabType } from '../types';
import { BUSINESS_INFO, FAQS } from '../data';

interface SEOManagerProps {
  activeTab: TabType;
}

export default function SEOManager({ activeTab }: SEOManagerProps) {
  useEffect(() => {
    // 1. Dynamic Meta Titles and Descriptions
    let title = '';
    let description = '';
    let keywords = 'ajay medical shop, pharmacy in tekari, medical store alipur bihar, genuine medicines bihar, medicine home delivery tekari, pharmacy near bus stand alipur, order medicines whatsapp, buy tablets injections bihar';

    switch (activeTab) {
      case 'home':
        title = `${BUSINESS_INFO.name} | Trusted Pharmacy in Tekari & Alipur, Bihar`;
        description = `Welcome to Ajay Medical Shop, your premium healthcare partner near Tekari Bus Stand, Alipur, Bihar. We offer 100% genuine medicines, baby products, medical devices, and rapid WhatsApp ordering.`;
        break;
      case 'about':
        title = `About Us | ${BUSINESS_INFO.name} - Trusted Pharmacy Since ${BUSINESS_INFO.establishedYear}`;
        description = `Discover our story, mission, and values. Learn why families in Tekari, Alipur, and Gaya trust Ajay Kumar and the Ajay Medical Shop team for genuine healthcare needs.`;
        break;
      case 'services':
        title = `Our Services | Medicines, Supplements & Devices at ${BUSINESS_INFO.name}`;
        description = `Explore our services including prescription dispensing, OTC medicines, baby care products, diabetic equipment, surgical supplies, and fast local home delivery in Alipur.`;
        break;
      case 'gallery':
        title = `Gallery & Store Photos | ${BUSINESS_INFO.name} Tekari`;
        description = `Take a visual tour of Ajay Medical Shop in Tekari, Bihar. See our high-capacity medicine shelves, sterile medical devices, and fully equipped physical healthcare setup.`;
        break;
      case 'contact':
        title = `Contact & Location | Visit ${BUSINESS_INFO.name} near Tekari Bus Stand`;
        description = `Get directions to our pharmacy at Sh69, near Bus Stand, Alipur, Tekari. Find our contact number, email, emergency helpline, and store opening hours.`;
        break;
      case 'order':
        title = `Order Medicines via WhatsApp | ${BUSINESS_INFO.name} Quick Prescription Upload`;
        description = `Upload your prescription and send your medical orders directly via WhatsApp. Fast processing and convenient home delivery around Tekari and Alipur.`;
        break;
      default:
        title = BUSINESS_INFO.name;
        description = BUSINESS_INFO.tagline;
    }

    // Set Document Title
    document.title = title;

    // Set Meta Tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);

    // Open Graph Tags
    updateMetaTag('og:title', title, 'property');
    updateMetaTag('og:description', description, 'property');
    updateMetaTag('og:type', 'website', 'property');
    updateMetaTag('og:url', window.location.href, 'property');
    updateMetaTag('og:image', 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800', 'property');

    // Twitter Card Tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800');

    // Add or update Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin + (activeTab === 'home' ? '' : `#${activeTab}`);

    // 2. Generate and Inject JSON-LD Schema
    const schemas: any[] = [];

    // Pharmacy / Local Business Schema
    const pharmacySchema = {
      '@context': 'https://schema.org',
      '@type': 'Pharmacy',
      '@id': `${window.location.origin}/#pharmacy`,
      'name': BUSINESS_INFO.name,
      'image': 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800',
      'telephone': BUSINESS_INFO.phone,
      'url': window.location.origin,
      'priceRange': '$$',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Sh69, near by Bus Stand, Alipur, Tekari',
        'addressLocality': 'Tekari',
        'addressRegion': 'Bihar',
        'postalCode': '824236',
        'addressCountry': 'IN'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': 24.9392,
        'longitude': 84.8354
      },
      'openingHoursSpecification': [
        {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          'opens': '08:00',
          'closes': '22:00'
        },
        {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': 'Sunday',
          'opens': '08:00',
          'closes': '20:00'
        }
      ],
      'contactPoint': {
        '@type': 'ContactPoint',
        'telephone': BUSINESS_INFO.phone,
        'contactType': 'customer service',
        'availableLanguage': ['Hindi', 'English']
      }
    };
    schemas.push(pharmacySchema);

    // Breadcrumb Schema
    const breadcrumbList = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Home',
          'item': window.location.origin
        },
        ...(activeTab !== 'home' ? [{
          '@type': 'ListItem',
          'position': 2,
          'name': activeTab.charAt(0).toUpperCase() + activeTab.slice(1),
          'item': `${window.location.origin}/#${activeTab}`
        }] : [])
      ]
    };
    schemas.push(breadcrumbList);

    // FAQ Schema (Only on Home tab or if available)
    if (activeTab === 'home') {
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': FAQS.map(faq => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer
          }
        }))
      };
      schemas.push(faqSchema);
    }

    // Inject JSON-LD Script tag
    let scriptTag = document.getElementById('jsonld-schema') as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'jsonld-schema';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.text = JSON.stringify(schemas, null, 2);

    return () => {
      // Clean up if component unmounts
    };
  }, [activeTab]);

  return null;
}

// Helper to update or create meta tags easily
function updateMetaTag(name: string, content: string, type: 'name' | 'property' = 'name') {
  const selector = type === 'name' ? `meta[name="${name}"]` : `meta[property="${name}"]`;
  let element = document.querySelector(selector) as HTMLMetaElement;
  if (!element) {
    element = document.createElement('meta');
    if (type === 'name') {
      element.setAttribute('name', name);
    } else {
      element.setAttribute('property', name);
    }
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}
