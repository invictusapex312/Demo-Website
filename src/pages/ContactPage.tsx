import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { Button, ImageReveal, PageTransition, Seo, TextLink } from '../components/Primitives';

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <PageTransition>
      <Seo title={t.seo.contactTitle} description={t.seo.contactDesc} />

      <section className="bg-[#F7F8F6] pt-12 pb-12 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <p className="mb-3 font-sans text-[12px] font-normal uppercase tracking-[0.14em] text-[#55564F]">
            {t.contact.eyebrow}
          </p>
          <h1 className="max-w-[14ch] font-serif text-[clamp(38px,7vw,92px)] font-normal uppercase leading-[0.98] tracking-[-0.02em] text-[#111111]">
            {t.contact.title}
          </h1>
          <p className="mt-5 max-w-[52ch] font-sans text-[16px] font-light leading-[1.7] text-[#55564F] sm:text-[17px]">
            {t.contact.intro}
          </p>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <ImageReveal className="space-y-8 lg:col-span-5">
              <dl className="divide-y divide-[#D9DBD5] border-y border-[#D9DBD5]">
                <div className="py-6 sm:py-7">
                  <dt className="font-sans text-[12px] uppercase tracking-[0.14em] text-[#55564F]">
                    {t.contact.addressLabel}
                  </dt>
                  <dd className="mt-2 font-serif text-[26px] leading-[1.2] text-[#111111] sm:text-[28px]">
                    {BUSINESS.street}
                    <br />
                    {BUSINESS.postalCode} {BUSINESS.city}
                  </dd>
                </div>

                <div className="py-6 sm:py-7">
                  <dt className="font-sans text-[12px] uppercase tracking-[0.14em] text-[#55564F]">
                    {t.contact.hoursLabel}
                  </dt>
                  <dd className="mt-2 font-serif text-[26px] leading-[1.2] text-[#111111] tabular-nums sm:text-[28px]">
                    {BUSINESS.hours.formatted}
                    <span className="mt-1 block font-sans text-[14px] font-light text-[#55564F] sm:text-[15px]">
                      {t.contact.daily}
                    </span>
                  </dd>
                </div>

                <div className="py-6 sm:py-7">
                  <dt className="font-sans text-[12px] uppercase tracking-[0.14em] text-[#55564F]">
                    {t.contact.orderHeading}
                  </dt>
                  <dd className="mt-2">
                    <p className="font-sans text-[15px] font-light leading-[1.6] text-[#55564F]">
                      {t.contact.orderBody}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-6">
                      {BUSINESS.platforms.map((platform) => (
                        <TextLink key={platform.id} href={platform.url}>
                          {platform.name}
                        </TextLink>
                      ))}
                    </div>
                  </dd>
                </div>
              </dl>

              <div>
                <Button href={BUSINESS.directionsUrl}>{t.contact.directionsCta}</Button>
              </div>
            </ImageReveal>

            <ImageReveal delay={0.1} className="lg:col-span-7">
              <div className="shimmer-surface aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#D9DBD5]">
                <iframe
                  title="Map showing Wynalazek 2/U10, 02-677 Warszawa"
                  src={BUSINESS.mapEmbedUrl}
                  loading="lazy"
                  className="relative z-10 h-full w-full grayscale contrast-[1.04]"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="mt-3 font-sans text-[13px] font-light text-[#55564F] tabular-nums">
                {BUSINESS.fullAddress} · {BUSINESS.hours.formatted}
              </p>
            </ImageReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
