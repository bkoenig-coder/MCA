import { useTranslation } from 'react-i18next';
import { PHOTOS, photoPage } from './photos';

/** "Photo: name, licence", linked to the original and to the licence as the licences ask. */
export function Credit({ id }: { id: string }) {
  const { t } = useTranslation();
  const { by, licence, licenceUrl } = PHOTOS[id];
  const link = 'underline underline-offset-2 hover:no-underline';
  return (
    <>
      {t('heritagePage.photo.label')}:{' '}
      <a href={photoPage(id)} target="_blank" rel="noopener noreferrer" className={link}>{by}</a>
      {', '}
      {licenceUrl ? <a href={licenceUrl} target="_blank" rel="noopener noreferrer" className={link}>{licence}</a> : t('heritagePage.photo.publicDomain')}
    </>
  );
}

/** All photo credits of the page in one list. */
export default function PhotoCredits() {
  const { t } = useTranslation();
  return (
    <details className="mt-10 text-sm text-slate-600">
      <summary className="cursor-pointer inline-flex items-center min-h-11 font-medium hover:text-brand-ink">{t('heritagePage.photo.credits')}</summary>
      <p className="mt-1 mb-3">{t('heritagePage.photo.source')}</p>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
        {Object.keys(PHOTOS).map((id) => (
          <li key={id}>
            <span className="text-brand-ink">{t(id === 'deer-stones' ? 'heritagePage.places.items.deer.name' : `heritagePage.trad.items.${id}.name`)}</span>
            <br />
            <Credit id={id} />
          </li>
        ))}
      </ul>
    </details>
  );
}
