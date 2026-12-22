import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: Array<{ to: string; label: string }>;
}

export function MobileMenu({ isOpen, onClose, navItems }: MobileMenuProps) {
  const { t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'Tab' && containerRef.current) {
        const focusable = containerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu-drawer"
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[#F7F8F6] text-[#111111] overflow-y-auto"
        >
          <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#D9DBD5] px-5 sm:px-8 md:h-[80px]">
            <Logo variant="ink" />
            <div className="flex items-center gap-3">
              <LanguageSwitcher tone="light" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t.nav.closeMenu}
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#E9EBE6]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-center px-5 py-8 sm:px-8 md:px-12">
            <ul className="divide-y divide-[#D9DBD5] border-y border-[#D9DBD5]">
              {navItems.map((item, idx) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * idx, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex min-h-[56px] items-center justify-between py-2.5 font-serif text-[28px] uppercase leading-[1.05] tracking-[0.01em] transition-colors sm:text-[34px] md:text-[42px] ${
                        isActive ? 'text-[#111111]' : 'text-[#55564F] hover:text-[#111111]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="shrink-0 border-t border-[#D9DBD5] px-6 py-6 md:px-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-[14px] text-[#55564F]">
                <p className="text-[#111111] font-normal">{BUSINESS.fullAddress}</p>
                <p>{t.footer.daily}: {BUSINESS.hours.formatted}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {BUSINESS.platforms.map((platform) => (
                  <a
                    key={platform.id}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#111111] px-5 text-[13px] font-medium text-[#FFFFFF]"
                  >
                    <span>{platform.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
