export interface PhotoInfo {
  /** Width and height of the large copy */
  size: [number, number];
  /** Which part stays visible when the picture is cropped; the middle if left out. */
  focus?: string;
  /** Photographer, licence and file name on Wikimedia Commons. Left out for the association's own pictures. */
  by?: string;
  licence?: string;
  licenceUrl?: string;
  file?: string;
}

const CC0 = { licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };
const BY2 = { licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0/' };
const BY25 = { licence: 'CC BY 2.5', licenceUrl: 'https://creativecommons.org/licenses/by/2.5/' };
const BY3 = { licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const BYSA3 = { licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BYSA4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const BAYARMAGNAI = { by: 'J. Bayarmagnai', ...CC0 };

/**
 * The website's own photos, all made black and white. Each one is in public/media/photos in three widths:
 * <id>-small.webp (480 pixels), <id>-medium.webp (960) and <id>-large.webp (see `size`).
 * To use another photo, replace these three files and its entry here.
 */
const LIST = {
  // The nineteen traditions and the deer stones on the Heritage page
  'naadam-festival': { size: [1280, 855], focus: '80% 60%', ...BAYARMAGNAI, file: 'BHT4687B.jpg' },
  'morin-khuur': { size: [1280, 854], focus: '50% 62%', ...BAYARMAGNAI, file: '0K8A1219.jpg' },
  falconry: { size: [1920, 1280], focus: '36% 46%', ...BAYARMAGNAI, file: '3Z3A3669.jpg' },
  'sacred-sites': { size: [1920, 1440], focus: '70% 62%', by: 'Mongolia Expeditions', ...BY3, file: 'State_Worship_ovoo_-_panoramio.jpg' },
  'mongolian-ger': { size: [1280, 853], focus: '50% 55%', ...BAYARMAGNAI, file: '0K8A8764.jpg' },
  'khoomei-throat-singing': { size: [1280, 854], focus: '58% 25%', ...BAYARMAGNAI, file: '0K8A0377_copy.jpg' },
  'bichig-script': { size: [1920, 1280], focus: '62% 55%', ...BAYARMAGNAI, file: '3Z3A3707.jpg' },
  'biyelgee-dance': { size: [1920, 1280], focus: '50% 62%', ...BAYARMAGNAI, file: '0K8A9857.jpg' },
  migration: { size: [1920, 1440], focus: '62% 76%', by: 'Arabsalam', ...BYSA4, file: 'Kh%C3%B6vsg%C3%B6l_Aimag19.JPG' },
  'camel-coaxing': { size: [1400, 2100], focus: '50% 30%', by: 'J. Bayarmagnai', ...BYSA4, file: '3Z3A1986.jpg' },
  'urtiin-duu': { size: [1920, 1280], focus: '36% 42%', ...BAYARMAGNAI, file: '0K8A1178.jpg' },
  airag: { size: [1280, 720], by: 'Brücke-Osteuropa', licence: 'Public domain', file: 'Airag_1.JPG' },
  'shagai-shooting': { size: [1920, 1158], focus: '42% 45%', by: 'Bernard Gagnon', ...CC0, file: 'Naadam_2023,_Ulan_Bator_11.jpg' },
  'mongol-tuuli': { size: [1920, 1280], focus: '50% 60%', ...BAYARMAGNAI, file: '0K8A6775.jpg' },
  felt: { size: [1280, 849], focus: '50% 62%', by: 'Tkn20', ...BY25, file: 'Yurt-construction-4.JPG' },
  nauryz: { size: [1280, 1597], focus: '45% 62%', by: 'Altaihunters', ...BYSA3, file: 'Nauryz.JPG' },
  tsuur: { size: [800, 600], focus: '52% 30%', by: 'Bilguun52', ...BYSA4, file: 'Tsuur.jpg' },
  limbe: { size: [1280, 960], focus: '50% 30%', by: 'Pierre André Leclercq', ...BYSA4, file: 'Oulan-Bator_.-_Th%C3%A9%C3%A2tre_National_concert_de_Musique_chants_et_danses_mongoles_(6).JPG' },
  'ethno-vet': { size: [1920, 1276], focus: '50% 70%', by: 'Vaiz Ha', ...BY2, file: 'Transmongolie-490_(27644300042).jpg' },
  'deer-stones': { size: [1400, 2100], focus: '50% 42%', ...BAYARMAGNAI, file: 'Deer_Stone_Monuments_and_Related_Bronze_Age_Sites.jpg' },

  // Landscapes at the top of other pages
  herders: { size: [1920, 1151], focus: '50% 48%', by: 'Bernard Gagnon', ...CC0, file: 'Goats_in_Orkhon_Valley_02.jpg' },
  khoton: { size: [1920, 1440], focus: '50% 45%', by: 'Mongolia Expeditions', ...BY3, file: 'Khoton_lake_-_panoramio.jpg' },
  orkhon: { size: [1920, 1280], focus: '60% 60%', by: 'Jonashtand', ...BYSA4, file: '202408_Orkhon_Valley_01.jpg' },
  shiveet: { size: [1920, 1080], focus: '60% 60%', by: 'Mongolia Expeditions', ...BY3, file: 'Shiveet_Khairkhan_Mount_-_panoramio.jpg' },
  altai: { size: [1920, 1440], focus: '50% 45%', by: 'Mongolia Expeditions', ...BY3, file: 'Altai_Tavan_Bogd_-_Potanin_glacier_-_panoramio.jpg' },

  // The association's own pictures
  stage: { size: [1500, 946], focus: '50% 40%' },
  rider: { size: [1600, 679], focus: '50% 50%' },
} satisfies Record<string, PhotoInfo>;

export type PhotoId = keyof typeof LIST;
export const PHOTOS: Record<PhotoId, PhotoInfo> = LIST;

export const isPhotoId = (id: string): id is PhotoId => id in PHOTOS;
export const photoPage = (photo: PhotoInfo) => `https://commons.wikimedia.org/wiki/File:${photo.file}`;
