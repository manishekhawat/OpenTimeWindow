import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../AppContext';
import { formatDate, nextBandBirthday } from '../age';
import { Icon, IconName } from '../components/Icon';
import { Tab, tabToPath } from '../components/NavRail';
import { Body, Card, H2, IconRow, Muted, Page, PageHeader, Pill, SectionLabel } from '../components/ui';
import { BANDS } from '../content/bands';
import { QUESTS } from '../content/quests';
import { SCENARIOS } from '../content/scenarios';
import { bandColors, colors, column, radius, type, useLayout } from '../theme';

export function Home() {
  const { wide } = useLayout();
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

  const stats: { label: string; value: string; caption: string; icon: IconName; tab: Tab }[] = [
    { label: 'Scenarios tried', value: String(scenariosTried), caption: `of ${bandScenarios.length} for your stage`, icon: 'simulator', tab: 'simulator' },
    { label: 'Quests completed', value: String(questsDone), caption: `of ${bandQuests.length} for your stage`, icon: 'quests', tab: 'quests' },
    { label: 'Journal entries', value: String(journal.length), caption: 'private to you', icon: 'journal', tab: 'journal' },
  ];

  return (
    <Page>
      <PageHeader eyebrow={profile.schoolName} title={`Welcome back, ${profile.firstName}`} subtitle="Here's where you are on your journey." />

      <Card style={[styles.hero, { borderLeftColor: bc.main }]}>
        <Pill label={`${info.name} · Ages ${info.ages}`} fg={bc.main} bg={bc.soft} />
        <Text style={[type.title, { color: colors.text, marginTop: 14 }]}>{info.focus}</Text>
        <Body style={{ marginTop: 4 }}>This stage covers {info.themes.toLowerCase()}.</Body>
        {band !== naturalBand && (
          <Muted style={{ marginTop: 10 }}>Your parent or guardian has set the app to this stage for now.</Muted>
        )}
      </Card>

      <View style={[styles.row, !wide && { flexDirection: 'column' }]}>
        {stats.map((s) => (
          <Pressable
            key={s.label}
            accessibilityRole="button"
            accessibilityLabel={`${s.label}: ${s.value}. Open`}
            onPress={() => router.navigate(tabToPath(s.tab))}
            style={({ pressed }) => [column(wide), pressed && { opacity: 0.85 }]}
          >
            <Card style={styles.stat}>
              <View style={styles.statTop}>
                <View style={[styles.statIcon, { backgroundColor: colors.primarySoft }]}>
                  <Icon name={s.icon} size={20} color={colors.primary} />
                </View>
                <Icon name="forward" size={18} color={colors.subtle} />
              </View>
              <Text style={[type.small, { color: colors.muted, marginTop: 16 }]}>{s.label}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
              <Muted>{s.caption}</Muted>
            </Card>
          </Pressable>
        ))}
      </View>

      <View style={[styles.row, !wide && { flexDirection: 'column' }]}>
        <Card style={column(wide)}>
          <SectionLabel>Unlocked for you</SectionLabel>
          {info.unlocked.map((u) => (
            <IconRow key={u} icon="checkCircle" color={colors.success}>{u}</IconRow>
          ))}
        </Card>
        <Card style={column(wide)}>
          <SectionLabel>What's next</SectionLabel>
          {next && nextBandName ? (
            <>
              <IconRow icon="calendar">{nextBandName} unlocks on {formatDate(next)}</IconRow>
              <Body style={{ marginTop: 8 }}>
                You'll get new scenarios and quests,
                {naturalBand === 'explorers' ? ' plus your leadership portfolio.' : ' plus a portfolio you can export for applications.'}
              </Body>
            </>
          ) : (
            <>
              <H2>Final stage</H2>
              <Body>Finish your capstone project and build a portfolio you're proud of.</Body>
            </>
          )}
        </Card>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  hero: { borderLeftWidth: 5, paddingVertical: 26 },
  row: { flexDirection: 'row', gap: 20 },
  stat: { flexGrow: 1, paddingVertical: 20 },
  statTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statIcon: { width: 40, height: 40, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  statValue: { fontSize: 34, lineHeight: 42, fontWeight: '700', color: colors.text, letterSpacing: -0.5 },
});
