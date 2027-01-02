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
    fog: '#d3c7c0',
    fogNear: 80,
    fogFar: 300,
    skyTop: '#6d85a6',
    skyMid: '#b4bcc8',
    skyBottom: '#e6d5c3',
    glow: 0.7,
    stars: 0.0,
    envIntensity: 0.5,
    bloom: 0.22,
    exposure: 1.0,
    cloud: '#f1ebe5',
    cloudShade: '#c3bdbf',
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
    fog: '#c0d2de',
    fogNear: 82,
    fogFar: 330,
    skyTop: '#4a7db0',
    skyMid: '#8fb1cb',
    skyBottom: '#c9d6dc',
    glow: 0.35,
    stars: 0.0,
    envIntensity: 0.65,
    bloom: 0.15,
    exposure: 1.0,
    cloud: '#ffffff',
    cloudShade: '#d5dde3',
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
    fog: '#c5a48f',
    fogNear: 80,
    fogFar: 300,
    skyTop: '#3d5079',
    skyMid: '#a98683',
    skyBottom: '#e3bd93',
    glow: 1.0,
    stars: 0.0,
    envIntensity: 0.55,
    bloom: 0.32,
    exposure: 1.05,
    cloud: '#f0dcc8',
    cloudShade: '#b6998d',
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
