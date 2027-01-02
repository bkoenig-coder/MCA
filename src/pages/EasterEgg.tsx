import { useTranslation } from 'react-i18next';
import DioramaCanvas from '../components/diorama/DioramaCanvas';

/** The 3D culture tour as a page of its own. */
export default function EasterEgg() {
  const { t } = useTranslation();
  return (
    <div className="w-full h-screen supports-[height:100svh]:h-[100svh] relative overflow-hidden">
      <h1 className="sr-only">{t('siteUi.home.tour')}</h1>
      <DioramaCanvas full />
    </div>
  );
}
