import { SLIP_TIME } from '../game/constants.ts';
import type { Actor } from '../game/types.ts';

export interface Limb {
  sh: number;
  out: number;
  el: number;
  hip: number;
  knee: number;
}

export interface Pose3 {
  hipsY: number;
  lean: number;
  twist: number;
  side: number;
  headPitch: number;
  headYaw: number;
  headRoll: number;
  lead: Limb;
  rear: Limb;
  lie: number;
  spin: number;
  sink: number;
  lids: number;
  brow: number;
  mouth: number;
  flush: number;
  breathe: number;
  cross: boolean;
  tray: boolean;
  book: boolean;
  snap: boolean;
}

export interface PoseContext {
  heat: number;
  carrying: boolean;
}

const limb = (): Limb => ({ sh: 0, out: 0.12, el: 0.25, hip: 0, knee: 0.05 });

export function neutralPose(): Pose3 {
  return {
    hipsY: 0,
    lean: 0,
    twist: 0,
    side: 0,
    headPitch: 0,
    headYaw: 0.25,
    headRoll: 0,
    lead: limb(),
    rear: limb(),
    lie: 0,
    spin: 0,
    sink: 0,
    lids: 0,
    brow: 0,
    mouth: 0,
    flush: 0,
    breathe: 1,
    cross: false,
    tray: false,
    book: false,
    snap: false,
  };
}

export const SINK = { crawl: 60, tread: 96, float: 66 };
const SIT_DROP = -43;

function locomotion(p: Pose3, a: Actor) {
  const { walk, stride, sway } = a.anim;
  const running = a.state === 'run';
  const reach = running ? 0.95 : 0.6;
  const s = Math.sin(walk);
  const c = Math.cos(walk);
  p.lead.hip = s * reach * stride;
  p.rear.hip = -s * reach * stride;
  p.lead.knee = 0.05 + Math.max(0, -c) * (running ? 1.5 : 1) * stride + 0.15 * stride;
  p.rear.knee = 0.05 + Math.max(0, c) * (running ? 1.5 : 1) * stride + 0.15 * stride;
  p.lead.sh = -s * (running ? 0.9 : 0.5) * stride;
  p.rear.sh = s * (running ? 0.9 : 0.5) * stride;
  p.lead.el = 0.3 + (running ? 1.2 : 0.45) * stride;
  p.rear.el = 0.3 + (running ? 1.2 : 0.45) * stride;
  p.hipsY = Math.cos(walk * 2) * (running ? 4.5 : 2.4) * stride - 1.5 * stride;
  p.twist = s * 0.18 * stride;
  p.lean = (running ? 0.3 : 0.08) * stride;

  const idle = 1 - stride;
  p.hipsY += Math.sin(sway * 2) * 0.8 * idle;
  p.headYaw += Math.sin(sway * 0.6) * 0.3 * idle;
  p.lead.sh += Math.sin(sway * 2) * 0.04 * idle;
}

function carry(p: Pose3) {
  p.tray = true;
  p.lead.sh = 0.95;
  p.lead.el = 1.85;
  p.lead.out = 0.3;
  p.twist *= 0.4;
}

function swim(p: Pose3, a: Actor, ctx: PoseContext, time: number) {
  const { walk, stride } = a.anim;
  const bob = Math.sin(time * 3.2 + a.id);
  if (ctx.carrying) {
    p.sink = SINK.tread + bob * 2;
    p.lean = 0.15;
    p.tray = true;
    p.lead.sh = 2.95;
    p.lead.el = 0.2;
    p.lead.out = 0.1;
    p.rear.sh = 0.9 + Math.sin(walk) * 0.5;
    p.rear.out = 0.9;
    p.rear.el = 0.6;
    p.headPitch = -0.2;
    p.mouth = 0.3;
    return;
  }
  p.sink = SINK.crawl + bob * 2.5;
  p.lean = 1.2;
  p.headPitch = -0.95;
  p.lead.sh = 2.2 + Math.sin(walk) * 1.5 * (0.3 + stride);
  p.rear.sh = 2.2 - Math.sin(walk) * 1.5 * (0.3 + stride);
  p.lead.el = 0.3 + Math.max(0, Math.cos(walk)) * 0.9;
  p.rear.el = 0.3 + Math.max(0, -Math.cos(walk)) * 0.9;
  p.lead.out = 0.35;
  p.rear.out = 0.35;
  p.lead.hip = -0.9 + Math.sin(walk * 2) * 0.3;
  p.rear.hip = -0.9 - Math.sin(walk * 2) * 0.3;
  p.lead.knee = 0.25;
  p.rear.knee = 0.25;
  p.mouth = Math.sin(walk) > 0.6 ? 0.7 : 0.1;
}

function posture(p: Pose3, a: Actor, time: number) {
  const sway = a.anim.sway;
  switch (a.posture) {
    case 'sit':
      p.hipsY = SIT_DROP;
      p.lean = -0.22;
      p.lead.hip = 1.45;
      p.rear.hip = 1.25;
      p.lead.knee = 0.25;
      p.rear.knee = 0.9;
      p.lead.sh = -0.55;
      p.rear.sh = -0.7;
      p.lead.el = 0.1;
      p.rear.el = 0.1;
      p.lead.out = 0.35;
      p.rear.out = 0.35;
      p.headPitch = 0.05 + Math.sin(sway * 0.7) * 0.05;
      break;
    case 'lie':
      p.lie = 1;
      p.lead.sh = 2.85;
      p.rear.sh = 2.85;
      p.lead.el = 2.2;
      p.rear.el = 2.2;
      p.lead.out = 0.9;
      p.rear.out = 0.9;
      p.lead.hip = 0.95;
      p.lead.knee = 1.5;
      p.rear.hip = 0.05;
      p.lids = 0.85;
      p.breathe = 2.5;
      p.headPitch = -0.1;
      break;
    case 'float':
      p.sink = SINK.float + Math.sin(time * 1.8) * 3;
      p.side = Math.sin(time * 1.1) * 0.07;
      p.lean = -0.12;
      p.lead.sh = 0.5;
      p.rear.sh = 0.5;
      p.lead.out = 1.25;
      p.rear.out = 1.25;
      p.lead.el = 0.5;
      p.rear.el = 0.5;
      p.lids = 0.6;
      p.headPitch = -0.15;
      break;
    case 'counter':
      p.lean = 0.12;
      p.lead.sh = 0.75;
      p.rear.sh = 0.75;
      p.lead.el = 1.3;
      p.rear.el = 1.3;
      p.lead.out = 0.45;
      p.rear.out = 0.45;
      p.headYaw = 0.1 + Math.sin(sway * 0.5) * 0.35;
      p.brow = 0.4;
      break;
  }
}

function mood(p: Pose3, a: Actor, time: number) {
  const lying = a.posture === 'lie';
  switch (a.state) {
    case 'wave':
      p.lead.sh = (lying ? 1.5 : 2.75) + Math.sin(time * 10 + a.id) * 0.32;
      p.lead.el = 0.25;
      p.lead.out = 0.5;
      p.mouth = 0.55;
      p.lids = 0;
      p.headYaw = 0.05;
      if (a.posture === 'sit') p.lean = -0.05;
      break;
    case 'happy': {
      const hop = Math.abs(Math.sin(time * 9));
      p.lead.sh = (lying ? 1.5 : 2.6) + hop * 0.3;
      p.rear.sh = (lying ? 1.5 : 2.6) + hop * 0.3;
      p.lead.el = 0.4;
      p.rear.el = 0.4;
      p.lead.out = 0.6;
      p.rear.out = 0.6;
      p.mouth = 0.9;
      p.lids = 0.3;
      if (!lying) p.hipsY += hop * 4;
      p.snap = a.stateTime < 0.15;
      break;
    }
    case 'grumpy':
      p.lead.sh = 0.75;
      p.rear.sh = 0.75;
      p.lead.el = 2.15;
      p.rear.el = 2.15;
      p.lead.out = -0.35;
      p.rear.out = -0.35;
      p.brow = 1;
      p.lids = 0.3;
      p.mouth = 0.15;
      p.headYaw = 0.25 + Math.sin(time * 9) * 0.35;
      p.snap = a.stateTime < 0.15;
      break;
  }
}

export function targetPose(a: Actor, time: number, ctx: PoseContext): Pose3 {
  const p = neutralPose();
  locomotion(p, a);

  if (a.kind === 'plavcik') {
    p.lean -= 0.1;
    p.lead.out = 0.4;
    p.rear.out = 0.4;
    p.lead.el += 0.35;
    p.rear.el += 0.35;
    p.brow = 0.6;
  }
  if (a.kind === 'kluk' && a.state === 'idle') {
    p.hipsY += Math.abs(Math.sin(time * 6)) * 5;
    p.lead.sh = 0.4;
    p.rear.sh = 0.4;
    p.mouth = 0.5;
  }
  if (a.kind === 'klara' && a.posture === 'sit' && a.state === 'idle') p.book = true;

  if (a.kind === 'vojta') {
    const hot = Math.max(0, (ctx.heat - 55) / 45);
    p.flush = hot;
    if (ctx.heat >= 90) {
      p.side = Math.sin(time * 2.6) * 0.16;
      p.headRoll = Math.sin(time * 2.1 + 1) * 0.22;
      p.lids = 0.55;
      p.mouth = 0.5 + Math.sin(time * 9) * 0.2;
      p.breathe = 4;
    } else if (ctx.heat >= 65) {
      p.mouth = 0.3;
      p.breathe = 2.5;
    }
  }

  posture(p, a, time);
  if (p.book) {
    p.lead.sh = 0.9;
    p.rear.sh = 0.9;
    p.lead.el = 1.5;
    p.rear.el = 1.5;
    p.lead.out = 0.15;
    p.rear.out = 0.15;
    p.headPitch = 0.4;
    p.lean = 0.05;
  }
  mood(p, a, time);

  if (ctx.carrying && a.state !== 'swim') carry(p);

  switch (a.state) {
    case 'swim':
      swim(p, a, ctx, time);
      break;
    case 'slip': {
      const k = Math.min(1, a.stateTime / 0.22);
      const up = Math.max(0, (a.stateTime - SLIP_TIME + 0.3) / 0.3);
      p.snap = true;
      p.tray = false;
      p.cross = up <= 0;
      p.mouth = 1;
      p.lie = k * (1 - up);
      p.lead.sh = 2.5;
      p.rear.sh = 2.8;
      p.lead.out = 0.9;
      p.rear.out = 0.9;
      p.lead.hip = 1.3 * (1 - up);
      p.rear.hip = 0.7 * (1 - up);
      p.lead.knee = 0.4;
      p.rear.knee = 0.9;
      break;
    }
    case 'caught':
      p.snap = a.stateTime < 0.15;
      p.hipsY = 4;
      p.lean = -0.08;
      p.lead.sh = ctx.carrying ? p.lead.sh : -0.25;
      p.rear.sh = -0.25;
      p.lead.el = ctx.carrying ? p.lead.el : 0.05;
      p.rear.el = 0.05;
      p.lead.hip = 0;
      p.rear.hip = 0;
      p.lead.knee = 0;
      p.rear.knee = 0;
      p.brow = -0.6;
      p.mouth = 0.45;
      p.headPitch = -0.1;
      p.headYaw = 0.5;
      break;
    case 'eat':
      p.tray = false;
      p.lead.sh = 1.5;
      p.lead.el = 2.3;
      p.lead.out = 0.2;
      p.headPitch = 0.15;
      p.lids = 1;
      p.mouth = 0.4 + Math.sin(time * 22) * 0.35;
      p.hipsY = Math.sin(time * 14) * 1.2;
      break;
    case 'collapse': {
      const k = Math.min(1, a.stateTime / 0.5);
      p.tray = false;
      p.lie = k;
      p.cross = true;
      p.mouth = 0.6;
      p.flush = 1;
      p.lead.sh = 2.7;
      p.rear.sh = 0.5;
      p.lead.out = 1.1;
      p.rear.out = 1.1;
      p.lead.hip = 0.4;
      p.lead.knee = 0.6;
      p.breathe = 4;
      break;
    }
    case 'cheer': {
      const hop = Math.abs(Math.sin(time * 8));
      p.tray = false;
      p.hipsY = hop * 9;
      p.lead.sh = 2.8;
      p.rear.sh = 2.9;
      p.lead.out = 0.5;
      p.rear.out = 0.5;
      p.lead.el = 0.2;
      p.rear.el = 0.2;
      p.lead.knee = (1 - hop) * 0.5;
      p.rear.knee = (1 - hop) * 0.5;
      p.mouth = 1;
      p.brow = -0.4;
      break;
    }
    case 'whistle':
      p.snap = a.stateTime < 0.15;
      p.lean = 0.22;
      p.lead.sh = 1.5;
      p.lead.el = 0.05;
      p.lead.out = 0.1;
      p.rear.sh = 1.15;
      p.rear.el = 2.35;
      p.rear.out = 0.25;
      p.brow = 1;
      p.mouth = 0.25;
      p.headYaw = 0;
      p.hipsY = Math.sin(time * 40) * 0.8;
      break;
    case 'jump':
      p.snap = true;
      p.spin = a.stateTime * 9;
      p.lead.hip = 1.9;
      p.rear.hip = 1.9;
      p.lead.knee = 2.2;
      p.rear.knee = 2.2;
      p.lead.sh = 1.25;
      p.rear.sh = 1.25;
      p.lead.el = 1.3;
      p.rear.el = 1.3;
      p.lean = 0.5;
      p.mouth = 1;
      break;
  }
  return p;
}

const LIMB_KEYS = ['sh', 'out', 'el', 'hip', 'knee'] as const;
const KEYS = ['hipsY', 'lean', 'twist', 'side', 'headPitch', 'headYaw', 'headRoll', 'lie', 'sink', 'lids', 'brow', 'mouth', 'flush', 'breathe'] as const;

export function blendPose(current: Pose3, target: Pose3, dt: number) {
  const k = 1 - Math.exp(-(target.snap ? 34 : 13) * dt);
  for (const key of KEYS) current[key] += (target[key] - current[key]) * k;
  for (const side of ['lead', 'rear'] as const) {
    for (const key of LIMB_KEYS) current[side][key] += (target[side][key] - current[side][key]) * k;
  }
  current.spin = target.spin;
  current.cross = target.cross;
  current.tray = target.tray;
  current.book = target.book;
}
