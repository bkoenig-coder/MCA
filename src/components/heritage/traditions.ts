export type TraditionCategory = 'music' | 'feast' | 'craft' | 'steppe';

export interface Tradition {
  id: string;
  category: TraditionCategory;
  /** Year on UNESCO's list, and whether it is the list of traditions in need of urgent safeguarding. */
  year: number;
  urgent?: boolean;
  /** Address of the entry on ich.unesco.org, after /en/. */
  unesco: string;
  /** Leave empty until there is a fitting photo: the card then shows a drawing (see TraditionArt.tsx). */
  photo?: string;
  /** Where the photo should stay centred when it is cropped. */
  focus?: string;
  /** Photo credit, e.g. 'Name / Unsplash'. */
  credit?: string;
  /** True when trad.items.<id> also has the two short facts f1 and f2. */
  facts?: boolean;
}

/** All 19 entries of Mongolia on UNESCO's lists of intangible heritage (https://ich.unesco.org/en/state/mongolia-MN). */
export const TRADITIONS: Tradition[] = [
  { id: 'naadam-festival', category: 'feast', year: 2010, unesco: 'RL/naadam-mongolian-traditional-festival-00395', photo: '/media/heritage/naadam-wrestling.jpg', focus: '40% 45%', facts: true },
  { id: 'morin-khuur', category: 'music', year: 2008, unesco: 'RL/traditional-music-of-the-morin-khuur-00068', photo: '/media/heritage/morin-khuur.jpg', focus: '50% 0%', facts: true },
  { id: 'falconry', category: 'steppe', year: 2021, unesco: 'RL/falconry-a-living-human-heritage-01708', photo: '/media/heritage/eagle-hunters.jpg', focus: '50% 30%', credit: 'Fadhil Abhimantra / Unsplash' },
  { id: 'sacred-sites', category: 'steppe', year: 2017, urgent: true, unesco: 'USL/mongolian-traditional-practices-of-worshipping-the-sacred-sites-00871' },
  { id: 'mongolian-ger', category: 'craft', year: 2013, unesco: 'RL/traditional-craftsmanship-of-the-mongol-ger-and-its-associated-customs-00872', photo: '/media/heritage/ger.jpg', facts: true },
  { id: 'khoomei-throat-singing', category: 'music', year: 2010, unesco: 'RL/mongolian-traditional-art-of-khoomei-00396', photo: '/media/heritage/khuurch.jpg', focus: '30% 40%', facts: true },
  { id: 'bichig-script', category: 'craft', year: 2013, urgent: true, unesco: 'USL/mongolian-calligraphy-00873', facts: true },
  { id: 'biyelgee-dance', category: 'feast', year: 2009, urgent: true, unesco: 'USL/mongol-biyelgee-mongolian-traditional-folk-dance-00311', facts: true },
  { id: 'migration', category: 'steppe', year: 2024, unesco: 'RL/mongol-nomad-migration-and-its-associated-practices-02091' },
  { id: 'camel-coaxing', category: 'steppe', year: 2015, urgent: true, unesco: 'USL/coaxing-ritual-for-camels-01061', photo: '/media/heritage/gobi-camels.jpg', focus: '60% 20%', credit: 'Unsplash' },
  { id: 'urtiin-duu', category: 'music', year: 2008, unesco: 'RL/urtiin-duu-traditional-folk-long-song-00115', facts: true },
  { id: 'airag', category: 'steppe', year: 2019, unesco: 'RL/traditional-technique-of-making-airag-in-khokhuur-and-its-associated-customs-01172' },
  { id: 'shagai-shooting', category: 'feast', year: 2014, unesco: 'RL/mongolian-knuckle-bone-shooting-00959', facts: true },
  { id: 'mongol-tuuli', category: 'music', year: 2009, urgent: true, unesco: 'USL/mongol-tuuli-mongolian-epic-00310' },
  { id: 'felt', category: 'craft', year: 2026, unesco: 'RL/traditional-felt-making-02255' },
  { id: 'nauryz', category: 'feast', year: 2024, unesco: 'RL/nawrouz-novruz-nowrouz-nowrouz-nawrouz-nauryz-nooruz-nowruz-navruz-nevruz-nowruz-navruz-02097' },
  { id: 'tsuur', category: 'music', year: 2009, urgent: true, unesco: 'USL/traditional-music-of-the-tsuur-00312' },
  { id: 'limbe', category: 'music', year: 2011, urgent: true, unesco: 'USL/folk-long-song-performance-technique-of-limbe-performances-circular-breathing-00543' },
  { id: 'ethno-vet', category: 'steppe', year: 2026, urgent: true, unesco: 'USL/traditional-knowledge-associated-with-ethno-veterinary-practice-02440' },
];
