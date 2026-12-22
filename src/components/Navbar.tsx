'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Calculator,
  DollarSign,
  Sparkles,
  Newspaper,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { navigation } from '@/lib/data';

interface MegaMenuSubItem {
  title: string;
  path: string;
  desc: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface MegaMenuTab {
  id: string;
  title: string;
  path: string;
  summary: string;
  subRoutes: MegaMenuSubItem[];
  footerLink?: { label: string; path: string };
}

const TOOLS_TAB: MegaMenuTab = {
  id: 'tools-insights',
  title: 'Tools & Insights',
  path: '/tax-calculator',
  summary: 'Free Australian tax calculators, transparent pricing, and Townsville tax updates.',
  subRoutes: [
    {
      title: 'Tax Calculator',
      path: '/tax-calculator',
      icon: Calculator,
      desc: 'Estimate your Australian tax refund or payable for FY 2025–26 & 2026–27.',
    },
    {
      title: 'Pricing Estimator',
      path: '/pricing',
      icon: DollarSign,
      desc: 'Transparent, upfront fee estimates for individuals and businesses.',
    },
    {
      title: 'Tax AI Guide',
      path: '/tax-ai-guide',
      icon: Sparkles,
      desc: 'Smart answers to common Australian tax and BAS questions.',
    },
    {
      title: 'News & Insights',
      path: '/news',
      icon: Newspaper,
      desc: 'Federal Budget updates, CGT changes, and ATO compliance alerts.',
    },
  ],
  footerLink: { label: 'View All Services', path: '/services' },
};

const MEGA_TABS: MegaMenuTab[] = [
  ...navigation.map((cat) => ({
    id: cat.path.replace('/', ''),
    title: cat.title,
    path: cat.path,
    summary:
      cat.title === 'Business Tax'
        ? 'CPA-led corporate returns, ABN setup, quarterly BAS, and STP 2.0 payroll.'
        : cat.title === 'Individual Tax'
          ? 'Maximise your personal refund with Townsville tax specialists.'
          : 'Proactive tax planning, Xero bookkeeping, and growth advisory.',
    subRoutes: cat.subRoutes.map((sub) => ({
      title: sub.title,
      path: sub.path,
      desc: sub.desc,
      icon: sub.icon,
    })),
    footerLink: { label: `Explore all ${cat.title}`, path: cat.path },
  })),
  TOOLS_TAB,
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);
  const pathname = usePathname();

  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeTab = MEGA_TABS.find((t) => t.id === activeTabId) ?? null;
  const isDrawerOpen = activeTab !== null;

  const clearTimers = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const handleTabEnter = useCallback(
    (tabId: string) => {
      clearTimers();
      // Instant cross-fade when switching between tabs; gentle hover-intent delay when opening fresh
      if (activeTabId) {
        setActiveTabId(tabId);
      } else {
        openTimerRef.current = setTimeout(() => {
          setActiveTabId(tabId);
        }, 120);
      }
    },
    [activeTabId, clearTimers]
  );

  const handleZoneLeave = useCallback(() => {
    clearTimers();
    closeTimerRef.current = setTimeout(() => {
      setActiveTabId(null);
    }, 160);
  }, [clearTimers]);

  const handleZoneEnter = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeDrawer = useCallback(() => {
    clearTimers();
    setActiveTabId(null);
  }, [clearTimers]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDrawer();
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeDrawer]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    closeDrawer();
  }, [pathname, closeDrawer]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const toggleMobileSection = (title: string) => {
    setOpenMobileSection((prev) => (prev === title ? null : title));
  };

  return (
    <>
      <div onMouseLeave={handleZoneLeave} onMouseEnter={handleZoneEnter}>
        {/* TOP NAVIGATION BAR */}
        <header
          className={`fixed top-0 left-0 right-0 z-[70] transition-all duration-300 ${
            isDrawerOpen
              ? 'bg-vforce-primary border-b border-vforce-border py-2 md:py-4 shadow-none'
              : scrolled
                ? 'bg-vforce-primary/95 backdrop-blur-xl border-b border-vforce-border py-2 md:py-4 shadow-sm'
                : 'bg-vforce-primary/90 backdrop-blur-sm py-2 md:py-6'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center relative">
            {/* LOGO */}
            <div className="flex items-center group relative z-[80]">
              <Link
                href="/"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  closeDrawer();
                }}
              >
                <Image
                  src="/vforce-logo.png"
                  alt="VForce Tax Logo"
                  width={160}
                  height={160}
                  priority
                  sizes="160px"
                  className="h-16 md:h-24 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </Link>
            </div>

            {/* DESKTOP NAVIGATION */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center space-x-6 xl:space-x-8"
            >
              {MEGA_TABS.map((tab) => {
                const isActive = activeTabId === tab.id;
                const isCurrentRoute = pathname === tab.path || pathname.startsWith(`${tab.path}/`);
                return (
                  <div
                    key={tab.id}
                    className="relative"
                    onMouseEnter={() => handleTabEnter(tab.id)}
                  >
                    <Link
                      href={tab.path}
                      onFocus={() => setActiveTabId(tab.id)}
                      aria-expanded={isActive}
                      aria-controls={`mega-panel-${tab.id}`}
                      className={`flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.18em] py-3 font-heading border-b-2 transition-all duration-200 ${
                        isActive || isCurrentRoute
                          ? 'text-vforce-emerald border-vforce-emerald'
                          : 'text-vforce-charcoal border-transparent hover:text-vforce-navy hover:border-vforce-emerald/40'
                      }`}
                    >
                      <span>{tab.title}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isActive ? 'rotate-180 text-vforce-emerald' : ''
                        }`}
                      />
                    </Link>
                  </div>
                );
              })}

              <Link
                href="/about"
                onMouseEnter={closeDrawer}
                className={`text-[11px] font-black uppercase tracking-[0.18em] py-3 font-heading border-b-2 transition-all duration-200 ${
                  pathname === '/about'
                    ? 'text-vforce-emerald border-vforce-emerald'
                    : 'text-vforce-charcoal border-transparent hover:text-vforce-navy'
                }`}
              >
                About Us
              </Link>

              <Link
                href="/contact"
                onMouseEnter={closeDrawer}
                className={`text-[11px] font-black uppercase tracking-[0.18em] py-3 font-heading border-b-2 transition-all duration-200 ${
                  pathname === '/contact'
                    ? 'text-vforce-emerald border-vforce-emerald'
                    : 'text-vforce-charcoal border-transparent hover:text-vforce-navy'
                }`}
              >
                Contact
              </Link>

              <Link
                href="/booking"
                onMouseEnter={closeDrawer}
                className="bg-vforce-navy-blue text-white px-7 py-3.5 rounded-xl font-black text-[11px] tracking-widest uppercase hover:bg-vforce-navy transition-all transform hover:-translate-y-0.5 shadow-[0_8px_20px_rgba(30,58,138,0.28)] inline-block font-heading"
              >
                ENQUIRE NOW
              </Link>
            </nav>

            {/* MOBILE / TABLET TOGGLE */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex lg:hidden text-vforce-navy py-3 px-4 min-h-[44px] items-center relative z-[80] pointer-events-auto"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </header>

        {/* DESKTOP TRANSLUCENT PAGE-DIMMING BACKDROP */}
        <div
          aria-hidden="true"
          onClick={closeDrawer}
          className={`hidden lg:block fixed inset-0 z-[60] bg-vforce-navy/45 backdrop-blur-[2px] transition-opacity duration-300 ${
            isDrawerOpen
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none'
          }`}
        />

        {/* DESKTOP FULL-HEIGHT LEFT-ALIGNED MEGA-MENU DRAWER (~40% width) */}
        <aside
          aria-label="Mega menu"
          className={`hidden lg:flex fixed top-0 left-0 bottom-0 z-[65] w-[42vw] min-w-[440px] max-w-[600px] bg-vforce-primary border-r border-vforce-border shadow-2xl flex-col pt-32 transition-all duration-300 ease-out ${
            isDrawerOpen
              ? 'translate-x-0 opacity-100 pointer-events-auto'
              : '-translate-x-6 opacity-0 pointer-events-none'
          }`}
        >
          {activeTab && (
            <div
              key={activeTab.id}
              id={`mega-panel-${activeTab.id}`}
              className="flex flex-col flex-1 overflow-y-auto px-10 xl:px-14 py-8 animate-in"
            >
              {/* Drawer Header */}
              <div className="mb-8 pb-6 border-b border-vforce-border">
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-vforce-emerald mb-2">
                  V-Force Tax &amp; Advisory
                </p>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-3xl font-black text-vforce-navy italic uppercase tracking-tight font-heading">
                    {activeTab.title}
                  </h2>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close navigation drawer"
                    className="p-2 rounded-xl text-vforce-charcoal hover:text-vforce-navy hover:bg-vforce-secondary transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-vforce-charcoal font-medium mt-2 leading-relaxed">
                  {activeTab.summary}
                </p>
              </div>

              {/* Drawer Links */}
              <div className="space-y-2 flex-1">
                {activeTab.subRoutes.map((sub) => {
                  const Icon = sub.icon;
                  return (
                    <Link
                      key={sub.path}
                      href={sub.path}
                      onClick={closeDrawer}
                      className="flex items-start gap-4 p-4 rounded-2xl border border-transparent hover:bg-vforce-secondary hover:border-vforce-border transition-all duration-200 group/item"
                    >
                      <div className="w-11 h-11 rounded-xl bg-vforce-secondary border border-vforce-border flex items-center justify-center shrink-0 group-hover/item:bg-vforce-emerald/10 group-hover/item:border-vforce-emerald/30 transition-colors">
                        {Icon && <Icon className="w-5 h-5 text-vforce-emerald" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 font-black text-[15px] text-vforce-navy uppercase italic tracking-tight group-hover/item:text-vforce-emerald transition-colors font-heading">
                          <span>{sub.title}</span>
                          <ChevronRight className="w-4 h-4 text-vforce-emerald opacity-70 transition-transform duration-200 group-hover/item:translate-x-1" />
                        </div>
                        <p className="text-xs text-vforce-charcoal mt-1 font-medium leading-relaxed">
                          {sub.desc}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Drawer Footer CTA */}
              <div className="mt-8 pt-6 border-t border-vforce-border flex items-center justify-between gap-4">
                {activeTab.footerLink && (
                  <Link
                    href={activeTab.footerLink.path}
                    onClick={closeDrawer}
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-vforce-navy hover:text-vforce-emerald transition-colors font-heading"
                  >
                    <span>{activeTab.footerLink.label}</span>
                    <ArrowRight className="w-4 h-4 text-vforce-emerald" />
                  </Link>
                )}
                <a
                  href="tel:+61734735556"
                  className="inline-flex items-center gap-2 text-xs font-bold text-vforce-charcoal hover:text-vforce-navy transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-vforce-emerald" />
                  <span>07 3473 5556</span>
                </a>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* MOBILE / TABLET MENU PANEL */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[55] bg-vforce-primary flex flex-col overflow-y-auto lg:hidden animate-in fade-in duration-300 pt-[96px]">
          <div className="flex flex-col flex-1 p-6 pb-20">
            {MEGA_TABS.map((cat) => (
              <div
                key={cat.id}
                className="mb-2 border-b border-vforce-border pb-2 last:border-0"
              >
                <div className="flex justify-between items-center w-full min-h-[44px]">
                  <Link
                    href={cat.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-left text-vforce-navy text-2xl font-black py-3 px-4 hover:text-vforce-emerald transition-colors italic font-heading uppercase flex-grow"
                  >
                    {cat.title}
                  </Link>
                  <button
                    onClick={() => toggleMobileSection(cat.title)}
                    className="p-3 text-vforce-navy hover:text-vforce-emerald transition-colors"
                    aria-label={`Toggle ${cat.title}`}
                    aria-expanded={openMobileSection === cat.title}
                  >
                    <ChevronDown
                      className={`w-7 h-7 transition-transform ${
                        openMobileSection === cat.title ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {openMobileSection === cat.title && (
                  <div className="space-y-2 mt-2 bg-vforce-secondary/60 rounded-xl p-4">
                    {cat.subRoutes.map((sub) => {
                      const Icon = sub.icon;
                      return (
                        <Link
                          key={sub.path}
                          href={sub.path}
                          className="flex items-center gap-4 w-full text-left group py-3 px-4 min-h-[44px]"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-vforce-border shrink-0">
                            {Icon && <Icon className="w-5 h-5 text-vforce-emerald" />}
                          </div>
                          <div>
                            <div className="text-vforce-navy text-[15px] font-black italic hover:text-vforce-emerald transition-colors font-heading uppercase">
                              {sub.title}
                            </div>
                            <p className="text-[11px] text-vforce-charcoal font-medium mt-0.5">
                              {sub.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            <div className="mt-2 pt-2 border-t border-vforce-border">
              <Link
                href="/about"
                className="block w-full text-left text-vforce-navy text-2xl font-black py-3 px-4 min-h-[44px] hover:text-vforce-emerald transition-colors italic font-heading"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ABOUT US
              </Link>
              <Link
                href="/contact"
                className="block w-full text-left text-vforce-navy text-2xl font-black py-3 px-4 min-h-[44px] hover:text-vforce-emerald transition-colors italic font-heading"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                CONTACT
              </Link>
            </div>

            <Link
              href="/booking"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-8 bg-vforce-navy-blue text-white text-center w-full py-4 min-h-[44px] rounded-2xl font-black text-[14px] tracking-[0.2em] uppercase flex items-center justify-center font-heading hover:bg-vforce-navy transition-colors"
            >
              ENQUIRE NOW
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
