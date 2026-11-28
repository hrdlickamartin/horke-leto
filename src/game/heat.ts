import { BANDS, HEAT, HEAT_MAX, HEIGHTS, LINES, UPAL_LIMIT } from './constants.ts';
import { clamp } from './rng.ts';
import type { GameState } from './types.ts';
import { emit, inShade, say, spawnFx, surfaceAt } from './world.ts';

export function bandOf(heat: number) {
  let band = BANDS[0];
  for (const b of BANDS) if (heat >= b.from) band = b;
  return band;
}

export function heatRate(state: GameState) {
  const p = state.player;
  const surface = surfaceAt(p.x, p.z);
  if (surface === 'water') return -HEAT.water;
  if (inShade(p.x, p.z)) return -HEAT.shade;
  return HEAT.sun + (surface === 'tiles' ? HEAT.tiles : 0) + (p.state === 'run' ? HEAT.run : 0) + state.tray.length * HEAT.carry;
}

export function coolDown(state: GameState, amount: number) {
  state.heat = clamp(state.heat - amount, 0, HEAT_MAX);
}

export function updateHeat(state: GameState, dt: number) {
  state.heat = clamp(state.heat + heatRate(state) * dt, 0, HEAT_MAX);
  state.maxHeat = Math.max(state.maxHeat, state.heat);
  const band = bandOf(state.heat).id;
  if (band !== state.band) {
    const hotter = BANDS.findIndex((b) => b.id === band) > BANDS.findIndex((b) => b.id === state.band);
    state.band = band;
    emit(state, { type: 'band', band });
    if (hotter && band !== 'svezi') say(state, state.player.id, LINES[band], band === 'upal');
  }
  if (state.heat >= HEAT_MAX) state.upalTime += dt;
  else state.upalTime = Math.max(0, state.upalTime - dt * 2);
  if (band === 'upal' || band === 'rozpaleny') {
    const every = band === 'upal' ? 0.25 : 0.6;
    if (Math.floor(state.time / every) !== Math.floor((state.time - dt) / every)) {
      spawnFx(state, 'sweat', state.player.x, state.player.z, HEIGHTS.vojta * 0.9);
    }
  }
  return state.upalTime >= UPAL_LIMIT;
}
