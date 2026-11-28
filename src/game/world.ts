import { LINE_COOLDOWN, LINE_TIME, POOL, SHADES, TILES, type Trapezoid } from './constants.ts';
import { nextRandom } from './rng.ts';
import type { FxKind, GameEvent, GameState, Surface } from './types.ts';

export function spanAt(shape: Trapezoid, z: number): [number, number] {
  const t = (z - shape.z1) / (shape.z2 - shape.z1);
  return [shape.x1 + shape.dx1 * t, shape.x2 + shape.dx2 * t];
}

export function inside(shape: Trapezoid, x: number, z: number) {
  if (z <= shape.z1 || z >= shape.z2) return false;
  const [x1, x2] = spanAt(shape, z);
  return x > x1 && x < x2;
}

export function surfaceAt(x: number, z: number): Surface {
  if (inside(POOL, x, z)) return 'water';
  if (inside(TILES, x, z)) return 'tiles';
  return 'grass';
}

export const inShade = (x: number, z: number) => SHADES.some((s) => Math.hypot(x - s.x, (z - s.z) * 1.6) < s.radius);

export const distance = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z);

export function emit(state: GameState, event: GameEvent) {
  state.events.push(event);
}

export function say(state: GameState, speakerId: number, bank: string[], force = false) {
  if (!force && (state.line || state.lineCooldown > 0)) return;
  const text = bank[Math.floor(nextRandom(state) * bank.length)];
  state.line = { text, ttl: LINE_TIME, speakerId };
  state.lineCooldown = LINE_COOLDOWN;
  emit(state, { type: 'line', text });
}

export function spawnFx(state: GameState, kind: FxKind, x: number, z: number, y: number, value = 0) {
  const spread = kind === 'drop' ? 160 : kind === 'sweat' ? 50 : 0;
  const life = kind === 'tip' || kind === 'heart' ? 1.2 : kind === 'melt' ? 0.9 : 0.6;
  state.fx.push({
    kind,
    x,
    z,
    y,
    vx: (nextRandom(state) - 0.5) * spread,
    vy: kind === 'drop' ? 180 + nextRandom(state) * 160 : kind === 'sweat' ? 60 : kind === 'melt' ? -40 : 70,
    ttl: life,
    life,
    value,
  });
}

export function splashFx(state: GameState, x: number, z: number, count: number) {
  for (let i = 0; i < count; i++) spawnFx(state, 'drop', x, z, 4);
}
