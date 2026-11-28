import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { BORDER, COLORS, FONTS, textShadow } from './theme';

export function Panel({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.panel, style]}>{children}</View>;
}

export function Title({ children, color = COLORS.slunce, size = 30 }: { children: ReactNode; color?: string; size?: number }) {
  return <Text style={[styles.title, { color, fontSize: size, lineHeight: size * 1.2 }]}>{children}</Text>;
}

export function Overlay({ children }: { children: ReactNode }) {
  return <View style={[StyleSheet.absoluteFill, styles.overlay]}>{children}</View>;
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: COLORS.panel,
    borderRadius: 4,
    borderWidth: BORDER,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  title: { fontFamily: FONTS.title, textAlign: 'center', ...textShadow },
  overlay: { alignItems: 'center', justifyContent: 'center', padding: 16, backgroundColor: COLORS.overlay },
});
