import React from 'react';
import {
  Pressable, ScrollView, StyleProp, StyleSheet, Text, TextInput, TextInputProps, TextStyle, View, ViewStyle,
} from 'react-native';
import { colors, maxContentWidth, radius, shadow, type, useLayout } from '../theme';
import { Icon, IconName } from './Icon';

// ───────────── Page structure ─────────────

/** Scrollable page with consistent padding and a readable maximum width. */
export function Page(props: { children: React.ReactNode; keyboard?: boolean }) {
  const { pad } = useLayout();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: pad, paddingBottom: pad + 16 }}
      keyboardShouldPersistTaps={props.keyboard ? 'handled' : undefined}
    >
      <View style={{ width: '100%', maxWidth: maxContentWidth, alignSelf: 'center', gap: 20 }}>{props.children}</View>
    </ScrollView>
  );
}

/** Title block at the top of every screen. */
export function PageHeader(props: { eyebrow?: string; title: string; subtitle?: string; right?: React.ReactNode }) {
  return (
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        {props.eyebrow ? <Text style={[type.label, { color: colors.primary, marginBottom: 6 }]}>{props.eyebrow}</Text> : null}
        <Text style={[type.display, { color: colors.text }]}>{props.title}</Text>
        {props.subtitle ? <Text style={[type.body, { color: colors.muted, marginTop: 6, maxWidth: 720 }]}>{props.subtitle}</Text> : null}
      </View>
      {props.right}
    </View>
  );
}

export function SectionLabel(props: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[type.label, { color: colors.muted, marginBottom: 10 }, props.style]}>{props.children}</Text>;
}

// ───────────── Text ─────────────

export function H1(props: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[type.display, { color: colors.text, marginBottom: 6 }, props.style]}>{props.children}</Text>;
}

export function H2(props: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[type.title, { color: colors.text, marginBottom: 6 }, props.style]}>{props.children}</Text>;
}

export function Body(props: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[type.body, { color: colors.textSoft }, props.style]}>{props.children}</Text>;
}

export function Muted(props: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[type.small, { color: colors.muted }, props.style]}>{props.children}</Text>;
}

// ───────────── Surfaces ─────────────

export function Card(props: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, props.style]}>{props.children}</View>;
}

export function Pill(props: { label: string; fg: string; bg: string; icon?: IconName }) {
  return (
    <View style={[styles.pill, { backgroundColor: props.bg }]}>
      {props.icon ? <Icon name={props.icon} size={14} color={props.fg} /> : null}
      <Text style={[styles.pillText, { color: props.fg }]}>{props.label}</Text>
    </View>
  );
}

/** A single line with an icon, for lists of features or facts. */
export function IconRow(props: { icon: IconName; color?: string; children: React.ReactNode }) {
  return (
    <View style={styles.iconRow}>
      <Icon name={props.icon} size={18} color={props.color ?? colors.primary} />
      <Text style={[type.body, { color: colors.textSoft, flex: 1 }]}>{props.children}</Text>
    </View>
  );
}

// ───────────── Controls ─────────────

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

const VARIANTS: Record<Variant, { bg: string; fg: string; border: string }> = {
  primary: { bg: colors.primary, fg: '#FFFFFF', border: colors.primary },
  secondary: { bg: colors.surface, fg: colors.primary, border: colors.border },
  ghost: { bg: 'transparent', fg: colors.muted, border: 'transparent' },
  danger: { bg: colors.surface, fg: colors.danger, border: '#FECACA' },
};

export function Button(props: {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const v = VARIANTS[props.variant ?? 'primary'];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!props.disabled }}
      onPress={props.onPress}
      disabled={props.disabled}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: v.bg, borderColor: v.border },
        pressed && { opacity: 0.85 },
        props.disabled && { opacity: 0.45 },
        props.style,
      ]}
    >
      {props.icon ? <Icon name={props.icon} size={18} color={v.fg} /> : null}
      <Text style={[styles.btnText, { color: v.fg }]}>{props.label}</Text>
    </Pressable>
  );
}

export function Field(props: TextInputProps & { label: string; error?: string | null; hint?: string }) {
  const { label, error, hint, style, ...rest } = props;
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.subtle}
        style={[styles.input, error ? { borderColor: colors.danger } : null, style]}
        {...rest}
      />
      {error ? <Text style={styles.error}>{error}</Text> : hint ? <Muted style={{ marginTop: 6 }}>{hint}</Muted> : null}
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
        {props.checked ? <Icon name="check" size={16} color="#FFFFFF" /> : null}
      </View>
      <Text style={[type.body, { color: colors.textSoft, flex: 1 }]}>{props.label}</Text>
    </Pressable>
  );
}

export function Segmented<T extends string>(props: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <View style={styles.segment} accessibilityRole="tablist">
      {props.options.map((o) => {
        const active = o.value === props.value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => props.onChange(o.value)}
            style={[styles.segmentItem, active && styles.segmentActive]}
          >
            <Text style={[styles.segmentText, active && { color: colors.text }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'flex-end', gap: 16, marginBottom: 4 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 5, paddingHorizontal: 12, borderRadius: radius.pill },
  pillText: { fontSize: 13, fontWeight: '700', letterSpacing: 0.2 },
  iconRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
  btn: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  btnText: { fontSize: 16, fontWeight: '600' },
  label: { fontSize: 14, fontWeight: '600', color: colors.textSoft, marginBottom: 8 },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
    minHeight: 48,
  },
  error: { color: colors.danger, marginTop: 6, fontSize: 14 },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: 10 },
  box: {
    width: 24, height: 24, borderRadius: 6, borderWidth: 1.5, borderColor: colors.subtle,
    alignItems: 'center', justifyContent: 'center', marginTop: 1, backgroundColor: colors.surface,
  },
  segment: { flexDirection: 'row', backgroundColor: colors.surfaceAlt, borderRadius: radius.md, padding: 4, alignSelf: 'flex-start', borderWidth: 1, borderColor: colors.border },
  segmentItem: { paddingVertical: 9, paddingHorizontal: 18, borderRadius: radius.sm },
  segmentActive: { backgroundColor: colors.surface, ...shadow },
  segmentText: { fontSize: 15, fontWeight: '600', color: colors.muted },
});
