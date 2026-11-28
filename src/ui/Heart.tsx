import { View } from 'react-native';
import { COLORS } from './theme';

export function Heart({ size, filled }: { size: number; filled: boolean }) {
  const color = filled ? COLORS.malina : 'rgba(255, 244, 214, 0.25)';
  const lobe = { position: 'absolute', top: 0, width: size * 0.56, height: size * 0.56, borderRadius: size * 0.28, backgroundColor: color, borderWidth: 2, borderColor: COLORS.kontura } as const;
  return (
    <View style={{ width: size, height: size }}>
      <View style={{ position: 'absolute', left: size * 0.21, top: size * 0.24, width: size * 0.58, height: size * 0.58, backgroundColor: color, borderWidth: 2, borderColor: COLORS.kontura, transform: [{ rotate: '45deg' }] }} />
      <View style={[lobe, { left: 0 }]} />
      <View style={[lobe, { right: 0 }]} />
      <View style={{ position: 'absolute', left: size * 0.26, top: size * 0.22, width: size * 0.48, height: size * 0.44, backgroundColor: color, transform: [{ rotate: '45deg' }] }} />
    </View>
  );
}
