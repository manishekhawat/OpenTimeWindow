import type { Href } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BANDS } from '../content/bands';
import { bandColors, colors } from '../theme';
import { BandId } from '../types';

export type Tab = 'home' | 'simulator' | 'quests' | 'journal' | 'help' | 'settings';

export function tabToPath(t: Tab): Href {
  return (t === 'home' ? '/' : `/${t}`) as Href;
}

export function pathToTab(path: string): Tab {
  const t = path.replace(/^\//, '').split('/')[0];
  return (['simulator', 'quests', 'journal', 'help', 'settings'] as Tab[]).find((x) => x === t) ?? 'home';
}

const MAIN: { tab: Tab; icon: string; label: string }[] = [
  { tab: 'home', icon: '🧭', label: 'Home' },
  { tab: 'simulator', icon: '🎭', label: 'Pressure simulator' },
  { tab: 'quests', icon: '🏆', label: 'Quests & portfolio' },
  { tab: 'journal', icon: '📓', label: 'Journal' },
];

export function NavRail(props: { tab: Tab; onChange: (t: Tab) => void; band: BandId; compact: boolean; firstName: string }) {
  const bc = bandColors[props.band];
  const item = (t: { tab: Tab; icon: string; label: string }, extra?: object) => {
    const active = props.tab === t.tab;
    return (
      <Pressable
        key={t.tab}
        accessibilityRole="tab"
        accessibilityState={{ selected: active }}
        accessibilityLabel={t.label}
        onPress={() => props.onChange(t.tab)}
        style={[styles.item, active && styles.itemActive, extra]}
      >
        <Text style={styles.icon}>{t.icon}</Text>
        {!props.compact && <Text style={[styles.label, active && { color: '#FFFFFF' }]}>{t.label}</Text>}
      </Pressable>
    );
  };

  return (
    <View style={[styles.rail, { width: props.compact ? 84 : 248 }]}>
      <View style={{ marginBottom: 24, alignItems: props.compact ? 'center' : 'flex-start' }}>
        <Text style={styles.brand}>{props.compact ? 'C' : 'Compass'}</Text>
        {!props.compact && (
          <View style={[styles.band, { backgroundColor: bc.soft }]}>
            <Text style={[styles.bandText, { color: bc.main }]}>
              {BANDS[props.band].name} · {BANDS[props.band].ages}
            </Text>
          </View>
        )}
      </View>
      {MAIN.map((t) => item(t))}
      <View style={{ flex: 1 }} />
      {item({ tab: 'help', icon: '🆘', label: 'Get help' }, { backgroundColor: 'rgba(201,42,42,0.25)' })}
      {item({ tab: 'settings', icon: '🔒', label: 'Settings' })}
    </View>
  );
}

const BOTTOM: { tab: Tab; icon: string; label: string }[] = [
  { tab: 'home', icon: '🧭', label: 'Home' },
  { tab: 'simulator', icon: '🎭', label: 'Practice' },
  { tab: 'quests', icon: '🏆', label: 'Quests' },
  { tab: 'journal', icon: '📓', label: 'Journal' },
  { tab: 'help', icon: '🆘', label: 'Help' },
  { tab: 'settings', icon: '🔒', label: 'Settings' },
];

/** Bottom tab bar used on phones. */
export function BottomBar(props: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <View style={styles.bottom}>
      {BOTTOM.map((t) => {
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
            <Text style={{ fontSize: 20, opacity: active ? 1 : 0.6 }}>{t.icon}</Text>
            <Text style={[styles.bottomLabel, active && { color: '#FFFFFF' }]} numberOfLines={1}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottom: { flexDirection: 'row', backgroundColor: colors.nav, paddingVertical: 8 },
  bottomItem: { flex: 1, alignItems: 'center', paddingVertical: 4, gap: 2 },
  bottomLabel: { fontSize: 11, fontWeight: '600', color: colors.navText },
  rail: { backgroundColor: colors.nav, paddingVertical: 28, paddingHorizontal: 14 },
  brand: { color: '#FFFFFF', fontSize: 26, fontWeight: '800', marginBottom: 10, paddingHorizontal: 6 },
  band: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, marginLeft: 6 },
  bandText: { fontSize: 13, fontWeight: '700' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 14, borderRadius: 12, marginBottom: 6, justifyContent: 'flex-start' },
  itemActive: { backgroundColor: 'rgba(255,255,255,0.14)' },
  icon: { fontSize: 22 },
  label: { color: colors.navText, fontSize: 16, fontWeight: '600', flexShrink: 1 },
});
