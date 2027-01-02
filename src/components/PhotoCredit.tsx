import { useTranslation } from 'react-i18next';
import { PHOTOS, photoPage, type PhotoId } from '../data/photos';

/** "Photo: name, licence", linked to the original and to the licence, and a note that it was edited (cropped, light and contrast), as the licences ask. */
export function PhotoCredit({ id }: { id: PhotoId }) {
  const { t } = useTranslation();
  const photo = PHOTOS[id];
  if (!photo.by) return null;
  const link = 'underline underline-offset-2 hover:no-underline';
  const { by, licence = '', licenceUrl } = photo;
  return (
    <>
      {t('siteUi.photo.label')}:{' '}
      <a href={photoPage(photo)} target="_blank" rel="noopener noreferrer" className={link}>{by}</a>
      {', '}
      {licenceUrl ? <a href={licenceUrl} target="_blank" rel="noopener noreferrer" className={link}>{licence}</a> : t('siteUi.photo.publicDomain')}
      {licence.startsWith('CC BY') && `, ${t('siteUi.photo.changed')}`}
    </>
  );
}
