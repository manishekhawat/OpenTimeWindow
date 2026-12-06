import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../AppContext';
import { Icon } from '../components/Icon';
import { Body, Button, Card, H2, Muted, Page, PageHeader, Pill, SectionLabel } from '../components/ui';
import { BANDS } from '../content/bands';
import { SCENARIOS } from '../content/scenarios';
import { bandColors, colors, outcomeStyle, radius, type, useLayout } from '../theme';
import { Scenario } from '../types';

export function Simulator() {
  const { wide } = useLayout();
  const { band, runs } = useApp();
  const [active, setActive] = useState<Scenario | null>(null);
  if (!band) return null;

  if (active) return <Player key={active.id} scenario={active} onExit={() => setActive(null)} />;

  const list = SCENARIOS.filter((s) => s.band === band);
  const bc = bandColors[band];

  return (
    <Page>
      <PageHeader
        eyebrow={`Practice · ${BANDS[band].simulatorLevel} level`}
        title="Pressure simulator"
        subtitle="Play through a tough moment, see where your choices lead, then replay it and try something different. This is practice, so there are no wrong turns."
      />
      <View style={[styles.grid, !wide && { flexDirection: 'column' }]}>
        {list.map((s, i) => {
          const endings = new Set(runs.filter((r) => r.scenarioId === s.id).map((r) => r.endingId));
          const total = Object.values(s.nodes).filter((n) => n.ending).length;
          return (
            <Card key={s.id} style={[styles.tile, !wide && { flexBasis: 'auto' }]}>
              <SectionLabel style={{ color: bc.main }}>Scenario {i + 1}</SectionLabel>
              <H2>{s.title}</H2>
              <Body>{s.summary}</Body>
              <View style={{ flex: 1, minHeight: 16 }} />
              <View style={styles.progressRow}>
                <Muted>Endings found</Muted>
                <Muted style={{ fontWeight: '700', color: colors.text }}>{endings.size} of {total}</Muted>
              </View>
              <View style={styles.track}>
                <View style={[styles.fill, { backgroundColor: bc.main, width: `${(endings.size / total) * 100}%` as `${number}%` }]} />
              </View>
              <Button
                label={endings.size ? 'Play again' : 'Start scenario'}
                icon={endings.size ? 'replay' : undefined}
                variant={endings.size ? 'secondary' : 'primary'}
                onPress={() => setActive(s)}
                style={{ marginTop: 20 }}
              />
            </Card>
          );
        })}
      </View>
    </Page>
  );
}

function Player(props: { scenario: Scenario; onExit: () => void }) {
  const { phone } = useLayout();
  const { recordRun } = useApp();
  const { scenario } = props;
  const [nodeId, setNodeId] = useState(scenario.start);
  const [path, setPath] = useState<string[]>([]);
  const node = scenario.nodes[nodeId];

  const choose = (label: string, next: string) => {
    setPath((p) => [...p, label]);
    setNodeId(next);
    if (scenario.nodes[next]?.ending) {
      recordRun({ scenarioId: scenario.id, endingId: next, completedAt: new Date().toISOString() });
    }
  };

  const restart = () => {
    setNodeId(scenario.start);
    setPath([]);
  };

  const storySize = phone ? { fontSize: 18, lineHeight: 28 } : { fontSize: 20, lineHeight: 31 };

  return (
    <Page>
      <Pressable onPress={props.onExit} accessibilityRole="button" style={styles.back}>
        <Icon name="back" size={18} color={colors.primary} />
        <Text style={styles.backText}>All scenarios</Text>
      </Pressable>
      <PageHeader eyebrow="Pressure simulator" title={scenario.title} />

      {path.length > 0 && (
        <View style={styles.path}>
          {path.map((p, i) => (
            <View key={i} style={styles.pathStep}>
              <Text style={styles.pathNum}>{i + 1}</Text>
              <Text style={[type.small, { color: colors.textSoft, flex: 1 }]}>{p}</Text>
            </View>
          ))}
        </View>
      )}

      {node.ending ? (
        <Card style={[styles.story, phone && { padding: 22 }, { borderTopColor: outcomeStyle[node.ending.outcome].fg }]}>
          <Pill
            label={outcomeStyle[node.ending.outcome].label}
            fg={outcomeStyle[node.ending.outcome].fg}
            bg={outcomeStyle[node.ending.outcome].bg}
          />
          <H2 style={{ marginTop: 14 }}>{node.ending.title}</H2>
          <Text style={[storySize, { color: colors.textSoft }]}>{node.ending.takeaway}</Text>
          <View style={styles.actions}>
            <Button label="Replay with different choices" icon="replay" onPress={restart} />
            <Button label="Back to scenarios" variant="secondary" onPress={props.onExit} />
          </View>
        </Card>
      ) : (
        <Card style={[styles.story, phone && { padding: 22 }]}>
          <Text style={[storySize, { color: colors.text }]}>{node.text}</Text>
          <SectionLabel style={{ marginTop: 24 }}>What do you do?</SectionLabel>
          <View style={{ gap: 10 }}>
            {node.choices?.map((c, i) => (
              <Pressable
                key={c.next + c.label}
                accessibilityRole="button"
                onPress={() => choose(c.label, c.next)}
                style={({ pressed }) => [styles.choice, pressed && { backgroundColor: colors.primarySoft, borderColor: colors.primary }]}
              >
                <View style={styles.choiceKey}>
                  <Text style={styles.choiceKeyText}>{String.fromCharCode(65 + i)}</Text>
                </View>
                <Text style={styles.choiceText}>{c.label}</Text>
                <Icon name="forward" size={18} color={colors.subtle} />
              </Pressable>
            ))}
          </View>
        </Card>
      )}
    </Page>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  tile: { flexBasis: 340, flexGrow: 1, minHeight: 280 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.surfaceAlt, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 4 },
  backText: { color: colors.primary, fontSize: 16, fontWeight: '600' },
  path: { gap: 8 },
  pathStep: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pathNum: {
    width: 24, height: 24, borderRadius: 12, backgroundColor: colors.surfaceAlt, textAlign: 'center',
    lineHeight: 24, fontSize: 12, fontWeight: '700', color: colors.muted, overflow: 'hidden',
  },
  story: { maxWidth: 860, padding: 32, borderTopWidth: 4, borderTopColor: colors.primary },
  choice: {
    flexDirection: 'row', alignItems: 'center', gap: 14, borderWidth: 1, borderColor: colors.border,
    borderRadius: radius.md, padding: 16, backgroundColor: colors.surface,
  },
  choiceKey: { width: 32, height: 32, borderRadius: radius.sm, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  choiceKeyText: { color: colors.primary, fontWeight: '700', fontSize: 15 },
  choiceText: { flex: 1, fontSize: 17, lineHeight: 25, color: colors.text },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 24 },
});
