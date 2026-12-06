import React from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import { useApp } from '../AppContext';
import { colors } from '../theme';
import { Body, Button, Card, H1 } from './ui';

/** Shown once a teen is past 18: the pilot is for ages 13–18. */
export function Graduated() {
  const { profile, resetApp } = useApp();
  return (
    <ScrollView contentContainerStyle={styles.center}>
      <Card style={{ maxWidth: 620, padding: 32 }}>
        <H1>You've graduated from Compass 🎓</H1>
        <Body style={{ marginBottom: 20 }}>
          Congratulations, {profile?.firstName}. Compass is built for ages 13 to 18. Thank you for being part of the pilot.
          Ask your school about becoming a peer guide for younger students.
        </Body>
        <Button
          label="Delete my Compass data from this device"
          variant="danger"
          onPress={() =>
            Alert.alert('Delete everything?', 'Your profile, journal, quests and portfolio will be permanently deleted from this device.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => { resetApp(); } },
            ])
          }
          style={{ alignSelf: 'flex-start' }}
        />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: colors.bg },
});
