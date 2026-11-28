import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BANDS, GUARD_RADIUS, HEAT, ITEMS, KIOSK, POOL, PUDDLE_RADIUS, SHADES, SWIM_SPEED, UPAL_LIMIT, WALK_SPEED } from '../src/game/constants.ts';
import { createGame, drainEvents } from '../src/game/engine.ts';
import { bandOf } from '../src/game/heat.ts';
import { addOrder } from '../src/game/orders.ts';
import type { ShiftResult } from '../src/game/types.ts';
import { inShade, surfaceAt } from '../src/game/world.ts';
import { GRASS, TILES, WATER, place, quietGame, run } from './helpers.ts';

test('povrchy: tráva, dlaždice kolem bazénu, voda, stín', () => {
  assert.equal(surfaceAt(GRASS.x, GRASS.z), 'grass');
  assert.equal(surfaceAt(TILES.x, TILES.z), 'tiles');
  assert.equal(surfaceAt(WATER.x, WATER.z), 'water');
  assert.ok(inShade(SHADES[1].x, SHADES[1].z));
  assert.ok(inShade(KIOSK.x, KIOSK.z));
  assert.ok(!inShade(GRASS.x, GRASS.z));
});

test('pásma horka', () => {
  assert.equal(bandOf(0).id, 'svezi');
  assert.equal(bandOf(40).id, 'rozehraty');
  assert.equal(bandOf(70).id, 'rozpaleny');
  assert.equal(bandOf(95).id, 'upal');
  assert.ok(bandOf(70).speed > bandOf(0).speed);
  assert.ok(bandOf(95).speed < bandOf(0).speed);
  assert.equal(BANDS.length, 4);
});

test('na slunci horko roste, běh a dlaždice ho zrychlují', () => {
  const gain = (x: number, z: number, input: object) => {
    const state = quietGame();
    place(state, x, z);
    const before = state.heat;
    run(state, 2, () => input);
    return state.heat - before;
  };
  const standing = gain(GRASS.x, GRASS.z, {});
  assert.ok(Math.abs(standing - HEAT.sun * 2) < 0.2);
  assert.ok(gain(TILES.x, TILES.z, {}) > standing);
  assert.ok(gain(900, 660, { x: 1, run: true }) > gain(900, 660, { x: 1 }));
});

test('voda chladí rychle, stín pomalu', () => {
  const state = quietGame();
  place(state, WATER.x, WATER.z);
  state.heat = 80;
  run(state, 1);
  assert.ok(state.heat < 80 - HEAT.water * 0.9);

  const shaded = quietGame();
  place(shaded, SHADES[1].x, SHADES[1].z);
  shaded.heat = 80;
  run(shaded, 1);
  assert.ok(shaded.heat < 80 && shaded.heat > state.heat);
});

test('změna pásma vyšle událost', () => {
  const state = quietGame();
  place(state, GRASS.x, GRASS.z);
  state.heat = 34;
  run(state, 1);
  assert.ok(drainEvents(state).some((e) => e.type === 'band' && e.band === 'rozehraty'));
});

test('úpal: čtyři vteřiny na maximu a směna končí kolapsem', () => {
  const state = quietGame();
  place(state, GRASS.x, GRASS.z);
  state.heat = 100;
  run(state, UPAL_LIMIT - 0.5);
  assert.equal(state.finished, null);
  const result = run(state, 1) as ShiftResult;
  assert.equal(result.cause, 'upal');
  assert.equal(result.won, false);
  assert.equal(state.player.state, 'collapse');
});

test('skok do vody úpal odvrátí', () => {
  const state = quietGame();
  place(state, 1010, 440);
  state.heat = 100;
  run(state, 2);
  run(state, 3, () => ({ x: -1 }));
  assert.equal(state.finished, null);
  assert.equal(state.player.state, 'swim');
  assert.ok(state.heat < 80);
  assert.ok(state.upalTime < 1);
});

test('plavání je pomalejší než chůze a s tácem ještě pomalejší', () => {
  const travel = (x: number, z: number, carry: boolean) => {
    const state = quietGame();
    place(state, x, z);
    state.heat = 0;
    if (carry) state.tray.push({ kind: 'langos', fresh: 1 });
    run(state, 1, () => ({ x: 1 }));
    return state.player.x - x;
  };
  const walk = travel(1000, 660, false);
  const swim = travel(WATER.x, WATER.z, false);
  const loaded = travel(WATER.x, WATER.z, true);
  assert.ok(Math.abs(walk - WALK_SPEED) < 3);
  assert.ok(Math.abs(swim - SWIM_SPEED) < 3);
  assert.ok(loaded < swim);
});

test('rozpálený brigádník je rychlejší, s úpalem se vleče', () => {
  const travel = (heat: number) => {
    const state = quietGame();
    place(state, SHADES[2].x - 60, SHADES[2].z);
    state.heat = heat;
    run(state, 0.3, () => ({ x: 1 }));
    return state.player.x;
  };
  assert.ok(travel(75) > travel(10));
  assert.ok(travel(96) < travel(10));
});

test('snědený nanuk ochladí a kiosk připravuje náhradu', () => {
  const state = quietGame();
  const order = addOrder(state, state.guests[0].id, 'nanuk');
  place(state, KIOSK.x, KIOSK.z);
  run(state, ITEMS.nanuk.prep + 0.2);
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  state.heat = 80;
  run(state, 0.05, (_, frame) => ({ eat: frame === 0 }));
  assert.ok(state.heat <= 80 - ITEMS.nanuk.cool + 1);
  assert.equal(state.tray.length, 0);
  assert.equal(order.stage, 'prep');
  assert.equal(state.player.state, 'eat');
});

test('langoš se sníst nedá', () => {
  const state = quietGame();
  place(state, GRASS.x, GRASS.z);
  state.tray.push({ kind: 'langos', fresh: 1 });
  run(state, 0.05, (_, frame) => ({ eat: frame === 0 }));
  assert.equal(state.tray.length, 1);
});

test('běh po dlaždicích v dohledu plavčíka končí písknutím', () => {
  const state = quietGame();
  const guard = state.guard.actor;
  place(state, guard.x + 10, guard.z + 60);
  state.streak = 3;
  run(state, 0.2, () => ({ y: 1, run: true }));
  assert.equal(state.player.state, 'caught');
  assert.equal(guard.state, 'whistle');
  assert.equal(state.whistles, 1);
  assert.equal(state.streak, 0);
  const z = state.player.z;
  run(state, 0.5, () => ({ y: 1, run: true }));
  assert.equal(state.player.z, z);
  run(state, 1.2, () => ({}));
  assert.notEqual(state.player.state, 'caught');
});

test('chůze po dlaždicích ani běh po trávě plavčíkovi nevadí', () => {
  const walking = quietGame();
  place(walking, walking.guard.actor.x + 10, walking.guard.actor.z + 60);
  run(walking, 0.5, () => ({ y: 1 }));
  assert.equal(walking.whistles, 0);

  const far = quietGame();
  place(far, POOL.x1 - 20, POOL.z2 + 20);
  assert.ok(Math.hypot(far.player.x - far.guard.actor.x, far.player.z - far.guard.actor.z) > GUARD_RADIUS);
  run(far, 0.3, () => ({ x: 1, run: true }));
  assert.equal(far.whistles, 0);
});

test('běh přes louži znamená pád a ztrátu tácu, chůze je bezpečná', () => {
  const setup = () => {
    const state = quietGame();
    state.guard.actor.x = POOL.x2;
    state.guard.actor.z = POOL.z2 + 24;
    const order = addOrder(state, state.guests[0].id, 'langos');
    order.stage = 'taken';
    state.tray.push({ kind: 'langos', fresh: 1 });
    state.puddles.push({ id: 99, x: 500, z: POOL.z1 - 22, radius: PUDDLE_RADIUS, ttl: 60, life: 60 });
    place(state, 440, POOL.z1 - 22);
    return { state, order };
  };
  const running = setup();
  run(running.state, 0.4, () => ({ x: 1, run: true }));
  assert.equal(running.state.player.state, 'slip');
  assert.equal(running.state.slips, 1);
  assert.equal(running.state.tray.length, 0);
  assert.equal(running.order.stage, 'prep');

  const walking = setup();
  run(walking.state, 0.6, () => ({ x: 1 }));
  assert.equal(walking.state.slips, 0);
  assert.equal(walking.state.tray.length, 1);
});

test('Bomba skočí do bazénu, nacáká louže a ochladí okolí', () => {
  const state = createGame({ seed: 5 });
  state.orderTimer = 999;
  state.kid.timer = 0.1;
  let splash: { x: number; z: number } | null = null;
  for (let i = 0; i < 600 && !splash; i++) {
    run(state, 1 / 60);
    if (state.kid.phase === 'jump') {
      place(state, state.kid.actor.x, POOL.z1 - 30);
      state.heat = 60;
    }
    const event = drainEvents(state).find((e) => e.type === 'splash');
    if (event && event.type === 'splash') splash = event;
  }
  assert.ok(splash);
  assert.equal(surfaceAt(splash.x, splash.z), 'water');
  assert.equal(state.puddles.length, 2);
  assert.ok(state.heat < 60 - HEAT.splash + 2);
  assert.ok(state.puddles.every((puddle) => surfaceAt(puddle.x, puddle.z) === 'tiles'));
});

test('kdo se nechladí, skončí v pásmu úpalu a zkolabuje', () => {
  const state = quietGame();
  place(state, GRASS.x, GRASS.z);
  const result = run(state, 40, (s) => ({ x: Math.floor(s.time / 2) % 2 ? 1 : -1 })) as ShiftResult;
  assert.equal(result.cause, 'upal');
  assert.ok(result.time < 30);
  assert.equal(result.maxHeat, 100);
});
