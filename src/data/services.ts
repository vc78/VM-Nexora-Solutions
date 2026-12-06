import type { ServiceItem, ServiceLandingPageData } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'academic-project-development',
    slug: 'academic-projects',
    letter: 'A',
    title: 'Academic Project Development',
    tagline: 'End-to-end engineering, documentation & support for students',
    description:
      'Complete academic project implementation for B.Tech, M.Tech, and MCA students—covering code, GitHub repository setup, documentation, PPT preparation, and deployment walkthroughs.',
    iconName: 'graduation-cap',
    deliverables: [
      'B.Tech and M.Tech final-year projects',
      'MCA and academic projects',
      'AI/ML projects',
      'Full-stack projects',
      'Project documentation',
      'PPT preparation',
      'GitHub repository',
      'Deployment and technical support',
    ],
    technologies: ['React', 'Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'IoT / ML'],
    pricingDisplay: 'Academic Packages: ₹9,999/- & ₹14,999/-',
    isAcademicPricing: true,
    detailedOverview:
      'Exclusively structured for university and college students in Hyderabad and across India. We align on your abstract and college guidelines, deliver a clean modular codebase, set up your GitHub repository, prepare college-formatted or IEEE-style documentation and review slides, and walk you through every layer before viva.',
    idealFor: 'B.Tech, B.E., M.Tech, MCA, and BCA final-year academic teams',
    lastModified: '2026-12-06',
  },
  {
    id: 'web-ecommerce-development',
    slug: 'ecommerce-development',
    letter: 'B',
    title: 'Web & E-commerce Development',
    tagline: 'High-converting business websites & online commerce platforms',
    description:
      'Modern web platforms tailored for brands, retailers, and service businesses—from product showcases and fashion storefronts to full inventory and order management portals.',
    iconName: 'shopping-bag',
    deliverables: [
      'Business websites',
      'E-commerce websites',
      'Fashion and clothing stores',
      'Product catalog websites',
      'Admin dashboards',
      'Payment gateway integration',
      'Order management',
      'Inventory management',
      'Customer portals',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Spring Boot', 'Node.js', 'PostgreSQL'],
    pricingDisplay: 'Request a Custom Quote',
    detailedOverview:
      'Whether launching a fashion e-commerce brand or modernizing a commercial product showcase, we engineer responsive storefronts with fast navigation, structured product discovery, admin dashboards, order/inventory pipelines, and payment gateway integration tailored to your catalog.',
    idealFor: 'Retail brands, fashion stores, manufacturers, dealers, and local businesses',
    lastModified: '2026-12-06',
  },
  {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    letter: 'C',
    title: 'Mobile App Development',
    tagline: 'Reliable Android & cross-platform mobile applications',
    description:
      'Customer-facing and internal business mobile applications engineered with clean UI/UX, secure authentication, and real-time backend API synchronization.',
    iconName: 'smartphone',
    deliverables: [
      'Android applications',
      'Cross-platform mobile applications',
      'Business applications',
      'E-commerce applications',
      'Authentication and API integration',
      'Mobile UI/UX design',
    ],
    technologies: ['React Native', 'Flutter', 'TypeScript', 'REST APIs', 'Firebase', 'PostgreSQL'],
    pricingDisplay: 'Request a Custom Quote',
    detailedOverview:
      'We design and develop intuitive mobile experiences for Android and cross-platform ecosystems. From consumer shopping apps to field-service and business utility apps, our workflow covers wireframing, mobile UI/UX, secure auth flows, and backend API integration.',
    idealFor: 'Startups, e-commerce brands, healthcare clinics, and service businesses',
    lastModified: '2026-12-06',
  },
  {
    id: 'ai-automation-solutions',
    slug: 'ai-solutions',
    letter: 'D',
    title: 'AI & Automation Solutions',
    tagline: 'Intelligent chatbots, RAG systems & LLM-powered workflows',
    description:
      'Practical artificial intelligence integrations that automate customer support, retrieve answers from business documents, and power smart recommendations.',
    iconName: 'bot',
    deliverables: [
      'AI chatbots',
      'Customer support chatbots',
      'RAG-based applications',
      'LLM integrations',
      'AI-powered business applications',
      'Workflow automation',
      'AI document assistants',
      'Intelligent recommendation systems',
    ],
    technologies: ['Python', 'LangChain / RAG', 'LLM APIs', 'FastAPI', 'Vector DBs', 'React'],
    pricingDisplay: 'Request a Custom Quote',
    detailedOverview:
      'Move beyond generic wrappers with purpose-built AI systems grounded in your own knowledge base. We build retrieval-augmented generation (RAG) document assistants, embedded customer support chatbots, recommendation engines, and automated operational pipelines.',
    idealFor: 'Businesses, SaaS startups, customer support teams, and knowledge-heavy enterprises',
    lastModified: '2026-12-06',
  },
  {
    id: 'digital-marketing-branding',
    slug: 'digital-marketing',
    letter: 'E',
    title: 'Digital Marketing & Branding',
    tagline: 'Search visibility, local presence & cohesive brand positioning',
    description:
      'Data-informed digital growth services covering technical SEO, Google Business Profile optimization, social media presence, brand identity, and web performance.',
    iconName: 'trending-up',
    deliverables: [
      'Search engine optimization',
      'Social media marketing',
      'Google Business Profile management',
      'Content marketing',
      'Brand identity',
      'Digital campaign management',
      'Website performance optimization',
    ],
    technologies: ['Technical SEO', 'Core Web Vitals', 'Schema Markup', 'Analytics', 'Brand Systems'],
    pricingDisplay: 'Request a Custom Quote',
    detailedOverview:
      'A strong digital product deserves consistent visibility. We combine technical SEO hygiene, Core Web Vitals performance tuning, Google Business Profile management, structured content strategy, and cohesive brand identity systems to help businesses grow online.',
    idealFor: 'Growing local businesses, retail storefronts, clinics, and emerging D2C brands',
    lastModified: '2026-12-06',
  },
  {
    id: 'custom-software-it-solutions',
    slug: 'custom-software',
    letter: 'F',
    title: 'Custom Software & IT Solutions',
    tagline: 'Tailored internal tools, CRM/ERP systems & cloud engineering',
    description:
      'End-to-end custom software engineering for organizations needing bespoke CRM/ERP workflows, internal dashboards, REST APIs, cloud deployment, and ongoing maintenance.',
    iconName: 'code',
    deliverables: [
      'Full-stack development',
      'Custom business software',
      'CRM and ERP solutions',
      'Admin dashboards',
      'Database management',
      'API development',
      'UI/UX design',
      'Cloud deployment',
      'Website maintenance',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'Spring Boot', 'PostgreSQL', 'Vercel / Cloud'],
    pricingDisplay: 'Request a Custom Quote',
    detailedOverview:
      'Off-the-shelf spreadsheets and disconnected tools slow down growing teams. We architect bespoke CRM/ERP portals, role-based admin dashboards, scalable RESTful APIs, relational databases, and maintained cloud deployments tailored to your operational workflows.',
    idealFor: 'SMEs, construction & real estate teams, educational institutes, and startups',
    lastModified: '2026-12-06',
  },
];

export const SERVICE_LANDING_PAGES: ServiceLandingPageData[] = [
  {
    slug: 'web-development',
    seoTitle: 'Website Development in Hyderabad | VM Nexora Solutions',
    seoDescription:
      'Custom business website development in Hyderabad using React, TypeScript, and modern SEO-ready architectures for growing startups, dealers, and service enterprises.',
    eyebrow: 'Website Development • Hyderabad',
    h1: 'Website Development in Hyderabad',
    intro:
      'We design and engineer fast, search-ready business websites and product showcases in Hyderabad—tailored to turn local and regional visitors into direct customer enquiries.',
    serviceType: 'Website Development',
    localFocus:
      'Built for Hyderabad businesses, retail dealers, clinics, startups, and B2B technology firms needing reliable web presence and WhatsApp-ready enquiry flows.',
    highlights: [
      'Responsive mobile-first UI engineered for speed and accessibility',
      'Clean technical SEO structure, schema markup, and Google Business alignment',
      'Product catalog showcases and quotation enquiry integrations',
      'Production deployment, SSL, caching optimization, and ongoing maintenance',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Vercel'],
    pricingDisplay: 'Request a Custom Quote',
    parentServiceId: 'web-ecommerce-development',
    lastModified: '2026-12-06',
  },
  {
    slug: 'ecommerce-development',
    seoTitle: 'E-commerce Website Development | VM Nexora Solutions',
    seoDescription:
      'Custom e-commerce development in Hyderabad: fashion stores, product catalogs, payment gateways, order management, and admin dashboards built with React and Spring Boot.',
    eyebrow: 'E-commerce Development • Hyderabad',
    h1: 'E-commerce Website Development in Hyderabad',
    intro:
      'Launch high-converting fashion stores, specialty retail catalogs, and multi-category storefronts complete with admin dashboards, order tracking, and payment integration.',
    serviceType: 'E-commerce Development',
    localFocus:
      'From boutique fashion brands like AGVIA to regional commercial product catalogs, we build responsive storefronts engineered for mobile shoppers.',
    highlights: [
      'Category filtering, search-driven discovery, and responsive product cards',
      'Shopping cart, customer accounts, and payment gateway integration',
      'Order management, SKU inventory tracking, and role-based admin dashboards',
      'Fast asset delivery and structured SEO product architecture',
    ],
    technologies: ['React', 'TypeScript', 'Spring Boot', 'Node.js', 'PostgreSQL'],
    pricingDisplay: 'Request a Custom Quote',
    parentServiceId: 'web-ecommerce-development',
    lastModified: '2026-12-06',
  },
  {
    slug: 'ai-solutions',
    seoTitle: 'AI Chatbots & Intelligent Solutions | VM Nexora Solutions',
    seoDescription:
      'Custom AI chatbot development, RAG document assistants, LLM integrations, and intelligent workflow automation engineered by VM Nexora Solutions in Hyderabad.',
    eyebrow: 'AI & Automation Solutions',
    h1: 'AI Chatbot & RAG Application Development',
    intro:
      'Integrate practical artificial intelligence into your customer support, knowledge base, and operational workflows using grounded Retrieval-Augmented Generation (RAG) and LLM APIs.',
    serviceType: 'AI Chatbot & Automation Development',
    localFocus:
      'Helping startups, healthcare clinics, construction platforms, and SMEs in Hyderabad automate support and extract answers from internal documents.',
    highlights: [
      'Custom customer support chatbots embedded directly in your website or portal',
      'RAG-based document assistants grounded in PDFs, catalogs, and policies',
      'LLM integrations, workflow automation, and intelligent recommendation systems',
      'Secure backend API orchestration with clear error handling and timeouts',
    ],
    technologies: ['Python', 'FastAPI', 'RAG / Vector DBs', 'LLM APIs', 'React'],
    pricingDisplay: 'Request a Custom Quote',
    parentServiceId: 'ai-automation-solutions',
    lastModified: '2026-12-06',
  },
  {
    slug: 'mobile-app-development',
    seoTitle: 'Mobile App Development | VM Nexora Solutions',
    seoDescription:
      'Android and cross-platform mobile application development in Hyderabad with clean mobile UI/UX, secure authentication, and real-time backend API synchronization.',
    eyebrow: 'Mobile App Engineering',
    h1: 'Mobile App Development',
    intro:
      'Build dependable Android and cross-platform mobile applications for e-commerce, customer booking, field operations, and startup MVPs.',
    serviceType: 'Mobile Application Development',
    localFocus:
      'Serving Hyderabad startups and businesses seeking clean mobile interfaces backed by scalable REST APIs and PostgreSQL or Firebase storage.',
    highlights: [
      'Android and cross-platform React Native / Flutter applications',
      'Mobile UI/UX designed for effortless one-handed navigation',
      'Authentication flows, order/appointment tracking, and API integration',
      'Clean state management and offline-friendly caching patterns',
    ],
    technologies: ['React Native', 'Flutter', 'TypeScript', 'REST APIs', 'PostgreSQL'],
    pricingDisplay: 'Request a Custom Quote',
    parentServiceId: 'mobile-app-development',
    lastModified: '2026-12-06',
  },
  {
    slug: 'custom-software',
    seoTitle: 'Custom Software Development | VM Nexora Solutions',
    seoDescription:
      'Tailored CRM, ERP, admin dashboards, REST APIs, database engineering, and cloud-deployed custom software development in Hyderabad by VM Nexora Solutions.',
    eyebrow: 'Custom Software & IT Solutions',
    h1: 'Custom Software Development',
    intro:
      'Replace fragmented spreadsheets with purpose-built business software—covering CRM/ERP workflows, internal dashboards, relational databases, and maintained cloud APIs.',
    serviceType: 'Custom Software Development',
    localFocus:
      'Partnering with construction teams, educational institutions, clinics, and SMEs across Hyderabad and Telangana.',
    highlights: [
      'Full-stack web software tailored to your exact operational workflow',
      'CRM, ERP, billing, and multi-role admin dashboards',
      'Normalized PostgreSQL / SQL schemas and clean REST APIs',
      'Cloud deployment, monitoring, and ongoing technical maintenance',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'Spring Boot', 'PostgreSQL'],
    pricingDisplay: 'Request a Custom Quote',
    parentServiceId: 'custom-software-it-solutions',
    lastModified: '2026-12-06',
  },
  {
    slug: 'digital-marketing',
    seoTitle: 'Digital Marketing & SEO Services | VM Nexora Solutions',
    seoDescription:
      'Technical SEO, Google Business Profile management, social media marketing, brand identity, and website performance optimization in Hyderabad by VM Nexora Solutions.',
    eyebrow: 'Digital Marketing & SEO',
    h1: 'Digital Marketing & SEO Services',
    intro:
      'Strengthen your online discoverability across Hyderabad and beyond with technical SEO, Google Business Profile optimization, content strategy, and Core Web Vitals tuning.',
    serviceType: 'Digital Marketing & Search Engine Optimization',
    localFocus:
      'Built for local service providers, retail stores, clinics, and emerging brands aiming to capture organic search and Google Maps enquiries.',
    highlights: [
      'On-page & technical SEO, structured schema markup, and sitemap hygiene',
      'Google Business Profile setup & local NAP consistency optimization',
      'Social media marketing, brand identity, and content campaigns',
      'Website speed, Core Web Vitals, and mobile usability optimization',
    ],
    technologies: ['Technical SEO', 'Schema.org', 'Core Web Vitals', 'Google Business Profile'],
    pricingDisplay: 'Request a Custom Quote',
    parentServiceId: 'digital-marketing-branding',
    lastModified: '2026-12-06',
  },
  {
    slug: 'academic-projects',
    seoTitle: 'Final-Year Project Development | VM Nexora Solutions',
    seoDescription:
      'End-to-end B.Tech, M.Tech, and MCA final-year academic project development in Hyderabad with GitHub setup, college/IEEE documentation, PPT preparation, and technical support.',
    eyebrow: 'Academic Project Engineering • Hyderabad',
    h1: 'Academic Project Development in Hyderabad',
    intro:
      'Complete final-year project execution for B.Tech, M.Tech, MCA, and BCA students—combining working software, clean GitHub repositories, documentation, PPTs, and viva guidance.',
    serviceType: 'Academic Project Development',
    localFocus:
      'Supporting engineering and postgraduate students across Hyderabad and Telangana with fixed transparent packages (₹9,999/- and ₹14,999/-).',
    highlights: [
      'AI/ML, Full-Stack Web, Data Analytics, Mobile, and IoT project engineering',
      'GitHub repository creation, clean commits, and source-code handover',
      'College-preferred and IEEE-format project documentation & review PPTs',
      'Deployment assistance and live technical walkthrough before submission',
    ],
    technologies: ['React', 'Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Scikit-Learn'],
    pricingDisplay: 'Academic Packages: ₹9,999/- & ₹14,999/-',
    isAcademicPricing: true,
    parentServiceId: 'academic-project-development',
    lastModified: '2026-12-06',
  },
];
