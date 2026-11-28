import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { BUTTONS, COLORS, FONTS, textShadow } from './theme';

type Variant = keyof typeof BUTTONS;

interface Props {
  label?: string;
  onPress: () => void;
  variant?: Variant;
  icon?: ReactNode;
  disabled?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  style?: StyleProp<ViewStyle>;
}

export function GameButton({ label, onPress, variant = 'slunce', icon, disabled, size = 'md', style }: Props) {
  const colors = BUTTONS[variant];
  const pad = size === 'lg' ? 16 : size === 'md' ? 11 : size === 'sm' ? 7 : 6;
  const font = size === 'lg' ? 26 : size === 'md' ? 19 : size === 'sm' ? 15 : 13;
  const light = variant === 'slunce' || variant === 'pisek';
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.outer,
        { backgroundColor: colors.edge, opacity: disabled ? 0.5 : 1, transform: [{ translateY: pressed ? 2 : 0 }] },
        style,
      ]}
    >
      {({ pressed }) => (
        <View style={[styles.inner, { backgroundColor: colors.bg, paddingVertical: pad, paddingHorizontal: pad * 1.6, marginBottom: pressed ? 2 : 5 }]}>
          {icon}
          {label ? <Text style={[styles.label, { color: colors.text, fontSize: font }, !light && textShadow]}>{label}</Text> : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  outer: { borderRadius: 16, borderWidth: 2.5, borderColor: COLORS.kontura },
  inner: { borderRadius: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  label: { fontFamily: FONTS.title, letterSpacing: 0.5 },
});
