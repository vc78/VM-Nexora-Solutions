import type { TimelineStep } from '../types';

export const HOW_IT_WORKS_STEPS: TimelineStep[] = [
  {
    step: '01',
    title: 'Discovery & Requirement Alignment',
    summary:
      'We discuss your business goals or academic guidelines, target users, core features, technology preferences, and delivery timeline.',
    details: [
      'Clarify business objectives or academic project scope',
      'Recommend optimal architecture, tech stack, or AI capabilities',
      'Confirm scope, milestones, and custom quote or academic package',
    ],
    iconName: 'message-square',
  },
  {
    step: '02',
    title: 'UI/UX Design & Architecture',
    summary:
      'We structure user flows, responsive interface layouts, database schemas, and API contracts before writing production code.',
    details: [
      'Clean responsive wireframes and brand-aligned UI system',
      'Database design, system architecture & API contracts',
      'Early design review to ensure clarity before full build',
    ],
    iconName: 'book-open',
  },
  {
    step: '03',
    title: 'Full-Stack, Mobile or AI Engineering',
    summary:
      'Our engineers build modular frontend interfaces, backend APIs, e-commerce logic, mobile screens, or LLM/RAG workflows with iterative testing.',
    details: [
      'Clean, maintainable TypeScript, React, Python, Java, or mobile code',
      'Database, payment, authentication, or AI model integration',
      'End-to-end functional testing and responsive QA',
    ],
    iconName: 'laptop',
  },
  {
    step: '04',
    title: 'Cloud Deployment & Documentation',
    summary:
      'We deploy your application to production or staging environments, configure GitHub repositories, and deliver documentation or PPTs where included.',
    details: [
      'Live cloud deployment (Vercel / cloud hosting) & domain setup',
      'Clean GitHub repository and source-code handover',
      'Academic documentation & PPTs for student project packages',
    ],
    iconName: 'rocket',
  },
  {
    step: '05',
    title: 'Handover, Walkthrough & Ongoing Support',
    summary:
      'We walk your team or student batch through the running application, provide technical guidance, and remain available for ongoing maintenance or scaling.',
    details: [
      'Live system walkthrough and technical Q&A session',
      'Submission guidance for students or launch support for businesses',
      'Optional website maintenance, SEO, and feature iteration',
    ],
    iconName: 'check-circle',
  },
];
