import { DT, GUEST_SPOTS, KIOSK, POOL } from '../src/game/constants.ts';
import { NO_INPUT, createGame, step } from '../src/game/engine.ts';
import { availableAction, edible } from '../src/game/orders.ts';
import type { GameState, GuestKind, Input } from '../src/game/types.ts';
import { surfaceAt } from '../src/game/world.ts';

export type Policy = (state: GameState, frame: number) => Partial<Input>;

export function run(state: GameState, seconds: number, policy: Policy = () => ({})) {
  const frames = Math.round(seconds / DT);
  for (let frame = 0; frame < frames && !state.finished; frame++) {
    step(state, { ...NO_INPUT, ...policy(state, frame) }, DT);
  }
  return state.finished;
}

export function quietGame(seed = 7) {
  return createGame({ seed, quiet: true });
}

export function place(state: GameState, x: number, z: number) {
  state.player.x = x;
  state.player.z = z;
}

export const guestOf = (state: GameState, kind: GuestKind) => state.guests[GUEST_SPOTS.findIndex((spot) => spot.kind === kind)];

export const GRASS = { x: 1180, z: 660 };
export const TILES = { x: 1030, z: 495 };
export const WATER = { x: 500, z: 495 };

function toward(state: GameState, x: number, z: number, run: boolean): Partial<Input> {
  const p = state.player;
  const dx = x - p.x;
  const dz = z - p.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 6) return {};
  return { x: dx / dist, y: dz / dist, run: run && surfaceAt(p.x, p.z) === 'grass' && surfaceAt(p.x + (dx / dist) * 40, p.z + (dz / dist) * 40) === 'grass' };
}

export function waiter(state: GameState): Partial<Input> {
  const p = state.player;
  const action = availableAction(state);
  if (action) return { use: true };
  if (state.heat > 86 && edible(state)) return { eat: true };
  if (state.heat > 72 && state.tray.length === 0) return toward(state, p.x < 680 ? POOL.x1 + 30 : POOL.x2 - 30, 440, false);
  if (surfaceAt(p.x, p.z) === 'water' && state.tray.length === 0 && state.heat > (state.orders.some((o) => o.stage === 'ready') ? 45 : 20)) return {};
  const wanted = state.orders
    .filter((o) => state.tray.some((item) => item.kind === o.kind))
    .map((o) => state.guests.find((g) => g.id === o.guestId)!)
    .sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
  const ready = state.orders.some((o) => o.stage === 'ready');
  if (wanted && (state.tray.length >= 2 || !ready || Math.hypot(p.x - KIOSK.x, p.z - KIOSK.z) > 200)) return toward(state, wanted.x, wanted.z, true);
  return toward(state, KIOSK.x, KIOSK.z, true);
}
