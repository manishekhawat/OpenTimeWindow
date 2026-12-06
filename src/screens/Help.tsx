import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SupportContent } from '../components/SupportPanel';
import { Body, Card, Page, PageHeader, SectionLabel } from '../components/ui';
import { colors, column, useLayout } from '../theme';

export function Help() {
  const { wide } = useLayout();
  return (
    <Page>
      <PageHeader
        eyebrow="Support"
        title="Get help"
        subtitle="Free, confidential support whenever you need it. Tap a number to call."
      />
      <View style={[styles.row, !wide && { flexDirection: 'column' }]}>
        <Card style={column(wide, 1.3)}>
          <SectionLabel>Helplines</SectionLabel>
          <SupportContent />
        </Card>
        <Card style={[column(wide), { backgroundColor: colors.primarySoft, borderColor: colors.primarySoft }]}>
          <SectionLabel style={{ color: colors.primary }}>Talking to someone you trust</SectionLabel>
          <Body style={{ marginBottom: 10 }}>
            Reaching out is a strong move, not a weak one. A parent, teacher, school counsellor or relative can help
            you work out what to do next.
          </Body>
          <Body style={{ marginBottom: 10 }}>
            If something online is scaring you, don't reply, don't pay, and keep screenshots. Then tell an adult.
          </Body>
          <Body style={{ fontWeight: '700', color: colors.text }}>If you are in danger right now, call 112.</Body>
        </Card>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 20, alignItems: 'flex-start' },
});
