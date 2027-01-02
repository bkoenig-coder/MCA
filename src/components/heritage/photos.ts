export interface PhotoCredit {
  by: string;
  licence: string;
  licenceUrl?: string;
  /** File name on Wikimedia Commons. */
  file: string;
  /** Which part stays visible when the picture is cropped; 50% 35% if left out. */
  focus?: string;
}

/**
 * Photos of the Heritage page, all from Wikimedia Commons and cropped.
 * The picture itself is /media/heritage/traditions/<id>.jpg. To use another photo, replace the file, its
 * smaller copy for phones (/media/phone/<id>.webp, 720 pixels wide) and its credit.
 */
export const PHOTOS: Record<string, PhotoCredit> = {
  'naadam-festival': { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: 'BHT4687B.jpg' },
  'morin-khuur': { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: '0K8A1219.jpg' },
  'falconry': { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: '3Z3A3669.jpg' },
  'sacred-sites': { by: 'Mongolia Expeditions', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/', file: 'State_Worship_ovoo_-_panoramio.jpg' },
  'mongolian-ger': { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: '0K8A8764.jpg' },
  'khoomei-throat-singing': { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: '0K8A0377_copy.jpg' },
  'bichig-script': { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: '3Z3A3707.jpg' },
  'biyelgee-dance': { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: '0K8A9857.jpg' },
  'migration': { by: 'Arabsalam', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', file: 'Kh%C3%B6vsg%C3%B6l_Aimag19.JPG' },
  'camel-coaxing': { by: 'J. Bayarmagnai', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', file: '3Z3A1986.jpg', focus: '50% 0%' },
  'urtiin-duu': { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: '0K8A1178.jpg' },
  'airag': { by: 'Brücke-Osteuropa', licence: 'Public domain', file: 'Airag_1.JPG' },
  'shagai-shooting': { by: 'Bernard Gagnon', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: 'Naadam_2023,_Ulan_Bator_11.jpg' },
  'mongol-tuuli': { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: '0K8A6775.jpg' },
  'felt': { by: 'Tkn20', licence: 'CC BY 2.5', licenceUrl: 'https://creativecommons.org/licenses/by/2.5/', file: 'Yurt-construction-4.JPG' },
  'nauryz': { by: 'Altaihunters', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', file: 'Nauryz.JPG' },
  'tsuur': { by: 'Bilguun52', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', file: 'Tsuur.jpg' },
  'limbe': { by: 'Pierre André Leclercq', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', file: 'Oulan-Bator_.-_Th%C3%A9%C3%A2tre_National_concert_de_Musique_chants_et_danses_mongoles_(6).JPG' },
  'ethno-vet': { by: 'Vaiz Ha', licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0/', file: 'Transmongolie-490_(27644300042).jpg' },
  'deer-stones': { by: 'J. Bayarmagnai', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', file: 'Deer_Stone_Monuments_and_Related_Bronze_Age_Sites.jpg' },
};

export const photoSrc = (id: string) => `/media/heritage/traditions/${id}.jpg`;
export const photoPage = (photo: PhotoCredit) => `https://commons.wikimedia.org/wiki/File:${photo.file}`;
