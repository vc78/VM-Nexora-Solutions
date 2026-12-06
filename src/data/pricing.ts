import type { PricingPackage } from '../types';

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'package-01',
    code: 'PACKAGE 01',
    name: 'End-to-End Project Setup',
    price: '₹9,999/-',
    subtitle: 'Complete implementation, repository setup, deployment, and foundational guidance.',
    isPopular: false,
    features: [
      'Complete project setup',
      'End-to-end development',
      'GitHub repository support',
      'Deployment assistance',
      'Basic technical support',
    ],
    ctaLabel: 'Select Package 01',
    packageValue: 'Package 01 — End-to-End Project Setup (₹9,999/-)',
  },
  {
    id: 'package-02',
    code: 'PACKAGE 02',
    name: 'End-to-End + Documentation + PPT',
    price: '₹14,999/-',
    subtitle: 'Complete academic delivery including college-formatted documentation, PPT, and full support.',
    isPopular: true,
    features: [
      'Everything in Package 01',
      'Project documentation',
      'College-preferred documentation format',
      'Professional project PPT',
      'Technical explanation and support',
    ],
    ctaLabel: 'Select Package 02',
    packageValue: 'Package 02 — End-to-End + Documentation + PPT (₹14,999/-)',
  },
];

export const PRICING_ASSURANCES = [
  {
    title: 'No Extra Charges Within Agreed Scope',
    description:
      'Transparent package pricing with zero hidden add-ons for everything confirmed in your agreed project scope.',
  },
  {
    title: 'One-Week Handover Timeline',
    description:
      'Project handover within one week for clearly agreed project requirements, keeping your academic schedule on track.',
  },
  {
    title: 'Direct Contact Support',
    description:
      'Speak directly with our Hyderabad technical coordinators via phone or WhatsApp before and during development.',
  },
];
