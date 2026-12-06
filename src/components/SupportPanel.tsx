import React from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CYBER_REPORT_URL, HELPLINES } from '../content/safety';
import { colors, radius, type } from '../theme';
import { Icon } from './Icon';
import { Body, Button, H2, Muted } from './ui';

/** The list of helplines and next steps, used on the Help screen and in the support pop-up. */
export function SupportContent() {
  return (
    <View style={{ gap: 10 }}>
      {HELPLINES.map((h) => (
        <Pressable
          key={h.number}
          accessibilityRole="button"
          accessibilityLabel={`Call ${h.number}, ${h.name}`}
          onPress={() => Linking.openURL(`tel:${h.number}`)}
          style={({ pressed }) => [styles.line, pressed && { backgroundColor: colors.primarySoft }]}
        >
          <View style={styles.callIcon}>
            <Icon name="phone" size={18} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.number}>{h.number}</Text>
            <Text style={[type.small, { color: colors.muted }]}>{h.name}</Text>
          </View>
          <Text style={styles.call}>Call</Text>
        </Pressable>
      ))}
      <Pressable
        onPress={() => Linking.openURL(CYBER_REPORT_URL)}
        accessibilityRole="link"
        style={({ pressed }) => [styles.line, pressed && { backgroundColor: colors.primarySoft }]}
      >
        <View style={[styles.callIcon, { backgroundColor: colors.textSoft }]}>
          <Icon name="link" size={18} color="#FFFFFF" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[type.subtitle, { color: colors.text }]}>cybercrime.gov.in</Text>
          <Text style={[type.small, { color: colors.muted }]}>Report online threats, blackmail or scams</Text>
        </View>
        <Icon name="forward" size={18} color={colors.subtle} />
      </Pressable>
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
            <Body style={{ marginBottom: 6 }}>
              Your entry is saved and private. You don't have to handle this alone. Talking to a trusted adult, like
              a parent, teacher or school counsellor, can really help.
            </Body>
            <Muted style={{ marginBottom: 18 }}>These free services are ready to listen. If you are in danger right now, call 112.</Muted>
            <SupportContent />
            <Button label="Close" variant="secondary" onPress={props.onClose} style={{ marginTop: 22 }} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  line: {
    flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface,
  },
  callIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  number: { fontSize: 20, fontWeight: '700', color: colors.text, letterSpacing: 0.3 },
  call: { fontSize: 15, fontWeight: '700', color: colors.primary },
  backdrop: { flex: 1, backgroundColor: 'rgba(15,23,42,0.5)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  sheet: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: 28, width: '100%', maxWidth: 600, maxHeight: '90%' },
});
