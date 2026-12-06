import { BandId } from './types';

export const MIN_AGE = 13;
export const MAX_AGE = 18;
export const BAND_ORDER: BandId[] = ['explorers', 'builders', 'leaders'];

/** Validates day/month/year text and returns YYYY-MM-DD, or null if it is not a real past date. */
export function parseDob(day: string, month: string, year: string, today = new Date()): string | null {
  const d = Number(day);
  const m = Number(month);
  const y = Number(year);
  if (!Number.isInteger(d) || !Number.isInteger(m) || !Number.isInteger(y)) return null;
  if (y < 1900 || m < 1 || m > 12 || d < 1) return null;
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  if (dt.getTime() > today.getTime()) return null;
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function ageOn(dob: string, today = new Date()): number {
  const [y, m, d] = dob.split('-').map(Number);
  let age = today.getFullYear() - y;
  const month = today.getMonth() + 1;
  if (month < m || (month === m && today.getDate() < d)) age -= 1;
  return age;
}

/** 13–14 Explorers, 15–16 Builders, 17–18 Leaders. Null outside 13–18. */
export function bandForAge(age: number): BandId | null {
  if (age < MIN_AGE || age > MAX_AGE) return null;
  if (age <= 14) return 'explorers';
  if (age <= 16) return 'builders';
  return 'leaders';
}

/** A parent override can only lower the band, and stops applying at 18. */
export function effectiveBand(natural: BandId, override: BandId | null, age: number): BandId {
  if (!override || age >= 18) return natural;
  return BAND_ORDER.indexOf(override) < BAND_ORDER.indexOf(natural) ? override : natural;
}

/** The birthday on which the next band unlocks (15th or 17th), or null for Leaders. */
export function nextBandBirthday(dob: string, natural: BandId): Date | null {
  const [y, m, d] = dob.split('-').map(Number);
  if (natural === 'explorers') return new Date(y + 15, m - 1, d);
  if (natural === 'builders') return new Date(y + 17, m - 1, d);
  return null;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}
