import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Play } from 'lucide-react';
import { BUTTON_MAIN } from './PageParts';
import { PhotoBand } from './PhotoBand';

/** A wide picture that leads to the Steppe Runner game. */
export default function GameBanner() {
  const { t } = useTranslation();
  return (
    <PhotoBand photo="rider" focus="62% 40%" alt={t('heritagePage.game.previewAlt')} title={`${t('heritagePage.game.title')} ${t('heritagePage.game.titleNative')}`} text={t('heritagePage.game.blurb')}>
      <Link to="/game" className={BUTTON_MAIN}><Play size={19} aria-hidden="true" className="fill-current" /> {t('heritagePage.game.play')}</Link>
    </PhotoBand>
  );
}
