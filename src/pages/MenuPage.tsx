import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { EXTERNAL_MENU_NOTE, MENU_CATEGORIES } from '../data/menu';
import { useLanguage } from '../context/LanguageContext';
import { Plate } from '../components/Plate';
import { DishRow } from '../components/DishComponents';
import { Button, PageTransition, Seo, TextLink } from '../components/Primitives';

type DietFilter = 'all' | 'Vegetarian' | 'Vegan';

export default function MenuPage() {
  const { language, t } = useLanguage();
  const [search, setSearch] = useState('');
  const [diet, setDiet] = useState<DietFilter>('all');
  const [activeSlug, setActiveSlug] = useState(MENU_CATEGORIES[0].slug);

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MENU_CATEGORIES.map((category) => {
      const dishes = category.dishes.filter((dish) => {
        const matchesQuery =
          !query ||
          dish.name.toLowerCase().includes(query) ||
          dish.description[language].toLowerCase().includes(query);
        const matchesDiet =
          diet === 'all' ||
          (diet === 'Vegan' && dish.diet === 'Vegan') ||
          (diet === 'Vegetarian' && (dish.diet === 'Vegetarian' || dish.diet === 'Vegan'));
        return matchesQuery && matchesDiet;
      });
      return { ...category, dishes };
    }).filter((cat) => cat.dishes.length > 0);
  }, [search, diet, language]);

  const totalVisible = filteredCategories.reduce((sum, cat) => sum + cat.dishes.length, 0);

  useEffect(() => {
    const elements = MENU_CATEGORIES.map((c) => document.getElementById(c.slug)).filter(
      Boolean
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSlug(visible.target.id);
        }
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredCategories.length]);

  const resetFilters = () => {
    setSearch('');
    setDiet('all');
  };

  return (
    <PageTransition>
      <Seo title={t.seo.menuTitle} description={t.seo.menuDesc} />

      {/* Title & inline search/diet controls (scrolls away cleanly so sticky bar stays slim) */}
      <section className="bg-[#F7F8F6] pt-10 pb-8 sm:pt-16 sm:pb-12 md:pt-20 md:pb-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <p className="mb-3 font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
            {t.menu.eyebrow}
          </p>
          <h1 className="font-serif text-[clamp(38px,7vw,92px)] font-normal uppercase leading-[0.98] tracking-[-0.02em] text-[#111111]">
            {t.menu.title}
          </h1>
          <p className="mt-5 max-w-[54ch] font-sans text-[16px] font-light leading-[1.7] text-[#55564F] sm:text-[17px]">
            {t.menu.subtitle}
          </p>

          {/* Search + Dietary filter row */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Dietary filter"
              className="inline-flex w-fit items-center rounded-full border border-[#D9DBD5] bg-[#FFFFFF] p-0.5"
            >
              {(['all', 'Vegetarian', 'Vegan'] as DietFilter[]).map((option) => {
                const label =
                  option === 'all'
                    ? t.menu.all
                    : option === 'Vegetarian'
                      ? t.menu.vegetarian
                      : t.menu.vegan;
                const active = diet === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDiet(option)}
                    className={`min-h-[38px] rounded-full px-4 text-[12px] font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'text-[#55564F] hover:text-[#111111]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-[260px]">
              <label htmlFor="menu-search" className="sr-only">
                {t.menu.searchLabel}
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#55564F]"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.menu.searchPlaceholder}
                className="min-h-[42px] w-full rounded-full border border-[#D9DBD5] bg-[#FFFFFF] pr-9 pl-10 font-sans text-[14px] text-[#111111] placeholder:text-[#55564F] transition-colors focus:border-[#111111] focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#55564F] hover:text-[#111111]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Ultra-slim Sticky Category Bar (< 15% mobile height combined with Header) */}
      <div className="sticky top-[68px] z-30 border-y border-[#D9DBD5] bg-[#F7F8F6]/94 backdrop-blur-md md:top-[80px]">
        <div className="mx-auto flex h-[48px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 xl:px-16">
          <nav
            aria-label="Menu categories"
            className="no-scrollbar flex h-full items-center gap-6 overflow-x-auto sm:gap-8"
          >
            {MENU_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`#${category.slug}`}
                onClick={() => setActiveSlug(category.slug)}
                className={`relative inline-flex h-full items-center whitespace-nowrap shrink-0 font-sans text-[12px] uppercase tracking-[0.12em] transition-colors sm:text-[13px] ${
                  activeSlug === category.slug
                    ? 'text-[#111111] font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#111111]'
                    : 'text-[#55564F] hover:text-[#111111]'
                }`}
              >
                {category.title[language]}
              </a>
            ))}
          </nav>

          <span className="hidden shrink-0 font-sans text-[12px] text-[#55564F] tabular-nums sm:inline">
            {totalVisible} {totalVisible === 1 ? t.menu.dishCountOne : t.menu.dishesCount}
          </span>
        </div>
      </div>

      {/* Menu Sections */}
      <section className="bg-[#FFFFFF] py-14 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          {totalVisible === 0 ? (
            <div className="py-16 text-center sm:py-20">
              <h2 className="font-serif text-[30px] text-[#111111] sm:text-[34px]">
                {t.menu.emptyTitle}
              </h2>
              <p className="mx-auto mt-3 max-w-[46ch] font-sans text-[16px] font-light text-[#55564F]">
                {t.menu.emptyBody}
              </p>
              <div className="mt-8">
                <Button onClick={resetFilters}>{t.menu.resetFilters}</Button>
              </div>
            </div>
          ) : (
            <div className="space-y-20 md:space-y-24">
              {filteredCategories.map((category, idx) => (
                <section
                  key={category.id}
                  id={category.slug}
                  className="scroll-mt-[132px] md:scroll-mt-[148px]"
                >
                  <div className="grid grid-cols-1 items-end gap-8 pb-8 md:grid-cols-12 md:pb-10">
                    <div className="md:col-span-8">
                      <p className="font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F] tabular-nums">
                        {String(idx + 1).padStart(2, '0')} · {category.dishes.length}{' '}
                        {category.dishes.length === 1 ? t.menu.dishCountOne : t.menu.dishesCount}
                      </p>
                      <h2 className="mt-2.5 font-serif text-[clamp(30px,4.8vw,58px)] font-normal uppercase leading-[1.02] text-[#111111]">
                        {category.title[language]}
                      </h2>
                      <p className="mt-3 max-w-[54ch] font-sans text-[15px] font-light leading-[1.65] text-[#55564F] sm:text-[16px]">
                        {category.subtitle[language]}
                      </p>
                    </div>
                    {category.image && (
                      <div className="hidden justify-end md:col-span-4 md:flex">
                        <Plate
                          src={category.image}
                          alt={category.title[language]}
                          sizeClass="w-36 h-36 lg:w-44 lg:h-44"
                          crescent={idx % 2 === 0 ? 'sand' : 'green'}
                          crescentPosition={idx % 2 === 0 ? 'right' : 'left'}
                          imageScale={1.16}
                          priority={idx === 0}
                        />
                      </div>
                    )}
                  </div>

                  <div className="border-t border-[#111111]">
                    {category.dishes.map((dish) => (
                      <DishRow key={dish.id} dish={dish} language={language} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* External live kitchen ordering note */}
          <div className="mt-20 border-t border-[#D9DBD5] pt-10 md:mt-24 md:pt-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-[56ch] font-sans text-[15px] font-light leading-[1.7] text-[#55564F] sm:text-[16px]">
                {EXTERNAL_MENU_NOTE[language]}
              </p>
              <div className="flex flex-wrap items-center gap-6 shrink-0">
                {BUSINESS.platforms.map((platform) => (
                  <TextLink key={platform.id} href={platform.url}>
                    {t.menu.orderVia} {platform.name}
                  </TextLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
