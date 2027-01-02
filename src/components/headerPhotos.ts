import type { PhotoCredit } from './heritage/photos';

/**
 * Photos behind the page titles, all from Wikimedia Commons and cropped.
 * The pictures are /media/headers/<id>.webp (large) and <id>-phone.webp (small).
 */
export const HEADER_PHOTOS = {
  falcon: { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: '3Z3A3669.jpg', focus: '50% 40%' },
  herders: { by: 'Bernard Gagnon', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: 'Goats_in_Orkhon_Valley_02.jpg', focus: '50% 52%' },
  khoton: { by: 'Mongolia Expeditions', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/', file: 'Khoton_lake_-_panoramio.jpg', focus: '50% 50%' },
  orkhon: { by: 'Jonashtand', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', file: '202408_Orkhon_Valley_01.jpg', focus: '50% 45%' },
  ovoo: { by: 'Mongolia Expeditions', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/', file: 'State_Worship_ovoo_-_panoramio.jpg', focus: '50% 55%' },
  script: { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: '3Z3A3707.jpg', focus: '50% 55%' },
  shiveet: { by: 'Mongolia Expeditions', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/', file: 'Shiveet_Khairkhan_Mount_-_panoramio.jpg', focus: '50% 70%' },
  altai: { by: 'Mongolia Expeditions', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/', file: 'Altai_Tavan_Bogd_-_Potanin_glacier_-_panoramio.jpg', focus: '50% 40%' },
} satisfies Record<string, PhotoCredit>;

export type HeaderPhoto = keyof typeof HEADER_PHOTOS;
