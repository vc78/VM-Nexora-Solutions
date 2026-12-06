import type { IndustryItem } from '../types';

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'education-students',
    name: 'Education & Students',
    tagline: 'Academic project engineering, portals & learning systems',
    description:
      'Supporting engineering and postgraduate students with final-year projects, GitHub workflows, IEEE/college documentation, plus digital campus and assessment portals for institutions.',
    solutions: [
      'B.Tech, M.Tech & MCA final-year projects',
      'Online examination & placement portals',
      'Student performance analytics & dashboards',
      'Documentation, PPT & GitHub handover',
    ],
    recommendedService: 'Academic Project Development',
    iconName: 'graduation-cap',
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    tagline: 'Storefronts, inventory control & seamless checkout',
    description:
      'Modern product catalogs, shopping carts, payment gateway integrations, and back-office inventory and order management portals engineered for commercial growth.',
    solutions: [
      'Custom e-commerce storefronts & customer portals',
      'Order tracking & inventory management dashboards',
      'Payment gateway integration & catalog search',
      'SEO & website performance optimization',
    ],
    recommendedService: 'Web & E-commerce Development',
    iconName: 'shopping-cart',
  },
  {
    id: 'fashion-lifestyle',
    name: 'Fashion & Lifestyle',
    tagline: 'Editorial visual storefronts built for modern apparel brands',
    description:
      'Lookbook-driven women’s fashion and apparel shopping experiences that balance refined visual storytelling with responsive product browsing and cart workflows.',
    solutions: [
      'Curated collection & category storefronts (like AGVIA)',
      'Responsive mobile-first shopping interfaces',
      'Brand identity & social media marketing',
      'Product recommendation & search experiences',
    ],
    recommendedService: 'Web & E-commerce Development',
    iconName: 'sparkles',
  },
  {
    id: 'construction-real-estate',
    name: 'Construction & Real Estate',
    tagline: 'Intelligent planning, product showcases & estimation workflows',
    description:
      'Digital platforms spanning architectural planning, BIM and 3D visualization, material estimation, and product dealer showcases for doors, windows, and building materials.',
    solutions: [
      'AI-powered construction planning & BIM workflows (like SIID)',
      'Building materials & dealer showcase websites (like SVHS)',
      'Material estimation & quotation request workflows',
      'Google Business Profile & local lead generation',
    ],
    recommendedService: 'Custom Software & IT Solutions',
    iconName: 'building',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    tagline: 'Appointment scheduling, patient portals & clinical assistants',
    description:
      'Streamlined appointment booking interfaces, clinical schedule management, patient portals, and AI-assisted document or FAQ support systems.',
    solutions: [
      'Online doctor appointment & slot booking platforms',
      'Patient record & consultation management portals',
      'AI patient support chatbots & triage assistants',
      'Mobile companion apps & appointment reminders',
    ],
    recommendedService: 'Custom Software & IT Solutions',
    iconName: 'heart-pulse',
  },
  {
    id: 'small-businesses',
    name: 'Small Businesses',
    tagline: 'Credible web presence, local SEO & custom business tools',
    description:
      'Helping Hyderabad and regional businesses establish high-trust websites, manage Google Business Profiles, capture customer enquiries, and digitize daily operations.',
    solutions: [
      'Responsive business & product showcase websites',
      'Google Business Profile & local SEO management',
      'WhatsApp & lead-capture enquiry integrations',
      'Custom billing, CRM & maintenance support',
    ],
    recommendedService: 'Digital Marketing & Branding',
    iconName: 'store',
  },
  {
    id: 'startups-technology',
    name: 'Startups & Technology Companies',
    tagline: 'MVP engineering, AI/RAG products & scalable architecture',
    description:
      'Partnering with early-stage founders and tech teams to ship production MVPs, agency web experiences, LLM/RAG integrations, mobile apps, and cloud-deployed APIs.',
    solutions: [
      'Rapid full-stack web & mobile MVP engineering',
      'RAG document assistants & LLM workflow automation',
      'Agency & SaaS marketing websites (like NEXION)',
      'Scalable REST APIs & cloud deployment pipelines',
    ],
    recommendedService: 'AI & Automation Solutions',
    iconName: 'rocket',
  },
];
