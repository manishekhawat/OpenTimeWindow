import React from 'react';
import {
  Pressable, StyleProp, StyleSheet, Text, TextInput, TextInputProps, TextStyle, View, ViewStyle,
} from 'react-native';
import { colors, radius } from '../theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

const VARIANTS: Record<Variant, { bg: string; fg: string; border: string }> = {
  primary: { bg: colors.primary, fg: '#FFFFFF', border: colors.primary },
  secondary: { bg: colors.surface, fg: colors.primary, border: colors.primary },
  ghost: { bg: 'transparent', fg: colors.muted, border: 'transparent' },
  danger: { bg: colors.danger, fg: '#FFFFFF', border: colors.danger },
};

export function Button(props: {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const v = VARIANTS[props.variant ?? 'primary'];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={props.onPress}
      disabled={props.disabled}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: v.bg, borderColor: v.border },
        pressed && { opacity: 0.8 },
        props.disabled && { opacity: 0.4 },
        props.style,
      ]}
    >
      <Text style={[styles.btnText, { color: v.fg }]}>{props.label}</Text>
    </Pressable>
  );
}

export function Card(props: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, props.style]}>{props.children}</View>;
}

export function H1(props: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.h1, props.style]}>{props.children}</Text>;
}

export function H2(props: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.h2, props.style]}>{props.children}</Text>;
}

export function Body(props: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.body, props.style]}>{props.children}</Text>;
}

export function Muted(props: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.muted, props.style]}>{props.children}</Text>;
}

export function Pill(props: { label: string; fg: string; bg: string }) {
  return (
    <View style={[styles.pill, { backgroundColor: props.bg }]}>
      <Text style={[styles.pillText, { color: props.fg }]}>{props.label}</Text>
    </View>
  );
}

export function Field(props: TextInputProps & { label: string; error?: string | null }) {
  const { label, error, style, ...rest } = props;
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor="#9AA1B2"
        style={[styles.input, error ? { borderColor: colors.danger } : null, style]}
        {...rest}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

export function Checkbox(props: { checked: boolean; onToggle: () => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: props.checked }}
      onPress={props.onToggle}
      style={styles.checkRow}
    >
      <View style={[styles.box, props.checked && { backgroundColor: colors.primary, borderColor: colors.primary }]}>
        {props.checked ? <Text style={styles.tick}>✓</Text> : null}
      </View>
      <Text style={[styles.body, { flex: 1 }]}>{props.label}</Text>
    </Pressable>
  );
}

export function Segmented<T extends string>(props: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <View style={styles.segment}>
      {props.options.map((o) => {
        const active = o.value === props.value;
        return (
          <Pressable
            key={o.value}
            onPress={() => props.onChange(o.value)}
            style={[styles.segmentItem, active && { backgroundColor: colors.surface }]}
          >
            <Text style={[styles.segmentText, active && { color: colors.text }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  btnText: { fontSize: 17, fontWeight: '600' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  h1: { fontSize: 32, fontWeight: '700', color: colors.text, marginBottom: 8 },
  h2: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 8 },
  body: { fontSize: 17, lineHeight: 26, color: colors.text },
  muted: { fontSize: 15, lineHeight: 22, color: colors.muted },
  pill: { alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 12, borderRadius: 999 },
  pillText: { fontSize: 14, fontWeight: '600' },
  label: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 6 },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 17,
    color: colors.text,
  },
  error: { color: colors.danger, marginTop: 6, fontSize: 14 },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: 8 },
  box: {
    width: 26, height: 26, borderRadius: 7, borderWidth: 2, borderColor: colors.muted,
    alignItems: 'center', justifyContent: 'center', marginTop: 1,
  },
  tick: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
  segment: { flexDirection: 'row', backgroundColor: '#E8EAF1', borderRadius: 12, padding: 4, alignSelf: 'flex-start' },
  segmentItem: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 9 },
  segmentText: { fontSize: 16, fontWeight: '600', color: colors.muted },
});
