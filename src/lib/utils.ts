import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Plain text for cards and titles: strips markdown marks such as ** or # from article content. */
export const plain = (text?: string) =>
  (text || '')
    .replace(/^#+\s+/gm, '')
    .replace(/^[-•>]\s+/gm, '')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
