import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { prefetchRoute } from '../lib/routePrefetch';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/menu', label: t.nav.menu },
    { to: '/offers', label: t.nav.offers },
    { to: '/delivery', label: t.nav.delivery },
    { to: '/reservations', label: t.nav.reservations },
    { to: '/our-story', label: t.nav.story },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <footer className="cv-auto bg-[#111111] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1280px] px-5 pt-16 pb-10 sm:px-8 md:pt-24 md:pb-12 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 border-b border-[#FFFFFF]/15 pb-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" aria-label="Delhi — Home" className="inline-block">
              <Logo variant="gold" />
            </Link>
            <p className="mt-5 max-w-[32ch] font-sans text-[15px] font-light leading-[1.7] text-[#D9DBD5]">
              {t.home.heroCopy}
            </p>
            <div className="mt-6">
              <LanguageSwitcher tone="dark" />
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#FFFFFF]/60">
              {t.footer.navigation}
            </h2>
            <ul className="mt-4 space-y-1.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onMouseEnter={() => prefetchRoute(link.to)}
                    onFocus={() => prefetchRoute(link.to)}
                    className="inline-flex min-h-[38px] items-center font-sans text-[15px] font-light text-[#F7F8F6] transition-colors hover:text-[#DFBD69]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#FFFFFF]/60">
              {t.footer.visit}
            </h2>
            <div className="mt-4 space-y-1.5 font-sans text-[15px] font-light leading-[1.6] text-[#F7F8F6]">
              <p>{BUSINESS.street}</p>
              <p>
                {BUSINESS.postalCode} {BUSINESS.city}
              </p>
              <p className="pt-2 text-[#D9DBD5]">
                {t.footer.daily}:{' '}
                <span className="tabular-nums text-[#FFFFFF]">{BUSINESS.hours.formatted}</span>
              </p>
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#FFFFFF]/40 pb-0.5 text-[12px] uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:border-[#DFBD69] hover:text-[#DFBD69]"
              >
                <span>{t.contact.directionsCta}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#FFFFFF]/60">
              {t.footer.orderOnline}
            </h2>
            <ul className="mt-4 space-y-1.5">
              {BUSINESS.platforms.map((platform) => (
                <li key={platform.id}>
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[38px] items-center gap-1.5 font-sans text-[15px] font-light text-[#F7F8F6] transition-colors hover:text-[#DFBD69]"
                  >
                    <span>{platform.name}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-2 text-[13px] font-light text-[#FFFFFF]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <p>{BUSINESS.fullAddress}</p>
        </div>
      </div>
    </footer>
  );
}
