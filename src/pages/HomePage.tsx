import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BUSINESS, IMAGES } from '../data/business';
import { MENU_CATEGORIES } from '../data/menu';
import { useLanguage } from '../context/LanguageContext';
import { prefetchRoute } from '../lib/routePrefetch';
import { InlinePlate, Plate } from '../components/Plate';
import { RoundButton } from '../components/RoundButton';
import {
  ImageReveal,
  NumberedDivider,
  PageTransition,
  Seo,
  TextLink,
} from '../components/Primitives';
import { CategoryList, DishFeature } from '../components/DishComponents';

export default function HomePage() {
  const { language, t } = useLanguage();

  const starters = MENU_CATEGORIES[0].dishes;
  const drinks = MENU_CATEGORIES[1].dishes;

  const golGappe = starters.find((d) => d.id === 'gol-gappe')!;
  const alooTikki = starters.find((d) => d.id === 'aloo-tikki-chaat')!;
  const saffronChai = drinks.find((d) => d.id === 'saffron-chai')!;

  const categoryRows = [
    {
      label: MENU_CATEGORIES[0].title[language],
      meta: `15 ${t.menu.dishesCount}`,
      to: '/menu#starters',
    },
    {
      label: '"Gol gappe" shappe',
      meta: '23,99 zł',
      to: '/menu#starters',
    },
    {
      label: "Samosa Chaat's Style",
      meta: '32,99 zł',
      to: '/menu#starters',
    },
    {
      label: 'Our "Vada Pav"',
      meta: '29,99 zł',
      to: '/menu#starters',
    },
    {
      label: MENU_CATEGORIES[1].title[language],
      meta: `2 ${t.menu.dishesCount}`,
      to: '/menu#drinks',
    },
  ];

  const featuredLeft = [
    { label: 'Tharki "Samosa"', price: '20,99 zł' },
    { label: 'Paapi "Papdi Chaat"', price: '27,99 zł' },
  ];
  const featuredRight = [
    { label: 'Dahi Bhalle', price: '28,99 zł' },
    { label: 'Chaat Platter', price: '51,99 zł' },
  ];

  return (
    <PageTransition>
      <Seo title={t.seo.homeTitle} description={t.seo.homeDesc} />

      {/* 1. HERO — Clean, balanced monochrome editorial composition */}
      <section className="relative overflow-x-clip bg-[#F7F8F6] pt-8 pb-16 sm:pt-12 sm:pb-20 md:pt-16 md:pb-24 lg:pt-14 lg:pb-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Minimal eyebrow greeting */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 text-center sm:mb-8"
          >
            <span className="font-serif text-[20px] italic text-[#111111] sm:text-[24px]">
              {t.home.greeting}
            </span>
            <span aria-hidden="true" className="text-[#D9DBD5]">
              ·
            </span>
            <span className="font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
              {t.home.eyebrow}
            </span>
          </motion.div>

          {/* Monumental display headline with inline circular plate */}
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-[16ch] font-serif text-[clamp(38px,9.2vw,118px)] font-normal uppercase leading-[0.98] tracking-[-0.02em] text-[#111111]"
            >
              <span className="block">{t.home.heroLine1}</span>
              <span className="inline-flex flex-wrap items-center justify-center">
                <span>{t.home.heroLine2Start}</span>
                <InlinePlate src={IMAGES.papdiChaat} alt="Papdi Chaat" />
                <span>{t.home.heroLine2End}</span>
              </span>
            </motion.h1>
          </div>

          {/* Lower hero grid */}
          <div className="mt-12 grid grid-cols-1 items-center gap-10 sm:mt-16 lg:mt-20 lg:grid-cols-12 lg:gap-8">
            {/* Primary hero plate */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center lg:col-span-4 lg:justify-start"
            >
              <Plate
                src={IMAGES.golGappe}
                alt='"Gol gappe" shappe'
                sizeClass="w-[228px] h-[228px] sm:w-[276px] sm:h-[276px] lg:w-[296px] lg:h-[296px] xl:w-[320px] xl:h-[320px]"
                crescent="marigold"
                crescentPosition="left"
                imagePosition="38% 50%"
                imageScale={1.24}
                priority
              />
            </motion.div>

            {/* Center editorial block */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left"
            >
              <div className="mb-6 flex w-full items-center justify-center lg:justify-between">
                <span className="font-sans text-[13px] font-normal tracking-[0.14em] text-[#111111] tabular-nums">
                  01
                </span>
                <RoundButton
                  to="/menu"
                  label={t.home.heroCta}
                  className="hidden lg:inline-flex"
                />
              </div>

              <div className="h-px w-full bg-[#D9DBD5]" aria-hidden="true" />

              <p className="mt-6 max-w-[42ch] font-sans text-[16px] font-light leading-[1.7] text-[#111111] sm:text-[17px]">
                {t.home.heroCopy}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
                <RoundButton
                  to="/menu"
                  label={t.home.heroCta}
                  sizeClass="h-[104px] w-[104px] sm:h-[112px] sm:w-[112px]"
                  className="lg:hidden"
                />
                <TextLink to="/our-story">{t.home.heroStoryLink}</TextLink>
              </div>
            </motion.div>

            {/* Secondary right column on desktop, subtle address strip on tablet/mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="hidden flex-col items-center border-l border-[#D9DBD5] pl-8 lg:col-span-3 lg:flex"
            >
              <div className="mb-5 text-center">
                <p className="font-sans text-[13px] font-medium text-[#111111]">
                  {t.home.heroRightLabel}
                </p>
                <p className="mt-1 font-sans text-[12px] font-light text-[#55564F] tabular-nums">
                  {t.home.heroRightSub}
                </p>
              </div>
              <div className="mb-6 h-px w-full bg-[#D9DBD5]" aria-hidden="true" />
              <Plate
                src={IMAGES.vadaPav}
                alt='Our "Vada Pav"'
                sizeClass="w-[168px] h-[168px] xl:w-[184px] xl:h-[184px]"
                crescent="green"
                crescentPosition="right"
                imageScale={1.16}
                priority
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. STORY PREVIEW */}
      <section className="cv-auto bg-[#FFFFFF] py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <ImageReveal className="lg:col-span-6">
              <p className="mb-4 font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
                {t.home.storyNumber} · {t.nav.story}
              </p>
              <h2 className="font-serif text-[clamp(32px,5.2vw,72px)] font-normal uppercase leading-[1.0] tracking-[-0.01em] text-[#111111]">
                {t.home.storyTitle}
              </h2>
              <p className="mt-6 max-w-[50ch] font-sans text-[16px] font-light leading-[1.7] text-[#55564F] sm:text-[17px]">
                {t.home.storyBody}
              </p>
              <div className="mt-8 flex items-center gap-5">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#D9DBD5] bg-[#ECEEE9] sm:h-14 sm:w-14">
                  <img
                    src={IMAGES.masalaChai}
                    alt="Saffron Chai"
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover scale-[1.25]"
                  />
                </div>
                <TextLink to="/our-story">{t.home.storyCta}</TextLink>
              </div>
            </ImageReveal>

            <ImageReveal delay={0.08} className="flex justify-center lg:col-span-6 lg:justify-end">
              <Plate
                src={IMAGES.samosaChaat}
                alt="Samosa Chaat's Style"
                sizeClass="w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[390px] lg:h-[390px] xl:w-[430px] xl:h-[430px]"
                crescent="sand"
                crescentPosition="right"
                imageScale={1.15}
              />
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES */}
      <section className="cv-auto overflow-x-clip bg-[#F7F8F6] py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-2">
              <span className="font-sans text-[13px] font-normal tracking-[0.14em] text-[#111111] tabular-nums">
                {t.home.categoriesNumber}
              </span>
            </div>
            <div className="md:col-span-7 md:text-center">
              <h2 className="font-serif text-[clamp(32px,5.4vw,76px)] font-normal uppercase leading-[1.0] tracking-[-0.01em] text-[#111111]">
                {t.home.categoriesTitle}
              </h2>
            </div>
            <div className="md:col-span-3 md:text-right">
              <p className="max-w-[28ch] font-sans text-[13px] font-light leading-[1.55] text-[#55564F] md:ml-auto">
                {t.home.categoriesAside}
              </p>
            </div>
          </div>

          {/* Mobile/tablet paired plates for balanced editorial feel */}
          <div className="mt-10 flex items-center justify-center gap-6 sm:gap-10 lg:hidden">
            <Plate
              src={IMAGES.alooTikki}
              alt='What a thing "Aloo Tikki Chaat"'
              sizeClass="w-[140px] h-[140px] sm:w-[190px] sm:h-[190px]"
              crescent="green"
              crescentPosition="left"
              imageScale={1.16}
            />
            <Plate
              src={IMAGES.vadaPav}
              alt='Our "Vada Pav"'
              sizeClass="w-[140px] h-[140px] sm:w-[190px] sm:h-[190px]"
              crescent="marigold"
              crescentPosition="right"
              imageScale={1.16}
            />
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-12">
            <ImageReveal className="hidden justify-start lg:col-span-3 lg:flex">
              <Plate
                src={IMAGES.alooTikki}
                alt='What a thing "Aloo Tikki Chaat"'
                sizeClass="w-[196px] h-[196px] xl:w-[224px] xl:h-[224px]"
                crescent="green"
                crescentPosition="left"
                imageScale={1.16}
              />
            </ImageReveal>

            <ImageReveal delay={0.06} className="lg:col-span-6">
              <CategoryList items={categoryRows} />
            </ImageReveal>

            <ImageReveal delay={0.1} className="hidden justify-end lg:col-span-3 lg:flex">
              <Plate
                src={IMAGES.vadaPav}
                alt='Our "Vada Pav"'
                sizeClass="w-[196px] h-[196px] xl:w-[224px] xl:h-[224px]"
                crescent="marigold"
                crescentPosition="right"
                imageScale={1.16}
              />
            </ImageReveal>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-8 sm:grid-cols-3 md:mt-16 md:gap-10">
            <p className="max-w-[34ch] text-center font-sans text-[15px] font-light leading-[1.7] text-[#55564F] sm:text-left sm:text-[16px]">
              {t.home.categoriesBottomCopy}
            </p>
            <div className="flex justify-center">
              <Plate
                src={IMAGES.masalaChai}
                alt="Saffron Chai"
                sizeClass="w-[164px] h-[164px] md:w-[196px] md:h-[196px]"
                crescent="sand"
                crescentPosition="bottom-left"
                imageScale={1.18}
              />
            </div>
            <div className="flex justify-center sm:justify-end">
              <RoundButton to="/menu" label={t.home.categoriesCta} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED DISHES */}
      <section className="cv-auto bg-[#FFFFFF] py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <ImageReveal className="mx-auto max-w-[20ch] text-center">
            <p className="mb-3 font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
              {t.home.featuredNumber} · {t.nav.menu}
            </p>
            <h2 className="font-serif text-[clamp(32px,5.2vw,74px)] font-normal uppercase leading-[1.0] tracking-[-0.01em] text-[#111111]">
              {t.home.featuredTitle}
            </h2>
          </ImageReveal>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
            <ImageReveal className="order-2 space-y-6 lg:order-1 lg:col-span-4 lg:space-y-8">
              <p className="max-w-[32ch] font-sans text-[15px] font-light leading-[1.65] text-[#55564F]">
                {t.home.featuredIntroLeft}
              </p>
              <div className="border-t border-[#D9DBD5]">
                {featuredLeft.map((item) => (
                  <Link
                    key={item.label}
                    to="/menu#starters"
                    onMouseEnter={() => prefetchRoute('/menu')}
                    className="group flex min-h-[56px] items-center justify-between gap-4 border-b border-[#D9DBD5] py-4 transition-colors hover:border-[#111111]"
                  >
                    <div className="min-w-0">
                      <span className="block font-sans text-[16px] font-normal text-[#111111] truncate">
                        {item.label}
                      </span>
                      <span className="font-sans text-[13px] font-light text-[#55564F] tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#111111] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </ImageReveal>

            <ImageReveal delay={0.08} className="order-1 flex justify-center lg:order-2 lg:col-span-4">
              <Plate
                src={IMAGES.papdiChaat}
                alt='Paapi "Papdi Chaat"'
                sizeClass="w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] xl:w-[320px] xl:h-[320px]"
                crescent="sand"
                crescentPosition="right"
                imageScale={1.15}
              />
            </ImageReveal>

            <ImageReveal delay={0.12} className="order-3 space-y-6 lg:col-span-4 lg:space-y-8">
              <p className="max-w-[32ch] font-sans text-[15px] font-light leading-[1.65] text-[#55564F] lg:ml-auto lg:text-right">
                {t.home.featuredIntroRight}
              </p>
              <div className="border-t border-[#D9DBD5]">
                {featuredRight.map((item) => (
                  <Link
                    key={item.label}
                    to="/menu#starters"
                    onMouseEnter={() => prefetchRoute('/menu')}
                    className="group flex min-h-[56px] items-center justify-between gap-4 border-b border-[#D9DBD5] py-4 transition-colors hover:border-[#111111]"
                  >
                    <div className="min-w-0">
                      <span className="block font-sans text-[16px] font-normal text-[#111111] truncate">
                        {item.label}
                      </span>
                      <span className="font-sans text-[13px] font-light text-[#55564F] tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#111111] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </ImageReveal>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[#D9DBD5] pt-14 sm:grid-cols-3 md:mt-24 md:gap-8 lg:gap-12">
            <DishFeature
              dish={golGappe}
              language={language}
              crescent="sand"
              crescentPosition="left"
            />
            <DishFeature
              dish={alooTikki}
              language={language}
              crescent="green"
              crescentPosition="bottom-right"
            />
            <DishFeature
              dish={saffronChai}
              language={language}
              crescent="marigold"
              crescentPosition="right"
            />
          </div>

          <div className="mt-12 flex justify-center md:mt-14">
            <TextLink to="/menu">{t.home.featuredViewMenu}</TextLink>
          </div>
        </div>
      </section>

      {/* 5. OFFERS PREVIEW */}
      <section className="cv-auto bg-[#F7F8F6] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <NumberedDivider number={t.home.offersNumber} label={t.nav.offers} />
          <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <ImageReveal className="lg:col-span-7">
              <h2 className="font-serif text-[clamp(32px,5vw,70px)] font-normal uppercase leading-[1.0] tracking-[-0.01em] text-[#111111]">
                {t.home.offersTitle}
              </h2>
            </ImageReveal>
            <ImageReveal delay={0.08} className="lg:col-span-5">
              <p className="max-w-[44ch] font-sans text-[16px] font-light leading-[1.7] text-[#55564F] sm:text-[17px]">
                {t.home.offersBody}
              </p>
              <div className="mt-6">
                <TextLink to="/offers">{t.home.offersCta}</TextLink>
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 6. TWO WORLDS */}
      <section className="cv-auto bg-[#FFFFFF] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <ImageReveal className="max-w-[18ch]">
            <h2 className="font-serif text-[clamp(32px,5vw,70px)] font-normal uppercase leading-[1.0] tracking-[-0.01em] text-[#111111]">
              {t.home.twoWorldsTitle}
            </h2>
          </ImageReveal>
          <p className="mt-5 max-w-[56ch] font-sans text-[16px] font-light leading-[1.7] text-[#55564F] sm:text-[17px]">
            {t.home.twoWorldsBody}
          </p>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#D9DBD5] pt-10 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="font-serif text-[26px] font-normal text-[#111111] sm:text-[28px]">
                {t.home.twoWorldsLeftTitle}
              </h3>
              <p className="mt-3 max-w-[48ch] font-sans text-[15px] font-light leading-[1.7] text-[#55564F] sm:text-[16px]">
                {t.home.twoWorldsLeftText}
              </p>
            </div>
            <div>
              <h3 className="font-serif text-[26px] font-normal text-[#111111] sm:text-[28px]">
                {t.home.twoWorldsRightTitle}
              </h3>
              <p className="mt-3 max-w-[48ch] font-sans text-[15px] font-light leading-[1.7] text-[#55564F] sm:text-[16px]">
                {t.home.twoWorldsRightText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DELIVERY & VISIT */}
      <section className="cv-auto bg-[#F7F8F6] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <NumberedDivider number={t.home.visitNumber} label={BUSINESS.city} />
          <ImageReveal className="mt-8">
            <h2 className="font-serif text-[clamp(32px,5vw,70px)] font-normal uppercase leading-[1.0] tracking-[-0.01em] text-[#111111]">
              {t.home.visitTitle}
            </h2>
          </ImageReveal>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#D9DBD5] pt-10 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-[28px] font-normal text-[#111111] sm:text-[30px]">
                  {t.home.visitDeliveryTitle}
                </h3>
                <p className="mt-3 max-w-[46ch] font-sans text-[15px] font-light leading-[1.7] text-[#55564F] sm:text-[16px]">
                  {t.home.visitDeliveryText}
                </p>
              </div>
              <div className="mt-6">
                <TextLink to="/delivery">{t.home.visitDeliveryCta}</TextLink>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-[28px] font-normal text-[#111111] sm:text-[30px]">
                  {t.home.visitTableTitle}
                </h3>
                <p className="mt-3 max-w-[46ch] font-sans text-[15px] font-light leading-[1.7] text-[#55564F] sm:text-[16px]">
                  {t.home.visitTableText}
                </p>
              </div>
              <div className="mt-6">
                <TextLink to="/reservations">{t.home.visitTableCta}</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLOSING */}
      <section className="cv-auto bg-[#FFFFFF] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 text-center sm:px-8 lg:px-12 xl:px-16">
          <ImageReveal>
            <h2 className="mx-auto max-w-[15ch] font-serif text-[clamp(34px,5.8vw,84px)] font-normal uppercase leading-[0.98] tracking-[-0.02em] text-[#111111]">
              {t.home.closingTitle}
            </h2>
            <p className="mt-5 font-sans text-[17px] font-light text-[#55564F] sm:text-[18px]">
              {t.home.closingSubtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href={BUSINESS.primaryOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#111111] px-8 text-[13px] font-medium tracking-[0.04em] text-[#FFFFFF] transition-colors hover:bg-[#1F4433]"
              >
                {t.nav.orderNow}
              </a>
              <Link
                to="/menu"
                onMouseEnter={() => prefetchRoute('/menu')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#111111] px-8 text-[13px] font-medium tracking-[0.04em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
              >
                {t.home.heroCta}
              </Link>
            </div>
          </ImageReveal>
        </div>
      </section>
    </PageTransition>
  );
}
