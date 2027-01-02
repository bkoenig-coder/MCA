export type LangId = 'mn' | 'en' | 'de' | 'tr';

export const LANGS: Array<{ id: LangId; label: string; suffix: 'Mn' | 'En' | 'De' | 'Tr' }> = [
  { id: 'mn', label: 'Монгол', suffix: 'Mn' },
  { id: 'en', label: 'English', suffix: 'En' },
  { id: 'de', label: 'Deutsch', suffix: 'De' },
  { id: 'tr', label: 'Türkçe', suffix: 'Tr' },
];

/** Language switcher for the editors. A ✓ shows which languages already have text. */
export default function LangTabs<T extends LangId>({
  value,
  onChange,
  done,
  order = ['mn', 'en', 'de', 'tr'],
}: {
  value: T;
  onChange: (l: T) => void;
  done: Partial<Record<LangId, boolean>>;
  order?: LangId[];
}) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[13px] font-bold text-neutral-600 mr-1">Language</span>
      {order.map((id) => {
        const l = LANGS.find((x) => x.id === id)!;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id as T)}
            className={`px-4 py-1.5 text-sm font-bold border transition-all cursor-pointer ${
              value === id ? 'bg-black text-white border-black' : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
            }`}
          >
            {l.label} {done[id] ? '✓' : ''}
          </button>
        );
      })}
    </div>
  );
}
