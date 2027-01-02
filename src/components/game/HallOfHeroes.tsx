import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Trophy } from 'lucide-react';
import { db, collection, query, orderBy, limit, onSnapshot } from '../../firebase';

interface Row {
  id: string;
  name: string;
  score: number;
}

/** The leaderboard on the game page: always visible, loaded from the database. */
export default function HallOfHeroes() {
  const { t } = useTranslation();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'game_scores'), orderBy('score', 'desc'), limit(10));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setFailed(false);
        setRows(
          snapshot.docs.map((d: any) => {
            const data = d.data();
            return { id: d.id, name: String(data.player_name ?? data.name ?? '?'), score: Number(data.score) || 0 };
          })
        );
      },
      (error) => {
        console.error('Could not load the Hall of Heroes:', error);
        setFailed(true);
      }
    );
    return () => unsubscribe();
  }, []);

  return (
    <div className="carpet-field mx-auto mt-6 max-w-xl rounded-2xl p-4 pt-6 text-white md:mt-10 md:p-8">
      <h2 className="mb-5 flex items-center justify-center gap-3 text-center text-[1.9rem] leading-tight text-brand-gold md:text-4xl">
        <Trophy size={24} strokeWidth={1.7} aria-hidden="true" />
        {t('heritagePage.runner.hall')}
      </h2>
      {failed ? (
        <p className="text-center text-base text-red-300">{t('heritagePage.runner.loadError')}</p>
      ) : rows === null ? (
        <p className="text-center text-base text-white/50">…</p>
      ) : rows.length === 0 ? (
        <p className="text-center text-base text-white/60 italic">{t('heritagePage.runner.noHeroes')}</p>
      ) : (
        <ol className="space-y-2.5">
          {rows.map((r, i) => (
            <li key={r.id} className="flex items-center justify-between rounded-xl bg-[#061C3F]/60 px-4 py-3">
              <span className="flex items-center gap-4 min-w-0">
                <span className={`w-6 text-center font-serif ${i === 0 ? 'text-2xl text-brand-gold' : i === 1 ? 'text-xl text-gray-300' : i === 2 ? 'text-lg text-amber-600' : 'text-white/80'}`}>{i + 1}</span>
                <span className="font-medium truncate">{r.name}</span>
              </span>
              <span className="text-[17px] font-semibold tabular-nums text-brand-gold">{r.score}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
