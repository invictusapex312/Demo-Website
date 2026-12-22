import { useLanguage } from '../context/LanguageContext';

export function LanguageSwitcher({
  tone = 'light',
  className = '',
}: {
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const { language, setLanguage } = useLanguage();

  const activeClass = tone === 'dark' ? 'text-[#FFFFFF] border-b border-[#FFFFFF]' : 'text-[#111111] border-b border-[#111111]';
  const inactiveClass =
    tone === 'dark'
      ? 'text-[#FFFFFF]/60 hover:text-[#FFFFFF]'
      : 'text-[#55564F] hover:text-[#111111]';

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] shrink-0 ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`min-h-[44px] md:min-h-[32px] px-1 transition-colors whitespace-nowrap ${
          language === 'en' ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
      <span
        aria-hidden="true"
        className={tone === 'dark' ? 'text-[#FFFFFF]/30' : 'text-[#D9DBD5]'}
      >
        /
      </span>
      <button
        type="button"
        onClick={() => setLanguage('pl')}
        aria-pressed={language === 'pl'}
        className={`min-h-[44px] md:min-h-[32px] px-1 transition-colors whitespace-nowrap ${
          language === 'pl' ? activeClass : inactiveClass
        }`}
      >
        PL
      </button>
    </div>
  );
}
