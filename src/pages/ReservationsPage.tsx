import { BUSINESS, IMAGES } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { Plate } from '../components/Plate';
import { Button, ImageReveal, PageTransition, Seo, TextLink } from '../components/Primitives';

export default function ReservationsPage() {
  const { t } = useLanguage();

  return (
    <PageTransition>
      <Seo title={t.seo.reservationsTitle} description={t.seo.reservationsDesc} />

      <section className="bg-[#F7F8F6] pt-12 pb-12 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <p className="mb-3 font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
            {t.reservations.eyebrow}
          </p>
          <h1 className="max-w-[14ch] font-serif text-[clamp(38px,7vw,92px)] font-normal uppercase leading-[0.98] tracking-[-0.02em] text-[#111111]">
            {t.reservations.title}
          </h1>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <ImageReveal className="lg:col-span-7">
              <div className="border-t border-[#111111] pt-8 sm:pt-10">
                <h2 className="font-serif text-[30px] font-normal leading-[1.1] text-[#111111] md:text-[40px]">
                  {t.reservations.noticeTitle}
                </h2>
                <p className="mt-5 max-w-[54ch] font-sans text-[16px] font-light leading-[1.7] text-[#55564F] sm:text-[17px]">
                  {t.reservations.noticeBody}
                </p>

                <dl className="mt-10 grid grid-cols-1 gap-8 border-t border-[#D9DBD5] pt-8 sm:grid-cols-2 sm:pt-10">
                  <div>
                    <dt className="font-sans text-[12px] uppercase tracking-[0.14em] text-[#55564F]">
                      {t.reservations.addressLabel}
                    </dt>
                    <dd className="mt-2 font-serif text-[24px] leading-[1.2] text-[#111111]">
                      {BUSINESS.street}
                      <br />
                      {BUSINESS.postalCode} {BUSINESS.city}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[12px] uppercase tracking-[0.14em] text-[#55564F]">
                      {t.reservations.hoursLabel}
                    </dt>
                    <dd className="mt-2 font-serif text-[24px] leading-[1.2] text-[#111111] tabular-nums">
                      {BUSINESS.hours.formatted}
                      <span className="mt-1 block font-sans text-[14px] font-light text-[#55564F]">
                        {t.reservations.daily}
                      </span>
                    </dd>
                  </div>
                </dl>

                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <Button href={BUSINESS.directionsUrl}>{t.reservations.directionsCta}</Button>
                  <TextLink to="/delivery">{t.reservations.orderCta}</TextLink>
                </div>
              </div>
            </ImageReveal>

            <ImageReveal delay={0.08} className="flex justify-center lg:col-span-5 lg:justify-end">
              <Plate
                src={IMAGES.masalaChai}
                alt="Saffron Chai"
                sizeClass="w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] lg:w-[320px] lg:h-[320px]"
                crescent="sand"
                crescentPosition="right"
                imageScale={1.18}
                priority
              />
            </ImageReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
