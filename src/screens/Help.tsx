import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SupportContent } from '../components/SupportPanel';
import { Card, H1, Muted } from '../components/ui';
import { colors, useLayout } from '../theme';

export function Help() {
  const { pad } = useLayout();
  return (
    <ScrollView contentContainerStyle={[styles.wrap, { padding: pad }]}>
      <H1>Get help</H1>
      <Muted style={{ marginBottom: 20 }}>Free, confidential support. Tap a number to call.</Muted>
      <Card style={{ maxWidth: 760 }}>
        <SupportContent />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 36, backgroundColor: colors.bg },
});
