import type { Actor } from '../game/types.ts';
import type { Pose3, PoseContext } from './pose.ts';
import { RIGS } from './rigs.ts';
import { SPRITE_SIZES } from './spriteSizes.ts';

export type PuppetKind = keyof typeof RIGS;
export type SpriteName = keyof typeof SPRITE_SIZES;

export interface Part {
  sprite: SpriteName;
  x: number;
  y: number;
  w: number;
  h: number;
  px: number;
  py: number;
  angle: number;
}

export interface Rigged {
  parts: Part[];
  hand: { x: number; y: number; angle: number };
  top: number;
}

const POSE_HEIGHT = 166;
const ELBOW_SHARE = 0.3;

export const isPuppet = (kind: Actor['kind']): kind is PuppetKind => kind in RIGS;

const size = (name: string) => SPRITE_SIZES[name as SpriteName];

function rotate(x: number, y: number, angle: number) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: x * c - y * s, y: x * s + y * c };
}

function partTop(p: Part) {
  const corners = [
    [-p.px, -p.py],
    [p.w - p.px, -p.py],
    [-p.px, p.h - p.py],
    [p.w - p.px, p.h - p.py],
  ];
  return p.y + Math.min(...corners.map(([x, y]) => rotate(x, y, p.angle).y));
}

export function naturalHeight(kind: PuppetKind, head: string) {
  const rig = RIGS[kind];
  const [, th] = size(`${kind}_torso`);
  const [, lh] = size(`${kind}_leg`);
  const [, hh] = size(`${kind}_${head}`);
  return (rig.leg.sole - rig.leg.pivot[1]) * lh + (rig.torso.hip[1] - rig.torso.neck[1]) * th + rig.head.neck[1] * hh;
}

export function headFor(actor: Actor, pose: Pose3, ctx: PoseContext): string {
  switch (actor.kind) {
    case 'vojta':
      if (pose.cross || actor.state === 'caught' || actor.state === 'slip') return 'head_shock';
      if (actor.state === 'cheer' || actor.state === 'eat') return 'head_happy';
      if (ctx.heat >= 65 || actor.state === 'collapse') return 'head_hot';
      return 'head_neutral';
    case 'plavcik':
      if (actor.state === 'whistle') return actor.stateTime < 0.8 ? 'head_whistle' : 'head_angry';
      return 'head_neutral';
    case 'kluk':
      if (actor.state === 'jump' || actor.state === 'swim') return 'head_breath';
      if (actor.state === 'run') return 'head_yell';
      if (actor.state === 'walk') return 'head_laugh';
      return 'head_neutral';
    default:
      return 'head_neutral';
  }
}

export function rigPuppet(kind: PuppetKind, pose: Pose3, head: string, height: number): Rigged {
  const rig = RIGS[kind];
  const k = height / naturalHeight(kind, head);
  const unit = height / POSE_HEIGHT;
  const [tw, th] = size(`${kind}_torso`);
  const [aw, ah] = size(`${kind}_arm`);
  const [lw, lh] = size(`${kind}_leg`);
  const [hw, hh] = size(`${kind}_${head}`);
  const legLen = (rig.leg.sole - rig.leg.pivot[1]) * lh * k;
  const armLen = (1 - rig.arm.pivot[1]) * ah * k * 0.92;
  const hip = { x: 0, y: -legLen - pose.hipsY * unit };
  const lean = pose.lean;
  const fromHip = (anchor: number[]) => rotate((anchor[0] - rig.torso.hip[0]) * tw * k, (anchor[1] - rig.torso.hip[1]) * th * k, lean);
  const neckOffset = fromHip(rig.torso.neck);
  const shoulderOffset = fromHip(rig.torso.shoulder);
  const neck = { x: hip.x + neckOffset.x, y: hip.y + neckOffset.y };
  const shoulder = { x: hip.x + shoulderOffset.x, y: hip.y + shoulderOffset.y };
  const armAngle = (limb: Pose3['lead']) => lean - (limb.sh + limb.el * ELBOW_SHARE);
  const legAngle = (limb: Pose3['lead']) => -limb.hip;
  const part = (sprite: string, at: { x: number; y: number }, pivot: number[], w: number, h: number, angle: number): Part => ({
    sprite: sprite as SpriteName,
    x: at.x,
    y: at.y,
    w: w * k,
    h: h * k,
    px: pivot[0] * w * k,
    py: pivot[1] * h * k,
    angle,
  });

  const parts = [
    part(`${kind}_arm`, shoulder, rig.arm.pivot, aw, ah, armAngle(pose.rear)),
    part(`${kind}_leg`, hip, rig.leg.pivot, lw, lh, legAngle(pose.rear)),
    part(`${kind}_leg`, hip, rig.leg.pivot, lw, lh, legAngle(pose.lead)),
    part(`${kind}_torso`, hip, rig.torso.hip, tw, th, lean),
    part(`${kind}_${head}`, neck, rig.head.neck, hw, hh, lean + pose.headPitch * 0.6),
    part(`${kind}_arm`, shoulder, rig.arm.pivot, aw, ah, armAngle(pose.lead)),
  ];

  const leadAngle = armAngle(pose.lead);
  const reach = rotate(0, armLen, leadAngle);
  let hand = { x: shoulder.x + reach.x, y: shoulder.y + reach.y, angle: 0 };

  const turn = -pose.lie * (Math.PI / 2) + pose.spin;
  if (turn !== 0) {
    const pivot = pose.spin ? { x: hip.x, y: hip.y + legLen * 0.25 } : { x: 0, y: 0 };
    const drop = Math.abs(pose.lie) * (legLen * 0.15);
    const turnPoint = (p: { x: number; y: number }) => {
      const r = rotate(p.x - pivot.x, p.y - pivot.y, turn);
      return { x: pivot.x + r.x, y: pivot.y + r.y + drop };
    };
    for (const p of parts) {
      const at = turnPoint(p);
      p.x = at.x;
      p.y = at.y;
      p.angle += turn;
    }
    hand = { ...turnPoint(hand), angle: turn };
  }

  return { parts, hand, top: Math.min(...parts.map(partTop)) };
}
