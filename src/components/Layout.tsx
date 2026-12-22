import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#F7F8F6] text-[#111111]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#111111] focus:px-5 focus:py-3 focus:text-[13px] focus:text-[#FFFFFF]"
      >
        {t.skipToContent}
      </a>
      <Header />
      <main id="main-content" className="flex-1 pt-[68px] md:pt-[80px]">
        {children}
      </main>
      <Footer />
    </div>
  );
}
