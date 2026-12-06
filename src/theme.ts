import { Platform, useWindowDimensions } from 'react-native';
import { BandId, Outcome } from './types';

/** Phones (under 600dp wide) get a bottom tab bar and tighter padding; tablets get the side rail. */
export function useLayout() {
  const { width } = useWindowDimensions();
  const phone = width < 600;
  // Galaxy Tab S9+ is roughly 1400dp wide in landscape and 880dp in portrait.
  const compact = width < 900;
  const railWidth = phone ? 0 : compact ? 84 : 256;
  return { width, phone, compact, pad: phone ? 20 : 40, wide: width - railWidth >= 820 };
}

export const colors = {
  bg: '#F6F7FB',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F3F9',
  text: '#0F172A',
  textSoft: '#334155',
  muted: '#64748B',
  subtle: '#94A3B8',
  border: '#E2E8F0',
  primary: '#4338CA',
  primaryDark: '#312E81',
  primarySoft: '#EEF0FF',
  accent: '#F59E0B',
  danger: '#B91C1C',
  dangerSoft: '#FEF2F2',
  success: '#15803D',
  nav: '#16153A',
  navText: '#A5A8C9',
  navActive: 'rgba(255,255,255,0.10)',
};

export const bandColors: Record<BandId, { main: string; soft: string }> = {
  explorers: { main: '#0F766E', soft: '#E6F4F2' },
  builders: { main: '#6D28D9', soft: '#F1EBFD' },
  leaders: { main: '#C2410C', soft: '#FDF0E7' },
};

export const outcomeStyle: Record<Outcome, { label: string; fg: string; bg: string }> = {
  strong: { label: 'Strong move', fg: '#15803D', bg: '#ECFDF3' },
  mixed: { label: 'Okay, with lessons', fg: '#B45309', bg: '#FFF8EB' },
  risky: { label: 'Risky path', fg: '#B91C1C', bg: '#FEF2F2' },
};

export const radius = { sm: 8, md: 12, lg: 16, pill: 999 };

export const type = {
  display: { fontSize: 30, lineHeight: 38, fontWeight: '700' as const, letterSpacing: -0.4 },
  title: { fontSize: 20, lineHeight: 28, fontWeight: '700' as const, letterSpacing: -0.2 },
  subtitle: { fontSize: 17, lineHeight: 26, fontWeight: '600' as const },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const },
  small: { fontSize: 14, lineHeight: 20, fontWeight: '400' as const },
  label: { fontSize: 12, lineHeight: 16, fontWeight: '700' as const, letterSpacing: 0.8, textTransform: 'uppercase' as const },
};

/** A soft, low shadow that looks the same on Android (elevation) and iOS (shadow props). */
export const shadow = Platform.select({
  android: { elevation: 1 },
  default: { shadowColor: '#0F172A', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
});

/** Content never stretches wider than this, so lines stay readable on a landscape tablet. */
export const maxContentWidth = 1120;

/**
 * Sizing for side-by-side columns: share the row by `weight` on wide screens, full width when stacked.
 * (A plain `flex` would collapse to zero height once the columns stack inside a scroll view.)
 */
export function column(wide: boolean, weight = 1) {
  return wide ? { flex: weight } : { width: '100%' as const };
}
