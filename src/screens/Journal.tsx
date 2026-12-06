import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useApp } from '../AppContext';
import { formatDate } from '../age';
import { Icon } from '../components/Icon';
import { SupportModal } from '../components/SupportPanel';
import { Body, Button, Card, Muted, Page, PageHeader, Pill, SectionLabel, Segmented } from '../components/ui';
import { BANDS } from '../content/bands';
import { GOAL_PROMPTS, REFLECTION_PROMPTS } from '../content/prompts';
import { needsSupport } from '../content/safety';
import { newId } from '../storage';
import { bandColors, colors, column, radius, type, useLayout } from '../theme';
import { JournalKind } from '../types';

export function Journal() {
  const { wide } = useLayout();
  const { band, journal, addJournal, deleteJournal } = useApp();
  const [kindChoice, setKind] = useState<JournalKind>('reflection');
  const [prompt, setPrompt] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [showSupport, setShowSupport] = useState(false);
  if (!band) return null;

  const mode = BANDS[band].journalMode;
  const bc = bandColors[band];
  const kind: JournalKind = mode === 'goals' ? kindChoice : 'reflection';
  const prompts = kind === 'goal' ? GOAL_PROMPTS : REFLECTION_PROMPTS[band];
  const guided = mode === 'guided';
  const canSave = text.trim().length > 0 && (!guided || prompt !== null);

  const save = () => {
    const body = text.trim();
    addJournal({ id: newId(), createdAt: new Date().toISOString(), prompt, text: body, kind });
    setText('');
    setPrompt(null);
    if (needsSupport(body)) setShowSupport(true);
  };

  const remove = (id: string) =>
    Alert.alert('Delete this entry?', 'It will be permanently deleted.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteJournal(id) },
    ]);

  return (
    <Page keyboard>
      <PageHeader
        eyebrow="Reflect"
        title="Journal"
        subtitle="A quiet place to think things through. Entries stay on this device and nobody else can read them, including parents and teachers."
        right={wide ? <Pill label="Private" icon="lock" fg={colors.success} bg="#ECFDF3" /> : undefined}
      />

      <View style={[styles.split, !wide && { flexDirection: 'column' }]}>
        <Card style={column(wide, 1.2)}>
          {mode === 'goals' && (
            <View style={{ marginBottom: 18 }}>
              <Segmented<JournalKind>
                options={[{ value: 'reflection', label: 'Reflection' }, { value: 'goal', label: 'Goal review' }]}
                value={kind}
                onChange={(k) => { setKind(k); setPrompt(null); }}
              />
            </View>
          )}
          <SectionLabel>{guided ? 'Choose a question to answer' : 'Need a starting point? Choose a question, or just write'}</SectionLabel>
          <View style={styles.prompts}>
            {prompts.map((p) => {
              const active = p === prompt;
              return (
                <Pressable
                  key={p}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => setPrompt(active ? null : p)}
                  style={[styles.chip, active && { backgroundColor: bc.soft, borderColor: bc.main }]}
                >
                  <Text style={[styles.chipText, active && { color: bc.main, fontWeight: '600' }]}>{p}</Text>
                </Pressable>
              );
            })}
          </View>
          {prompt && <Text style={[type.subtitle, { color: colors.text, marginBottom: 10 }]}>{prompt}</Text>}
          <TextInput
            value={text}
            onChangeText={setText}
            multiline
            placeholder={guided && !prompt ? 'Choose a question above to start writing' : 'Write here…'}
            placeholderTextColor={colors.subtle}
            editable={!guided || prompt !== null}
            style={[styles.editor, guided && !prompt && { backgroundColor: colors.surfaceAlt }]}
            maxLength={5000}
            accessibilityLabel="Journal entry"
          />
          <View style={styles.footer}>
            <Muted>{text.length > 0 ? `${text.trim().split(/\s+/).length} words` : ' '}</Muted>
            <Button label="Save entry" icon="check" onPress={save} disabled={!canSave} />
          </View>
        </Card>

        <View style={[column(wide), { gap: 12 }]}>
          <SectionLabel style={{ marginBottom: 0 }}>Past entries · {journal.length}</SectionLabel>
          {journal.length === 0 && (
            <Card style={styles.empty}>
              <Icon name="edit" size={26} color={colors.subtle} />
              <Muted style={{ textAlign: 'center' }}>Your entries will appear here.</Muted>
            </Card>
          )}
          {journal.map((e) => (
            <Card key={e.id} style={{ padding: 18 }}>
              <View style={styles.entryTop}>
                <Muted>
                  {formatDate(new Date(e.createdAt))}{e.kind === 'goal' ? ' · Goal review' : ''}
                </Muted>
                <Pressable onPress={() => remove(e.id)} accessibilityRole="button" accessibilityLabel="Delete entry" hitSlop={10}>
                  <Icon name="trash" size={18} color={colors.subtle} />
                </Pressable>
              </View>
              {e.prompt && <Text style={[type.small, { color: colors.text, fontWeight: '700', marginTop: 8 }]}>{e.prompt}</Text>}
              <Body style={{ marginTop: 4 }}>{e.text}</Body>
            </Card>
          ))}
        </View>
      </View>

      <SupportModal visible={showSupport} onClose={() => setShowSupport(false)} />
    </Page>
  );
}

const styles = StyleSheet.create({
  split: { flexDirection: 'row', gap: 20, alignItems: 'flex-start' },
  prompts: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: {
    borderWidth: 1, borderColor: colors.border, borderRadius: radius.pill, paddingVertical: 8, paddingHorizontal: 14,
    backgroundColor: colors.surface,
  },
  chipText: { fontSize: 14, color: colors.textSoft },
  editor: {
    minHeight: 220, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 16,
    fontSize: 17, lineHeight: 26, color: colors.text, textAlignVertical: 'top', backgroundColor: colors.surface,
  },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, gap: 12 },
  empty: { alignItems: 'center', gap: 8, paddingVertical: 32 },
  entryTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
