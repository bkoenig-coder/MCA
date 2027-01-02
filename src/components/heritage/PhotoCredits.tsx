import { useTranslation } from 'react-i18next';
import type { PhotoId } from '../../data/photos';
import { PhotoCredit } from '../PhotoCredit';
import { TRADITIONS } from './traditions';

const SHOWN: PhotoId[] = [...TRADITIONS.map((x) => x.id), 'deer-stones'];

/** All photo credits of the page in one list that opens with a tap. */
export default function PhotoCredits() {
  const { t } = useTranslation();
  return (
    <details className="text-sm text-fg/80">
      <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold underline underline-offset-4 hover:no-underline">{t('heritagePage.photo.credits')}</summary>
      <p className="mb-5 mt-2">{t('heritagePage.photo.source')}</p>
      <ul className="grid gap-x-10 gap-y-4 pb-5 sm:grid-cols-2 lg:grid-cols-3">
        {SHOWN.map((id) => (
          <li key={id}>
            <span className="font-semibold text-fg">{t(id === 'deer-stones' ? 'heritagePage.places.items.deer.name' : `heritagePage.trad.items.${id}.name`)}</span>
            <br />
            <PhotoCredit id={id} />
          </li>
        ))}
      </ul>
    </details>
  );
}
