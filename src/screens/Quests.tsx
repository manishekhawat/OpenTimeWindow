import React, { useState } from 'react';
import { Alert, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../AppContext';
import { formatDate } from '../age';
import { Icon } from '../components/Icon';
import { APP_NAME } from '../components/NavRail';
import { Body, Button, Card, Field, H2, Muted, Page, PageHeader, Pill, SectionLabel, Segmented } from '../components/ui';
import { BANDS } from '../content/bands';
import { QUESTS } from '../content/quests';
import { bandColors, colors, column, radius, type, useLayout } from '../theme';
import { Quest } from '../types';

type QuestView = 'quests' | 'portfolio';

export function Quests() {
  const { wide } = useLayout();
  const { band, quests } = useApp();
  const [view, setView] = useState<QuestView>('quests');
  if (!band) return null;
  const info = BANDS[band];
  const total = QUESTS.filter((q) => q.band === band).length;
  const done = quests.filter((c) => QUESTS.some((q) => q.id === c.questId && q.band === band)).length;

  return (
    <Page keyboard>
      <PageHeader
        eyebrow={`Your track · ${info.questTrack}`}
        title="Quests & portfolio"
        subtitle="Do the quest in real life, then come back and record what happened and what you learned."
        right={wide ? <Pill label={`${done} of ${total} complete`} fg={colors.primary} bg={colors.primarySoft} icon="quests" /> : undefined}
      />
      <Segmented<QuestView>
        options={[{ value: 'quests', label: 'Weekly quests' }, { value: 'portfolio', label: 'Leadership portfolio' }]}
        value={view}
        onChange={setView}
      />
      {view === 'quests' ? <QuestBoard key={band} wide={wide} /> : <Portfolio />}
    </Page>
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
      <View style={[styles.list, column(props.wide)]}>
        {list.map((q) => {
          const isDone = quests.some((c) => c.questId === q.id);
          const active = q.id === selected.id;
          return (
            <Pressable
              key={q.id}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => select(q)}
              style={[styles.listItem, active && { borderColor: bc.main, backgroundColor: bc.soft }]}
            >
              <Icon name={isDone ? 'checkCircle' : 'circle'} size={22} color={isDone ? colors.success : colors.subtle} />
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{q.title}</Text>
                <Text style={styles.itemSkill}>{q.skill}</Text>
              </View>
              {props.wide && <Icon name="forward" size={18} color={active ? bc.main : colors.subtle} />}
            </Pressable>
          );
        })}
      </View>

      <Card style={column(props.wide, 1.4)}>
        <Pill label={selected.skill} fg={bc.main} bg={bc.soft} />
        <H2 style={{ marginTop: 14 }}>{selected.title}</H2>
        <Body style={{ marginBottom: 22 }}>{selected.description}</Body>
        {done ? (
          <>
            <View style={styles.doneBanner}>
              <Icon name="checkCircle" size={20} color={colors.success} />
              <Text style={[type.small, { color: colors.success, fontWeight: '700' }]}>Completed on {formatDate(new Date(done.completedAt))}</Text>
            </View>
            <SectionLabel style={{ marginTop: 18 }}>What I did</SectionLabel>
            <Body>{done.whatIDid}</Body>
            <SectionLabel style={{ marginTop: 18 }}>What I learned</SectionLabel>
            <Body>{done.whatILearned}</Body>
            <Button label="Mark as not done" variant="ghost" onPress={undo} style={{ marginTop: 16, alignSelf: 'flex-start', paddingHorizontal: 0 }} />
          </>
        ) : (
          <>
            <Field label="What did you do?" value={did} onChangeText={setDid} multiline style={styles.area} maxLength={1000} />
            <Field label="What did you learn about yourself or about leading?" value={learned} onChangeText={setLearned} multiline style={styles.area} maxLength={1000} />
            <Button label="Mark quest complete" icon="check" onPress={save} disabled={!did.trim() || !learned.trim()} style={{ alignSelf: 'flex-start' }} />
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
      <Card style={styles.locked}>
        <View style={styles.lockIcon}>
          <Icon name="lock" size={26} color={colors.primary} />
        </View>
        <H2>Unlocks at 15</H2>
        <Body style={{ textAlign: 'center', maxWidth: 480 }}>
          Your leadership portfolio opens when you move up to Builders. Quests you complete now will be
          waiting for you there.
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
      `${profile.schoolName} · ${APP_NAME} pilot`,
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
        <Button label="Export portfolio" icon="share" variant="secondary" onPress={exportPortfolio} style={{ alignSelf: 'flex-start' }} />
      )}
      {entries.length === 0 ? (
        <Card style={styles.locked}>
          <View style={styles.lockIcon}>
            <Icon name="quests" size={26} color={colors.primary} />
          </View>
          <H2>Nothing here yet</H2>
          <Body style={{ textAlign: 'center' }}>Complete your first quest and it will appear in your portfolio.</Body>
        </Card>
      ) : (
        entries.map(({ c, q }) => (
          <Card key={c.questId}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <Pill label={q.skill} fg={colors.primary} bg={colors.primarySoft} />
              <Muted>{formatDate(new Date(c.completedAt))}</Muted>
            </View>
            <H2 style={{ marginTop: 12 }}>{q.title}</H2>
            <SectionLabel style={{ marginTop: 8 }}>What I did</SectionLabel>
            <Body>{c.whatIDid}</Body>
            <SectionLabel style={{ marginTop: 14 }}>What I learned</SectionLabel>
            <Body>{c.whatILearned}</Body>
          </Card>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  split: { flexDirection: 'row', gap: 20, alignItems: 'flex-start' },
  list: { gap: 8 },
  listItem: {
    flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 16,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface,
  },
  itemTitle: { fontSize: 16, fontWeight: '600', color: colors.text },
  itemSkill: { fontSize: 13, color: colors.muted, marginTop: 2 },
  area: { minHeight: 110, textAlignVertical: 'top' },
  doneBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#ECFDF3', padding: 12, borderRadius: radius.md },
  locked: { alignItems: 'center', paddingVertical: 40, gap: 6 },
  lockIcon: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
});
