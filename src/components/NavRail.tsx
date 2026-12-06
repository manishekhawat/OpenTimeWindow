import type { Href } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { BANDS } from '../content/bands';
import { bandColors, colors, radius } from '../theme';
import { BandId } from '../types';
import { Icon, IconName } from './Icon';

export type Tab = 'home' | 'simulator' | 'quests' | 'journal' | 'help' | 'settings';

export function tabToPath(t: Tab): Href {
  return (t === 'home' ? '/' : `/${t}`) as Href;
}

export function pathToTab(path: string): Tab {
  const t = path.replace(/^\//, '').split('/')[0];
  return (['simulator', 'quests', 'journal', 'help', 'settings'] as Tab[]).find((x) => x === t) ?? 'home';
}

export const APP_NAME = 'OpenTimeWindow';
export const LOGO = require('../../assets/logo.png');

const MAIN: { tab: Tab; icon: IconName; label: string; short: string }[] = [
  { tab: 'home', icon: 'home', label: 'Home', short: 'Home' },
  { tab: 'simulator', icon: 'simulator', label: 'Pressure simulator', short: 'Practice' },
  { tab: 'quests', icon: 'quests', label: 'Quests & portfolio', short: 'Quests' },
  { tab: 'journal', icon: 'journal', label: 'Journal', short: 'Journal' },
];
const HELP = { tab: 'help' as Tab, icon: 'help' as IconName, label: 'Get help', short: 'Help' };
const SETTINGS = { tab: 'settings' as Tab, icon: 'settings' as IconName, label: 'Settings', short: 'Settings' };

/** Side navigation used on tablets. Icons only when the screen is narrower (tablet portrait). */
export function NavRail(props: { tab: Tab; onChange: (t: Tab) => void; band: BandId; compact: boolean; firstName: string }) {
  const bc = bandColors[props.band];

  const item = (t: { tab: Tab; icon: IconName; label: string }) => {
    const active = props.tab === t.tab;
    return (
      <Pressable
        key={t.tab}
        accessibilityRole="tab"
        accessibilityState={{ selected: active }}
        accessibilityLabel={t.label}
        onPress={() => props.onChange(t.tab)}
        style={({ pressed }) => [
          styles.item,
          props.compact && { justifyContent: 'center', paddingHorizontal: 0 },
          active && styles.itemActive,
          pressed && !active && { backgroundColor: 'rgba(255,255,255,0.05)' },
        ]}
      >
        {active && <View style={styles.activeBar} />}
        <Icon name={t.icon} size={22} color={active ? '#FFFFFF' : colors.navText} />
        {!props.compact && <Text style={[styles.label, active && { color: '#FFFFFF' }]}>{t.label}</Text>}
      </Pressable>
    );
  };

  return (
    <View style={[styles.rail, { width: props.compact ? 84 : 256 }]}>
      <View style={[styles.brandRow, props.compact && { justifyContent: 'center' }]}>
        <Image source={LOGO} style={styles.logo} accessibilityLabel={APP_NAME} />
        {!props.compact && <Text style={styles.brand}>{APP_NAME}</Text>}
      </View>

      {!props.compact && (
        <View style={styles.profile}>
          <Text style={styles.profileName} numberOfLines={1}>{props.firstName}</Text>
          <View style={[styles.bandDot, { backgroundColor: bc.main }]} />
          <Text style={styles.profileBand}>{BANDS[props.band].name} · {BANDS[props.band].ages}</Text>
        </View>
      )}

      <View style={{ gap: 4 }}>{MAIN.map(item)}</View>
      <View style={{ flex: 1 }} />
      <View style={styles.divider} />
      <View style={{ gap: 4 }}>
        {item(HELP)}
        {item(SETTINGS)}
      </View>
    </View>
  );
}

/** Bottom tab bar used on phones. */
export function BottomBar(props: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <View style={styles.bottom}>
      {[...MAIN, HELP, SETTINGS].map((t) => {
        const active = props.tab === t.tab;
        return (
          <Pressable
            key={t.tab}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={t.label}
            onPress={() => props.onChange(t.tab)}
            style={styles.bottomItem}
          >
            <View style={[styles.bottomIcon, active && { backgroundColor: colors.primarySoft }]}>
              <Icon name={t.icon} size={22} color={active ? colors.primary : colors.muted} />
            </View>
            <Text style={[styles.bottomLabel, active && { color: colors.primary }]} numberOfLines={1}>{t.short}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  rail: { backgroundColor: colors.nav, paddingTop: 24, paddingBottom: 20, paddingHorizontal: 14 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 6, marginBottom: 20 },
  logo: { width: 36, height: 36, borderRadius: 9 },
  brand: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', letterSpacing: -0.2, flexShrink: 1 },
  profile: {
    backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: radius.md, padding: 12, marginBottom: 20,
    flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 8, rowGap: 4,
  },
  profileName: { color: '#FFFFFF', fontSize: 15, fontWeight: '600', width: '100%' },
  bandDot: { width: 8, height: 8, borderRadius: 4 },
  profileBand: { color: colors.navText, fontSize: 13, fontWeight: '500' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, height: 46, paddingHorizontal: 12, borderRadius: radius.md },
  itemActive: { backgroundColor: colors.navActive },
  activeBar: { position: 'absolute', left: -14, top: 10, bottom: 10, width: 3, borderRadius: 2, backgroundColor: colors.accent },
  label: { color: colors.navText, fontSize: 15, fontWeight: '600', flexShrink: 1 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.08)', marginVertical: 12 },
  bottom: {
    flexDirection: 'row', backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border,
    paddingTop: 6, paddingBottom: 8,
  },
  bottomItem: { flex: 1, alignItems: 'center', gap: 2 },
  bottomIcon: { paddingHorizontal: 14, paddingVertical: 4, borderRadius: radius.pill },
  bottomLabel: { fontSize: 11, fontWeight: '600', color: colors.muted },
});
