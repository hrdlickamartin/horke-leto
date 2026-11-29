import { Image } from 'react-native';
import type { ItemId } from '../game/types';
import type { SpriteName } from '../render/frames';
import { SPRITE_SIZES } from '../render/spriteSizes';
import { SPRITES } from '../render/spriteSources';

export function ItemIcon({ item, size }: { item: ItemId; size: number }) {
  const name = `item_${item}` as SpriteName;
  const [w, h] = SPRITE_SIZES[name];
  const k = Math.min(size / w, size / h);
  return <Image source={SPRITES[name]} style={{ width: w * k, height: h * k }} />;
}
