import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { PhotoId } from '../data/photos';
import { cn } from '../lib/utils';
import { KeyLine } from './MongolianDesign';
import { WRAP } from './PageParts';
import { SitePhoto } from './Photo';
import { PhotoCredit } from './PhotoCredit';

/** Top of a page: a photo from edge to edge, with the title low on it. The photo fades into black, so the words stay readable on any picture. */
export default function PageHeader({
  photo,
  focus,
  tag,
  title,
  subtitle,
  children,
}: {
  photo: PhotoId;
  /** Which part of the photo stays visible, if not the usual one */
  focus?: string;
  /** Name of the page in the line above the title */
  tag: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <>
      <section data-photo-top className="on-black relative overflow-hidden">
        <SitePhoto id={photo} focus={focus} eager sizes="(max-width: 639px) 80vw, 100vw" className="absolute inset-x-0 top-0 h-[25rem] w-full sm:h-full" />
        {/* Phones: the photo fills the upper part and runs out into black. Larger screens: it lies behind everything. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[25.1rem] bg-[linear-gradient(#000c,#0009_14%,#0000_36%,#0000_44%,#000a_76%,#000)] sm:h-full sm:bg-[linear-gradient(#000c,#0008_12%,#0002_26%,#0001_36%,#000a_74%,#000e),linear-gradient(90deg,#000a,#0005_42%,#0000_68%)]" />

        <div className={cn(WRAP, 'relative flex min-h-[35rem] flex-col justify-end pb-9 pt-[16.5rem] sm:min-h-[38rem] sm:pb-14 short:min-h-0 short:pt-40 lg:min-h-[min(47rem,92vh)] lg:pb-16')}>
          <p className="text-base">
            <Link to="/" className="inline-block py-2 font-semibold underline-offset-4 hover:underline">{t('nav.home')}</Link>
            <span aria-hidden="true" className="mx-2.5">/</span>
            {tag}
          </p>
          <h1 className="title-1 mt-1 max-w-[13em] text-balance max-sm:long-words">{title}</h1>
          {subtitle && <p className="mt-3 max-w-[34em] text-pretty sm:mt-5 sm:text-xl">{subtitle}</p>}
          {children && <div className="mt-6 sm:mt-8">{children}</div>}
          <p className="mt-7 text-xs text-white/75 empty:hidden sm:mt-9"><PhotoCredit id={photo} /></p>
        </div>
      </section>
      <KeyLine />
    </>
  );
}
