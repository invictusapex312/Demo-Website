import { useState } from 'react';
import { motion } from 'framer-motion';

export type CrescentTone = 'sand' | 'ink' | 'green' | 'marigold' | 'none';
export type CrescentPosition = 'left' | 'right' | 'top-left' | 'bottom-right' | 'bottom-left';

interface PlateProps {
  src: string;
  alt: string;
  sizeClass?: string;
  crescent?: CrescentTone;
  crescentPosition?: CrescentPosition;
  imagePosition?: string;
  imageScale?: number;
  priority?: boolean;
  className?: string;
}

const CRESCENT_COLORS: Record<Exclude<CrescentTone, 'none'>, string> = {
  sand: '#D9C08F',
  ink: '#181818',
  green: '#1F4433',
  marigold: '#F9A826',
};

const CRESCENT_OFFSETS: Record<CrescentPosition, string> = {
  left: '-left-[6.5%] top-[3.5%]',
  right: '-right-[6.5%] bottom-[3.5%]',
  'top-left': '-left-[5.5%] -top-[4.5%]',
  'bottom-right': '-right-[5%] -bottom-[5%]',
  'bottom-left': '-left-[5%] -bottom-[5%]',
};

export function Plate({
  src,
  alt,
  sizeClass = 'w-64 h-64',
  crescent = 'sand',
  crescentPosition = 'left',
  imagePosition = '50% 50%',
  imageScale = 1.16,
  priority = false,
  className = '',
}: PlateProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.03, rotate: crescentPosition === 'right' ? 2 : -2 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`relative shrink-0 aspect-square will-change-transform ${sizeClass} ${className}`}
    >
      {crescent !== 'none' && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-full opacity-90 ${CRESCENT_OFFSETS[crescentPosition]}`}
          style={{ backgroundColor: CRESCENT_COLORS[crescent] }}
        />
      )}
      <div
        className={`relative z-10 h-full w-full overflow-hidden rounded-full bg-[#ECEEE9] shadow-[0_24px_56px_-22px_rgba(17,17,17,0.2)] ring-1 ring-black/[0.03] ${
          !loaded && !failed ? 'shimmer-surface' : ''
        }`}
      >
        {failed ? (
          <div className="flex h-full w-full items-center justify-center bg-[#ECEEE9] px-4 text-center text-[11px] uppercase tracking-[0.14em] text-[#55564F]">
            {alt}
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            width={600}
            height={600}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-opacity duration-500 ease-out ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              objectPosition: imagePosition,
              transform: `scale(${imageScale})`,
            }}
          />
        )}
      </div>
    </motion.div>
  );
}

interface InlinePlateProps {
  src: string;
  alt: string;
  imagePosition?: string;
}

export function InlinePlate({ src, alt, imagePosition = '50% 50%' }: InlinePlateProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={`relative inline-flex items-center justify-center align-middle mx-1.5 sm:mx-2.5 md:mx-4 -mt-1 md:-mt-2.5 h-[0.76em] w-[0.76em] shrink-0 overflow-hidden rounded-full border border-[#D9DBD5] bg-[#ECEEE9] shadow-[0_12px_28px_-10px_rgba(17,17,17,0.2)] ${
        !loaded && !failed ? 'shimmer-surface' : ''
      }`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          width={160}
          height={160}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover scale-[1.28] transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ objectPosition: imagePosition }}
        />
      ) : (
        <span className="sr-only">{alt}</span>
      )}
    </span>
  );
}
