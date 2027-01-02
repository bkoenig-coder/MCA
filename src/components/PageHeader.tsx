import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { MeanderBand } from './MongolianDesign';
import { Cloud } from './Clouds';
import { CreditLine } from './heritage/PhotoCredits';
import { HEADER_PHOTOS, type HeaderPhoto } from './headerPhotos';

/** Title of a page with a photo of Mongolia, closed off by the woven border. The text always stands on deep blue, so it stays readable on any photo. */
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
  /** Second part of the title */
  italic?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  children?: ReactNode;
}) {
  const { t } = useTranslation();
  const center = align === 'center'; // computers only: on phones and tablets the words always start on the left
  const picture = HEADER_PHOTOS[photo];
  return (
    <>
      <section className="relative overflow-hidden bg-brand-indigo text-white">
        {/* Phone and tablet: the photo on top and the text below it. Computer: the photo behind, on the right. */}
        <picture>
          <source media="(min-width: 640px)" srcSet={`/media/headers/${photo}.webp`} />
          <img
            src={`/media/headers/${photo}-phone.webp`}
            alt=""
            // @ts-ignore: fetchPriority is valid on img
            fetchPriority="high"
            className={`absolute top-0 right-0 w-full h-56 sm:h-80 max-lg:short:h-44 lg:h-full object-cover ${center ? '' : 'lg:w-[74%]'}`}
            style={{ objectPosition: picture.focus }}
          />
        </picture>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[14.1rem] sm:h-[20.1rem] short:h-[11.1rem] bg-gradient-to-b from-transparent from-55% to-brand-indigo lg:hidden" />
        <div
          aria-hidden="true"
          className={`absolute inset-0 hidden lg:block ${center ? 'bg-gradient-to-b from-brand-indigo/55 to-brand-indigo/80' : 'bg-gradient-to-r from-brand-indigo from-26% via-brand-indigo/70 via-48% to-transparent to-76%'}`}
        />
        <Cloud shape="drift" pace={18} className="-right-8 top-[8.6rem] w-44 sm:top-[13.5rem] sm:w-64 short:top-[5.5rem] short:w-44 lg:hidden" />
        <Cloud shape="bank" pace={21} flip className="-bottom-3 right-[3%] hidden w-[21rem] lg:block" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-[12.75rem] sm:pt-[19.5rem] max-lg:short:pt-[8.5rem] pb-14 sm:pb-16 lg:py-20 lg:min-h-[460px] flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`w-full max-w-3xl ${center ? 'lg:max-w-none lg:text-center' : ''}`}
          >
            <p className="mb-2 text-[15px] text-white/85 sm:mb-4">
              <Link to="/" className="inline-block py-1 underline-offset-4 hover:underline">{t('nav.home')}</Link>
              <span aria-hidden="true" className="mx-2 text-brand-gold">/</span>
              {tag}
            </p>
            <h1 className="max-sm:long-words text-[2.6rem] sm:text-6xl lg:text-7xl font-serif font-semibold text-white leading-[1.04] text-balance">
              {title}{italic && ` ${italic}`}
            </h1>
            {subtitle && (
              <p className={`mt-4 max-w-xl text-pretty text-[17px] leading-relaxed text-white/90 sm:mt-5 sm:text-lg md:text-xl ${center ? 'lg:mx-auto lg:max-w-2xl' : ''}`}>{subtitle}</p>
            )}
            {children && <div className={`mt-6 sm:mt-8 ${center ? 'lg:flex lg:justify-center' : ''}`}>{children}</div>}
          </motion.div>
        </div>
        <p className="absolute z-10 inset-x-0 bottom-3 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-[13px] sm:text-sm leading-none text-white/75">
          <CreditLine photo={picture} />
        </p>
      </section>
      <MeanderBand className="relative z-10" />
    </>
  );
}
