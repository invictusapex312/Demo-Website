import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface RoundButtonProps {
  label: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  sizeClass?: string;
  className?: string;
}

export function RoundButton({
  label,
  to,
  href,
  onClick,
  sizeClass = 'h-[112px] w-[112px] md:h-[124px] md:w-[124px]',
  className = '',
}: RoundButtonProps) {
  const sharedClasses = `group inline-flex items-center justify-center rounded-full bg-[#111111] px-4 text-center text-[12px] font-medium leading-[1.3] tracking-[0.06em] text-[#FFFFFF] transition-colors duration-300 hover:bg-[#1F4433] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] ${sizeClass} ${className}`;

  const content = (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="flex h-full w-full items-center justify-center text-balance"
    >
      {label}
    </motion.span>
  );

  if (to) {
    return (
      <Link to={to} className={sharedClasses}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={sharedClasses}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={sharedClasses}>
      {content}
    </button>
  );
}
