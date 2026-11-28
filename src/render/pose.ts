export interface Limb {
  sh: number;
  el: number;
  hip: number;
}

export interface Pose3 {
  hipsY: number;
  lean: number;
  headPitch: number;
  lead: Limb;
  rear: Limb;
  lie: number;
  spin: number;
  sink: number;
  snap: boolean;
}

export interface Motion {
  state: string;
  stateTime: number;
  walk: number;
  stride: number;
}

const limb = (): Limb => ({ sh: 0, el: 0.2, hip: 0 });

export function neutralPose(): Pose3 {
  return { hipsY: 0, lean: 0, headPitch: 0, lead: limb(), rear: limb(), lie: 0, spin: 0, sink: 0, snap: false };
}

export function targetPose(m: Motion, time: number, talking: boolean): Pose3 {
  const p = neutralPose();
  const s = Math.sin(m.walk);
  p.lead.hip = s * 0.55 * m.stride;
  p.rear.hip = -s * 0.55 * m.stride;
  p.lead.sh = -s * 0.5 * m.stride;
  p.rear.sh = s * 0.5 * m.stride;
  p.hipsY = Math.abs(Math.cos(m.walk)) * 3 * m.stride + Math.sin(time * 2) * 0.8 * (1 - m.stride);
  p.lean = 0.06 * m.stride;

  if (talking) {
    p.lead.sh = 0.6 + Math.sin(time * 5) * 0.35;
    p.lead.el = 1.2;
    p.headPitch = Math.sin(time * 9) * 0.06;
  }

  const t = m.stateTime;
  switch (m.state) {
    case 'pick': {
      const k = Math.sin(Math.min(1, t / 0.5) * Math.PI);
      p.lean = 0.7 * k;
      p.hipsY = -14 * k;
      p.lead.sh = 0.4 * k;
      p.rear.sh = 0.2 * k;
      p.lead.hip = 0.4 * k;
      p.headPitch = 0.3 * k;
      break;
    }
    case 'reach':
    case 'give':
      p.snap = t < 0.1;
      p.lead.sh = 1.45;
      p.lead.el = 0.1;
      p.lean = 0.12;
      p.rear.sh = -0.2;
      break;
    case 'dive': {
      const k = Math.min(1, t / 0.35);
      p.snap = true;
      p.lean = 0.9 * k;
      p.lead.sh = 2.7 * k;
      p.rear.sh = 2.6 * k;
      p.hipsY = -10 * k + Math.max(0, Math.sin(Math.min(1, (t - 0.35) / 0.6) * Math.PI)) * 22;
      p.lead.hip = -0.3 * k;
      p.rear.hip = 0.2 * k;
      break;
    }
    case 'cheer': {
      const hop = Math.abs(Math.sin(time * 8));
      p.hipsY = hop * 10;
      p.lead.sh = 2.8;
      p.rear.sh = 2.9;
      p.lead.el = 0.2;
      p.rear.el = 0.2;
      break;
    }
  }
  return p;
}

const LIMB_KEYS = ['sh', 'el', 'hip'] as const;
const KEYS = ['hipsY', 'lean', 'headPitch', 'lie', 'sink'] as const;

export function blendPose(current: Pose3, target: Pose3, dt: number) {
  const k = 1 - Math.exp(-(target.snap ? 30 : 13) * dt);
  for (const key of KEYS) current[key] += (target[key] - current[key]) * k;
  for (const side of ['lead', 'rear'] as const) {
    for (const key of LIMB_KEYS) current[side][key] += (target[side][key] - current[side][key]) * k;
  }
  current.spin = target.spin;
}
