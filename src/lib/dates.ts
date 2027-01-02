/**
 * Dates as visitors read them. Most browsers cannot write Mongolian dates and fall back to
 * English, so the Mongolian wording is written out here.
 */
const MN_WEEKDAYS = ['Ням', 'Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба'];

const isMongolian = (locale: string) => locale.toLowerCase().startsWith('mn');

/** Accepts a Date, a stored timestamp or text. A plain day ("2026-05-23") stays that day in every time zone. */
export function toDate(value: any): Date | null {
  if (!value) return null;
  const d =
    typeof value.toDate === 'function'
      ? value.toDate()
      : new Date(typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value);
  return isNaN(d.getTime()) ? null : d;
}

/** 23 May 2026 · 2026 оны 5-р сарын 23 */
export function longDate(value: any, locale: string, { weekday = false } = {}): string {
  const d = toDate(value);
  if (!d) return '';
  if (isMongolian(locale)) {
    const day = `${d.getFullYear()} оны ${d.getMonth() + 1}-р сарын ${d.getDate()}`;
    return weekday ? `${day}, ${MN_WEEKDAYS[d.getDay()]} гараг` : day;
  }
  return d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', ...(weekday ? { weekday: 'long' as const } : {}) });
}

/** May · 5-р сар */
export function shortMonth(value: any, locale: string): string {
  const d = toDate(value);
  if (!d) return '';
  return isMongolian(locale) ? `${d.getMonth() + 1}-р сар` : d.toLocaleDateString(locale, { month: 'short' });
}

/** A date in few characters, for lists: 23 May 2026 · 23.05.2026 · 2026.05.23 */
export function shortDate(value: any, locale: string): string {
  const d = toDate(value);
  if (!d) return '';
  const two = (n: number) => String(n).padStart(2, '0');
  const [day, month, year] = [two(d.getDate()), two(d.getMonth() + 1), d.getFullYear()];
  if (isMongolian(locale)) return `${year}.${month}.${day}`;
  if (locale.toLowerCase().startsWith('en')) return d.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
  return `${day}.${month}.${year}`;
}

/** True once the day of an event is over. On the day itself it still counts as upcoming. */
export function isPast(value: any): boolean {
  const d = toDate(value);
  return !!d && d.getTime() < new Date().setHours(0, 0, 0, 0);
}
