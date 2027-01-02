import type { PhotoId } from './photos';

/** Photos of the three projects on the donation page */
export const PROJECT_PHOTOS: Record<'preservation' | 'bridge' | 'exchange', { id: PhotoId; focus?: string }> = {
  preservation: { id: 'morin-khuur', focus: '50% 66%' },
  bridge: { id: 'mongolian-ger', focus: '50% 60%' },
  exchange: { id: 'bichig-script', focus: '66% 60%' },
};
