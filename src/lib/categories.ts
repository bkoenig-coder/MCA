import type { TFunction } from 'i18next';

// The admin area stores these fixed English names. Visitors see them in their own language.
const EVENT: Record<string, string> = {
  'Cultural Celebration': 'siteUi.events.category.cultural',
  'Masterclass & Workshop': 'siteUi.events.category.workshop',
  'Academic Lecture': 'siteUi.events.category.lecture',
  'Concert & Performance': 'siteUi.events.category.concert',
  'Diplomatic Forum': 'siteUi.events.category.forum',
};
const GALLERY: Record<string, string> = {
  Traditional: 'gallery.traditional',
  Contemporary: 'gallery.contemporary',
  'Cross-Cultural': 'gallery.crossCultural',
  'Artifact Heritage': 'siteUi.gallery.artifact',
};

/** Name of a category in the visitor's language: a translation saved with the item first, then the fixed names above. */
function label(t: TFunction, lang: string, item: any, names: Record<string, string>): string {
  const own = lang === 'mn' ? item.categoryMn : lang === 'de' ? item.categoryDe : lang === 'tr' ? item.categoryTr : item.categoryEn;
  if (own && !names[own]) return own;
  const key = names[own || item.category];
  return key ? String(t(key)) : item.category || '';
}

export const eventCategory = (t: TFunction, lang: string, item: any) => label(t, lang, item, EVENT) || String(t('events.defaultCategory'));
export const galleryCategory = (t: TFunction, lang: string, item: any) => label(t, lang, item, GALLERY);

/** A saved text in the visitor's language, with the same order of replacements on every page. */
export function inLanguage(item: any, field: string, lang: string): string {
  const main = item?.[field] || '';
  const en = item?.[`${field}En`];
  if (lang === 'mn') return item?.[`${field}Mn`] || main;
  if (lang === 'de') return item?.[`${field}De`] || main;
  if (lang === 'tr') return item?.[`${field}Tr`] || en || main;
  return en || main;
}
