import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { partners } from '../data/partners';
import { cn } from '../lib/utils';

/**
 * The partners' logos in a row that moves slowly from right to left. Each logo opens the partner's own website.
 * The row exists twice, one behind the other, so it runs on without a gap. It stops under the mouse, for the keyboard and
 * with the button; visitors who asked for less motion see all logos standing still.
 */
export default function PartnerLogos({ className }: { className?: string }) {
  const { t } = useTranslation();
  const [paused, setPaused] = useState(false);
  const label = t(paused ? 'siteUi.partnerRow.play' : 'siteUi.partnerRow.pause');
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className={cn('flex shrink-0 justify-center', copy ? 'motion-reduce:hidden' : 'motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-8')}>
      {partners.map((partner) => (
        <li key={partner.name} className="w-[9.5rem] shrink-0 px-3 md:w-[13.5rem] md:px-6">
          <a href={partner.url} target="_blank" rel="noopener noreferrer" title={partner.name} tabIndex={copy ? -1 : undefined} className="group block text-center">
            <span className="flex h-[4.5rem] items-center justify-center md:h-24">
              <img src={partner.logo} alt="" decoding="async" className="h-full w-full object-contain mix-blend-multiply transition-opacity group-hover:opacity-65" />
            </span>
            <span className="mt-3 block text-pretty text-sm leading-snug underline-offset-4 group-hover:underline max-sm:text-xs">{partner.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={className}>
      <div className="-mx-[1.15rem] overflow-hidden py-1 [mask-image:linear-gradient(90deg,#0000,#000_7%,#000_93%,#0000)] motion-reduce:[mask-image:none] sm:-mx-8 lg:-mx-12" onBlur={(e) => { e.currentTarget.scrollLeft = 0; }}>
        <div className="logo-row flex w-max motion-reduce:w-full" style={paused ? { animationPlayState: 'paused' } : undefined}>
          {row(false)}
          {row(true)}
        </div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={label} title={label} className="mx-auto mt-3 grid h-11 w-11 place-items-center text-fg/60 hover:text-fg motion-reduce:hidden">
        {paused ? <Play size={17} className="fill-current" aria-hidden="true" /> : <Pause size={17} className="fill-current" aria-hidden="true" />}
      </button>
    </div>
  );
}
