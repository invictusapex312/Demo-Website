import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'outline';
  className?: string;
}

export function Button({
  children,
  to,
  href,
  onClick,
  variant = 'solid',
  className = '',
}: ButtonProps) {
  const styles =
    variant === 'solid'
      ? 'bg-[#111111] text-[#FFFFFF] hover:bg-[#2A2B28]'
      : 'border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF]';

  const base = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 ${styles} ${className}`;

  if (to) {
    return (
      <Link to={to} className={base}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={base}>
      {children}
    </button>
  );
}

interface TextLinkProps {
  children: ReactNode;
  to?: string;
  href?: string;
  className?: string;
}

export function TextLink({ children, to, href, className = '' }: TextLinkProps) {
  const base = `group inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#111111] pb-0.5 text-[13px] font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors duration-200 hover:border-[#55564F] hover:text-[#55564F] ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={base}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
      {inner}
    </a>
  );
}

export function NumberedDivider({
  number,
  label,
  className = '',
}: {
  number: string;
  label?: string;
  className?: string;
}) {
  return (
    <div className={`w-full ${className}`}>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <span className="font-sans text-[13px] font-normal tracking-[0.14em] text-[#111111] tabular-nums">
          {number}
        </span>
        {label && (
          <span className="font-sans text-[12px] uppercase tracking-[0.14em] text-[#55564F]">
            {label}
          </span>
        )}
      </div>
      <div className="h-px w-full bg-[#D9DBD5]" aria-hidden="true" />
    </div>
  );
}

export function SectionHeading({
  title,
  eyebrow,
  align = 'left',
  className = '',
}: {
  title: string;
  eyebrow?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div className={`${align === 'center' ? 'text-center' : 'text-left'} ${className}`}>
      {eyebrow && (
        <p className="mb-4 font-sans text-[13px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-[clamp(36px,5.6vw,78px)] font-normal uppercase leading-[1.0] tracking-[-0.01em] text-[#111111]">
        {title}
      </h2>
    </div>
  );
}

export function ImageReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
  }, [title, description]);

  return null;
}
