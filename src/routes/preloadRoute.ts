import {
  AboutPage,
  ArticleDetailPage,
  BookConsultationPage,
  ContactPage,
  GetQuotePage,
  HowItWorksPage,
  IndustriesPage,
  NotFoundPage,
  OurWorkPage,
  PortalPage,
  PricingPage,
  ProjectDetailPage,
  ResourcesPage,
  ServerErrorPage,
  ServiceDetailPage,
  ServicesPage,
} from '../App';

export async function preloadCurrentRoute(pathname: string): Promise<void> {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname || '/';

  if (clean === '/') return;
  if (clean === '/services') {
    await ServicesPage.preload();
    return;
  }
  if (clean.startsWith('/services/')) {
    await ServiceDetailPage.preload();
    return;
  }
  if (clean === '/our-work') {
    await OurWorkPage.preload();
    return;
  }
  if (clean.startsWith('/our-work/')) {
    await ProjectDetailPage.preload();
    return;
  }
  if (clean === '/industries') {
    await IndustriesPage.preload();
    return;
  }
  if (clean === '/pricing') {
    await PricingPage.preload();
    return;
  }
  if (clean === '/how-it-works') {
    await HowItWorksPage.preload();
    return;
  }
  if (clean === '/about') {
    await AboutPage.preload();
    return;
  }
  if (clean === '/resources') {
    await ResourcesPage.preload();
    return;
  }
  if (clean.startsWith('/resources/')) {
    await ArticleDetailPage.preload();
    return;
  }
  if (clean === '/book-consultation') {
    await BookConsultationPage.preload();
    return;
  }
  if (clean === '/get-a-quote') {
    await GetQuotePage.preload();
    return;
  }
  if (clean === '/contact') {
    await ContactPage.preload();
    return;
  }
  if (clean === '/portal') {
    await PortalPage.preload();
    return;
  }
  if (clean === '/500') {
    await ServerErrorPage.preload();
    return;
  }
  await NotFoundPage.preload();
}
