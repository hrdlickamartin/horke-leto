import { Image, StyleSheet, View } from 'react-native';
import type { Rigged } from './rig';
import { SPRITES } from './spriteSources';

interface Props {
  rigged: Rigged;
  x: number;
  y: number;
  facing: 1 | -1;
  squash: number;
  tint: number;
  extra?: React.ReactNode;
}

export function Puppet({ rigged, x, y, facing, squash, tint, extra }: Props) {
  return (
    <View style={[styles.anchor, { left: x, top: y, transform: [{ scaleX: facing * (1 + squash * 0.4) }, { scaleY: 1 - squash }] }]}>
      {rigged.parts.map((part, i) => (
        <View key={i} style={[styles.joint, { left: part.x, top: part.y, transform: [{ rotate: `${part.angle}rad` }] }]}>
          <Image source={SPRITES[part.sprite]} style={{ position: 'absolute', left: -part.px, top: -part.py, width: part.w, height: part.h }} />
          {tint > 0 ? <Image source={SPRITES[part.sprite]} style={{ position: 'absolute', left: -part.px, top: -part.py, width: part.w, height: part.h, tintColor: '#F0564A', opacity: tint }} /> : null}
        </View>
      ))}
      {extra ? <View style={[styles.joint, { left: rigged.hand.x, top: rigged.hand.y, transform: [{ rotate: `${rigged.hand.angle}rad` }] }]}>{extra}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  anchor: { position: 'absolute', width: 0, height: 0 },
  joint: { position: 'absolute', width: 0, height: 0 },
});
