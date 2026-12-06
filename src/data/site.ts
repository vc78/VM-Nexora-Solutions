import type { ContactPerson, NavItem } from '../types';

export const COMPANY_INFO = {
  name: 'VM Nexora Solutions',
  shortName: 'VM Nexora',
  locationShort: 'HYDERABAD',
  locationFull: 'Hyderabad, Telangana, India',
  tagline: 'Transforming Ideas Into Digital Solutions.',
  positioning:
    'A technology solutions company delivering digital products, software development, AI-powered solutions, e-commerce platforms, mobile applications and digital marketing services.',
  supportingStatement:
    'From innovative ideas to intelligent digital products, we build technology that helps students, startups and businesses grow.',
  heroHeadline: 'Building Digital Experiences. Engineering Intelligent Solutions.',
  heroDescription:
    'VM Nexora Solutions helps students, startups and businesses transform ideas into modern websites, e-commerce platforms, mobile applications and AI-powered digital solutions.',
  copyrightYear: new Date().getFullYear(),
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  {
    label: 'Services',
    path: '/services',
    dropdown: [
      {
        label: 'Academic Project Development',
        description: 'B.Tech, M.Tech, MCA projects, docs, PPT & GitHub',
        path: '/services#academic-project-development',
      },
      {
        label: 'Web & E-commerce Development',
        description: 'Business sites, online stores & admin dashboards',
        path: '/services#web-ecommerce-development',
      },
      {
        label: 'Mobile App Development',
        description: 'Android & cross-platform mobile applications',
        path: '/services#mobile-app-development',
      },
      {
        label: 'AI & Automation Solutions',
        description: 'Chatbots, RAG apps, LLMs & workflow automation',
        path: '/services#ai-automation-solutions',
      },
      {
        label: 'Digital Marketing & Branding',
        description: 'SEO, social media, Google Business & brand identity',
        path: '/services#digital-marketing-branding',
      },
      {
        label: 'Custom Software & IT Solutions',
        description: 'CRM, ERP, APIs, UI/UX & cloud deployment',
        path: '/services#custom-software-it-solutions',
      },
    ],
  },
  {
    label: 'Our Work',
    path: '/our-work',
    dropdown: [
      {
        label: 'All Portfolio & Case Studies',
        description: 'Explore real client platforms and academic blueprints',
        path: '/our-work',
      },
      {
        label: 'AGVIA — Fashion E-commerce',
        description: "Modern women's fashion storefront platform",
        path: '/our-work?project=agvia',
      },
      {
        label: 'Sri Venkateswara Home Solutions',
        description: 'Doors & windows showcase and enquiry portal',
        path: '/our-work?project=sri-venkateswara-home-solutions',
      },
      {
        label: 'NEXION — Tech Agency Platform',
        description: 'Modern digital innovation agency web experience',
        path: '/our-work?project=nexion',
      },
      {
        label: 'SIID SOLUTIONS — Construction Tech',
        description: 'AI-powered BIM, 3D visualization & estimation suite',
        path: '/our-work?project=siid-solutions',
      },
    ],
  },
  { label: 'Industries', path: '/industries' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Client Portal Preview', path: '/portal' },
];

export const FOOTER_NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/our-work' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Resources', path: '/resources' },
  { label: 'Industries', path: '/industries' },
  { label: 'Book Consultation', path: '/book-consultation' },
  { label: 'Get a Quote', path: '/get-a-quote' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Client Portal Preview', path: '/portal' },
];

export const CONTACTS: ContactPerson[] = [
  {
    id: 'venkat',
    name: 'Venkat',
    role: 'Solutions Architect & Tech Lead',
    phone: '9032306961',
    displayPhone: '+91 90323 06961',
    whatsappUrl: 'https://wa.me/919032306961',
  },
  {
    id: 'manoj',
    name: 'Manoj',
    role: 'Full-Stack & Product Engineering',
    phone: '6305520976',
    displayPhone: '+91 63055 20976',
    whatsappUrl: 'https://wa.me/916305520976',
  },
  {
    id: 'sai',
    name: 'Sai',
    role: 'Web, Cloud & GitHub Coordinator',
    phone: '9573353019',
    displayPhone: '+91 95733 53019',
    whatsappUrl: 'https://wa.me/919573353019',
  },
  {
    id: 'manoj-bandreddy',
    name: 'Manoj Bandreddy',
    role: 'Client Consultation & Academic Support',
    phone: '7075834783',
    displayPhone: '+91 70758 34783',
    whatsappUrl: 'https://wa.me/917075834783',
  },
];

export const TECH_HIGHLIGHTS = [
  {
    title: 'Web, E-commerce & Business Platforms',
    description:
      'Responsive storefronts, custom product catalogs, admin dashboards, order workflows, and conversion-focused business websites.',
    icon: 'globe' as const,
  },
  {
    title: 'AI Chatbots, RAG & Automation',
    description:
      'LLM integrations, retrieval-augmented document assistants, intelligent recommendations, and automated business workflows.',
    icon: 'cpu' as const,
  },
  {
    title: 'Mobile & Custom Software Engineering',
    description:
      'Cross-platform mobile apps, CRM/ERP tools, secure APIs, database architectures, and scalable cloud deployments.',
    icon: 'smartphone' as const,
  },
  {
    title: 'Academic Project Engineering',
    description:
      'Dedicated B.Tech, M.Tech, and MCA final-year execution with clean GitHub repositories, college/IEEE documentation, and PPTs.',
    icon: 'graduation-cap' as const,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Six Specialized Service Divisions Under One Roof',
    description:
      'From academic project mentorship to commercial e-commerce platforms, mobile applications, AI workflows, and SEO, you work with one cohesive engineering team.',
  },
  {
    title: 'Production-Minded Engineering Standards',
    description:
      'Clean TypeScript/React frontends, modular backend APIs, normalized databases, and structured deployment pipelines built for maintainability.',
  },
  {
    title: 'Transparent Scope & Pricing Model',
    description:
      'Fixed packages (₹9,999/- and ₹14,999/-) exclusively for academic project deliverables, and custom scoped quotes tailored to business software requirements.',
  },
  {
    title: 'Direct Hyderabad Engineering Consultation',
    description:
      'Collaborate directly with our technical leads via consultation calls or WhatsApp without layers of middlemen.',
  },
];
