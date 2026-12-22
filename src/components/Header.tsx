import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { prefetchRoute } from '../lib/routePrefetch';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
      rafId = 0;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navItems = [
    { to: '/menu', label: t.nav.menu },
    { to: '/offers', label: t.nav.offers },
    { to: '/delivery', label: t.nav.delivery },
    { to: '/reservations', label: t.nav.reservations },
    { to: '/our-story', label: t.nav.story },
    { to: '/contact', label: t.nav.contact },
  ];

  const allDrawerItems = [{ to: '/', label: t.nav.home }, ...navItems];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#F7F8F6]/92 backdrop-blur-md border-b border-[#D9DBD5]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 md:h-[80px] lg:px-12 xl:px-16">
          {/* Zone 1: Pure Brand Mark */}
          <Link
            to="/"
            onMouseEnter={() => prefetchRoute('/')}
            onFocus={() => prefetchRoute('/')}
            aria-label="Delhi — Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Logo variant="ink" />
          </Link>

          {/* Zone 2: Clean single-line navigation (>= lg / 1024px) */}
          <nav aria-label="Primary" className="hidden lg:flex lg:items-center lg:gap-7 xl:gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onMouseEnter={() => prefetchRoute(item.to)}
                onFocus={() => prefetchRoute(item.to)}
                className={({ isActive }) =>
                  `relative py-1 font-sans text-[13px] font-normal tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#111111] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#111111]'
                      : 'text-[#55564F] hover:text-[#111111]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Language + Order CTA (desktop) */}
          <div className="hidden lg:flex lg:items-center lg:gap-5 shrink-0">
            <LanguageSwitcher tone="light" />
            <a
              href={BUSINESS.primaryOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-[#111111] px-5 text-[12px] font-medium tracking-[0.04em] text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1F4433]"
            >
              {t.nav.orderNow}
            </a>
          </div>

          {/* Mobile & Tablet Controls (< 1024px) */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <a
              href={BUSINESS.primaryOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#111111] px-4 text-[12px] font-medium tracking-[0.04em] text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#1F4433]"
            >
              {t.nav.orderNow}
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-drawer"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#E9EBE6]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Hairline scroll reading progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-px origin-left bg-[#111111] transition-opacity duration-300"
          style={{
            transform: `scaleX(${progress})`,
            opacity: scrolled && progress > 0.01 ? 0.5 : 0,
          }}
        />
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} navItems={allDrawerItems} />
    </>
  );
}
