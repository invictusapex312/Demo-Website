interface LogoProps {
  variant?: 'ink' | 'gold';
  className?: string;
}

export function Logo({ variant = 'ink', className = '' }: LogoProps) {
  const isGold = variant === 'gold';
  return (
    <span
      className={`inline-flex items-center leading-none select-none whitespace-nowrap shrink-0 font-serif text-[26px] md:text-[29px] tracking-[0.04em] transition-opacity duration-200 hover:opacity-75 ${
        isGold ? 'text-[#DFBD69]' : 'text-[#111111]'
      } ${className}`}
    >
      Delhi
    </span>
  );
}
