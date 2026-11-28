import { Image, StyleSheet, View } from 'react-native';
import type { Rigged } from './rig';
import { SPRITES } from './spriteSources';

export function Puppet({ rigged, x, y, facing }: { rigged: Rigged; x: number; y: number; facing: 1 | -1 }) {
  return (
    <View style={[styles.anchor, { left: x, top: y, transform: [{ scaleX: facing }] }]}>
      {rigged.parts.map((part, i) => (
        <View key={i} style={[styles.joint, { left: part.x, top: part.y, transform: [{ rotate: `${part.angle}rad` }] }]}>
          <Image source={SPRITES[part.sprite]} style={{ position: 'absolute', left: -part.px, top: -part.py, width: part.w, height: part.h }} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  anchor: { position: 'absolute', width: 0, height: 0 },
  joint: { position: 'absolute', width: 0, height: 0 },
});
