import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useApp } from '../AppContext';
import { formatDate, nextBandBirthday } from '../age';
import { router } from 'expo-router';
import { Tab, tabToPath } from '../components/NavRail';
import { Body, Button, Card, H1, H2, Muted, Pill } from '../components/ui';
import { BANDS } from '../content/bands';
import { QUESTS } from '../content/quests';
import { SCENARIOS } from '../content/scenarios';
import { bandColors, colors, useLayout } from '../theme';

export function Home() {
  const { pad, wide } = useLayout();
  const { profile, band, naturalBand, quests, journal, runs } = useApp();
  if (!profile || !band || !naturalBand) return null;
  const info = BANDS[band];
  const bc = bandColors[band];

  const bandScenarios = SCENARIOS.filter((s) => s.band === band);
  const scenariosTried = new Set(runs.filter((r) => bandScenarios.some((s) => s.id === r.scenarioId)).map((r) => r.scenarioId)).size;
  const bandQuests = QUESTS.filter((q) => q.band === band);
  const questsDone = quests.filter((c) => bandQuests.some((q) => q.id === c.questId)).length;
  const next = nextBandBirthday(profile.dob, naturalBand);
  const nextBandName = naturalBand === 'explorers' ? BANDS.builders.name : naturalBand === 'builders' ? BANDS.leaders.name : null;

  const stats = [
    { label: 'Scenarios tried', value: `${scenariosTried} / ${bandScenarios.length}`, tab: 'simulator' as Tab },
    { label: 'Quests completed', value: `${questsDone} / ${bandQuests.length}`, tab: 'quests' as Tab },
    { label: 'Journal entries', value: String(journal.length), tab: 'journal' as Tab },
  ];

  return (
    <ScrollView contentContainerStyle={[styles.wrap, { padding: pad }]}>
      <H1>Hi {profile.firstName} 👋</H1>
      <Muted style={{ marginBottom: 24 }}>{profile.schoolName}</Muted>

      <Card style={[styles.bandCard, { backgroundColor: bc.soft, borderColor: bc.soft }]}>
        <Pill label={`${info.name} · ${info.ages}`} fg="#FFFFFF" bg={bc.main} />
        <H2 style={{ marginTop: 12, color: bc.main }}>{info.focus}</H2>
        <Body>This stage is about: {info.themes.toLowerCase()}.</Body>
        {band !== naturalBand && (
          <Muted style={{ marginTop: 8 }}>Your parent or guardian has set Compass to this stage for now.</Muted>
        )}
      </Card>

      <View style={[styles.row, !wide && { flexDirection: 'column' }]}>
        {stats.map((s) => (
          <Card key={s.label} style={styles.stat}>
            <Muted>{s.label}</Muted>
            <H1 style={{ marginVertical: 4 }}>{s.value}</H1>
            <Button label="Open" variant="secondary" onPress={() => router.navigate(tabToPath(s.tab))} />
          </Card>
        ))}
      </View>

      <View style={[styles.row, !wide && { flexDirection: 'column' }]}>
        <Card style={{ flex: 1 }}>
          <H2>Unlocked for you</H2>
          {info.unlocked.map((u) => (
            <Body key={u}>✓ {u}</Body>
          ))}
        </Card>
        <Card style={{ flex: 1 }}>
          <H2>What's next</H2>
          {next && nextBandName ? (
            <Body>
              {nextBandName} unlocks on your birthday, {formatDate(next)}. You'll get new scenarios, quests and
              {naturalBand === 'explorers' ? ' mentor circles and your leadership portfolio.' : ' a portfolio you can export for applications.'}
            </Body>
          ) : (
            <Body>You're in the final stage. Finish your capstone project and build a portfolio you're proud of.</Body>
          )}
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 36, gap: 20, backgroundColor: colors.bg },
  bandCard: { padding: 28 },
  row: { flexDirection: 'row', gap: 20 },
  stat: { flex: 1, gap: 8 },
});
