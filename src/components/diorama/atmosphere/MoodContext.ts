import { createContext, useContext } from 'react';
import type { Mood } from './moods';

/** Lets every model know the time of day, for example to light the gers at night. */
export const MoodContext = createContext<Mood>('sunset');
export const useMood = () => useContext(MoodContext);
