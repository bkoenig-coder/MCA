import { EyebrowMark } from '../MongolianDesign';

/** Small gold line, label, title and an optional intro, as used at the top of a page section. */
export default function SectionHeading({ eyebrow, title, intro, dark }: { eyebrow: string; title: string; intro?: string; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-4 mb-3">
        <EyebrowMark />
        <span className={`text-xs uppercase tracking-[0.18em] font-semibold ${dark ? 'text-brand-gold' : 'text-brand-gold-deep'}`}>{eyebrow}</span>
      </div>
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif leading-tight text-balance ${dark ? 'text-white' : 'text-brand-ink'}`}>{title}</h2>
      {intro && <p className={`mt-4 text-base md:text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-slate-600'}`}>{intro}</p>}
    </div>
  );
}
