/** Title and an optional intro, as used at the top of a page section. */
export default function SectionHeading({ title, intro, dark, className = '' }: { title: string; intro?: string; dark?: boolean; className?: string }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className={`text-[2.15rem] md:text-5xl lg:text-[3.5rem] font-serif font-semibold leading-[1.06] text-balance ${dark ? 'text-white' : 'text-brand-ink'}`}>{title}</h2>
      {intro && <p className={`mt-3 md:mt-4 text-[17px] md:text-lg leading-relaxed ${dark ? 'text-white/85' : 'text-slate-700'}`}>{intro}</p>}
    </div>
  );
}
