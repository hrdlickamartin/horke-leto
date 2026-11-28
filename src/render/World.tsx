import { memo, type ReactNode } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';
import { allActors } from '../game/animation';
import { COUNTER_Y, GUARD_RADIUS, HEIGHTS, ITEMS, POOL, SHADES, WORLD_H, WORLD_W } from '../game/constants';
import { runningOnTiles } from '../game/npc';
import type { Actor, Carried, Fx, GameState, Order, Zone } from '../game/types';
import { spanAt } from '../game/world';
import { Heart } from '../ui/Heart';
import { ItemIcon } from '../ui/ItemIcon';
import { COLORS, FONTS, METERS } from '../ui/theme';
import { contextFor, depthScale, type Cast } from './cast';
import { slide, waveClocks } from './clocks';
import { Puppet } from './Puppet';
import { headFor, isPuppet, rigPuppet, type SpriteName } from './rig';
import { SPRITE_SIZES } from './spriteSizes';
import { SPRITES } from './spriteSources';

const BACKGROUND = require('../../assets/backgrounds/koupaliste.jpg');
const POOL_BOX = { left: POOL.x1 + POOL.dx1, top: POOL.z1, width: POOL.x2 + POOL.dx2 - POOL.x1 - POOL.dx1, height: POOL.z2 - POOL.z1 };
const WINDOW = { left: 107, top: 74, width: 148, height: COUNTER_Y - 74 };
const UMBRELLAS = SHADES.slice(1);
const UMBRELLA_HEIGHT = 230;
const POSE_HEIGHT = 166;

interface Art {
  sprite: SpriteName;
  width: number;
  ax: number;
  ay: number;
  flip: boolean;
}

const ART: Partial<Record<Actor['kind'], Art>> = {
  klara: { sprite: 'klara', width: 190, ax: 0.52, ay: 0.78, flip: false },
  teta: { sprite: 'teta', width: 220, ax: 0.5, ay: 0.66, flip: false },
  tata: { sprite: 'tata', width: 175, ax: 0.58, ay: 0.82, flip: true },
  risa: { sprite: 'risa', width: 215, ax: 0.5, ay: 0.78, flip: false },
  deda: { sprite: 'deda', width: 140, ax: 0.5, ay: 0.72, flip: false },
};

const artSize = (art: Art, z: number) => {
  const [w, h] = SPRITE_SIZES[art.sprite];
  const width = art.width * depthScale(z);
  return { width, height: (width * h) / w };
};

const heightOf = (a: Actor) => HEIGHTS[a.kind] * depthScale(a.z);

const Backdrop = memo(function Backdrop() {
  return <Image source={BACKGROUND} style={styles.background} />;
});

const Shimmer = memo(function Shimmer() {
  return (
    <View style={[styles.abs, POOL_BOX, { overflow: 'hidden' }]} pointerEvents="none">
      {waveClocks.map((clock, layer) => (
        <Animated.View key={layer} style={[styles.abs, { left: -120, top: 0, width: POOL_BOX.width + 240, height: POOL_BOX.height, transform: [{ translateX: slide(clock, layer ? 0 : -120, layer ? -120 : 0) }] }]}>
          {Array.from({ length: 14 }, (_, i) => {
            const z = 14 + ((i * 53 + layer * 31) % (POOL_BOX.height - 28));
            const [x1, x2] = spanAt(POOL, POOL.z1 + z);
            const x = x1 - POOL_BOX.left + 120 + ((i * 131 + layer * 60) % Math.max(40, x2 - x1 - 60));
            return <View key={i} style={[styles.abs, styles.glint, { left: x, top: z, width: 28 + (i % 3) * 14, opacity: layer ? 0.22 : 0.35 }]} />;
          })}
        </Animated.View>
      ))}
    </View>
  );
});

function PuddleView({ p }: { p: Zone }) {
  const k = Math.min(1, p.ttl / 1.5, (p.life - p.ttl) * 5);
  return (
    <View style={[styles.abs, styles.puddle, { left: p.x - p.radius, top: p.z - p.radius * 0.3, width: p.radius * 2, height: p.radius * 0.6, borderRadius: p.radius, opacity: 0.8 * k }]}>
      <View style={[styles.abs, { left: p.radius * 0.45, top: p.radius * 0.08, width: p.radius * 0.6, height: p.radius * 0.1, borderRadius: p.radius, backgroundColor: 'rgba(255,255,255,0.6)' }]} />
    </View>
  );
}

const inWater = (a: Actor) => a.state === 'swim' || a.posture === 'float';

function GroundMark({ a, time }: { a: Actor; time: number }) {
  if (a.posture === 'counter' || (ART[a.kind] && a.posture !== 'float')) return null;
  if (inWater(a)) {
    const beat = (time * 0.9 + a.id * 0.3) % 1;
    return (
      <>
        {[0, 0.5].map((offset) => {
          const k = (beat + offset) % 1;
          const w = 60 + k * 70;
          return <View key={offset} style={[styles.abs, styles.ripple, { left: a.x - w / 2, top: a.z - w * 0.14, width: w, height: w * 0.28, borderRadius: w, opacity: 0.7 * (1 - k) }]} />;
        })}
      </>
    );
  }
  const w = 58 * depthScale(a.z) * (HEIGHTS[a.kind] / 150);
  return <View style={[styles.abs, styles.shadow, { left: a.x - w / 2, top: a.z - 6, width: w, height: 12, transform: [{ scale: 1 - Math.min(0.5, a.y / 240) }] }]} />;
}

function GuardZone({ state }: { state: GameState }) {
  const guard = state.guard.actor;
  const danger = runningOnTiles(state) || guard.state === 'whistle';
  const size = GUARD_RADIUS * 2;
  return (
    <View
      style={[
        styles.abs,
        styles.guardZone,
        { left: guard.x - GUARD_RADIUS, top: guard.z - GUARD_RADIUS * 0.62, width: size, height: size * 0.62, borderRadius: GUARD_RADIUS, borderColor: danger ? COLORS.meloun : 'rgba(255, 244, 214, 0.45)', backgroundColor: danger ? 'rgba(240, 86, 74, 0.16)' : 'rgba(255, 244, 214, 0.05)' },
      ]}
    />
  );
}

function TrayView({ tray }: { tray: Carried[] }) {
  const [w, h] = SPRITE_SIZES.tray;
  const width = 58;
  const height = (width * h) / w;
  return (
    <View style={[styles.abs, { left: -width * 0.35, top: -height * 0.75 }]}>
      <View style={[styles.abs, { left: 0, width, top: -36, flexDirection: 'row', justifyContent: 'center' }]}>
        {tray.map((item, i) => (
          <ItemIcon key={i} kind={item.kind} size={40} fresh={item.fresh} />
        ))}
      </View>
      <Image source={SPRITES.tray} style={{ width, height }} />
    </View>
  );
}

function PuppetActor({ a, state, cast }: { a: Actor; state: GameState; cast: Cast }) {
  if (!isPuppet(a.kind)) return null;
  const pose = cast.pose(a.id);
  const ctx = contextFor(a, state);
  const height = heightOf(a);
  const rigged = rigPuppet(a.kind, pose, headFor(a, pose, ctx), height);
  const sink = pose.sink * (height / POSE_HEIGHT);
  const tray = a === state.player && pose.tray && state.tray.length > 0 ? <TrayView tray={state.tray} /> : undefined;
  const tint = Math.max(0, pose.flush - 0.2) * 0.35;
  const facing = a.anim.turn >= 0 ? 1 : -1;
  if (a.state === 'swim') {
    const box = { w: 420, h: 320 };
    return (
      <View style={[styles.abs, { left: a.x - box.w / 2, top: a.z - box.h + 4, width: box.w, height: box.h, overflow: 'hidden' }]}>
        <Puppet rigged={rigged} x={box.w / 2} y={box.h - 4 + sink} facing={facing} squash={a.anim.squash} tint={tint} extra={tray} />
      </View>
    );
  }
  return <Puppet rigged={rigged} x={a.x} y={a.z - a.y} facing={facing} squash={a.anim.squash} tint={tint} extra={tray} />;
}

function GuestActor({ a, time }: { a: Actor; time: number }) {
  const art = ART[a.kind];
  if (!art) return null;
  const { width, height } = artSize(art, a.z);
  const t = time + a.id;
  const hop = a.state === 'happy' ? Math.abs(Math.sin(t * 9)) * 8 : a.state === 'wave' ? Math.abs(Math.sin(t * 5)) * 3 : 0;
  const shake = a.state === 'grumpy' ? Math.sin(t * 30) * 3 : 0;
  const tilt = a.state === 'wave' ? Math.sin(t * 5) * 2 : 0;
  const bob = a.posture === 'float' ? Math.sin(time * 1.8 + a.id) * 3 : 0;
  const image = (
    <Image
      source={SPRITES[art.sprite]}
      style={{ position: 'absolute', left: -width * art.ax + shake, top: -height * art.ay - hop + bob, width, height, transform: [{ scaleX: art.flip ? -1 : 1 }, { rotate: `${tilt}deg` }] }}
    />
  );
  if (a.posture === 'float') {
    const clip = height * art.ay + 20;
    return (
      <View style={[styles.abs, { left: a.x - width, top: a.z - clip + 8, width: width * 2, height: clip, overflow: 'hidden' }]}>
        <View style={[styles.anchor, { left: width, top: clip - 8 }]}>{image}</View>
      </View>
    );
  }
  return <View style={[styles.anchor, { left: a.x, top: a.z }]}>{image}</View>;
}

function Umbrella({ x, z }: { x: number; z: number }) {
  const [w, h] = SPRITE_SIZES.umbrella;
  const height = UMBRELLA_HEIGHT * depthScale(z);
  const width = (height * w) / h;
  return <Image source={SPRITES.umbrella} style={[styles.abs, { left: x - width / 2, top: z - height, width, height }]} />;
}

function Vendor({ a, time }: { a: Actor; time: number }) {
  const [w, h] = SPRITE_SIZES.vlasta;
  const height = 112;
  const width = (height * w) / h;
  const bob = Math.sin(time * 1.4) * 1.5;
  return (
    <View style={[styles.abs, WINDOW, { overflow: 'hidden' }]}>
      <Image source={SPRITES.vlasta} style={{ position: 'absolute', left: a.x - WINDOW.left - width / 2, top: WINDOW.height - height + 30 + bob, width, height }} />
    </View>
  );
}

function topOf(a: Actor, cast: Cast, state: GameState) {
  const art = ART[a.kind];
  if (art) return a.z - artSize(art, a.z).height * art.ay;
  if (a.posture === 'counter') return COUNTER_Y - 90;
  if (!isPuppet(a.kind)) return a.z - heightOf(a);
  const pose = cast.pose(a.id);
  const height = heightOf(a);
  const rigged = rigPuppet(a.kind, pose, headFor(a, pose, contextFor(a, state)), height);
  return a.z - a.y + rigged.top + pose.sink * (height / POSE_HEIGHT);
}

function OrderBubble({ order, top, guest, time }: { order: Order; top: number; guest: Actor; time: number }) {
  const k = Math.max(0, order.patience / order.maxPatience);
  const color = k > 0.5 ? METERS.trpelivost : k > 0.25 ? COLORS.slunce : COLORS.meloun;
  const hurry = k < 0.25 ? Math.sin(time * 16) * 3 : 0;
  const border = order.stage === 'ready' ? COLORS.slunce : order.stage === 'taken' ? COLORS.trava : COLORS.kontura;
  return (
    <View style={[styles.abs, styles.order, { left: guest.x - 29 + hurry, top: top - 76, borderColor: border }]}>
      <ItemIcon kind={order.kind} size={36} dim={order.stage === 'prep'} />
      <View style={styles.patienceBack}>
        <View style={[styles.patienceFill, { width: `${k * 100}%`, backgroundColor: color }]} />
      </View>
      <View style={[styles.orderTail, { borderColor: border }]} />
    </View>
  );
}

const COUNTER_SLOTS = [126, 154, 208, 236];

function KioskRail({ state, time }: { state: GameState; time: number }) {
  const waiting = state.orders.filter((o) => o.stage !== 'taken').slice(0, COUNTER_SLOTS.length);
  return (
    <>
      {waiting.map((order, index) => {
        const ready = order.stage === 'ready';
        const progress = ready ? 1 : 1 - Math.max(0, order.prep) / ITEMS[order.kind].prep;
        return (
          <View key={order.id} style={[styles.abs, { left: COUNTER_SLOTS[index] - 14, top: COUNTER_Y - 34 + (ready ? Math.sin(time * 6 + order.id) * 2 : 0), alignItems: 'center' }]}>
            <ItemIcon kind={order.kind} size={28} dim={!ready} />
            <View style={styles.ticketBack}>
              <View style={[styles.ticketFill, { width: `${progress * 100}%`, backgroundColor: ready ? COLORS.trava : COLORS.slunce }]} />
            </View>
          </View>
        );
      })}
    </>
  );
}

function FxView({ fx }: { fx: Fx }) {
  const k = fx.ttl / fx.life;
  const top = fx.z - fx.y;
  if (fx.kind === 'tip') {
    return (
      <Text style={[styles.abs, styles.tip, { left: fx.x - 60, top: top - 20, opacity: Math.min(1, k * 2.5), transform: [{ scale: 1 + (1 - k) * 0.25 }] }]}>
        +{fx.value} Kč
      </Text>
    );
  }
  if (fx.kind === 'heart') {
    return (
      <View style={[styles.abs, { left: fx.x - 15, top: top - 30, opacity: Math.min(1, k * 2.5), transform: [{ scale: 1 + (1 - k) * 0.6 }] }]}>
        <Heart size={30} filled />
      </View>
    );
  }
  const size = fx.kind === 'drop' ? 8 : fx.kind === 'melt' ? 11 : 6;
  const color = fx.kind === 'melt' ? COLORS.malina : fx.kind === 'sweat' ? COLORS.vodaSvetla : '#E8F7FF';
  return <View style={[styles.abs, { left: fx.x - size / 2, top: top - size / 2, width: size, height: size * 1.25, borderRadius: size, backgroundColor: color, opacity: Math.min(1, k * 2) * 0.9 }]} />;
}

function Dialog({ state, cast }: { state: GameState; cast: Cast }) {
  const line = state.line;
  if (!line) return null;
  const speaker = allActors(state).find((a) => a.id === line.speakerId);
  if (!speaker) return null;
  const hasOrder = state.orders.some((o) => o.guestId === speaker.id);
  const anchor = topOf(speaker, cast, state);
  const top = Math.max(8, anchor - (hasOrder ? 136 : 58));
  const left = Math.max(10, Math.min(WORLD_W - 470, speaker.x - 120));
  return (
    <View style={[styles.abs, styles.dialog, { left, top, opacity: Math.min(1, line.ttl * 3) }]}>
      <Text style={styles.dialogText}>{line.text}</Text>
    </View>
  );
}

interface Drawable {
  z: number;
  node: ReactNode;
}

export function World({ state, cast }: { state: GameState; cast: Cast }) {
  const actors = allActors(state);
  const time = state.time;
  const drawables: Drawable[] = [];
  for (const a of actors) {
    if (a.posture === 'counter') continue;
    const node = isPuppet(a.kind) ? <PuppetActor key={a.id} a={a} state={state} cast={cast} /> : <GuestActor key={a.id} a={a} time={time} />;
    drawables.push({ z: a.z + (a.state === 'swim' || a.posture === 'float' ? -0.5 : 0), node });
  }
  for (const shade of UMBRELLAS) drawables.push({ z: shade.z, node: <Umbrella key={`u${shade.x}`} x={shade.x} z={shade.z} /> });
  drawables.sort((a, b) => a.z - b.z);
  return (
    <View style={styles.stage} pointerEvents="none">
      <Backdrop />
      <Shimmer />
      <Vendor a={state.vendor} time={time} />
      <KioskRail state={state} time={time} />
      {state.puddles.map((p) => (
        <PuddleView key={p.id} p={p} />
      ))}
      <GuardZone state={state} />
      {actors.map((a) => (
        <GroundMark key={a.id} a={a} time={time} />
      ))}
      {drawables.map((d) => d.node)}
      {state.orders.map((order) => {
        const guest = state.guests.find((g) => g.id === order.guestId)!;
        return <OrderBubble key={order.id} order={order} guest={guest} top={topOf(guest, cast, state)} time={time} />;
      })}
      {state.fx.map((fx, i) => (
        <FxView key={i} fx={fx} />
      ))}
      <Dialog state={state} cast={cast} />
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { width: WORLD_W, height: WORLD_H, overflow: 'hidden', backgroundColor: COLORS.trava },
  background: { position: 'absolute', left: 0, top: 0, width: WORLD_W, height: WORLD_H },
  abs: { position: 'absolute' },
  anchor: { position: 'absolute', width: 0, height: 0 },
  glint: { height: 3, borderRadius: 2, backgroundColor: '#FFFFFF' },
  puddle: { backgroundColor: 'rgba(90, 175, 220, 0.45)' },
  shadow: { borderRadius: 34, backgroundColor: 'rgba(20, 40, 10, 0.32)' },
  ripple: { borderWidth: 2, borderColor: 'rgba(255, 255, 255, 0.9)' },
  guardZone: { borderWidth: 2, borderStyle: 'dashed' },
  order: { width: 58, height: 62, backgroundColor: COLORS.pisek, borderRadius: 12, borderWidth: 2.5, alignItems: 'center', paddingTop: 3 },
  orderTail: { position: 'absolute', bottom: -8, left: 21, width: 13, height: 13, backgroundColor: COLORS.pisek, borderRightWidth: 2.5, borderBottomWidth: 2.5, transform: [{ rotate: '45deg' }] },
  patienceBack: { marginTop: 3, width: 44, height: 7, borderRadius: 4, backgroundColor: COLORS.hlubina, overflow: 'hidden' },
  patienceFill: { height: '100%' },
  ticketBack: { width: 26, height: 5, borderRadius: 3, backgroundColor: COLORS.hlubina, overflow: 'hidden', marginTop: 1 },
  ticketFill: { height: '100%' },
  tip: { width: 120, textAlign: 'center', fontFamily: FONTS.dialog, fontSize: 24, color: COLORS.slunce, textShadowColor: '#000', textShadowOffset: { width: 2, height: 2 }, textShadowRadius: 0 },
  dialog: { maxWidth: 460, backgroundColor: 'rgba(64, 64, 64, 0.78)', paddingHorizontal: 10, paddingVertical: 6 },
  dialogText: { fontFamily: FONTS.dialog, fontSize: 20, lineHeight: 25, color: '#F2F2F2' },
});
