import { IMAGES } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { Plate } from '../components/Plate';
import { RoundButton } from '../components/RoundButton';
import { ImageReveal, NumberedDivider, PageTransition, Seo } from '../components/Primitives';

const CHAPTER_IMAGES = [
  {
    src: IMAGES.golGappe,
    alt: '"Gol gappe" shappe',
    crescent: 'marigold' as const,
    position: '38% 50%',
    scale: 1.24,
  },
  {
    src: IMAGES.masalaChai,
    alt: 'Saffron Chai',
    crescent: 'sand' as const,
    position: '50% 50%',
    scale: 1.18,
  },
  {
    src: IMAGES.samosaChaat,
    alt: "Samosa Chaat's Style",
    crescent: 'green' as const,
    position: '50% 50%',
    scale: 1.16,
  },
  {
    src: IMAGES.papdiChaat,
    alt: 'Paapi "Papdi Chaat"',
    crescent: 'ink' as const,
    position: '50% 50%',
    scale: 1.15,
  },
];

export default function StoryPage() {
  const { t } = useLanguage();

  return (
    <PageTransition>
      <Seo title={t.seo.storyTitle} description={t.seo.storyDesc} />

      <section className="bg-[#F7F8F6] pt-12 pb-14 sm:pt-16 sm:pb-20 md:pt-20 md:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <p className="mb-3 font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
            {t.story.eyebrow}
          </p>
          <h1 className="max-w-[15ch] font-serif text-[clamp(38px,7vw,92px)] font-normal uppercase leading-[0.98] tracking-[-0.02em] text-[#111111]">
            {t.story.title}
          </h1>
          <p className="mt-6 max-w-[56ch] font-sans text-[17px] font-light leading-[1.7] text-[#55564F] sm:text-[18px]">
            {t.story.intro}
          </p>
        </div>
      </section>

      {t.story.chapters.map((chapter, index) => {
        const img = CHAPTER_IMAGES[index];
        const isWhite = index % 2 === 0;
        const flip = index % 2 === 1;

        return (
          <section
            key={chapter.number}
            className={`${index > 0 ? 'cv-auto ' : ''}${isWhite ? 'bg-[#FFFFFF]' : 'bg-[#F7F8F6]'} py-16 sm:py-24 lg:py-28`}
          >
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
              <NumberedDivider number={chapter.number} label={chapter.label} />
              <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
                <ImageReveal
                  className={`lg:col-span-7 ${flip ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <h2 className="font-serif text-[clamp(30px,4.6vw,58px)] font-normal leading-[1.04] text-[#111111]">
                    {chapter.title}
                  </h2>
                  <p className="mt-5 max-w-[54ch] font-sans text-[16px] font-light leading-[1.75] text-[#55564F] sm:text-[17px]">
                    {chapter.body}
                  </p>
                  <blockquote className="mt-8 border-t border-[#D9DBD5] pt-6 font-serif text-[22px] italic leading-[1.35] text-[#111111] sm:text-[26px]">
                    “{chapter.quote}”
                  </blockquote>
                </ImageReveal>

                <ImageReveal
                  delay={0.08}
                  className={`flex justify-center lg:col-span-5 ${
                    flip ? 'lg:order-1 lg:justify-start' : 'lg:order-2 lg:justify-end'
                  }`}
                >
                  <Plate
                    src={img.src}
                    alt={img.alt}
                    sizeClass="w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] lg:w-[340px] lg:h-[340px]"
                    crescent={img.crescent}
                    crescentPosition={flip ? 'left' : 'right'}
                    imagePosition={img.position}
                    imageScale={img.scale}
                    priority={index === 0}
                  />
                </ImageReveal>
              </div>
            </div>
          </section>
        );
      })}

      <section className="cv-auto bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-center px-5 text-center sm:px-8 lg:px-12 xl:px-16">
          <RoundButton to="/menu" label={t.story.ctaLabel} />
        </div>
      </section>
    </PageTransition>
  );
}
