import { SymbolView } from 'expo-symbols';
import React from 'react';

/**
 * One place for every icon in the app. iOS uses SF Symbols, Android and web use Material Symbols
 * (via expo-symbols). Add a new icon here rather than using names inline.
 */
const ICONS = {
  home: { ios: 'house', android: 'home', web: 'home' },
  simulator: { ios: 'theatermasks', android: 'theater_comedy', web: 'theater_comedy' },
  quests: { ios: 'trophy', android: 'emoji_events', web: 'emoji_events' },
  journal: { ios: 'book.closed', android: 'menu_book', web: 'menu_book' },
  help: { ios: 'lifepreserver', android: 'support', web: 'support' },
  settings: { ios: 'gearshape', android: 'settings', web: 'settings' },
  lock: { ios: 'lock', android: 'lock', web: 'lock' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  checkCircle: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
  circle: { ios: 'circle', android: 'radio_button_unchecked', web: 'radio_button_unchecked' },
  phone: { ios: 'phone.fill', android: 'call', web: 'call' },
  back: { ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' },
  forward: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  share: { ios: 'square.and.arrow.up', android: 'ios_share', web: 'ios_share' },
  trash: { ios: 'trash', android: 'delete', web: 'delete' },
  star: { ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' },
  flag: { ios: 'flag', android: 'flag', web: 'flag' },
  shield: { ios: 'checkmark.shield', android: 'verified_user', web: 'verified_user' },
  link: { ios: 'link', android: 'link', web: 'link' },
  replay: { ios: 'arrow.counterclockwise', android: 'replay', web: 'replay' },
  calendar: { ios: 'calendar', android: 'calendar_month', web: 'calendar_month' },
  edit: { ios: 'square.and.pencil', android: 'edit_note', web: 'edit_note' },
} as const;

export type IconName = keyof typeof ICONS;

export function Icon(props: { name: IconName; size?: number; color: string }) {
  const name = ICONS[props.name] as unknown as React.ComponentProps<typeof SymbolView>['name'];
  return <SymbolView name={name} size={props.size ?? 22} tintColor={props.color} />;
}
