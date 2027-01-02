import type { V3 } from './models/sculpt';

/** The five islands of the 3D tour, in the order of the guided tour. */
export type StopId = 'center' | 'nomadic' | 'imperial' | 'naadam' | 'unesco';

export interface Stop {
  id: StopId;
  pos: V3;
  /** radius of the island */
  r: number;
  /** height of the name sign above the ground */
  sign: number;
  /** from which side the camera looks at it, in radians (0 = from the front) */
  yaw: number;
}

export const STOPS: Stop[] = [
  { id: 'center', pos: [0, 0, 0], r: 4, sign: 5.6, yaw: 0.35 },
  { id: 'nomadic', pos: [-15, -1, 12], r: 11, sign: 6, yaw: 0.12 },
  { id: 'imperial', pos: [18.5, 1.5, 5], r: 12, sign: 10, yaw: -0.18 },
  { id: 'naadam', pos: [-11, 1, -16], r: 11, sign: 5.5, yaw: 0.2 },
  { id: 'unesco', pos: [11, 0.5, -17.5], r: 8, sign: 7, yaw: -0.28 },
];
export const stopById = (id: StopId) => STOPS.find((s) => s.id === id)!;
