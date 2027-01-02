import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const ICONS = /(?![©®™])\p{Extended_Pictographic}|\p{Regional_Indicator}|[\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}✦]/gu;

/** Longer texts from the admin area without emoji; lines and paragraphs stay as they are. */
export const withoutIcons = (text?: string) => (text || '').replace(ICONS, '').replace(/^[ \t]+/gm, '');

/** Plain text for cards and titles: strips markdown marks such as ** or # and emoji from article content. */
export const plain = (text?: string) =>
  (text || '')
    .replace(/^#+\s+/gm, '')
    .replace(/^[-•>]\s+/gm, '')
    .replace(/[*_`]/g, '')
    .replace(ICONS, ' ')
    .replace(/\s+/g, ' ')
    .trim();
