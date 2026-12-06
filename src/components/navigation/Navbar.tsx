import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Calendar,
  ChevronDown,
  ChevronRight,
  Code2,
  FolderKanban,
  GraduationCap,
  Home,
  Info,
  Layers,
  Mail,
  Menu,
  Rocket,
  Search,
  Tag,
  X,
} from 'lucide-react';
import { RESOURCES_DROPDOWN, SERVICES_MEGA_MENU } from '../../data/navigation';
import {
  MOTION_EASE,
  dropdownPanelVariants,
  mobileDrawerVariants,
} from '../../lib/motion';
import { BrandLogo } from '../common/BrandLogo';
import { Button } from '../common/Button';
import { SearchModal } from './SearchModal';
import { cn } from '../../lib/utils';

const megaColumnIcons = {
  'graduation-cap': GraduationCap,
  code: Code2,
  bot: Bot,
};

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'services' | 'resources' | null>(
    null
  );
  const [mobileExpanded, setMobileExpanded] = useState<'services' | 'resources' | null>(
    null
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setSearchOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        setActiveDropdown(null);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isRouteActive = (key: string) => {
    const p = location.pathname;
    switch (key) {
      case 'home':
        return p === '/';
      case 'services':
        return p.startsWith('/services');
      case 'projects':
        return p.startsWith('/our-work') || p.startsWith('/projects');
      case 'pricing':
        return p.startsWith('/pricing');
      case 'about':
        return p.startsWith('/about');
      case 'resources':
        return p.startsWith('/resources');
      case 'contact':
        return p.startsWith('/contact');
      default:
        return false;
    }
  };

  const navLinkClass = (active: boolean) =>
    cn(
      'relative inline-flex items-center gap-1 rounded-lg px-2 py-2 text-[13px] xl:px-2.5 xl:text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer',
      active
        ? 'font-semibold text-[#0759D1]'
        : 'text-[#102A50] hover:bg-[#F1F7FF]/80 hover:text-[#0759D1]'
    );

  return (
    <>
      <motion.header
        ref={headerRef}
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: MOTION_EASE.easeOutExpo }}
        className={cn(
          'sticky top-0 z-50 w-full border-b transition-all duration-300',
          scrolled
            ? 'border-[#DCE8F7] bg-white/95 shadow-[0_8px_28px_-10px_rgba(9,43,89,0.14)] backdrop-blur-md'
            : 'border-[#DCE8F7]/40 bg-white/75 backdrop-blur-sm'
        )}
      >
        {/* Top Scroll Progress Line */}
        <motion.div
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-[#2684FF] via-[#0759D1] to-[#092B59]"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex h-16 sm:h-18 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-6 xl:px-8">
          {/* Official Brand Logo from /public/Logo.png */}
          <BrandLogo size="sm" className="lg:[&_img]:h-8 xl:[&_img]:h-10" />

          {/* Desktop Navigation: Home | Services | Projects | Pricing | About | Resources | Contact */}
          <nav
            className="hidden items-center gap-0.5 xl:gap-1 lg:flex"
            aria-label="Main navigation"
          >
            {/* Home */}
            <NavLink to="/" className={navLinkClass(isRouteActive('home'))}>
              <span className="relative z-10">Home</span>
              {isRouteActive('home') ? <ActiveNavDecor /> : null}
            </NavLink>

            {/* Services Mega-Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown((prev) => (prev === 'services' ? null : 'services'))
                }
                className={navLinkClass(
                  isRouteActive('services') || activeDropdown === 'services'
                )}
                aria-expanded={activeDropdown === 'services'}
                aria-haspopup="true"
              >
                <span className="relative z-10">Services</span>
                <ChevronDown
                  className={cn(
                    'relative z-10 h-3.5 w-3.5 transition-transform duration-200',
                    activeDropdown === 'services' ? 'rotate-180' : ''
                  )}
                />
                {isRouteActive('services') ? <ActiveNavDecor /> : null}
              </button>

              {/* Services Full-Width Mega Menu */}
              <AnimatePresence>
                {activeDropdown === 'services' ? (
                  <motion.div
                    variants={dropdownPanelVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="fixed inset-x-0 top-[70px] z-50 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
                  >
                    <div className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-[0_24px_60px_-14px_rgba(9,43,89,0.22)]">
                      <div className="grid grid-cols-12 gap-6">
                        {/* Left Overview Card */}
                        <div className="col-span-3 flex flex-col justify-between rounded-2xl border border-[#DCE8F7] bg-gradient-to-b from-[#F1F7FF] to-white p-5">
                          <div>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#0759D1] ring-1 ring-[#DCE8F7]">
                              <Layers className="h-3.5 w-3.5" />
                              <span>Our Services</span>
                            </span>
                            <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#092B59]">
                              End-to-End Digital{' '}
                              <span className="text-[#0759D1]">Solutions</span>
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-[#60738D]">
                              From academic projects to enterprise solutions, we build technology that creates impact.
                            </p>
                          </div>

                          <div className="mt-5 flex items-center justify-between rounded-xl border border-[#DCE8F7] bg-white px-3.5 py-3">
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0759D1] text-white">
                                <Code2 className="h-4 w-4" />
                              </span>
                              <div>
                                <p className="text-xs font-bold text-[#092B59]">6 Divisions</p>
                                <p className="text-[10px] text-[#60738D]">Explore all services</p>
                              </div>
                            </div>
                            <Link
                              to="/services"
                              onClick={() => setActiveDropdown(null)}
                              className="rounded-lg p-1.5 text-[#0759D1] hover:bg-[#F1F7FF]"
                              aria-label="View all services"
                            >
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </div>
                        </div>

                        {/* Middle 3 Service Columns */}
                        <div className="col-span-6 grid grid-cols-3 gap-5 py-1">
                          {SERVICES_MEGA_MENU.map((col) => {
                            const ColIcon = megaColumnIcons[col.iconName];
                            return (
                              <div key={col.id}>
                                <div className="flex items-center gap-2 border-b border-[#DCE8F7] pb-2.5">
                                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F1F7FF] text-[#0759D1]">
                                    <ColIcon className="h-4 w-4" />
                                  </span>
                                  <p className="text-xs font-bold text-[#092B59]">
                                    {col.heading}
                                  </p>
                                </div>
                                <ul className="mt-3 space-y-1">
                                  {col.links.map((item) => (
                                    <li key={item.label}>
                                      <Link
                                        to={item.path}
                                        onClick={() => setActiveDropdown(null)}
                                        className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-xs font-medium text-[#102A50] transition-colors hover:bg-[#F1F7FF] hover:text-[#0759D1]"
                                      >
                                        <span>{item.label}</span>
                                        <ChevronRight className="h-3.5 w-3.5 text-[#60738D] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0759D1]" />
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>

                        {/* Right Custom Solution CTA Card */}
                        <div className="col-span-3 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#092B59] via-[#0759D1] to-[#2684FF] p-5 text-white shadow-lg">
                          <div>
                            <div className="flex items-start justify-between">
                              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#DCE8F7]">
                                Tailored Scope
                              </span>
                              <Rocket className="h-6 w-6 text-[#9EC5F8]" />
                            </div>
                            <h3 className="mt-4 text-lg font-extrabold leading-snug text-white">
                              Need a Custom Solution?
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-[#DCE8F7]">
                              Get a tailored plan for your academic, business or enterprise needs.
                            </p>
                          </div>

                          <Link
                            to="/get-a-quote"
                            onClick={() => setActiveDropdown(null)}
                            className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#092B59] shadow-sm transition-transform hover:scale-[1.02]"
                          >
                            <span>Request a Quote</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#0759D1]" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Projects */}
            <NavLink to="/our-work" className={navLinkClass(isRouteActive('projects'))}>
              <span className="relative z-10">Projects</span>
              {isRouteActive('projects') ? <ActiveNavDecor /> : null}
            </NavLink>

            {/* Pricing */}
            <NavLink to="/pricing" className={navLinkClass(isRouteActive('pricing'))}>
              <span className="relative z-10">Pricing</span>
              {isRouteActive('pricing') ? <ActiveNavDecor /> : null}
            </NavLink>

            {/* About */}
            <NavLink to="/about" className={navLinkClass(isRouteActive('about'))}>
              <span className="relative z-10">About</span>
              {isRouteActive('about') ? <ActiveNavDecor /> : null}
            </NavLink>

            {/* Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('resources')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown((prev) => (prev === 'resources' ? null : 'resources'))
                }
                className={navLinkClass(
                  isRouteActive('resources') || activeDropdown === 'resources'
                )}
                aria-expanded={activeDropdown === 'resources'}
                aria-haspopup="true"
              >
                <span className="relative z-10">Resources</span>
                <ChevronDown
                  className={cn(
                    'relative z-10 h-3.5 w-3.5 transition-transform duration-200',
                    activeDropdown === 'resources' ? 'rotate-180' : ''
                  )}
                />
                {isRouteActive('resources') ? <ActiveNavDecor /> : null}
              </button>

              <AnimatePresence>
                {activeDropdown === 'resources' ? (
                  <motion.div
                    variants={dropdownPanelVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute top-full left-0 z-50 pt-2"
                  >
                    <div className="w-76 rounded-2xl border border-[#DCE8F7] bg-white p-2 shadow-[0_20px_48px_-12px_rgba(9,43,89,0.18)]">
                      {RESOURCES_DROPDOWN.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setActiveDropdown(null)}
                          className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F1F7FF]"
                        >
                          <p className="text-sm font-semibold text-[#092B59]">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#60738D]">
                            {item.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Contact */}
            <NavLink to="/contact" className={navLinkClass(isRouteActive('contact'))}>
              <span className="relative z-10">Contact</span>
              {isRouteActive('contact') ? <ActiveNavDecor /> : null}
            </NavLink>
          </nav>

          {/* Desktop Action Buttons: Search | Book Consultation | Get a Quote */}
          <div className="hidden items-center gap-1.5 xl:gap-2 lg:flex shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveDropdown(null);
                setSearchOpen(true);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE8F7] bg-[#F1F7FF]/70 text-[#092B59] transition-colors hover:border-[#2684FF] hover:bg-[#F1F7FF] hover:text-[#0759D1] cursor-pointer"
              aria-label="Search website (Ctrl+K)"
              title="Search (Ctrl+K)"
            >
              <Search className="h-4 w-4" />
            </motion.button>

            <Button
              to="/book-consultation"
              variant="outline"
              size="sm"
              className="rounded-full border-[#DCE8F7] px-2.5 xl:px-3.5 text-xs xl:text-sm"
              leftIcon={<Calendar className="hidden xl:inline-block h-3.5 w-3.5 text-[#0759D1]" />}
            >
              Book Consultation
            </Button>

            <Button
              to="/get-a-quote"
              size="sm"
              className="rounded-full px-3 xl:px-4 text-xs xl:text-sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              Get a Quote
            </Button>
          </div>

          {/* Mobile Controls: Search + Animated Hamburger */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCE8F7] bg-white text-[#092B59] transition-colors hover:bg-[#F1F7FF] cursor-pointer"
              aria-label="Search website"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCE8F7] bg-white text-[#092B59] transition-colors hover:bg-[#F1F7FF] cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.18 }}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Slide-Out Navigation Drawer with Overlay */}
      <AnimatePresence>
        {mobileOpen ? (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#092B59]/45 backdrop-blur-xs"
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-nav-drawer"
              variants={mobileDrawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 flex h-[100dvh] max-h-[100dvh] w-full max-w-sm flex-col bg-white shadow-2xl"
              aria-label="Mobile navigation"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-[#DCE8F7] px-4 py-3 sm:px-5 sm:py-4">
                <BrandLogo size="sm" onClick={() => setMobileOpen(false)} />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE8F7] bg-[#F1F7FF] text-[#092B59] cursor-pointer"
                  aria-label="Close mobile drawer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-4">
                <MobileLink to="/" icon={Home} label="Home" active={isRouteActive('home')} />

                {/* Expandable Services */}
                <div>
                  <div className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-[#F1F7FF]/70">
                    <Link
                      to="/services"
                      className={cn(
                        'flex flex-1 items-center gap-3 text-sm font-semibold',
                        isRouteActive('services') ? 'text-[#0759D1]' : 'text-[#092B59]'
                      )}
                    >
                      <Layers className="h-4 w-4 text-[#0759D1]" />
                      <span>Services</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded((prev) =>
                          prev === 'services' ? null : 'services'
                        )
                      }
                      className="rounded-lg p-1.5 text-[#60738D] hover:bg-white cursor-pointer"
                      aria-label="Expand Services menu"
                      aria-expanded={mobileExpanded === 'services'}
                    >
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform duration-200',
                          mobileExpanded === 'services' ? 'rotate-180' : ''
                        )}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {mobileExpanded === 'services' ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="ml-4 space-y-3 overflow-hidden border-l-2 border-[#DCE8F7] py-2 pl-3"
                      >
                        {SERVICES_MEGA_MENU.map((col) => (
                          <div key={col.id}>
                            <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-[#0759D1]">
                              {col.heading}
                            </p>
                            <div className="mt-1 space-y-0.5">
                              {col.links.map((link) => (
                                <Link
                                  key={link.label}
                                  to={link.path}
                                  className="block rounded-lg px-2 py-1.5 text-xs font-medium text-[#102A50] hover:bg-[#F1F7FF] hover:text-[#0759D1]"
                                >
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <MobileLink
                  to="/our-work"
                  icon={FolderKanban}
                  label="Projects"
                  active={isRouteActive('projects')}
                />
                <MobileLink
                  to="/pricing"
                  icon={Tag}
                  label="Pricing"
                  active={isRouteActive('pricing')}
                />
                <MobileLink
                  to="/about"
                  icon={Info}
                  label="About"
                  active={isRouteActive('about')}
                />

                {/* Expandable Resources */}
                <div>
                  <div className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-[#F1F7FF]/70">
                    <Link
                      to="/resources"
                      className={cn(
                        'flex flex-1 items-center gap-3 text-sm font-semibold',
                        isRouteActive('resources') ? 'text-[#0759D1]' : 'text-[#092B59]'
                      )}
                    >
                      <BookOpen className="h-4 w-4 text-[#0759D1]" />
                      <span>Resources</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded((prev) =>
                          prev === 'resources' ? null : 'resources'
                        )
                      }
                      className="rounded-lg p-1.5 text-[#60738D] hover:bg-white cursor-pointer"
                      aria-label="Expand Resources menu"
                      aria-expanded={mobileExpanded === 'resources'}
                    >
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 transition-transform duration-200',
                          mobileExpanded === 'resources' ? 'rotate-180' : ''
                        )}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {mobileExpanded === 'resources' ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="ml-4 space-y-1 overflow-hidden border-l-2 border-[#DCE8F7] py-1.5 pl-3"
                      >
                        {RESOURCES_DROPDOWN.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            className="block rounded-lg px-2 py-1.5 text-xs font-medium text-[#102A50] hover:bg-[#F1F7FF] hover:text-[#0759D1]"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <MobileLink
                  to="/contact"
                  icon={Mail}
                  label="Contact"
                  active={isRouteActive('contact')}
                />
              </nav>

              {/* Drawer Footer CTAs */}
              <div className="space-y-2.5 border-t border-[#DCE8F7] bg-[#F1F7FF]/55 p-4">
                <Button
                  to="/book-consultation"
                  variant="outline"
                  size="md"
                  className="w-full rounded-full bg-white"
                  leftIcon={<Calendar className="h-4 w-4 text-[#0759D1]" />}
                >
                  Book Consultation
                </Button>
                <Button
                  to="/get-a-quote"
                  size="md"
                  className="w-full rounded-full"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Get a Quote
                </Button>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Animated Search Panel */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function ActiveNavDecor() {
  return (
    <>
      <motion.span
        layoutId="navbar-active-bg"
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className="absolute inset-0 -z-0 rounded-lg bg-[#F1F7FF] ring-1 ring-[#DCE8F7]"
        aria-hidden="true"
      />
      <motion.span
        layoutId="navbar-active-underline"
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className="absolute right-2.5 bottom-1 left-2.5 z-10 h-0.5 rounded-full bg-[#0759D1]"
        aria-hidden="true"
      />
    </>
  );
}

function MobileLink({
  to,
  icon: Icon,
  label,
  active,
}: {
  to: string;
  icon: typeof Home;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={cn(
        'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
        active
          ? 'bg-[#F1F7FF] text-[#0759D1] ring-1 ring-[#DCE8F7]'
          : 'text-[#092B59] hover:bg-[#F1F7FF]/70 hover:text-[#0759D1]'
      )}
    >
      <Icon className="h-4 w-4 text-[#0759D1]" />
      <span>{label}</span>
    </Link>
  );
}
