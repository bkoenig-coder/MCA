/** Title of a page section with an optional intro. */
export default function SectionHeading({ title, intro, dark }: { title: string; intro?: string; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 className={`text-2xl md:text-3xl ${dark ? 'text-white' : 'text-brand-ink'}`}>{title}</h2>
      {intro && <p className={`mt-3 text-base md:text-lg leading-relaxed ${dark ? 'text-white/85' : 'text-slate-700'}`}>{intro}</p>}
    </div>
  );
}
