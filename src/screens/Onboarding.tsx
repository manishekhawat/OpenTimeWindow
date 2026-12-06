import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useApp } from '../AppContext';
import { ageOn, bandForAge, MAX_AGE, MIN_AGE, parseDob } from '../age';
import { Body, Button, Card, Checkbox, Field, H1, H2, Muted, Pill } from '../components/ui';
import { findSchool } from '../config';
import { BANDS } from '../content/bands';
import { bandColors, colors, useLayout } from '../theme';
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
    if (!s) return setCodeError("That code doesn't match a pilot school. Check with your teacher.");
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
        <Card style={[styles.card, phone && { padding: 20 }]}>
          {step === 'welcome' && (
            <>
              <H1>Welcome to Compass 🧭</H1>
              <Body style={{ marginBottom: 12 }}>
                Compass helps you practise tough moments before they happen, take on real challenges,
                and grow into the kind of leader you want to be.
              </Body>
              <Muted style={{ marginBottom: 28 }}>
                Compass is for students aged {MIN_AGE} to {MAX_AGE} in the school pilot. There are no chats, no
                followers and no ads. Your journal stays on this tablet and is private to you.
              </Muted>
              <Button label="Let's start" onPress={() => setStep('about')} />
            </>
          )}

          {step === 'about' && (
            <>
              <H2>About you</H2>
              <Muted style={{ marginBottom: 20 }}>Your age decides which features you get.</Muted>
              <Field label="First name" value={firstName} onChangeText={setFirstName} autoCapitalize="words" maxLength={30} />
              <Body style={{ fontWeight: '600', marginBottom: 6 }}>Date of birth</Body>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <View style={{ flex: 1 }}><Field label="Day" value={day} onChangeText={setDay} keyboardType="number-pad" maxLength={2} placeholder="DD" /></View>
                <View style={{ flex: 1 }}><Field label="Month" value={month} onChangeText={setMonth} keyboardType="number-pad" maxLength={2} placeholder="MM" /></View>
                <View style={{ flex: 1.4 }}><Field label="Year" value={year} onChangeText={setYear} keyboardType="number-pad" maxLength={4} placeholder="YYYY" /></View>
              </View>
              {aboutError ? <Body style={{ color: colors.danger, marginBottom: 12 }}>{aboutError}</Body> : null}
              <Button label="Next" onPress={submitAbout} />
            </>
          )}

          {step === 'ineligible' && (
            <>
              <H2>Compass isn't available for your age yet</H2>
              <Body style={{ marginBottom: 24 }}>
                {age < MIN_AGE
                  ? `Compass is designed for students aged ${MIN_AGE} to ${MAX_AGE}. You'll be able to join from your ${MIN_AGE}th birthday.`
                  : `Compass is designed for students aged ${MIN_AGE} to ${MAX_AGE}.`}
              </Body>
              <Button label="Go back" variant="secondary" onPress={() => setStep('about')} />
            </>
          )}

          {step === 'school' && (
            <>
              <H2>Your school pilot code</H2>
              <Muted style={{ marginBottom: 20 }}>
                {isAdult
                  ? 'Your school gives you this code when you sign up for the pilot.'
                  : 'Your school gives you this code after your parent or guardian signs the Compass consent form.'}
              </Muted>
              <Field label="Pilot code" value={code} onChangeText={setCode} autoCapitalize="characters" error={codeError} />
              {!isAdult && (
                <Checkbox
                  checked={consentForm}
                  onToggle={() => setConsentForm((v) => !v)}
                  label="My parent or guardian has signed the Compass consent form from my school."
                />
              )}
              <Checkbox
                checked={privacyOk}
                onToggle={() => setPrivacyOk((v) => !v)}
                label="I understand my journal stays on this tablet and only I can read it."
              />
              <Button
                label="Next"
                onPress={submitSchool}
                disabled={!code.trim() || !privacyOk || (!isAdult && !consentForm)}
                style={{ marginTop: 16 }}
              />
            </>
          )}

          {step === 'pin' && (
            <>
              <H2>Parent or guardian: set a PIN</H2>
              <Muted style={{ marginBottom: 20 }}>
                Please hand the tablet to your parent or guardian. This PIN protects Settings, where they can keep
                you in a younger age band or reset the app. It does not unlock your journal; that stays private.
              </Muted>
              <Field label="4-digit PIN" value={pin} onChangeText={setPin} keyboardType="number-pad" maxLength={4} secureTextEntry />
              <Field label="Repeat the PIN" value={pin2} onChangeText={setPin2} keyboardType="number-pad" maxLength={4} secureTextEntry error={pinError} />
              <Button label="Save PIN" onPress={submitPin} />
            </>
          )}

          {step === 'ready' && (
            <>
              <H1>You're in, {firstName.trim()}!</H1>
              <View style={{ marginVertical: 12 }}>
                <Pill label={`${BANDS[band].name} · ${BANDS[band].ages}`} fg={bandColors[band].main} bg={bandColors[band].soft} />
              </View>
              <H2>{BANDS[band].focus}</H2>
              <Muted style={{ marginBottom: 12 }}>What you can do now:</Muted>
              {BANDS[band].unlocked.map((u) => (
                <Body key={u}>• {u}</Body>
              ))}
              <Button label="Start Compass" onPress={finish} style={{ marginTop: 28 }} />
            </>
          )}
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrap: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  card: { width: '100%', maxWidth: 620, padding: 36 },
});
