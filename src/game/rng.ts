import type { GameState } from './types.ts';

export function nextRandom(state: GameState): number {
  state.rngState = (state.rngState + 0x6d2b79f5) >>> 0;
  let t = state.rngState;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const between = (state: GameState, a: number, b: number) => a + (b - a) * nextRandom(state);

export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
