import { useWindowDimensions } from 'react-native';
import { BandId, Outcome } from './types';

/** Phones (under 600dp wide) get a bottom tab bar and tighter padding; tablets get the side rail. */
export function useLayout() {
  const { width } = useWindowDimensions();
  const phone = width < 600;
  // Galaxy Tab S9+ is roughly 1400dp wide in landscape and 880dp in portrait.
  const compact = width < 900;
  const railWidth = phone ? 0 : compact ? 84 : 248;
  return { width, phone, compact, pad: phone ? 16 : 36, wide: width - railWidth >= 820 };
}

export const colors = {
  bg: '#F5F6FA',
  surface: '#FFFFFF',
  text: '#1B1F2A',
  muted: '#5B6475',
  border: '#E1E4EC',
  primary: '#3B5BDB',
  primarySoft: '#E8EDFF',
  danger: '#C92A2A',
  dangerSoft: '#FDECEC',
  nav: '#1E2440',
  navText: '#C9CEE6',
};

export const bandColors: Record<BandId, { main: string; soft: string }> = {
  explorers: { main: '#0C8599', soft: '#E3F6F8' },
  builders: { main: '#5F3DC4', soft: '#EFEAFE' },
  leaders: { main: '#D9480F', soft: '#FFF0E6' },
};

export const outcomeStyle: Record<Outcome, { label: string; fg: string; bg: string }> = {
  strong: { label: 'Strong move', fg: '#2B8A3E', bg: '#E6F4EA' },
  mixed: { label: 'Okay, with lessons', fg: '#B35C00', bg: '#FFF4E0' },
  risky: { label: 'Risky path', fg: '#C92A2A', bg: '#FDECEC' },
};

export const radius = 16;
export const gap = 16;
