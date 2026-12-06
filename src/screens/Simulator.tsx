import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../AppContext';
import { Body, Button, Card, H1, H2, Muted, Pill } from '../components/ui';
import { BANDS } from '../content/bands';
import { SCENARIOS } from '../content/scenarios';
import { bandColors, colors, outcomeStyle, useLayout } from '../theme';
import { Scenario } from '../types';

export function Simulator() {
  const { pad, wide } = useLayout();
  const { band, runs } = useApp();
  const [active, setActive] = useState<Scenario | null>(null);
  if (!band) return null;

  if (active) return <Player scenario={active} onExit={() => setActive(null)} />;

  const list = SCENARIOS.filter((s) => s.band === band);
  const bc = bandColors[band];

  return (
    <ScrollView contentContainerStyle={[styles.wrap, { padding: pad }]}>
      <H1>Pressure simulator</H1>
      <Muted style={{ marginBottom: 24 }}>
        {BANDS[band].simulatorLevel} level. Play a tough moment, see where your choices lead, then replay it
        and try something different. There are no wrong turns here; this is practice.
      </Muted>
      <View style={[styles.grid, !wide && { flexDirection: 'column' }]}>
        {list.map((s) => {
          const endings = new Set(runs.filter((r) => r.scenarioId === s.id).map((r) => r.endingId));
          const total = Object.values(s.nodes).filter((n) => n.ending).length;
          return (
            <Card key={s.id} style={wide ? styles.tile : { minHeight: 200 }}>
              <H2>{s.title}</H2>
              <Body style={{ marginBottom: 12 }}>{s.summary}</Body>
              <Pill label={`Endings found: ${endings.size} / ${total}`} fg={bc.main} bg={bc.soft} />
              <View style={{ flex: 1 }} />
              <Button label={endings.size ? 'Play again' : 'Play'} onPress={() => setActive(s)} style={{ marginTop: 20 }} />
            </Card>
          );
        })}
      </View>
    </ScrollView>
  );
}

function Player(props: { scenario: Scenario; onExit: () => void }) {
  const { pad, phone } = useLayout();
  const { recordRun } = useApp();
  const { scenario } = props;
  const [nodeId, setNodeId] = useState(scenario.start);
  const [path, setPath] = useState<string[]>([]);
  const node = scenario.nodes[nodeId];

  const choose = (label: string, next: string) => {
    setPath((p) => [...p, label]);
    setNodeId(next);
    const target = scenario.nodes[next];
    if (target?.ending) {
      recordRun({ scenarioId: scenario.id, endingId: next, completedAt: new Date().toISOString() });
    }
  };

  const restart = () => {
    setNodeId(scenario.start);
    setPath([]);
  };

  return (
    <ScrollView contentContainerStyle={[styles.wrap, { padding: pad }]}>
      <Pressable onPress={props.onExit} accessibilityRole="button">
        <Text style={styles.back}>← All scenarios</Text>
      </Pressable>
      <H1>{scenario.title}</H1>

      {path.length > 0 && (
        <Muted style={{ marginBottom: 16 }}>Your choices so far: {path.join('  →  ')}</Muted>
      )}

      {node.ending ? (
        <Card style={[styles.storyCard, phone && { padding: 20 }, { backgroundColor: outcomeStyle[node.ending.outcome].bg, borderColor: outcomeStyle[node.ending.outcome].bg }]}>
          <Pill label={outcomeStyle[node.ending.outcome].label} fg="#FFFFFF" bg={outcomeStyle[node.ending.outcome].fg} />
          <H2 style={{ marginTop: 14 }}>{node.ending.title}</H2>
          <Body style={styles.story}>{node.ending.takeaway}</Body>
          <View style={styles.actions}>
            <Button label="Replay with different choices" onPress={restart} />
            <Button label="Back to scenarios" variant="secondary" onPress={props.onExit} />
          </View>
        </Card>
      ) : (
        <Card style={[styles.storyCard, phone && { padding: 20 }]}>
          <Body style={[styles.story, phone && { fontSize: 18, lineHeight: 28 }]}>{node.text}</Body>
          <Muted style={{ marginVertical: 16 }}>What do you do?</Muted>
          {node.choices?.map((c) => (
            <Pressable
              key={c.next + c.label}
              accessibilityRole="button"
              onPress={() => choose(c.label, c.next)}
              style={({ pressed }) => [styles.choice, pressed && { backgroundColor: colors.primarySoft }]}
            >
              <Text style={styles.choiceText}>{c.label}</Text>
            </Pressable>
          ))}
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 36, backgroundColor: colors.bg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  tile: { flexBasis: 360, flexGrow: 1, minHeight: 240 },
  back: { color: colors.primary, fontSize: 17, fontWeight: '600', marginBottom: 16 },
  storyCard: { maxWidth: 860, padding: 32 },
  story: { fontSize: 21, lineHeight: 32 },
  choice: {
    borderWidth: 1.5, borderColor: colors.primary, borderRadius: 14, padding: 18, marginBottom: 12,
    backgroundColor: colors.surface,
  },
  choiceText: { fontSize: 18, lineHeight: 26, color: colors.text, fontWeight: '500' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 24 },
});
