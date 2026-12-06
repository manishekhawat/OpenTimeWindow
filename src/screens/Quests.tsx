import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../AppContext';
import { formatDate } from '../age';
import { Body, Button, Card, Field, H1, H2, Muted, Pill, Segmented } from '../components/ui';
import { BANDS } from '../content/bands';
import { QUESTS } from '../content/quests';
import { bandColors, colors, useLayout } from '../theme';
import { Quest } from '../types';

type View_ = 'quests' | 'portfolio';

export function Quests() {
  const { pad, wide } = useLayout();
  const { band } = useApp();
  const [view, setView] = useState<View_>('quests');
  if (!band) return null;
  const info = BANDS[band];

  return (
    <ScrollView contentContainerStyle={[styles.wrap, { padding: pad }]}>
      <H1>Quests & portfolio</H1>
      <Muted style={{ marginBottom: 20 }}>
        Your track: {info.questTrack}. Do the quest in real life, then come back and log what happened.
      </Muted>
      <Segmented<View_>
        options={[{ value: 'quests', label: 'Weekly quests' }, { value: 'portfolio', label: 'Leadership portfolio' }]}
        value={view}
        onChange={setView}
      />
      <View style={{ height: 24 }} />
      {view === 'quests' ? <QuestBoard key={band} wide={wide} /> : <Portfolio />}
    </ScrollView>
  );
}

function QuestBoard(props: { wide: boolean }) {
  const { band, quests, completeQuest, uncompleteQuest } = useApp();
  const list = QUESTS.filter((q) => q.band === band);
  const [selected, setSelected] = useState<Quest>(list[0]);
  const [did, setDid] = useState('');
  const [learned, setLearned] = useState('');
  if (!band) return null;
  const bc = bandColors[band];
  const done = quests.find((c) => c.questId === selected.id);

  const select = (q: Quest) => {
    setSelected(q);
    setDid('');
    setLearned('');
  };

  const save = () => {
    completeQuest({ questId: selected.id, completedAt: new Date().toISOString(), whatIDid: did.trim(), whatILearned: learned.trim() });
    setDid('');
    setLearned('');
  };

  const undo = () =>
    Alert.alert('Mark as not done?', 'This removes what you wrote for this quest.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => uncompleteQuest(selected.id) },
    ]);

  return (
    <View style={[styles.split, !props.wide && { flexDirection: 'column' }]}>
      <View style={styles.list}>
        {list.map((q) => {
          const isDone = quests.some((c) => c.questId === q.id);
          const active = q.id === selected.id;
          return (
            <Pressable
              key={q.id}
              onPress={() => select(q)}
              style={[styles.listItem, active && { borderColor: bc.main, backgroundColor: bc.soft }]}
            >
              <Text style={styles.check}>{isDone ? '✅' : '⬜️'}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{q.title}</Text>
                <Text style={styles.itemSkill}>{q.skill}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <Card style={{ flex: 1.4 }}>
        <Pill label={selected.skill} fg={bc.main} bg={bc.soft} />
        <H2 style={{ marginTop: 12 }}>{selected.title}</H2>
        <Body style={{ marginBottom: 20 }}>{selected.description}</Body>
        {done ? (
          <>
            <Muted>Completed on {formatDate(new Date(done.completedAt))}</Muted>
            <Body style={styles.label}>What I did</Body>
            <Body>{done.whatIDid}</Body>
            <Body style={styles.label}>What I learned</Body>
            <Body>{done.whatILearned}</Body>
            <Button label="Mark as not done" variant="ghost" onPress={undo} style={{ marginTop: 16, alignSelf: 'flex-start' }} />
          </>
        ) : (
          <>
            <Field label="What did you do?" value={did} onChangeText={setDid} multiline style={styles.area} maxLength={1000} />
            <Field label="What did you learn about yourself or leading?" value={learned} onChangeText={setLearned} multiline style={styles.area} maxLength={1000} />
            <Button label="Mark quest complete" onPress={save} disabled={!did.trim() || !learned.trim()} />
          </>
        )}
      </Card>
    </View>
  );
}

function Portfolio() {
  const { band, profile, quests } = useApp();
  if (!band || !profile) return null;
  const mode = BANDS[band].portfolio;

  if (mode === 'locked') {
    return (
      <Card>
        <H2>🔒 Unlocks at 15</H2>
        <Body>
          Your leadership portfolio opens when you move up to Builders. Quests you finish now still count, so
          keep going and they'll be waiting for you.
        </Body>
      </Card>
    );
  }

  const entries = quests
    .map((c) => ({ c, q: QUESTS.find((q) => q.id === c.questId) }))
    .filter((e): e is { c: typeof e.c; q: Quest } => !!e.q)
    .sort((a, b) => a.c.completedAt.localeCompare(b.c.completedAt));

  const exportPortfolio = async () => {
    const lines = [
      `Leadership portfolio: ${profile.firstName}`,
      `${profile.schoolName} · Compass pilot`,
      '',
      ...entries.flatMap(({ c, q }) => [
        `${q.title} (${q.skill}), ${formatDate(new Date(c.completedAt))}`,
        `What I did: ${c.whatIDid}`,
        `What I learned: ${c.whatILearned}`,
        '',
      ]),
    ];
    await Share.share({ title: 'My leadership portfolio', message: lines.join('\n') });
  };

  return (
    <View style={{ gap: 16 }}>
      {mode === 'export' && entries.length > 0 && (
        <Button label="Export portfolio" onPress={exportPortfolio} style={{ alignSelf: 'flex-start' }} />
      )}
      {entries.length === 0 ? (
        <Card>
          <Body>Complete your first quest and it will appear here.</Body>
        </Card>
      ) : (
        entries.map(({ c, q }) => (
          <Card key={c.questId}>
            <Muted>{formatDate(new Date(c.completedAt))} · {q.skill}</Muted>
            <H2 style={{ marginTop: 4 }}>{q.title}</H2>
            <Body><Text style={{ fontWeight: '700' }}>What I did: </Text>{c.whatIDid}</Body>
            <Body style={{ marginTop: 6 }}><Text style={{ fontWeight: '700' }}>What I learned: </Text>{c.whatILearned}</Body>
          </Card>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 36, backgroundColor: colors.bg },
  split: { flexDirection: 'row', gap: 20, alignItems: 'flex-start' },
  list: { flex: 1, gap: 10, width: '100%' },
  listItem: {
    flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 14,
    borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface,
  },
  check: { fontSize: 22 },
  itemTitle: { fontSize: 17, fontWeight: '600', color: colors.text },
  itemSkill: { fontSize: 14, color: colors.muted, marginTop: 2 },
  label: { fontWeight: '700', marginTop: 14 },
  area: { minHeight: 110, textAlignVertical: 'top' },
});
