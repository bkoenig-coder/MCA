import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, ExternalLink, Plus, Search, Trash2 } from 'lucide-react';

export type LangState = 'ok' | 'copy' | 'missing';

export interface ContentRow {
  id: string;
  title: string;
  thumb?: string;
  meta: ReactNode;
  secondary?: ReactNode;
  href?: string;
  /** state of each language: ok = written, copy = text still in another language, missing = empty */
  langs: { mn: LangState; en: LangState; de: LangState; tr: LangState };
}

const CYRILLIC = /[Ѐ-ӿ]/;

/** ok if the language has its own text, copy if the field only holds Mongolian text, missing if empty. */
export function langState(lang: 'mn' | 'en' | 'de' | 'tr', text?: string): LangState {
  const t = (text || '').trim();
  if (!t) return 'missing';
  if (lang !== 'mn' && CYRILLIC.test(t)) return 'copy';
  return 'ok';
}

const chipStyle: Record<LangState, string> = {
  ok: 'bg-black text-white border-black',
  copy: 'bg-white text-black border-black',
  missing: 'bg-white text-neutral-600 border-neutral-400 line-through',
};
const chipHint: Record<LangState, string> = {
  ok: 'written',
  copy: 'not translated yet (still shows Mongolian text)',
  missing: 'empty',
};

/** One tidy list for news, events and gallery: thumbnail, title, details, language status and actions. */
export default function ContentList({
  rows,
  search,
  onSearch,
  searchPlaceholder,
  newLabel,
  onNew,
  onEdit,
  onDelete,
  emptyText,
  Icon,
  showLangs = true,
}: {
  rows: ContentRow[];
  search: string;
  onSearch: (v: string) => void;
  searchPlaceholder: string;
  newLabel: string;
  onNew: () => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  emptyText: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  showLangs?: boolean;
}) {
  return (
    <div className="bg-white border border-neutral-300 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border-b border-neutral-300">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-600" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-neutral-100 border border-neutral-300 text-base focus:ring-2 focus:ring-black/40 focus:bg-white outline-none transition-all text-black placeholder:text-neutral-600"
          />
        </div>
        <div className="flex items-center gap-4">
          <span className="text-base text-neutral-700">{rows.length} {rows.length === 1 ? 'item' : 'items'}</span>
          <button
            onClick={onNew}
            className="flex items-center gap-2 px-5 py-2.5 bg-black text-white hover:bg-neutral-700 font-semibold text-base transition-colors cursor-pointer"
          >
            <Plus size={16} /> {newLabel}
          </button>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="py-16 text-center">
          <Icon size={36} className="mx-auto text-neutral-400 mb-3" />
          <p className="text-neutral-700 text-base">{emptyText}</p>
          <button onClick={onNew} className="mt-4 px-5 py-2.5 bg-black text-white text-base font-semibold">
            {newLabel}
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-neutral-300">
          {rows.map((r) => (
            <li key={r.id} className="grid grid-cols-[72px_1fr] md:grid-cols-[104px_1fr_auto_auto] items-center gap-x-4 gap-y-2.5 p-4 hover:bg-neutral-100 transition-colors">
              <div className="w-[72px] md:w-[104px] aspect-[4/3] overflow-hidden bg-neutral-100 border border-neutral-300 flex items-center justify-center">
                {r.thumb ? <img src={r.thumb} alt="" loading="lazy" className="w-full h-full object-cover" /> : <Icon size={22} className="text-neutral-400" />}
              </div>

              <div className="min-w-0">
                <p className="font-head text-lg text-black leading-snug line-clamp-2">{r.title}</p>
                <p className="mt-1 text-sm text-neutral-700 flex flex-wrap items-center gap-x-3 gap-y-0.5">{r.meta}</p>
                {r.secondary && <p className="mt-0.5 text-sm text-neutral-600 truncate">{r.secondary}</p>}
              </div>

              {showLangs ? (
                <div className="hidden md:flex items-center gap-1" aria-label="Languages">
                  {(['mn', 'en', 'de', 'tr'] as const).map((l) => (
                    <span
                      key={l}
                      title={`${l.toUpperCase()}: ${chipHint[r.langs[l]]}`}
                      className={`w-8 text-center py-1 border text-sm font-bold ${chipStyle[r.langs[l]]}`}
                    >
                      {l.toUpperCase()}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="hidden md:block" />
              )}

              <div className="flex items-center gap-1.5 max-md:col-start-2">
                {r.href && (
                  <Link to={r.href} title="View on the website" className="p-2.5 text-neutral-700 hover:bg-neutral-200 hover:text-black max-md:order-last">
                    <ExternalLink size={16} />
                  </Link>
                )}
                <button onClick={() => onEdit(r.id)} title="Edit" className="flex items-center gap-1.5 px-3.5 py-2 border border-neutral-500 text-base font-semibold text-black hover:bg-black hover:text-white cursor-pointer">
                  <Edit3 size={14} /> Edit
                </button>
                <button onClick={() => onDelete(r.id)} title="Delete" className="p-2.5 text-red-700 hover:bg-red-50 cursor-pointer">
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {showLangs && rows.length > 0 && (
        <p className="px-4 py-3 border-t border-neutral-300 bg-neutral-100 text-sm text-neutral-700">
          Language boxes: <span className="font-semibold">black</span> = written, <span className="font-semibold">white</span> = still Mongolian text (not translated), <span className="font-semibold line-through">crossed out</span> = empty.
        </p>
      )}
    </div>
  );
}
