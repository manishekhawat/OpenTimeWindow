import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../AppContext';
import { BAND_ORDER } from '../age';
import { Body, Button, Card, Field, H1, H2, Muted } from '../components/ui';
import { BANDS } from '../content/bands';
import { bandColors, colors, useLayout } from '../theme';

export function ParentSettings() {
  const { pad } = useLayout();
  const { profile, age, naturalBand, band, checkPin, setBandOverride, resetApp } = useApp();
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (!profile || age === null || !naturalBand || !band) return null;

  const isAdult = age >= 18;

  const confirmReset = () =>
    Alert.alert(
      'Reset Compass on this tablet?',
      'This permanently deletes the profile, journal, quests and progress on this tablet. It cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete everything', style: 'destructive', onPress: () => { resetApp(); } },
      ],
    );

  if (isAdult) {
    return (
      <ScrollView contentContainerStyle={[styles.wrap, { padding: pad }]}>
        <H1>Settings</H1>
        <Card style={styles.card}>
          <H2>You manage your own settings</H2>
          <Body style={{ marginBottom: 20 }}>
            Now that you're 18, parent controls no longer apply. Your content stays the same as the Leaders stage.
          </Body>
          <Button label="Reset Compass on this tablet" variant="danger" onPress={confirmReset} style={{ alignSelf: 'flex-start' }} />
        </Card>
      </ScrollView>
    );
  }

  if (!unlocked) {
    return (
      <ScrollView contentContainerStyle={[styles.wrap, { padding: pad }]} keyboardShouldPersistTaps="handled">
        <H1>Settings</H1>
        <Card style={styles.card}>
          <H2>For parents and guardians</H2>
          <Muted style={{ marginBottom: 16 }}>Enter the 4-digit PIN set up during sign-up.</Muted>
          <Field label="PIN" value={pin} onChangeText={setPin} keyboardType="number-pad" maxLength={4} secureTextEntry error={error} />
          <Button
            label="Unlock"
            onPress={() => {
              if (checkPin(pin)) { setUnlocked(true); setError(null); } else { setError('That PIN is not correct.'); }
              setPin('');
            }}
            style={{ alignSelf: 'flex-start' }}
          />
        </Card>
      </ScrollView>
    );
  }

  const allowed = BAND_ORDER.slice(0, BAND_ORDER.indexOf(naturalBand) + 1);

  return (
    <ScrollView contentContainerStyle={[styles.wrap, { padding: pad }]}>
      <H1>Settings</H1>
      <Card style={styles.card}>
        <H2>Content stage</H2>
        <Muted style={{ marginBottom: 16 }}>
          Based on age, {profile.firstName} is in {BANDS[naturalBand].name} ({BANDS[naturalBand].ages}). You can keep them in a
          younger stage, but not move them up early. The journal stays private and is not shown here.
        </Muted>
        <View style={{ gap: 10 }}>
          {allowed.map((b) => {
            const active = b === band;
            return (
              <Pressable
                key={b}
                onPress={() => setBandOverride(b === naturalBand ? null : b)}
                style={[styles.option, active && { borderColor: bandColors[b].main, backgroundColor: bandColors[b].soft }]}
              >
                <Text style={styles.optionTitle}>{active ? '● ' : '○ '}{BANDS[b].name} · {BANDS[b].ages}</Text>
                <Text style={styles.optionSub}>{BANDS[b].focus}{b === naturalBand ? ' (matches age)' : ''}</Text>
              </Pressable>
            );
          })}
        </View>
      </Card>
      <Card style={styles.card}>
        <H2>Reset</H2>
        <Muted style={{ marginBottom: 16 }}>Deletes everything stored by Compass on this tablet.</Muted>
        <Button label="Reset Compass on this tablet" variant="danger" onPress={confirmReset} style={{ alignSelf: 'flex-start' }} />
      </Card>
      <Button label="Lock settings" variant="secondary" onPress={() => setUnlocked(false)} style={{ alignSelf: 'flex-start' }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 36, gap: 20, backgroundColor: colors.bg },
  card: { maxWidth: 760 },
  option: { borderWidth: 1.5, borderColor: colors.border, borderRadius: 14, padding: 16, backgroundColor: colors.surface },
  optionTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  optionSub: { fontSize: 15, color: colors.muted, marginTop: 4 },
});
