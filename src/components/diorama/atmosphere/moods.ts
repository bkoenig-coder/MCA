export type Mood = 'dawn' | 'day' | 'sunset' | 'night';

export interface MoodParams {
  /** sun/moon direction (a point far away) */
  sun: [number, number, number];
  sunColor: string;
  sunIntensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  fog: string;
  fogNear: number;
  fogFar: number;
  /** sky gradient: overhead, middle, horizon, and how strongly the sun glows */
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  glow: number;
  stars: number;
  envIntensity: number;
  bloom: number;
  exposure: number;
  cloud: string;
  cloudShade: string;
  sparkle: string;
  /** how strongly fires light their surroundings */
  lamp: number;
}

export const MOODS: Record<Mood, MoodParams> = {
  dawn: {
    sun: [56, 20, 12],
    sunColor: '#ffd6b4',
    sunIntensity: 2.9,
    hemiSky: '#c6cddd',
    hemiGround: '#7d766b',
    hemiIntensity: 1.25,
    fog: '#7d7571',
    fogNear: 80,
    fogFar: 300,
    skyTop: '#2f3a49',
    skyMid: '#62686f',
    skyBottom: '#a39a90',
    glow: 0.7,
    stars: 0.0,
    envIntensity: 0.5,
    bloom: 0.22,
    exposure: 1.0,
    cloud: '#dcd6d0',
    cloudShade: '#8a8588',
    sparkle: '#ffe3c4',
    lamp: 4,
  },
  day: {
    sun: [-30, 48, 30],
    sunColor: '#ffefd6',
    sunIntensity: 3.9,
    hemiSky: '#d3dfe9',
    hemiGround: '#8b8775',
    hemiIntensity: 1.45,
    fog: '#6a747b',
    fogNear: 82,
    fogFar: 330,
    skyTop: '#18232f',
    skyMid: '#3f4d59',
    skyBottom: '#7c878e',
    glow: 0.35,
    stars: 0.0,
    envIntensity: 0.65,
    bloom: 0.15,
    exposure: 1.0,
    cloud: '#eef1f3',
    cloudShade: '#8d989f',
    sparkle: '#fff7d6',
    lamp: 0,
  },
  sunset: {
    sun: [-50, 24, 18],
    sunColor: '#ffc390',
    sunIntensity: 3.9,
    hemiSky: '#dccfc8',
    hemiGround: '#6d6563',
    hemiIntensity: 1.35,
    fog: '#6b584d',
    fogNear: 80,
    fogFar: 300,
    skyTop: '#1a2335',
    skyMid: '#55434a',
    skyBottom: '#b39475',
    glow: 1.0,
    stars: 0.0,
    envIntensity: 0.55,
    bloom: 0.32,
    exposure: 1.05,
    cloud: '#cfbcaa',
    cloudShade: '#7d6a62',
    sparkle: '#ffd9a0',
    lamp: 7,
  },
  night: {
    sun: [35, 26, -50],
    sunColor: '#a3b6e2',
    sunIntensity: 1.9,
    hemiSky: '#4c5b86',
    hemiGround: '#171d30',
    hemiIntensity: 1.25,
    fog: '#0d1528',
    fogNear: 45,
    fogFar: 190,
    skyTop: '#03060f',
    skyMid: '#0c1529',
    skyBottom: '#22304f',
    glow: 0.25,
    stars: 1.0,
    envIntensity: 0.3,
    bloom: 0.75,
    exposure: 1.2,
    cloud: '#3c4a6c',
    cloudShade: '#151f3a',
    sparkle: '#ffd37a',
    lamp: 22,
  },
};

export const MOOD_LIST: Mood[] = ['dawn', 'day', 'sunset', 'night'];
