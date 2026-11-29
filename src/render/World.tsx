import type { ReactNode } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { WORLD_H, WORLD_W } from '../game/constants';
import { holds } from '../game/logic';
import { SCENES } from '../game/story';
import type { ActorArt, GameState, Hotspot, Prop, SceneId } from '../game/types';
import type { CastMember } from './cast';
import type { SpriteName } from './frames';
import { SPRITE_SIZES } from './spriteSizes';
import { SPRITES } from './spriteSources';

export const BACKGROUNDS: Record<SceneId | 'konec', number> = {
  koupaliste: require('../../assets/backgrounds/koupaliste.jpg'),
  kemp: require('../../assets/backgrounds/kemp.jpg'),
  rybnik: require('../../assets/backgrounds/rybnik.jpg'),
  kino: require('../../assets/backgrounds/kino.jpg'),
  konec: require('../../assets/backgrounds/konec.jpg'),
};

function sized(sprite: string, height: number) {
  const [w, h] = SPRITE_SIZES[sprite as SpriteName];
  return { width: (height * w) / h, height };
}

function PropView({ prop, bob = 0 }: { prop: Prop; bob?: number }) {
  const { width, height } = sized(prop.sprite, prop.height);
  return (
    <Image
      source={SPRITES[prop.sprite as SpriteName]}
      style={[styles.abs, { left: prop.x - width / 2, top: prop.y - height + bob, width, height, transform: [{ scaleX: prop.flip ? -1 : 1 }] }]}
    />
  );
}

function ActorView({ art, talking, time }: { art: ActorArt; talking: boolean; time: number }) {
  if (!art.sprite) return null;
  const { width, height } = sized(art.sprite, art.height);
  const bob = talking ? -Math.abs(Math.sin(time * 9)) * 3 : Math.sin(time * 1.6 + art.x) * 1.2;
  const image = (left: number, top: number) => (
    <Image source={SPRITES[art.sprite as SpriteName]} style={{ position: 'absolute', left, top: top + bob, width, height, transform: [{ scaleX: art.flip ? -1 : 1 }] }} />
  );
  if (art.window) {
    const w = art.window;
    return <View style={[styles.abs, { left: w.x, top: w.y, width: w.w, height: w.h, overflow: 'hidden' }]}>{image(art.x - w.x - width / 2, art.y - w.y - height + 30)}</View>;
  }
  if (art.water) {
    const clip = height * 0.72;
    return (
      <View style={[styles.abs, { left: art.x - width, top: art.y - clip, width: width * 2, height: clip, overflow: 'hidden' }]}>
        {image(width / 2, clip - height * 0.72 + Math.sin(time * 1.8) * 2)}
      </View>
    );
  }
  return image(art.x - width / 2, art.y - height);
}

function Shadow({ x, y, width }: { x: number; y: number; width: number }) {
  return <View style={[styles.abs, styles.shadow, { left: x - width / 2, top: y - 6, width, height: 12 }]} />;
}

interface Drawable {
  y: number;
  node: ReactNode;
}

export function World({ state, members }: { state: GameState; members: CastMember[] }) {
  const scene = SCENES[state.logic.scene];
  const time = state.time;
  const talker = state.line?.speaker;
  const drawables: Drawable[] = [];
  scene.decor.forEach((prop, i) => drawables.push({ y: prop.y, node: <PropView key={`d${i}`} prop={prop} /> }));
  const visible = (h: Hotspot) => holds(state.logic, h.when);
  for (const h of scene.hotspots) {
    if (!visible(h)) continue;
    if (h.actor?.sprite) drawables.push({ y: h.actor.window ? -1 : h.actor.y, node: <ActorView key={`a${h.id}`} art={h.actor} talking={!!h.speaker && talker === h.speaker} time={time} /> });
    if (h.prop) drawables.push({ y: h.prop.y, node: <PropView key={`p${h.id}`} prop={h.prop} bob={Math.sin(time * 3 + h.prop.x) * 1.5} /> });
  }
  for (const m of members) {
    drawables.push({
      y: m.y,
      node: (
        <View key={m.key} style={StyleSheet.absoluteFill}>
          <Shadow x={m.x} y={m.y} width={m.height * 0.42 * (1 - Math.min(0.5, m.lift / m.height))} />
          <View style={[styles.anchor, { left: m.x, top: m.y - m.lift, transform: [{ scaleX: m.facing }] }]}>
            <Image source={SPRITES[m.frame.sprite]} style={[styles.abs, { left: m.frame.left, top: m.frame.top, width: m.frame.width, height: m.frame.height }]} />
          </View>
        </View>
      ),
    });
  }
  drawables.sort((a, b) => a.y - b.y);
  return (
    <View style={styles.stage} pointerEvents="none">
      <Image source={BACKGROUNDS[scene.id]} style={styles.background} />
      {drawables.map((d) => d.node)}
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { width: WORLD_W, height: WORLD_H, overflow: 'hidden', backgroundColor: '#000' },
  background: { position: 'absolute', left: 0, top: 0, width: WORLD_W, height: WORLD_H },
  abs: { position: 'absolute' },
  anchor: { position: 'absolute', width: 0, height: 0 },
  shadow: { borderRadius: 40, backgroundColor: 'rgba(20, 30, 10, 0.3)' },
});
