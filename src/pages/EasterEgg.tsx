import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import DioramaCanvas from '../components/diorama/DioramaCanvas';
import { TourGuide } from '../components/diorama/TourGuide';
import type { StopId } from '../components/diorama/world';
import { WRAP } from '../components/PageParts';
import { cn } from '../lib/utils';

/** The 3D culture tour as a page of its own, over the whole screen below the menu bar. */
export default function EasterEgg() {
  const { t } = useTranslation();
  const [focus, setFocus] = useState<StopId | null>(null);
  return (
    <div className="on-black flex h-screen flex-col overflow-hidden pt-[calc(5.75rem+var(--strip,0px))] supports-[height:100svh]:h-[100svh] short:pt-[4.1rem] lg:pt-[calc(7.75rem+var(--strip,0px))]">
      <div className="relative min-h-0 flex-1">
        <DioramaCanvas focus={focus} onFocus={setFocus} full />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(#0000_45%,#000c_76%,#000)] lg:bg-[linear-gradient(90deg,#000a,#0000_42%),linear-gradient(#0000_62%,#000b)]" />
        <div className={cn(WRAP, 'pointer-events-none relative flex h-full flex-col justify-end pb-6 sm:pb-9 lg:pb-12')}>
          <TourGuide focus={focus} onFocus={setFocus} className="pointer-events-none max-w-[33rem] max-sm:[&_ol]:hidden [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
            <h1 className="title-3">{t('siteUi.home.tour')}</h1>
            <p className="mt-3">
              <span className="pointer-coarse:hidden">{t('siteUi.diorama.hintMouse')}</span>
              <span className="hidden pointer-coarse:inline">{t('siteUi.diorama.hintTouch')}</span>
            </p>
          </TourGuide>
        </div>
      </div>
    </div>
  );
}
