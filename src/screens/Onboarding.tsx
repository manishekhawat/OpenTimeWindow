import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../AppContext';
import { ageOn, bandForAge, MAX_AGE, MIN_AGE, parseDob } from '../age';
import { APP_NAME, LOGO } from '../components/NavRail';
import { Body, Button, Card, Checkbox, Field, H2, IconRow, Muted, Pill, SectionLabel } from '../components/ui';
import { findSchool } from '../config';
import { BANDS } from '../content/bands';
import { bandColors, colors, type, useLayout } from '../theme';
import { BandId } from '../types';

type Step = 'welcome' | 'about' | 'ineligible' | 'school' | 'pin' | 'ready';

export function Onboarding() {
  const { pad, phone } = useLayout();
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState<Step>('welcome');

  const [firstName, setFirstName] = useState('');
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [aboutError, setAboutError] = useState<string | null>(null);
  const [dob, setDob] = useState('');
  const [age, setAge] = useState(0);
  const [band, setBand] = useState<BandId>('explorers');

  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [consentForm, setConsentForm] = useState(false);
  const [privacyOk, setPrivacyOk] = useState(false);
  const [school, setSchool] = useState<{ code: string; name: string } | null>(null);

  const [pin, setPin] = useState('');
  const [pin2, setPin2] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);

  const isAdult = age >= 18;
  const steps: Step[] = isAdult ? ['about', 'school', 'ready'] : ['about', 'school', 'pin', 'ready'];
  const stepIndex = steps.indexOf(step);

  const submitAbout = () => {
    if (!firstName.trim()) return setAboutError('Please enter your first name.');
    const parsed = parseDob(day, month, year);
    if (!parsed) return setAboutError('Please enter a real date of birth (day, month, year).');
    const a = ageOn(parsed);
    const b = bandForAge(a);
    setAboutError(null);
    setDob(parsed);
    setAge(a);
    if (!b) return setStep('ineligible');
    setBand(b);
    setStep('school');
  };

  const submitSchool = () => {
    const s = findSchool(code);
    if (!s) return setCodeError("That code doesn't match a pilot school. Please check with your teacher.");
    setCodeError(null);
    setSchool(s);
    setStep(isAdult ? 'ready' : 'pin');
  };

  const submitPin = () => {
    if (!/^\d{4}$/.test(pin)) return setPinError('The PIN must be 4 digits.');
    if (pin !== pin2) return setPinError("The two PINs don't match.");
    setPinError(null);
    setStep('ready');
  };

  const finish = async () => {
    if (!school) return;
    const now = new Date().toISOString();
    await completeOnboarding(
      {
        firstName: firstName.trim(),
        dob,
        schoolCode: school.code,
        schoolName: school.name,
        bandOverride: null,
        consentConfirmedAt: now,
        createdAt: now,
      },
      isAdult ? null : pin,
    );
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[styles.wrap, { padding: pad }]} keyboardShouldPersistTaps="handled">
        <View style={styles.brand}>
          <Image source={LOGO} style={styles.logo} accessibilityLabel={APP_NAME} />
          <Text style={styles.brandName}>{APP_NAME}</Text>
        </View>

        <Card style={[styles.card, phone && { padding: 22 }]}>
          {stepIndex >= 0 && (
            <View style={styles.progress}>
              <Muted>Step {stepIndex + 1} of {steps.length}</Muted>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${((stepIndex + 1) / steps.length) * 100}%` as `${number}%` }]} />
              </View>
            </View>
          )}

          {step === 'welcome' && (
            <>
              <Text style={[type.display, { color: colors.text }]}>Your window to grow, starting now</Text>
              <Body style={{ marginTop: 12, marginBottom: 20 }}>
                Practise tough moments before they happen, take on real-world challenges, and grow into the
                leader you want to be.
              </Body>
              <View style={{ marginBottom: 24 }}>
                <IconRow icon="shield">No chats, followers or ads</IconRow>
                <IconRow icon="lock">Your journal stays on this device and is private to you</IconRow>
                <IconRow icon="star">Built for students aged {MIN_AGE} to {MAX_AGE} in the school pilot</IconRow>
              </View>
              <Button label="Get started" onPress={() => setStep('about')} />
            </>
          )}

          {step === 'about' && (
            <>
              <H2>About you</H2>
              <Muted style={{ marginBottom: 22 }}>Your age decides which features you get.</Muted>
              <Field label="First name" value={firstName} onChangeText={setFirstName} autoCapitalize="words" maxLength={30} />
              <Text style={styles.groupLabel}>Date of birth</Text>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <View style={{ flex: 1 }}><Field label="Day" value={day} onChangeText={setDay} keyboardType="number-pad" maxLength={2} placeholder="DD" /></View>
                <View style={{ flex: 1 }}><Field label="Month" value={month} onChangeText={setMonth} keyboardType="number-pad" maxLength={2} placeholder="MM" /></View>
                <View style={{ flex: 1.4 }}><Field label="Year" value={year} onChangeText={setYear} keyboardType="number-pad" maxLength={4} placeholder="YYYY" /></View>
              </View>
              {aboutError ? <Text style={styles.error}>{aboutError}</Text> : null}
              <Button label="Continue" onPress={submitAbout} />
            </>
          )}

          {step === 'ineligible' && (
            <>
              <H2>{APP_NAME} isn't available for your age</H2>
              <Body style={{ marginBottom: 24 }}>
                {age < MIN_AGE
                  ? `${APP_NAME} is designed for students aged ${MIN_AGE} to ${MAX_AGE}. You'll be able to join from your ${MIN_AGE}th birthday.`
                  : `${APP_NAME} is designed for students aged ${MIN_AGE} to ${MAX_AGE}.`}
              </Body>
              <Button label="Go back" variant="secondary" icon="back" onPress={() => setStep('about')} />
            </>
          )}

          {step === 'school' && (
            <>
              <H2>School pilot code</H2>
              <Muted style={{ marginBottom: 22 }}>
                {isAdult
                  ? 'Your school gives you this code when you sign up for the pilot.'
                  : 'Your school gives you this code after your parent or guardian signs the consent form.'}
              </Muted>
              <Field label="Pilot code" value={code} onChangeText={setCode} autoCapitalize="characters" error={codeError} />
              {!isAdult && (
                <Checkbox
                  checked={consentForm}
                  onToggle={() => setConsentForm((v) => !v)}
                  label="My parent or guardian has signed the consent form from my school."
                />
              )}
              <Checkbox
                checked={privacyOk}
                onToggle={() => setPrivacyOk((v) => !v)}
                label="I understand my journal stays on this device and only I can read it."
              />
              <Button
                label="Continue"
                onPress={submitSchool}
                disabled={!code.trim() || !privacyOk || (!isAdult && !consentForm)}
                style={{ marginTop: 18 }}
              />
            </>
          )}

          {step === 'pin' && (
            <>
              <H2>For your parent or guardian</H2>
              <Muted style={{ marginBottom: 22 }}>
                Please hand the device to your parent or guardian to set a 4-digit PIN. It protects Settings, where
                they can keep you in a younger stage or reset the app. It does not unlock your journal.
              </Muted>
              <Field label="4-digit PIN" value={pin} onChangeText={setPin} keyboardType="number-pad" maxLength={4} secureTextEntry />
              <Field label="Repeat the PIN" value={pin2} onChangeText={setPin2} keyboardType="number-pad" maxLength={4} secureTextEntry error={pinError} />
              <Button label="Save PIN" icon="lock" onPress={submitPin} />
            </>
          )}

          {step === 'ready' && (
            <>
              <Pill label={`${BANDS[band].name} · Ages ${BANDS[band].ages}`} fg={bandColors[band].main} bg={bandColors[band].soft} />
              <Text style={[type.display, { color: colors.text, marginTop: 14 }]}>You're all set, {firstName.trim()}</Text>
              <Body style={{ marginTop: 6, marginBottom: 20 }}>{BANDS[band].focus}.</Body>
              <SectionLabel>Available to you</SectionLabel>
              {BANDS[band].unlocked.map((u) => (
                <IconRow key={u} icon="checkCircle" color={colors.success}>{u}</IconRow>
              ))}
              <Button label="Open the app" onPress={finish} style={{ marginTop: 24 }} />
            </>
          )}
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrap: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 },
  logo: { width: 44, height: 44, borderRadius: 11 },
  brandName: { fontSize: 22, fontWeight: '700', color: colors.text, letterSpacing: -0.3 },
  card: { width: '100%', maxWidth: 560, padding: 36 },
  progress: { marginBottom: 24, gap: 8 },
  track: { height: 4, borderRadius: 2, backgroundColor: colors.surfaceAlt, overflow: 'hidden' },
  fill: { height: 4, borderRadius: 2, backgroundColor: colors.primary },
  groupLabel: { fontSize: 14, fontWeight: '700', color: colors.text, marginBottom: 10 },
  error: { color: colors.danger, marginBottom: 14, fontSize: 14 },
});
