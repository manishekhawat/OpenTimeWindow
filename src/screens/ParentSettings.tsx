import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../AppContext';
import { BAND_ORDER } from '../age';
import { Icon } from '../components/Icon';
import { APP_NAME } from '../components/NavRail';
import { Body, Button, Card, Field, H2, Muted, Page, PageHeader, Pill, SectionLabel } from '../components/ui';
import { BANDS } from '../content/bands';
import { bandColors, colors, radius, type } from '../theme';

export function ParentSettings() {
  const { profile, age, naturalBand, band, checkPin, setBandOverride, resetApp } = useApp();
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!profile || age === null || !naturalBand || !band) return null;

  const isAdult = age >= 18;

  const confirmReset = () =>
    Alert.alert(
      `Reset ${APP_NAME} on this device?`,
      'This permanently deletes the profile, journal, quests and progress on this device. It cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete everything', style: 'destructive', onPress: () => { resetApp(); } },
      ],
    );

  const resetCard = (
    <Card style={styles.card}>
      <SectionLabel style={{ color: colors.danger }}>Danger zone</SectionLabel>
      <H2>Reset this device</H2>
      <Muted style={{ marginBottom: 16 }}>Permanently deletes everything {APP_NAME} has stored on this device.</Muted>
      <Button label={`Reset ${APP_NAME}`} icon="trash" variant="danger" onPress={confirmReset} style={{ alignSelf: 'flex-start' }} />
    </Card>
  );

  const account = (
    <Card style={styles.card}>
      <SectionLabel>Profile</SectionLabel>
      <View style={styles.kv}><Text style={styles.k}>Name</Text><Text style={styles.v}>{profile.firstName}</Text></View>
      <View style={styles.kv}><Text style={styles.k}>School</Text><Text style={styles.v}>{profile.schoolName}</Text></View>
      <View style={[styles.kv, { borderBottomWidth: 0 }]}><Text style={styles.k}>Stage</Text><Text style={styles.v}>{BANDS[band].name} · Ages {BANDS[band].ages}</Text></View>
    </Card>
  );

  if (isAdult) {
    return (
      <Page>
        <PageHeader eyebrow="Settings" title="Your settings" subtitle="Now that you're 18, parent controls no longer apply. Your content stays at the Leaders stage." />
        {account}
        {resetCard}
      </Page>
    );
  }

  if (!unlocked) {
    return (
      <Page keyboard>
        <PageHeader eyebrow="Settings" title="Parent and guardian settings" subtitle="Protected by the 4-digit PIN set up during sign-up." />
        {account}
        <Card style={styles.card}>
          <View style={styles.lockRow}>
            <View style={styles.lockIcon}><Icon name="lock" size={22} color={colors.primary} /></View>
            <View style={{ flex: 1 }}>
              <H2 style={{ marginBottom: 2 }}>Enter PIN</H2>
              <Muted>The journal stays private and is never shown here.</Muted>
            </View>
          </View>
          <Field label="PIN" value={pin} onChangeText={setPin} keyboardType="number-pad" maxLength={4} secureTextEntry error={error} />
          <Button
            label="Unlock settings"
            onPress={() => {
              if (checkPin(pin)) { setUnlocked(true); setError(null); } else { setError('That PIN is not correct.'); }
              setPin('');
            }}
            style={{ alignSelf: 'flex-start' }}
          />
        </Card>
      </Page>
    );
  }

  const allowed = BAND_ORDER.slice(0, BAND_ORDER.indexOf(naturalBand) + 1);

  return (
    <Page>
      <PageHeader
        eyebrow="Settings"
        title="Parent and guardian settings"
        right={<Button label="Lock" icon="lock" variant="secondary" onPress={() => setUnlocked(false)} />}
      />
      <Card style={styles.card}>
        <SectionLabel>Content stage</SectionLabel>
        <Body style={{ marginBottom: 16 }}>
          Based on age, {profile.firstName} is in {BANDS[naturalBand].name} (ages {BANDS[naturalBand].ages}). You can keep them
          in a younger stage, but not move them up early.
        </Body>
        <View style={{ gap: 10 }}>
          {allowed.map((b) => {
            const active = b === band;
            return (
              <Pressable
                key={b}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
                onPress={() => setBandOverride(b === naturalBand ? null : b)}
                style={[styles.option, active && { borderColor: bandColors[b].main, backgroundColor: bandColors[b].soft }]}
              >
                <Icon name={active ? 'checkCircle' : 'circle'} size={22} color={active ? bandColors[b].main : colors.subtle} />
                <View style={{ flex: 1 }}>
                  <Text style={[type.subtitle, { color: colors.text }]}>{BANDS[b].name} · Ages {BANDS[b].ages}</Text>
                  <Muted>{BANDS[b].focus}</Muted>
                </View>
                {b === naturalBand && <Pill label="Matches age" fg={colors.muted} bg={colors.surfaceAlt} />}
              </Pressable>
            );
          })}
        </View>
      </Card>
      {resetCard}
    </Page>
  );
}

const styles = StyleSheet.create({
  card: { maxWidth: 760, width: '100%' },
  kv: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 16 },
  k: { fontSize: 15, color: colors.muted },
  v: { fontSize: 15, fontWeight: '600', color: colors.text, flexShrink: 1, textAlign: 'right' },
  lockRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 20 },
  lockIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  option: {
    flexDirection: 'row', alignItems: 'center', gap: 14, borderWidth: 1, borderColor: colors.border,
    borderRadius: radius.md, padding: 16, backgroundColor: colors.surface,
  },
});
