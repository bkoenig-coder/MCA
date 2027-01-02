import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { EyebrowMark } from './MongolianDesign';
import { CreditLine } from './heritage/PhotoCredits';
import { HEADER_PHOTOS, type HeaderPhoto } from './headerPhotos';

/** Title of a page with a photo of Mongolia. The text always stands on dark blue, so it stays readable on any photo. */
export default function PageHeader({
  photo,
  tag,
  title,
  italic,
  subtitle,
  align = 'left',
  children,
}: {
  photo: HeaderPhoto;
  tag: string;
  title: string;
  italic?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  children?: ReactNode;
}) {
  const center = align === 'center';
  const picture = HEADER_PHOTOS[photo];
  return (
    <section className="relative overflow-hidden bg-brand-indigo text-white">
      {/* Phone and tablet: the photo on top and the text below it. Computer: the photo behind, on the right. */}
      <picture>
        <source media="(min-width: 640px)" srcSet={`/media/headers/${photo}.webp`} />
        <img
          src={`/media/headers/${photo}-phone.webp`}
          alt=""
          // @ts-ignore: fetchPriority is valid on img
          fetchPriority="high"
          className={`absolute top-0 right-0 w-full h-48 sm:h-72 lg:h-full object-cover ${center ? '' : 'lg:w-[66%]'}`}
          style={{ objectPosition: picture.focus }}
        />
      </picture>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[12.1rem] sm:h-[18.1rem] bg-gradient-to-b from-transparent via-brand-indigo/15 via-50% to-brand-indigo lg:hidden" />
      <div
        aria-hidden="true"
        className={`absolute inset-0 hidden lg:block ${center ? 'bg-brand-indigo/70' : 'bg-gradient-to-r from-brand-indigo from-34% via-brand-indigo/75 via-54% to-brand-indigo/5 to-85%'}`}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-[12.5rem] sm:pt-[18.5rem] pb-16 lg:py-20 lg:min-h-[400px] flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`w-full ${center ? 'text-center' : 'max-w-3xl'}`}
        >
          <div className={`flex items-center gap-4 mb-5 ${center ? 'justify-center' : ''}`}>
            <EyebrowMark />
            <span className="text-xs uppercase tracking-[0.18em] font-semibold text-brand-gold">{tag}</span>
            {center && <EyebrowMark />}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white leading-[1.1] tracking-tight">
            {title}
            {italic && <> <span className="italic text-brand-gold">{italic}</span></>}
          </h1>
          {subtitle && (
            <p className={`mt-5 text-base md:text-lg text-white/85 leading-relaxed ${center ? 'max-w-2xl mx-auto' : 'max-w-xl'}`}>{subtitle}</p>
          )}
          {children && <div className={`mt-8 ${center ? 'flex justify-center' : ''}`}>{children}</div>}
        </motion.div>
      </div>
      <p className="absolute z-10 right-3 lg:right-6 bottom-3 rounded bg-brand-indigo/70 px-2 py-1.5 text-xs leading-none text-white/90">
        <CreditLine photo={picture} />
      </p>
    </section>
  );
}
