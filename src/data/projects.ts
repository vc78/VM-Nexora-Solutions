import agviaImg from '../assets/portfolio/agvia.webp';
import svhsImg from '../assets/portfolio/svhs.webp';
import nexionImg from '../assets/portfolio/nexion.webp';
import siidSolutionsImg from '../assets/portfolio/siid-solutions.webp';

import conceptAiMlImg from '../assets/projects/concept-ai-ml.webp';
import conceptFullstackImg from '../assets/projects/concept-fullstack.webp';
import conceptIotImg from '../assets/projects/concept-iot.webp';
import conceptAnalyticsImg from '../assets/projects/concept-analytics.webp';
import drCarbonImg from '../assets/projects/drcarbon-healthcare.webp';
import dataMorphImg from '../assets/projects/datamorph-studio.webp';

import type { PortfolioCategory, ProjectItem } from '../types';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  'E-commerce',
  'Business Websites',
  'Technology Websites',
  'AI & Machine Learning',
  'Construction Technology',
  'Mobile Applications',
  'Academic Projects',
];

export const REAL_PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'agvia',
    projectNumber: 'PROJECT 01',
    slug: 'agvia',
    title: 'AGVIA',
    classification: 'real-client',
    classificationLabel: 'Deployed Portfolio Project',
    industryCategory: 'Fashion E-commerce',
    filterCategories: ['E-commerce'],
    summary:
      "A modern women's fashion e-commerce platform with a premium shopping experience, responsive user interface and product-focused design.",
    description:
      "AGVIA is a modern women's fashion e-commerce platform crafted for an editorial shopping experience across sarees, lehengas, kurtas, and western wear. Designed with responsive navigation, search-driven discovery, wishlists, and product-focused merchandising.",
    technologies: ['React', 'Spring Boot', 'PostgreSQL'],
    capabilities: [
      'Responsive fashion storefront UI',
      'Collection & category discovery',
      'Product-focused merchandising layout',
      'Backend API & database architecture',
    ],
    status: 'Frontend deployed. Backend services and integrations under development.',
    liveUrl: 'https://agvia-ecommerce.vercel.app/',
    deliverables: [
      'Custom e-commerce storefront interface',
      'Category navigation & product browsing UX',
      'Spring Boot & PostgreSQL backend architecture',
    ],
    architectureHighlights: [
      'React frontend deployed on Vercel with responsive collection browsing',
      'Spring Boot REST services and PostgreSQL data modeling in active integration',
    ],
    image: agviaImg,
    imageAlt: 'Live screenshot of AGVIA women fashion e-commerce website deployed on Vercel',
    imageWidth: 1200,
    imageHeight: 750,
    lastModified: '2026-12-06',
    targetAudience: 'Fashion & Lifestyle Retail Brands',
  },
  {
    id: 'sri-venkateswara-home-solutions',
    projectNumber: 'PROJECT 02',
    slug: 'sri-venkateswara-home-solutions',
    title: 'Sri Venkateswara Home Solutions',
    classification: 'real-client',
    classificationLabel: 'Deployed Portfolio Project',
    industryCategory: 'Business Website / Product Showcase',
    filterCategories: ['Business Websites'],
    summary:
      'A business website for premium doors and windows featuring product collections, detailed product information, customer enquiries and product recommendations.',
    description:
      'A dedicated commercial showcase built for Sri Venkateswara Home Solutions (Authorized Tata Pravesh Dealer) presenting steel security doors, residential doors, and windows with structured product specifications, quote requests, and WhatsApp-ready customer enquiries.',
    technologies: [],
    capabilities: [
      'Product collections & gallery',
      'Detailed product specifications',
      'Customer quote & enquiry flows',
      'Product recommendations',
    ],
    status: 'Live Deployed Website',
    liveUrl: 'https://srivenkateswarahomesolutions.vercel.app/',
    deliverables: [
      'Commercial brand showcase website',
      'Product collection & specification views',
      'Direct quote & WhatsApp enquiry integration',
    ],
    architectureHighlights: [
      'High-contrast product showcase tailored for local home & commercial buyers',
      'Clear navigation across Collections, Gallery, About, and Quote enquiries',
    ],
    image: svhsImg,
    imageAlt: 'Live screenshot of Sri Venkateswara Home Solutions doors and windows business website',
    imageWidth: 1200,
    imageHeight: 750,
    lastModified: '2026-12-06',
    targetAudience: 'Construction, Building Materials & Regional Retail Dealers',
  },
  {
    id: 'nexion',
    projectNumber: 'PROJECT 03',
    slug: 'nexion',
    title: 'NEXION',
    classification: 'real-client',
    classificationLabel: 'Deployed Portfolio Project',
    industryCategory: 'Technology Company Website',
    filterCategories: ['Technology Websites'],
    summary:
      'A modern technology agency website presenting AI/ML, full-stack development, cloud architecture, UI/UX, mobile applications and data engineering.',
    description:
      'NEXION is a modern digital innovation agency website built to communicate engineering capabilities spanning artificial intelligence, full-stack software delivery, cloud infrastructure, mobile apps, UI/UX design, and data engineering with interactive consultation touchpoints.',
    technologies: [],
    capabilities: [
      'AI/ML & Data Engineering presentation',
      'Full-stack & cloud architecture showcase',
      'Mobile & UI/UX service positioning',
      'Interactive consultation & assistant UI',
    ],
    status: 'Live Deployed Website',
    liveUrl: 'https://vcollab-tau.vercel.app/',
    deliverables: [
      'Interactive technology agency web experience',
      'Service capability & consultation workflows',
      'Modern motion & visual storytelling UI',
    ],
    architectureHighlights: [
      'Multi-section agency experience highlighting full-stack, cloud, and AI capabilities',
      'Interactive consultation prompt and embedded assistant interface',
    ],
    image: nexionImg,
    imageAlt: 'Live screenshot of NEXION technology agency website deployed on Vercel',
    imageWidth: 1200,
    imageHeight: 750,
    lastModified: '2026-12-06',
    targetAudience: 'Technology Agencies, Startups & B2B Software Teams',
  },
  {
    id: 'siid-solutions',
    projectNumber: 'PROJECT 04',
    slug: 'siid-solutions',
    title: 'SIID SOLUTIONS',
    classification: 'real-client',
    classificationLabel: 'Deployed Portfolio Project',
    industryCategory: 'AI-Powered Construction Technology',
    filterCategories: ['Construction Technology', 'AI & Machine Learning'],
    summary:
      'An intelligent construction and infrastructure platform featuring architectural planning, BIM, 3D visualization, material estimation, Vastu analysis, MEP systems and construction workflows.',
    description:
      'SIID Solutions is an AI-powered construction and architectural intelligence platform combining parametric BIM planning, 3D visualization engines, deterministic BOQ material estimation, Vastu spatial analysis, MEP systems coordination, and an 8-stage construction workflow.',
    technologies: [],
    capabilities: [
      'Architectural planning & parametric BIM',
      'Interactive 3D visualization engine',
      'Material & BOQ estimation',
      'Vastu analysis & MEP workflows',
    ],
    status: 'Live Deployed Website',
    liveUrl: 'https://venkatportal.vercel.app/',
    deliverables: [
      'AI-assisted construction intelligence platform',
      '3D engine & 8-stage workflow explorer',
      'Integrated BuildAssist AI expert interface',
    ],
    architectureHighlights: [
      'Unified workspace connecting design intelligence, 3D visualization, and cost estimation',
      'Domain-specific construction workflows for architects, contractors, and builders',
    ],
    image: siidSolutionsImg,
    imageAlt: 'Live screenshot of SIID Solutions AI-powered construction and BIM platform',
    imageWidth: 1200,
    imageHeight: 750,
    lastModified: '2026-12-06',
    targetAudience: 'Architects, Construction Firms, Contractors & PropTech Startups',
  },
];

export const ACADEMIC_CONCEPT_PROJECTS: ProjectItem[] = [
  {
    id: 'academic-healthcare-portal',
    slug: 'dr-carbon-healthcare-appointment-concept',
    title: 'Dr.Carbon — Healthcare & Appointment Platform',
    classification: 'academic-concept',
    classificationLabel: 'Academic & Product Blueprint',
    industryCategory: 'Healthcare Web Platform',
    filterCategories: ['Academic Projects', 'Business Websites'],
    summary:
      'Healthcare appointment booking and consultation management blueprint connecting patient scheduling, doctor availability, and clinical records.',
    description:
      'A customizable full-stack healthcare portal architecture designed for final-year academic builds or clinic digital transformation—supporting slot scheduling, role-based access, and patient visit summaries.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    capabilities: ['Patient Slot Booking', 'Doctor Availability', 'Role-Based Auth'],
    status: 'Academic & Customizable Blueprint',
    deliverables: [
      'Full-stack web application source code',
      'GitHub repository & deployment setup',
      'College / IEEE documentation & PPT',
    ],
    architectureHighlights: [
      'Conflict-safe appointment slot validation logic',
      'Responsive clinic and patient portal dashboards',
    ],
    image: drCarbonImg,
    imageAlt: 'Healthcare appointment and clinic scheduling dashboard blueprint',
    imageWidth: 1000,
    imageHeight: 558,
    lastModified: '2026-12-06',
    targetAudience: 'B.Tech / MCA Final-Year Students & Healthcare Clinics',
  },
  {
    id: 'datamorph-studio',
    slug: 'datamorph-studio-analytics-concept',
    title: 'DataMorph Studio — Data Analytics Workspace',
    classification: 'academic-concept',
    classificationLabel: 'Academic & Product Blueprint',
    industryCategory: 'Data Analytics & Visualization',
    filterCategories: ['Academic Projects', 'AI & Machine Learning'],
    summary:
      'Structured data analysis and visualization blueprint enabling dataset inspection, schema transformations, and interactive chart reporting.',
    description:
      'A data-science project architecture allowing users to upload structured datasets, inspect column distributions, apply transformations, and visualize metrics in an intuitive studio layout.',
    technologies: ['React', 'TypeScript', 'Python', 'Pandas'],
    capabilities: ['Schema Inspection', 'Interactive Charts', 'Data Pipelines'],
    status: 'Academic & Customizable Blueprint',
    deliverables: [
      'Interactive analytics dashboard',
      'Data processing Python pipeline',
      'Academic documentation & viva slides',
    ],
    architectureHighlights: [
      'Reusable visualization widgets paired with Python transformation endpoints',
      'Export-ready summary metrics for analytical reporting',
    ],
    image: dataMorphImg,
    imageAlt: 'DataMorph Studio structured data analysis and chart visualization blueprint',
    imageWidth: 1000,
    imageHeight: 558,
    lastModified: '2026-12-06',
    targetAudience: 'AI & Data Science Students & Analytics Teams',
  },
  {
    id: 'ai-rag-document-assistant',
    slug: 'ai-rag-document-assistant-concept',
    title: 'AI Knowledge & RAG Document Assistant',
    classification: 'academic-concept',
    classificationLabel: 'Academic & Product Blueprint',
    industryCategory: 'AI & Automation',
    filterCategories: ['AI & Machine Learning', 'Academic Projects'],
    summary:
      'Retrieval-augmented generation (RAG) assistant answering natural-language queries grounded in uploaded PDFs and policy documents.',
    description:
      'Demonstrates document chunking, vector embeddings, semantic retrieval, and LLM answer synthesis with source citations inside a clean chat interface.',
    technologies: ['Python', 'FastAPI', 'RAG / LLMs', 'React'],
    capabilities: ['Document Parsing', 'Vector Retrieval', 'Cited Q&A'],
    status: 'Academic & Customizable Blueprint',
    deliverables: [
      'RAG ingestion and retrieval pipeline',
      'Chat UI with citation display',
      'Documentation, PPT & GitHub setup',
    ],
    architectureHighlights: [
      'Modular embedding and vector search workflow',
      'Streaming chat interface with source attribution',
    ],
    image: conceptAiMlImg,
    imageAlt: 'AI RAG document assistant and neural retrieval blueprint illustration',
    imageWidth: 1000,
    imageHeight: 558,
    lastModified: '2026-12-06',
    targetAudience: 'AI/ML Final-Year Students & Knowledge Teams',
  },
  {
    id: 'ai-disease-prediction',
    slug: 'ai-based-disease-prediction-system',
    title: 'AI-Based Disease Prediction & NLP Suite',
    classification: 'academic-concept',
    classificationLabel: 'Academic & Product Blueprint',
    industryCategory: 'Artificial Intelligence & Machine Learning',
    filterCategories: ['AI & Machine Learning', 'Academic Projects'],
    summary:
      'Supervised ML & NLP academic project concepts covering clinical risk screening, fake news detection, and resume matching.',
    description:
      'Customizable final-year AI/ML blueprints built with reproducible training notebooks, model evaluation metrics, and an interactive React prediction portal.',
    technologies: ['Python', 'Scikit-Learn', 'FastAPI', 'React'],
    capabilities: ['Feature Pipelines', 'Model Comparison', 'Prediction API'],
    status: 'Academic & Customizable Blueprint',
    deliverables: [
      'Trained ML pipeline & evaluation notebook',
      'Interactive prediction web UI',
      'IEEE / College format documentation & PPT',
    ],
    architectureHighlights: [
      'Clean separation between model training artifacts and REST inference API',
      'Clear accuracy, precision, and confusion matrix visualizations',
    ],
    image: conceptAiMlImg,
    imageAlt: 'AI and Machine Learning predictive modeling academic blueprint',
    imageWidth: 1000,
    imageHeight: 558,
    lastModified: '2026-12-06',
    targetAudience: 'B.Tech AI&ML, CSE, Data Science & MCA Students',
  },
  {
    id: 'smart-campus-mobile-companion',
    slug: 'smart-campus-companion-mobile-app',
    title: 'Smart Campus & Business Mobile App Blueprint',
    classification: 'academic-concept',
    classificationLabel: 'Academic & Product Blueprint',
    industryCategory: 'Mobile Applications',
    filterCategories: ['Mobile Applications', 'Academic Projects'],
    summary:
      'Cross-platform Android/mobile application architecture featuring authentication, live timetable or order tracking, and REST API sync.',
    description:
      'A mobile-first blueprint adaptable for final-year mobile computing projects or startup companion apps—covering login flows, push-ready notifications, and backend API synchronization.',
    technologies: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL'],
    capabilities: ['Cross-Platform UI', 'Auth & API Sync', 'Role Dashboards'],
    status: 'Academic & Customizable Blueprint',
    deliverables: [
      'Cross-platform mobile application codebase',
      'REST backend & database schema',
      'GitHub handover & technical walkthrough',
    ],
    architectureHighlights: [
      'Token-based authentication and offline-friendly state caching',
      'Clean component navigation across Android and iOS viewports',
    ],
    image: conceptFullstackImg,
    imageAlt: 'Cross-platform mobile application and backend API architecture blueprint',
    imageWidth: 1000,
    imageHeight: 558,
    lastModified: '2026-12-06',
    targetAudience: 'Mobile App Startups & B.Tech / MCA Students',
  },
  {
    id: 'iot-smart-monitoring-suite',
    slug: 'iot-smart-agriculture-energy-monitoring',
    title: 'IoT Smart Agriculture & Energy Monitoring',
    classification: 'academic-concept',
    classificationLabel: 'Academic & Product Blueprint',
    industryCategory: 'Internet of Things & Analytics',
    filterCategories: ['Academic Projects'],
    summary:
      'Connected sensor telemetry blueprint tracking environmental moisture, power load, and automated threshold alerts in a live dashboard.',
    description:
      'Designed for ECE, EEE, and IoT engineering projects—combining ESP32/NodeMCU firmware patterns, MQTT ingestion, and real-time web charts.',
    technologies: ['ESP32', 'MQTT', 'React', 'Python / Node.js'],
    capabilities: ['Sensor Telemetry', 'Threshold Alerts', 'Historical Analytics'],
    status: 'Academic & Customizable Blueprint',
    deliverables: [
      'Telemetry ingestion & dashboard application',
      'System architecture & circuit block diagrams',
      'College documentation & viva presentation',
    ],
    architectureHighlights: [
      'Low-latency sensor stream ingestion and threshold alert triggers',
      'Historical time-series charting for project reviews',
    ],
    image: conceptIotImg,
    imageAlt: 'IoT smart monitoring sensor network and telemetry dashboard blueprint',
    imageWidth: 1000,
    imageHeight: 558,
    lastModified: '2026-12-06',
    targetAudience: 'B.Tech ECE, EEE, IoT & CSE Engineering Students',
  },
  {
    id: 'bi-sales-analytics-suite',
    slug: 'business-intelligence-sales-analytics-dashboard',
    title: 'Business Intelligence & Sales Analytics Suite',
    classification: 'academic-concept',
    classificationLabel: 'Academic & Product Blueprint',
    industryCategory: 'Data Analytics & BI',
    filterCategories: ['Academic Projects', 'Business Websites'],
    summary:
      'Executive BI dashboard concept transforming transactional CSV/SQL data into filterable KPI cards, regional breakdowns, and trend charts.',
    description:
      'Adaptable for final-year data analytics projects or SME reporting portals—providing clean ETL aggregation and interactive visual drill-downs.',
    technologies: ['React', 'TypeScript', 'Python', 'PostgreSQL'],
    capabilities: ['KPI Cards', 'Multi-Chart Drilldowns', 'CSV / SQL ETL'],
    status: 'Academic & Customizable Blueprint',
    deliverables: [
      'Interactive multi-chart analytics workspace',
      'Aggregation scripts & database views',
      'Documentation & PPT support',
    ],
    architectureHighlights: [
      'Parameterized queries for fast regional and period filtering',
      'Modular chart components with responsive table views',
    ],
    image: conceptAnalyticsImg,
    imageAlt: 'Business intelligence and sales analytics dashboard blueprint',
    imageWidth: 1000,
    imageHeight: 558,
    lastModified: '2026-12-06',
    targetAudience: 'Data Analytics Students & Growing Businesses',
  },
];

export const ALL_PORTFOLIO_PROJECTS: ProjectItem[] = [
  ...REAL_PORTFOLIO_PROJECTS,
  ...ACADEMIC_CONCEPT_PROJECTS,
];
