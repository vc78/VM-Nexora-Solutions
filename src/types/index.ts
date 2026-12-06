export type PortfolioCategory =
  | 'All Projects'
  | 'E-commerce'
  | 'Business Websites'
  | 'Technology Websites'
  | 'AI & Machine Learning'
  | 'Construction Technology'
  | 'Mobile Applications'
  | 'Academic Projects';

export type ProjectClassification = 'real-client' | 'academic-concept';

export interface ProjectItem {
  id: string;
  projectNumber?: string;
  slug: string;
  title: string;
  classification: ProjectClassification;
  classificationLabel: string;
  industryCategory: string;
  filterCategories: Array<Exclude<PortfolioCategory, 'All Projects'>>;
  summary: string;
  description: string;
  technologies: string[];
  capabilities: string[];
  status: string;
  liveUrl?: string;
  deliverables: string[];
  architectureHighlights: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  lastModified: string;
  targetAudience: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  letter: string;
  title: string;
  tagline: string;
  description: string;
  iconName: 'graduation-cap' | 'shopping-bag' | 'smartphone' | 'bot' | 'trending-up' | 'code';
  deliverables: string[];
  technologies: string[];
  pricingDisplay: string;
  isAcademicPricing?: boolean;
  detailedOverview: string;
  idealFor: string;
  lastModified: string;
}

export interface ServiceLandingPageData {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  serviceType: string;
  localFocus: string;
  highlights: string[];
  technologies: string[];
  pricingDisplay: string;
  isAcademicPricing?: boolean;
  parentServiceId: string;
  lastModified: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  solutions: string[];
  recommendedService: string;
  iconName:
    | 'graduation-cap'
    | 'shopping-cart'
    | 'sparkles'
    | 'building'
    | 'heart-pulse'
    | 'store'
    | 'rocket';
}

export interface PricingPackage {
  id: string;
  code: string;
  name: string;
  price: string;
  subtitle: string;
  isPopular?: boolean;
  features: string[];
  ctaLabel: string;
  packageValue: string;
}

export interface TimelineStep {
  step: string;
  title: string;
  summary: string;
  details: string[];
  iconName: 'message-square' | 'laptop' | 'book-open' | 'rocket' | 'check-circle';
}

export interface ContactPerson {
  id: string;
  name: string;
  role: string;
  phone: string;
  displayPhone: string;
  whatsappUrl: string;
}

export interface NavDropdownItem {
  label: string;
  description: string;
  path: string;
}

export interface NavItem {
  label: string;
  path: string;
  dropdown?: NavDropdownItem[];
}
