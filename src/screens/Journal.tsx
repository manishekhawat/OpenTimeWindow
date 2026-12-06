import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useApp } from '../AppContext';
import { formatDate } from '../age';
import { SupportModal } from '../components/SupportPanel';
import { Body, Button, Card, H1, H2, Muted, Segmented } from '../components/ui';
import { BANDS } from '../content/bands';
import { GOAL_PROMPTS, REFLECTION_PROMPTS } from '../content/prompts';
import { needsSupport } from '../content/safety';
import { newId } from '../storage';
import { bandColors, colors, useLayout } from '../theme';
import { JournalKind } from '../types';

export function Journal() {
  const { pad, wide } = useLayout();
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
    if (needsSupport(body) || (prompt !== null && needsSupport(prompt + ' ' + body))) setShowSupport(true);
  };

  const remove = (id: string) =>
    Alert.alert('Delete this entry?', 'It will be gone for good.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteJournal(id) },
    ]);

  return (
    <ScrollView contentContainerStyle={[styles.wrap, { padding: pad }]} keyboardShouldPersistTaps="handled">
      <H1>Journal</H1>
      <Muted style={{ marginBottom: 20 }}>
        🔒 Private to you. Entries stay on this tablet and nobody else can read them, including parents and teachers.
      </Muted>

      <View style={[styles.split, !wide && { flexDirection: 'column' }]}>
        <Card style={{ flex: 1.2, width: '100%' }}>
          {mode === 'goals' && (
            <View style={{ marginBottom: 16 }}>
              <Segmented<JournalKind>
                options={[{ value: 'reflection', label: 'Reflection' }, { value: 'goal', label: 'Goal review' }]}
                value={kind}
                onChange={(k) => { setKind(k); setPrompt(null); }}
              />
            </View>
          )}
          <H2>{guided ? 'Pick a question to answer' : 'Need an idea? Pick a question, or just write'}</H2>
          <View style={styles.prompts}>
            {prompts.map((p) => {
              const active = p === prompt;
              return (
                <Pressable
                  key={p}
                  onPress={() => setPrompt(active ? null : p)}
                  style={[styles.chip, active && { backgroundColor: bc.main, borderColor: bc.main }]}
                >
                  <Text style={[styles.chipText, active && { color: '#FFFFFF' }]}>{p}</Text>
                </Pressable>
              );
            })}
          </View>
          {prompt && <Body style={{ fontWeight: '700', marginBottom: 8 }}>{prompt}</Body>}
          <TextInput
            value={text}
            onChangeText={setText}
            multiline
            placeholder={guided && !prompt ? 'Pick a question above first…' : 'Write here…'}
            placeholderTextColor="#9AA1B2"
            editable={!guided || prompt !== null}
            style={styles.editor}
            maxLength={5000}
          />
          <Button label="Save entry" onPress={save} disabled={!canSave} style={{ marginTop: 16, alignSelf: 'flex-start' }} />
        </Card>

        <View style={{ flex: 1, gap: 12, width: '100%' }}>
          <H2>Past entries</H2>
          {journal.length === 0 && <Muted>Your entries will show up here.</Muted>}
          {journal.map((e) => (
            <Card key={e.id} style={{ padding: 18 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Muted>
                  {formatDate(new Date(e.createdAt))}{e.kind === 'goal' ? ' · Goal review' : ''}
                </Muted>
                <Pressable onPress={() => remove(e.id)} accessibilityRole="button" accessibilityLabel="Delete entry">
                  <Text style={{ color: colors.muted, fontSize: 15 }}>Delete</Text>
                </Pressable>
              </View>
              {e.prompt && <Body style={{ fontWeight: '700', marginTop: 6 }}>{e.prompt}</Body>}
              <Body style={{ marginTop: 4 }}>{e.text}</Body>
            </Card>
          ))}
        </View>
      </View>

      <SupportModal visible={showSupport} onClose={() => setShowSupport(false)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 36, backgroundColor: colors.bg },
  split: { flexDirection: 'row', gap: 24, alignItems: 'flex-start' },
  prompts: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginVertical: 12 },
  chip: { borderWidth: 1.5, borderColor: colors.border, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 14, backgroundColor: colors.surface },
  chipText: { fontSize: 15, color: colors.text },
  editor: {
    minHeight: 220, borderWidth: 1.5, borderColor: colors.border, borderRadius: 12, padding: 16,
    fontSize: 18, lineHeight: 27, color: colors.text, textAlignVertical: 'top', backgroundColor: colors.surface,
  },
});
