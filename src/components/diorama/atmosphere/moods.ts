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
    sunColor: '#ffc7a1',
    sunIntensity: 3.1,
    hemiSky: '#c4b5e8',
    hemiGround: '#7d6a7e',
    hemiIntensity: 1.25,
    fog: '#eeb3b0',
    fogNear: 45,
    fogFar: 190,
    skyTop: '#464c9c',
    skyMid: '#e59db4',
    skyBottom: '#ffd0a4',
    glow: 1.1,
    stars: 0.0,
    envIntensity: 0.55,
    bloom: 0.45,
    exposure: 1.0,
    cloud: '#fff0ec',
    cloudShade: '#d3a5bd',
    sparkle: '#ffe3c4',
    lamp: 4,
  },
  day: {
    sun: [-30, 48, 30],
    sunColor: '#fff4dc',
    sunIntensity: 3.5,
    hemiSky: '#d6e9ff',
    hemiGround: '#8a8f78',
    hemiIntensity: 1.35,
    fog: '#cfe4f6',
    fogNear: 55,
    fogFar: 230,
    skyTop: '#2a72d4',
    skyMid: '#5aa9ee',
    skyBottom: '#7fc0f4',
    glow: 0.4,
    stars: 0.0,
    envIntensity: 0.8,
    bloom: 0.25,
    exposure: 1.0,
    cloud: '#ffffff',
    cloudShade: '#dcebfb',
    sparkle: '#fff7d6',
    lamp: 0,
  },
  sunset: {
    sun: [-50, 22, 18],
    sunColor: '#ffae63',
    sunIntensity: 4.2,
    hemiSky: '#ffd9bf',
    hemiGround: '#6a5a70',
    hemiIntensity: 1.7,
    fog: '#f2a273',
    fogNear: 45,
    fogFar: 190,
    skyTop: '#1c2268',
    skyMid: '#dc5f66',
    skyBottom: '#ffb25e',
    glow: 1.5,
    stars: 0.0,
    envIntensity: 0.6,
    bloom: 0.6,
    exposure: 1.05,
    cloud: '#fff0dc',
    cloudShade: '#dfa08f',
    sparkle: '#ffd9a0',
    lamp: 7,
  },
  night: {
    sun: [35, 26, -50],
    sunColor: '#86a7ff',
    sunIntensity: 1.95,
    hemiSky: '#4a62b4',
    hemiGround: '#141c3a',
    hemiIntensity: 1.27,
    fog: '#0b1740',
    fogNear: 35,
    fogFar: 150,
    skyTop: '#02040f',
    skyMid: '#0a1433',
    skyBottom: '#1c2c66',
    glow: 0.25,
    stars: 1.0,
    envIntensity: 0.3,
    bloom: 1.0,
    exposure: 1.2,
    cloud: '#5b73b8',
    cloudShade: '#101a45',
    sparkle: '#ffd37a',
    lamp: 22,
  },
};

export const MOOD_LIST: Mood[] = ['dawn', 'day', 'sunset', 'night'];
