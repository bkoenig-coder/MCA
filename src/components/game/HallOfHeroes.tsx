import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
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
    <div className="mx-auto mt-10 max-w-3xl md:mt-16">
      <h2 className="title-3">{t('heritagePage.runner.hall')}</h2>
      {failed ? (
        <p className="mt-5">{t('heritagePage.runner.loadError')}</p>
      ) : rows === null ? (
        <p className="mt-5">…</p>
      ) : rows.length === 0 ? (
        <p className="mt-5">{t('heritagePage.runner.noHeroes')}</p>
      ) : (
        <ol className="mt-5 border-b-2 border-fg font-head md:mt-8">
          {rows.map((r, i) => (
            <li key={r.id} className="grid grid-cols-[3.4rem_minmax(0,1fr)_auto] items-baseline border-t-2 border-fg py-3 text-[1.5rem] leading-tight md:text-[1.8rem]">
              <span className="font-light tabular-nums">{i + 1}</span>
              <span className="truncate font-medium">{r.name}</span>
              <span className="font-medium tabular-nums">{r.score}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
