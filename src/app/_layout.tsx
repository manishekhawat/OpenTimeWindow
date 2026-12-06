import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AppProvider, useApp } from '../AppContext';
import { Graduated } from '../components/Graduated';
import { Shell } from '../components/Shell';
import { Onboarding } from '../screens/Onboarding';
import { colors } from '../theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="dark" />
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
          <Gate />
        </SafeAreaView>
      </AppProvider>
    </SafeAreaProvider>
  );
}

/** Onboarding until the teen has signed up, then the main app (routes render inside Shell). */
function Gate() {
  const { loaded, profile, age } = useApp();
  if (!loaded) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }
  if (!profile) return <Onboarding />;
  if (age !== null && age > 18) return <Graduated />;
  return <Shell />;
}
