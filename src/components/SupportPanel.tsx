import React from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CYBER_REPORT_URL, HELPLINES } from '../content/safety';
import { colors } from '../theme';
import { Body, Button, H2, Muted } from './ui';

/** The list of helplines and next steps, used on the Help screen and in the support pop-up. */
export function SupportContent() {
  return (
    <View>
      <Body style={{ marginBottom: 16 }}>
        You don't have to handle hard things alone. Talking to a trusted adult, like a parent, teacher,
        school counsellor or relative, is a strong move, not a weak one.
      </Body>
      {HELPLINES.map((h) => (
        <Pressable
          key={h.number}
          accessibilityRole="button"
          onPress={() => Linking.openURL(`tel:${h.number}`)}
          style={({ pressed }) => [styles.line, pressed && { opacity: 0.8 }]}
        >
          <Text style={styles.number}>{h.number}</Text>
          <Text style={styles.name}>{h.name}</Text>
          <Text style={styles.call}>Call</Text>
        </Pressable>
      ))}
      <Pressable onPress={() => Linking.openURL(CYBER_REPORT_URL)} style={{ marginTop: 8 }}>
        <Text style={styles.link}>Report online threats or scams at cybercrime.gov.in</Text>
      </Pressable>
      <Muted style={{ marginTop: 16 }}>
        If you are in danger right now, call 112.
      </Muted>
    </View>
  );
}

/** Shown gently after a journal entry that suggests distress, harm or abuse. Never blocks the teen. */
export function SupportModal(props: { visible: boolean; onClose: () => void }) {
  return (
    <Modal visible={props.visible} transparent animationType="fade" onRequestClose={props.onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <ScrollView>
            <H2>It sounds like things might be hard right now</H2>
            <Muted style={{ marginBottom: 16 }}>
              Your entry is saved and private. If you'd like support, these people are ready to listen.
            </Muted>
            <SupportContent />
            <Button label="Close" variant="secondary" onPress={props.onClose} style={{ marginTop: 24 }} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  line: {
    flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, marginBottom: 10,
    borderRadius: 12, backgroundColor: colors.primarySoft,
  },
  number: { fontSize: 22, fontWeight: '800', color: colors.primary, minWidth: 80 },
  name: { flex: 1, fontSize: 16, color: colors.text },
  call: { fontSize: 16, fontWeight: '700', color: colors.primary },
  link: { fontSize: 16, color: colors.primary, textDecorationLine: 'underline' },
  backdrop: { flex: 1, backgroundColor: 'rgba(20,24,40,0.45)', alignItems: 'center', justifyContent: 'center', padding: 32 },
  sheet: { backgroundColor: colors.surface, borderRadius: 20, padding: 28, width: '100%', maxWidth: 640, maxHeight: '90%' },
});
