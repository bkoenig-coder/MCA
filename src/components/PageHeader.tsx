import { ReactNode } from 'react';
import { CloudGroup } from './Clouds';
import { MeanderBand } from './MongolianDesign';
import { CreditLine } from './heritage/PhotoCredits';
import { HEADER_PHOTOS, type HeaderPhoto } from './headerPhotos';

/** Title of a page, its introduction and the clouds; on some pages one photo of Mongolia below. Nothing is written over the photo. */
export default function PageHeader({
  title,
  subtitle,
  photo,
  children,
}: {
  title: string;
  subtitle?: string;
  photo?: HeaderPhoto;
  children?: ReactNode;
}) {
  return (
    <header className="bg-white">
      <div className="relative overflow-hidden bg-[#E3EFFA]">
        <div className="relative mx-auto grid max-w-7xl gap-x-10 px-6 lg:min-h-[19rem] lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="relative z-10 pt-9 pb-6 md:pt-12 lg:col-span-7 lg:py-12">
            <h1 className="text-[2.1rem] md:text-5xl">{title}</h1>
            {subtitle && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-800">{subtitle}</p>}
            {children && <div className="mt-6">{children}</div>}
          </div>
          <CloudGroup className="relative mb-5 ml-auto h-24 w-60 sm:h-32 sm:w-80 lg:col-span-5 lg:mb-0 lg:h-[14.5rem] lg:w-full" />
        </div>
      </div>
      <MeanderBand />
      {photo && (
        <figure>
          <picture>
            <source media="(min-width: 640px)" srcSet={`/media/headers/${photo}.webp`} />
            <img
              src={`/media/headers/${photo}-phone.webp`}
              alt=""
              // @ts-ignore: fetchPriority is valid on img
              fetchPriority="high"
              className="h-52 w-full object-cover sm:h-72 lg:h-[24rem]"
              style={{ objectPosition: HEADER_PHOTOS[photo].focus }}
            />
          </picture>
          <figcaption className="mx-auto max-w-7xl px-6 py-2.5 text-sm text-slate-600 lg:px-8">
            <CreditLine photo={HEADER_PHOTOS[photo]} />
          </figcaption>
        </figure>
      )}
    </header>
  );
}
