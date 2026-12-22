import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Dish } from '../data/menu';
import type { Language } from '../data/translations';
import { Plate } from './Plate';
import { TextLink } from './Primitives';

export function DishRow({ dish, language }: { dish: Dish; language: Language }) {
  const dietText = dish.diet
    ? language === 'pl'
      ? dish.diet === 'Vegan'
        ? 'Wegańskie'
        : 'Wegetariańskie'
      : dish.diet
    : null;

  return (
    <div className="group border-b border-[#D9DBD5] py-5 transition-colors duration-200 hover:border-[#111111] sm:py-6">
      <div className="flex items-start justify-between gap-4 sm:gap-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <h3 className="font-serif text-[20px] font-normal leading-[1.2] text-[#111111] sm:text-[24px] md:text-[26px]">
              {dish.name}
            </h3>
            {dietText && (
              <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#55564F] sm:text-[12px]">
                · {dietText}
              </span>
            )}
          </div>
          <p className="mt-1.5 max-w-[58ch] font-sans text-[15px] font-light leading-[1.6] text-[#55564F] sm:mt-2 sm:text-[16px]">
            {dish.description[language]}
          </p>
        </div>
        <div className="shrink-0 pt-0.5 text-right">
          <span className="font-sans text-[16px] font-normal text-[#111111] tabular-nums whitespace-nowrap sm:text-[18px] md:text-[20px]">
            {dish.price} zł
          </span>
        </div>
      </div>
    </div>
  );
}

export function DishFeature({
  dish,
  language,
  crescent = 'sand',
  crescentPosition = 'right',
}: {
  dish: Dish;
  language: Language;
  crescent?: 'sand' | 'ink' | 'green' | 'marigold' | 'none';
  crescentPosition?: 'left' | 'right' | 'top-left' | 'bottom-right' | 'bottom-left';
}) {
  return (
    <Link
      to="/menu#starters"
      className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      {dish.image && (
        <Plate
          src={dish.image}
          alt={dish.name}
          sizeClass="w-[200px] h-[200px] sm:w-[190px] sm:h-[190px] md:w-[220px] md:h-[220px] lg:w-[240px] lg:h-[240px]"
          crescent={crescent}
          crescentPosition={crescentPosition}
          imagePosition={dish.imagePosition}
          imageScale={dish.id === 'gol-gappe' ? 1.24 : 1.15}
        />
      )}
      <div className="mt-6 flex items-center gap-1.5 sm:mt-7">
        <h3 className="font-serif text-[20px] font-normal leading-[1.15] text-[#111111] sm:text-[22px]">
          {dish.name}
        </h3>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-[#111111] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
      <p className="mt-2 max-w-[28ch] font-sans text-[14px] font-light leading-[1.6] text-[#55564F] sm:text-[15px]">
        {dish.description[language]}
      </p>
      <p className="mt-2 font-sans text-[14px] font-normal text-[#111111] tabular-nums">
        {dish.price} zł
      </p>
    </Link>
  );
}

export function CategoryList({
  items,
}: {
  items: Array<{ label: string; to: string; meta?: string }>;
}) {
  return (
    <ul className="w-full border-t border-[#D9DBD5]">
      {items.map((item) => (
        <li key={item.to + item.label} className="border-b border-[#D9DBD5]">
          <Link
            to={item.to}
            className="group flex min-h-[54px] items-center justify-between gap-4 py-3.5 transition-colors duration-200 hover:text-[#55564F] sm:min-h-[58px] sm:py-4"
          >
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <span className="font-sans text-[15px] font-normal text-[#111111] transition-colors group-hover:text-[#55564F] sm:text-[17px]">
                {item.label}
              </span>
              {item.meta && (
                <span className="font-sans text-[13px] font-light text-[#55564F] tabular-nums">
                  {item.meta}
                </span>
              )}
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-[#111111] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function OfferPanel({
  title,
  description,
  conditions,
  validity,
  orderUrl,
  ctaLabel,
}: {
  title: string;
  description: string;
  conditions: string;
  validity: string;
  orderUrl: string;
  ctaLabel: string;
}) {
  return (
    <article className="border-t border-[#111111] py-10 md:grid md:grid-cols-12 md:gap-8">
      <div className="md:col-span-5">
        <p className="font-sans text-[12px] uppercase tracking-[0.14em] text-[#55564F]">
          {validity}
        </p>
        <h3 className="mt-3 font-serif text-[32px] leading-[1.05] text-[#111111]">{title}</h3>
      </div>
      <div className="mt-4 md:col-span-7 md:mt-0">
        <p className="max-w-[58ch] font-sans text-[17px] font-light leading-[1.7] text-[#111111]">
          {description}
        </p>
        <p className="mt-3 font-sans text-[14px] font-light text-[#55564F]">{conditions}</p>
        <div className="mt-6">
          <TextLink href={orderUrl}>{ctaLabel}</TextLink>
        </div>
      </div>
    </article>
  );
}
