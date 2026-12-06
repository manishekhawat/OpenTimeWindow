import { router, Slot, usePathname } from 'expo-router';
import React from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { useApp } from '../AppContext';
import { BANDS } from '../content/bands';
import { bandColors, colors, useLayout } from '../theme';
import { BottomBar, NavRail, pathToTab, Tab, tabToPath } from './NavRail';
import { Icon } from './Icon';
import { Button, Card, H1, IconRow, Muted, Pill } from './ui';

/**
 * App frame once the teen is signed up: side rail on tablets, bottom tab bar on phones,
 * the current route in between, and the level-up pop-up when a new band unlocks.
 */
export function Shell() {
  const { profile, band, levelUp, dismissLevelUp } = useApp();
  const { phone, compact } = useLayout();
  const tab = pathToTab(usePathname());
  if (!profile || !band) return null;

  const go = (t: Tab) => {
    if (t !== tab) router.navigate(tabToPath(t));
  };

  return (
    <View style={{ flex: 1, flexDirection: phone ? 'column' : 'row' }}>
      {!phone && <NavRail tab={tab} onChange={go} band={band} compact={compact} firstName={profile.firstName} />}
      <View style={{ flex: 1 }}>
        <Slot />
      </View>
      {phone && <BottomBar tab={tab} onChange={go} />}

      <Modal visible={levelUp !== null} transparent animationType="fade" onRequestClose={dismissLevelUp}>
        <View style={styles.backdrop}>
          {levelUp && (
            <Card style={styles.levelUp}>
              <View style={[styles.badge, { backgroundColor: bandColors[levelUp].soft }]}>
                <Icon name="star" size={28} color={bandColors[levelUp].main} />
              </View>
              <Pill label={`New stage · Ages ${BANDS[levelUp].ages}`} fg={bandColors[levelUp].main} bg={bandColors[levelUp].soft} />
              <H1 style={{ marginTop: 12 }}>Welcome to {BANDS[levelUp].name}</H1>
              <Muted style={{ marginBottom: 16 }}>{BANDS[levelUp].focus}</Muted>
              {BANDS[levelUp].unlocked.map((u) => (
                <IconRow key={u} icon="checkCircle" color={colors.success}>{u}</IconRow>
              ))}
              <Button label="Let's go" onPress={dismissLevelUp} style={{ marginTop: 24 }} />
            </Card>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(15,23,42,0.5)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  levelUp: { width: '100%', maxWidth: 520, padding: 32 },
  badge: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
});
