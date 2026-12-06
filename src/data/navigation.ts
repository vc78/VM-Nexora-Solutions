export interface MegaMenuColumn {
  id: string;
  heading: string;
  iconName: 'graduation-cap' | 'code' | 'bot';
  links: Array<{
    label: string;
    path: string;
    keywords?: string[];
  }>;
}

export const SERVICES_MEGA_MENU: MegaMenuColumn[] = [
  {
    id: 'academic-solutions',
    heading: 'Academic Solutions',
    iconName: 'graduation-cap',
    links: [
      {
        label: 'Academic Project Development',
        path: '/services/academic-projects',
      },
      {
        label: 'Final-Year Projects',
        path: '/our-work?category=Academic%20Projects',
      },
      {
        label: 'Mini & Major Projects',
        path: '/pricing',
      },
      {
        label: 'Project Documentation & PPT',
        path: '/services/academic-projects',
      },
      {
        label: 'Project Guidance & Support',
        path: '/book-consultation',
      },
    ],
  },
  {
    id: 'development-services',
    heading: 'Development Services',
    iconName: 'code',
    links: [
      {
        label: 'Web Development',
        path: '/services/web-development',
      },
      {
        label: 'E-commerce Development',
        path: '/services/ecommerce-development',
      },
      {
        label: 'Mobile App Development',
        path: '/services/mobile-app-development',
      },
      {
        label: 'Custom Software Development',
        path: '/services/custom-software',
      },
      {
        label: 'Maintenance & Support',
        path: '/services/custom-software',
      },
    ],
  },
  {
    id: 'ai-digital-services',
    heading: 'AI & Digital Services',
    iconName: 'bot',
    links: [
      {
        label: 'AI & Chatbot Solutions',
        path: '/services/ai-solutions',
      },
      {
        label: 'Data & ML Solutions',
        path: '/services/ai-solutions',
      },
      {
        label: 'Digital Marketing & Branding',
        path: '/services/digital-marketing',
      },
      {
        label: 'Cloud & DevOps Services',
        path: '/services/custom-software',
      },
      {
        label: 'IT Consulting & Support',
        path: '/book-consultation',
      },
    ],
  },
];

export interface ResourceDropdownLink {
  label: string;
  description: string;
  path: string;
}

export const RESOURCES_DROPDOWN: ResourceDropdownLink[] = [
  {
    label: 'Knowledge Hub',
    description: 'Central hub for articles, tutorials, and guides',
    path: '/resources',
  },
  {
    label: 'Articles',
    description: 'Engineering insights on AI, React, RAG, and cloud',
    path: '/resources?tab=articles',
  },
  {
    label: 'Student Project Ideas',
    description: 'Curated final-year project topics for B.Tech & MCA',
    path: '/resources?tab=student-projects',
  },
  {
    label: 'Tutorials',
    description: 'Step-by-step full-stack & deployment walkthroughs',
    path: '/resources?tab=tutorials',
  },
  {
    label: 'Technology Guides',
    description: 'Architecture guides for startups and developers',
    path: '/resources?tab=guides',
  },
];

export interface SearchableEntry {
  id: string;
  title: string;
  category: 'Page' | 'Service' | 'Project' | 'Resource' | 'Industry';
  description: string;
  path: string;
  keywords: string[];
}

export const SITE_SEARCH_INDEX: SearchableEntry[] = [
  {
    id: 'page-home',
    title: 'Home — VM Nexora Solutions',
    category: 'Page',
    description: 'Building Digital Experiences. Engineering Intelligent Solutions.',
    path: '/',
    keywords: ['home', 'main', 'vm nexora', 'hyderabad'],
  },
  {
    id: 'page-services',
    title: 'Services — Six Technology Divisions',
    category: 'Page',
    description: 'Academic, Web & E-commerce, Mobile, AI & Automation, Marketing & Custom Software.',
    path: '/services',
    keywords: ['services', 'divisions', 'solutions', 'development'],
  },
  {
    id: 'page-projects',
    title: 'Projects & Portfolio — Our Work',
    category: 'Page',
    description: 'Explore AGVIA, Sri Venkateswara Home Solutions, NEXION, SIID Solutions & academic blueprints.',
    path: '/our-work',
    keywords: ['projects', 'our work', 'portfolio', 'case studies'],
  },
  {
    id: 'page-pricing',
    title: 'Pricing — Academic Packages & Custom Quotes',
    category: 'Page',
    description: '₹9,999 & ₹14,999 academic packages plus custom quotes for business software.',
    path: '/pricing',
    keywords: ['pricing', 'packages', '9999', '14999', 'quote', 'cost'],
  },
  {
    id: 'page-industries',
    title: 'Industries We Serve',
    category: 'Page',
    description: 'Education, Retail & E-commerce, Fashion, Construction, Healthcare, Small Businesses & Startups.',
    path: '/industries',
    keywords: ['industries', 'sectors', 'healthcare', 'retail', 'construction'],
  },
  {
    id: 'page-resources',
    title: 'Resources & Knowledge Hub',
    category: 'Page',
    description: 'Articles, Student Project Ideas, Tutorials, and Technology Guides.',
    path: '/resources',
    keywords: ['resources', 'articles', 'tutorials', 'guides', 'knowledge hub', 'rag'],
  },
  {
    id: 'page-consultation',
    title: 'Book a Free Consultation',
    category: 'Page',
    description: 'Schedule an IST time slot with our Hyderabad technical leads.',
    path: '/book-consultation',
    keywords: ['book', 'consultation', 'appointment', 'meeting', 'schedule'],
  },
  {
    id: 'page-quote',
    title: 'Get a Quote — Interactive Quotation Builder',
    category: 'Page',
    description: 'Build a tailored project quotation for academic or commercial software.',
    path: '/get-a-quote',
    keywords: ['quote', 'quotation', 'estimate', 'builder', 'budget'],
  },
  {
    id: 'page-about',
    title: 'About VM Nexora Solutions',
    category: 'Page',
    description: 'Hyderabad-based IT solutions and academic engineering partner.',
    path: '/about',
    keywords: ['about', 'company', 'mission', 'hyderabad'],
  },
  {
    id: 'page-contact',
    title: 'Contact & WhatsApp Enquiry',
    category: 'Page',
    description: 'Connect with Venkat, Manoj, Sai, or Manoj Bandreddy in Hyderabad.',
    path: '/contact',
    keywords: ['contact', 'phone', 'whatsapp', 'venkat', 'manoj', 'sai'],
  },
];
