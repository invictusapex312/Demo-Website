import { ArrowUpRight } from 'lucide-react';
import { BUSINESS, IMAGES } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { Plate } from '../components/Plate';
import { ImageReveal, NumberedDivider, PageTransition, Seo } from '../components/Primitives';

export default function DeliveryPage() {
  const { t } = useLanguage();

  return (
    <PageTransition>
      <Seo title={t.seo.deliveryTitle} description={t.seo.deliveryDesc} />

      <section className="bg-[#F7F8F6] pt-12 pb-12 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="mb-3 font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
                {t.delivery.eyebrow}
              </p>
              <h1 className="font-serif text-[clamp(38px,6.8vw,90px)] font-normal uppercase leading-[0.98] tracking-[-0.02em] text-[#111111]">
                {t.delivery.title}
              </h1>
              <p className="mt-5 max-w-[54ch] font-sans text-[16px] font-light leading-[1.7] text-[#55564F] sm:text-[17px]">
                {t.delivery.intro}
              </p>
            </div>
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <Plate
                src={IMAGES.vadaPav}
                alt='Our "Vada Pav"'
                sizeClass="w-[228px] h-[228px] sm:w-[276px] sm:h-[276px] lg:w-[300px] lg:h-[300px]"
                crescent="green"
                crescentPosition="left"
                imageScale={1.16}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Delivery vs Collection */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
            <ImageReveal>
              <NumberedDivider number="01" />
              <h2 className="mt-6 font-serif text-[30px] font-normal text-[#111111] sm:text-[34px]">
                {t.delivery.choiceDeliveryTitle}
              </h2>
              <p className="mt-4 max-w-[48ch] font-sans text-[15px] font-light leading-[1.7] text-[#55564F] sm:text-[16px]">
                {t.delivery.choiceDeliveryBody}
              </p>
            </ImageReveal>

            <ImageReveal delay={0.08}>
              <NumberedDivider number="02" />
              <h2 className="mt-6 font-serif text-[30px] font-normal text-[#111111] sm:text-[34px]">
                {t.delivery.choiceCollectionTitle}
              </h2>
              <p className="mt-4 max-w-[48ch] font-sans text-[15px] font-light leading-[1.7] text-[#55564F] sm:text-[16px]">
                {t.delivery.choiceCollectionBody}
              </p>
            </ImageReveal>
          </div>

          {/* Verified platform links */}
          <div className="mt-16 border-t border-[#D9DBD5] pt-12 md:mt-20 md:pt-14">
            <h2 className="font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
              {t.delivery.platformsHeading}
            </h2>

            <div className="mt-6 divide-y divide-[#D9DBD5] border-y border-[#D9DBD5]">
              {BUSINESS.platforms.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-3 py-7 transition-colors hover:text-[#55564F] sm:flex-row sm:items-center sm:justify-between sm:py-8"
                >
                  <div>
                    <h3 className="font-serif text-[30px] font-normal text-[#111111] md:text-[40px]">
                      {platform.name}
                    </h3>
                    <p className="mt-1 font-sans text-[15px] font-light text-[#55564F] sm:text-[16px]">
                      {t.delivery[platform.labelKey]}
                    </p>
                  </div>
                  <span className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-[#111111] px-6 text-[13px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors group-hover:bg-[#1F4433] sm:self-center">
                    <span>{t.delivery.visitStore}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-8 max-w-[60ch] font-sans text-[14px] font-light leading-[1.6] text-[#55564F]">
              {t.delivery.note}
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
