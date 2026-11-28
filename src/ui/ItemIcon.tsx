import { Image, View } from 'react-native';
import type { ItemKind } from '../game/types';
import { SPRITE_SIZES } from '../render/spriteSizes';
import { SPRITES } from '../render/spriteSources';

export function ItemIcon({ kind, size, fresh = 1, dim = false }: { kind: ItemKind; size: number; fresh?: number; dim?: boolean }) {
  const melted = kind === 'nanuk' && fresh < 0.35;
  const name = melted ? 'item_melt' : (`item_${kind}` as const);
  const [w, h] = SPRITE_SIZES[name];
  const k = Math.min(size / w, size / h) * (kind === 'nanuk' && !melted ? 0.7 + 0.3 * fresh : 1);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'flex-end', opacity: dim ? 0.45 : 1 }}>
      <Image source={SPRITES[name]} style={{ width: w * k, height: h * k }} />
    </View>
  );
}
