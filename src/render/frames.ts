import { FRAME_ANCHORS, FRAME_HEIGHT } from './frameAnchors.ts';
import { SPRITE_SIZES } from './spriteSizes.ts';

export type SpriteName = keyof typeof SPRITE_SIZES;
export type FigureKind = 'vojta' | 'plavcik' | 'kluk';

export interface Motion {
  state: string;
  stateTime: number;
  walk: number;
  stride: number;
}

export interface Frame {
  sprite: SpriteName;
  left: number;
  top: number;
  width: number;
  height: number;
}

export const WALK_FRAMES: SpriteName[] = ['vojta_walk1', 'vojta_walk2', 'vojta_walk3', 'vojta_walk4', 'vojta_walk5', 'vojta_walk6'];

const flap = (time: number, rate: number, frames: SpriteName[]) => frames[Math.floor(time * rate) % frames.length];

export function frameName(kind: FigureKind, motion: Motion, talking: boolean, time: number): SpriteName {
  if (kind === 'plavcik') {
    if (talking) return flap(time, 5, ['plavcik_talk', 'plavcik_talk', 'plavcik_stand']);
    return time % 9 < 0.7 ? 'plavcik_whistle' : 'plavcik_stand';
  }
  if (kind === 'kluk') {
    if (talking) return flap(time, 4, ['kluk_yell', 'kluk_laugh']);
    return 'kluk_stand';
  }
  switch (motion.state) {
    case 'walk':
      return WALK_FRAMES[Math.floor((motion.walk / (Math.PI * 2)) * WALK_FRAMES.length) % WALK_FRAMES.length];
    case 'pick':
      return 'vojta_pick';
    case 'reach':
    case 'give':
      return 'vojta_reach';
    case 'dive':
      return 'vojta_dive';
    case 'cheer':
      return flap(time, 4, ['vojta_cheer', 'vojta_stand']);
  }
  if (talking) return flap(time, 5, ['vojta_talk', 'vojta_talk', 'vojta_stand']);
  return 'vojta_stand';
}

export function lift(motion: Motion, time: number) {
  if (motion.state === 'dive') return Math.max(0, Math.sin(Math.min(1, motion.stateTime / 0.9) * Math.PI)) * 0.25;
  if (motion.state === 'cheer') return Math.abs(Math.sin(time * 8)) * 0.06;
  return 0;
}

export function layout(sprite: SpriteName, height: number): Frame {
  const scale = height / FRAME_HEIGHT;
  const [w, h] = SPRITE_SIZES[sprite];
  const [ax, ay] = FRAME_ANCHORS[sprite];
  return { sprite, left: -ax * scale, top: -ay * scale, width: w * scale, height: h * scale };
}
