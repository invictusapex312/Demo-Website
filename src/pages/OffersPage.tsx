import { BUSINESS, IMAGES } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { Plate } from '../components/Plate';
import { OfferPanel } from '../components/DishComponents';
import { Button, ImageReveal, PageTransition, Seo, TextLink } from '../components/Primitives';

export default function OffersPage() {
  const { t } = useLanguage();
  const hasOffers = BUSINESS.offers.length > 0;

  return (
    <PageTransition>
      <Seo title={t.seo.offersTitle} description={t.seo.offersDesc} />

      <section className="bg-[#F7F8F6] pt-12 pb-12 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <p className="mb-3 font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
            {t.offers.eyebrow}
          </p>
          <h1 className="max-w-[14ch] font-serif text-[clamp(38px,7vw,92px)] font-normal uppercase leading-[0.98] tracking-[-0.02em] text-[#111111]">
            {t.offers.title}
          </h1>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          {hasOffers ? (
            <div>
              {BUSINESS.offers.map((offer) => (
                <OfferPanel
                  key={offer.id}
                  title={offer.title}
                  description={offer.description}
                  conditions={offer.conditions}
                  validity={offer.validity}
                  orderUrl={offer.orderUrl}
                  ctaLabel={t.nav.orderNow}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <ImageReveal className="lg:col-span-7">
                <div className="border-t border-[#D9DBD5] pt-8 sm:pt-10">
                  <h2 className="font-serif text-[clamp(30px,4.5vw,54px)] font-normal leading-[1.06] text-[#111111]">
                    {t.offers.emptyHeading}
                  </h2>
                  <p className="mt-5 max-w-[50ch] font-sans text-[16px] font-light leading-[1.7] text-[#55564F] sm:text-[17px]">
                    {t.offers.emptyBody}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <Button to="/menu">{t.offers.exploreMenu}</Button>
                  </div>
                  <p className="mt-8 font-sans text-[15px] font-light text-[#55564F]">
                    {t.offers.checkPlatforms}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-6">
                    {BUSINESS.platforms.map((platform) => (
                      <TextLink key={platform.id} href={platform.url}>
                        {platform.name}
                      </TextLink>
                    ))}
                  </div>
                </div>
              </ImageReveal>

              <ImageReveal delay={0.08} className="flex justify-center lg:col-span-5 lg:justify-end">
                <Plate
                  src={IMAGES.alooTikki}
                  alt="Aloo Tikki Chaat"
                  sizeClass="w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] lg:w-[320px] lg:h-[320px]"
                  crescent="sand"
                  crescentPosition="right"
                  imageScale={1.16}
                  priority
                />
              </ImageReveal>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
