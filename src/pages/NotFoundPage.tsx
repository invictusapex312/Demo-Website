import { IMAGES } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { Plate } from '../components/Plate';
import { Button, PageTransition, Seo } from '../components/Primitives';

export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <PageTransition>
      <Seo title={t.seo.notFoundTitle} description={t.seo.notFoundDesc} />
      <section className="flex min-h-[72vh] items-center bg-[#F7F8F6] py-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center px-5 text-center md:px-16">
          <Plate
            src={IMAGES.golGappe}
            alt="Gol gappe"
            sizeClass="w-[200px] h-[200px] md:w-[240px] md:h-[240px]"
            crescent="sand"
            crescentPosition="right"
            imagePosition="38% 50%"
            imageScale={1.24}
          />
          <p className="mt-10 font-sans text-[13px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
            {t.notFound.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(34px,5.4vw,68px)] font-normal leading-[1.04] text-[#111111]">
            {t.notFound.title}
          </h1>
          <p className="mt-4 max-w-[46ch] font-sans text-[16px] font-light leading-[1.7] text-[#55564F]">
            {t.notFound.body}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/">{t.notFound.homeCta}</Button>
            <Button to="/menu" variant="outline">
              {t.notFound.menuCta}
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
