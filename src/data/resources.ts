export type ResourceTab =
  | 'all'
  | 'articles'
  | 'student-projects'
  | 'tutorials'
  | 'guides';

export interface ResourceArticle {
  id: string;
  slug: string;
  title: string;
  tab: Exclude<ResourceTab, 'all'>;
  categoryLabel: string;
  readTime: string;
  publishedDate: string;
  isoPublishedDate: string;
  isoModifiedDate: string;
  author: string;
  featured?: boolean;
  summary: string;
  keyTakeaways: string[];
  sections: Array<{
    heading: string;
    body: string;
  }>;
  tags: string[];
  relatedServicePath: string;
  relatedServiceLabel: string;
}

export const RESOURCE_TABS: Array<{ id: ResourceTab; label: string }> = [
  { id: 'all', label: 'Knowledge Hub' },
  { id: 'articles', label: 'Articles' },
  { id: 'student-projects', label: 'Student Project Ideas' },
  { id: 'tutorials', label: 'Tutorials' },
  { id: 'guides', label: 'Technology Guides' },
];

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    id: 'complete-guide-to-rag',
    slug: 'complete-guide-to-rag',
    title: 'A Complete Guide to RAG (Retrieval-Augmented Generation)',
    tab: 'articles',
    categoryLabel: 'AI / LLM',
    readTime: '12 min read',
    publishedDate: 'Dec 4, 2026',
    isoPublishedDate: '2026-12-04',
    isoModifiedDate: '2026-12-06',
    author: 'VM Nexora Solutions Engineering Team',
    featured: true,
    summary:
      'Learn how Retrieval-Augmented Generation works, its core vector pipeline, real-world business use cases, and how to architect reliable AI document assistants.',
    keyTakeaways: [
      'Chunking strategy and metadata filtering impact retrieval accuracy more than prompt wording alone.',
      'Ground every LLM answer in retrieved document snippets to reduce hallucinations.',
      'Pair FastAPI retrieval endpoints with streaming React chat interfaces for responsive UX.',
    ],
    sections: [
      {
        heading: 'Why RAG Matters for Real Applications',
        body: 'General-purpose language models lack private company policies, product catalogs, or domain specifications. RAG retrieves verified context chunks from a vector store at query time and supplies them directly to the LLM.',
      },
      {
        heading: 'Core Architecture Pipeline',
        body: 'A production RAG workflow consists of document ingestion, semantic chunking, embedding generation, vector indexing, hybrid retrieval (keyword + vector), and citation-aware answer synthesis.',
      },
    ],
    tags: ['RAG', 'LLMs', 'AI Chatbots', 'Python'],
    relatedServicePath: '/services/ai-solutions',
    relatedServiceLabel: 'Explore AI & Chatbot Solutions',
  },
  {
    id: 'react-spring-boot-fullstack',
    slug: 'react-spring-boot-fullstack',
    title: 'Build a Full-Stack E-Commerce Architecture with React & Spring Boot',
    tab: 'tutorials',
    categoryLabel: 'Full-Stack',
    readTime: '10 min read',
    publishedDate: 'Dec 3, 2026',
    isoPublishedDate: '2026-12-03',
    isoModifiedDate: '2026-12-06',
    author: 'VM Nexora Solutions Engineering Team',
    summary:
      'Practical blueprint for separating a responsive React + TypeScript storefront from Spring Boot REST services and PostgreSQL relational tables.',
    keyTakeaways: [
      'Model products, variants, orders, and inventory cleanly in PostgreSQL.',
      'Use DTO validation and typed API responses between React and Spring Boot.',
      'Deploy the frontend independently on Vercel while scaling backend APIs.',
    ],
    sections: [
      {
        heading: 'Frontend & Backend Separation',
        body: 'Keeping React focused on storefront speed, filtering, and cart state while Spring Boot manages transactional order integrity creates a resilient commercial architecture.',
      },
      {
        heading: 'Database Schema Essentials',
        body: 'Separate product metadata from SKU inventory counts and immutable order line items so price changes never corrupt historical receipts.',
      },
    ],
    tags: ['React', 'Spring Boot', 'PostgreSQL', 'E-commerce'],
    relatedServicePath: '/services/ecommerce-development',
    relatedServiceLabel: 'Explore E-commerce Development',
  },
  {
    id: 'top-final-year-project-ideas',
    slug: 'top-final-year-project-ideas',
    title: 'Top Final-Year Project Ideas for B.Tech, M.Tech & MCA Students',
    tab: 'student-projects',
    categoryLabel: 'Student Projects',
    readTime: '8 min read',
    publishedDate: 'Nov 25, 2026',
    isoPublishedDate: '2026-11-25',
    isoModifiedDate: '2026-12-06',
    author: 'VM Nexora Solutions Academic Mentors',
    summary:
      'A curated breakdown of practical final-year project concepts across AI/ML, Full-Stack Web, IoT telemetry, and Data Analytics suitable for college reviews.',
    keyTakeaways: [
      'Choose problems with clear datasets, measurable workflows, and clean UI demonstrations.',
      'Maintain an organized GitHub repository with setup steps and architecture diagrams.',
      'Prepare your IEEE or college-format documentation alongside implementation milestones.',
    ],
    sections: [
      {
        heading: 'AI & NLP Project Directions',
        body: 'Consider AI-based disease risk screening, RAG academic document assistants, resume-to-role skill matching, or fake news detection with explainable metrics.',
      },
      {
        heading: 'Full-Stack & IoT Project Directions',
        body: 'Strong full-stack topics include placement portals, online timed examination systems, smart agriculture telemetry dashboards, and energy consumption monitors.',
      },
    ],
    tags: ['B.Tech', 'M.Tech', 'MCA', 'Final-Year Projects'],
    relatedServicePath: '/services/academic-projects',
    relatedServiceLabel: 'Explore Academic Project Packages',
  },
  {
    id: 'business-website-seo-guide',
    slug: 'business-website-seo-guide',
    title: 'Technology Guide: Technical SEO & Performance for Business Websites',
    tab: 'guides',
    categoryLabel: 'Technology Guide',
    readTime: '9 min read',
    publishedDate: 'Nov 22, 2026',
    isoPublishedDate: '2026-11-22',
    isoModifiedDate: '2026-12-06',
    author: 'VM Nexora Solutions Digital Team',
    summary:
      'How semantic HTML, Core Web Vitals optimization, Open Graph tags, and Google Business Profile alignment help local Hyderabad businesses grow organically.',
    keyTakeaways: [
      'Optimize hero images, lazy-load below-the-fold media, and split heavy vendor bundles.',
      'Include clear sitemaps, robots.txt, and descriptive page titles per route.',
      'Connect local landing pages directly to Google Business Profile and WhatsApp enquiries.',
    ],
    sections: [
      {
        heading: 'Performance Drives Conversion',
        body: 'Fast first-contentful paint and zero layout shift keep prospective customers engaged on mobile connections.',
      },
      {
        heading: 'Local Search Readiness',
        body: 'Pairing clean structured metadata with accurate Hyderabad location cues strengthens local discovery for retail and B2B services.',
      },
    ],
    tags: ['SEO', 'Performance', 'Digital Marketing', 'Vite'],
    relatedServicePath: '/services/digital-marketing',
    relatedServiceLabel: 'Explore Digital Marketing & SEO',
  },
  {
    id: 'deploying-fullstack-cloud-guide',
    slug: 'deploying-fullstack-cloud-guide',
    title: 'Deploying Modern React & API Applications to Production',
    tab: 'tutorials',
    categoryLabel: 'Cloud & Deployment',
    readTime: '7 min read',
    publishedDate: 'Nov 18, 2026',
    isoPublishedDate: '2026-11-18',
    isoModifiedDate: '2026-12-06',
    author: 'VM Nexora Solutions Engineering Team',
    summary:
      'Step-by-step checklist for configuring static prerendering, SPA fallback routing, caching headers, and custom domains cleanly.',
    keyTakeaways: [
      'Prerender public marketing routes so crawlers receive full HTML and canonical metadata.',
      'Use immutable caching headers on hashed build assets.',
      'Verify TypeScript builds (`tsc -b`) before pushing to production.',
    ],
    sections: [
      {
        heading: 'Static Prerendering & Caching',
        body: 'Prerendering public routes to HTML files paired with immutable CDN headers on hashed JS/CSS chunks achieves fast Time to First Byte and reliable search indexing.',
      },
    ],
    tags: ['Vercel', 'Deployment', 'TypeScript', 'Cloud'],
    relatedServicePath: '/services/custom-software',
    relatedServiceLabel: 'Explore Custom Software & Cloud',
  },
  {
    id: 'choosing-mobile-app-stack',
    slug: 'choosing-mobile-app-stack',
    title: 'Choosing Between Native Android and Cross-Platform Mobile Development',
    tab: 'guides',
    categoryLabel: 'Mobile Engineering',
    readTime: '6 min read',
    publishedDate: 'Nov 12, 2026',
    isoPublishedDate: '2026-11-12',
    isoModifiedDate: '2026-12-06',
    author: 'VM Nexora Solutions Engineering Team',
    summary:
      'A clear comparison of React Native, Flutter, and native Android architectures for startups, e-commerce brands, and business tools.',
    keyTakeaways: [
      'Cross-platform frameworks accelerate launch velocity for shared iOS and Android roadmaps.',
      'Ensure consistent API authentication, offline caching, and clean mobile UI patterns.',
    ],
    sections: [
      {
        heading: 'When Cross-Platform Wins',
        body: 'Most commerce, booking, and internal business apps share 85%+ logic across platforms, making React Native or Flutter cost-effective and maintainable.',
      },
    ],
    tags: ['Mobile Apps', 'React Native', 'Android', 'UI/UX'],
    relatedServicePath: '/services/mobile-app-development',
    relatedServiceLabel: 'Explore Mobile App Development',
  },
];
