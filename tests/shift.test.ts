import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DT, GUEST_SPOTS, KIOSK, MAX_COMPLAINTS, SHIFT_TIME, STAR_GOALS, TIP_GOAL } from '../src/game/constants.ts';
import { clockMinutes, createGame, drainEvents, starsFor, step, NO_INPUT } from '../src/game/engine.ts';
import { addOrder } from '../src/game/orders.ts';
import type { ShiftResult } from '../src/game/types.ts';
import { quietGame, run, waiter } from './helpers.ts';

test('nová směna začíná u kiosku s prázdným tácem a všemi hosty', () => {
  const state = createGame({ seed: 1 });
  assert.equal(state.guests.length, GUEST_SPOTS.length);
  assert.equal(state.tray.length, 0);
  assert.equal(state.tips, 0);
  assert.ok(Math.hypot(state.player.x - KIOSK.x, state.player.z - KIOSK.z) < KIOSK.radius);
  assert.equal(state.finished, null);
});

test('stejný seed dává stejný průběh', () => {
  const a = createGame({ seed: 42 });
  const b = createGame({ seed: 42 });
  run(a, 40, waiter);
  run(b, 40, waiter);
  assert.equal(a.tips, b.tips);
  assert.equal(a.heat, b.heat);
  assert.deepEqual(a.orders, b.orders);
});

test('číšník-bot odehraje celou směnu a vydělá na lístky', () => {
  for (const seed of [1, 2, 3, 4, 5, 6]) {
    const state = createGame({ seed });
    const result = run(state, SHIFT_TIME + 5, waiter) as ShiftResult;
    assert.ok(result, `seed ${seed}: směna skončila`);
    assert.equal(result.cause, 'win', `seed ${seed}: ${result.cause}, ${result.tips} Kč, ${result.missed} stížností`);
    assert.ok(result.tips >= TIP_GOAL);
    assert.ok(result.stars >= 1);
    assert.ok(Math.abs(result.time - SHIFT_TIME) < 0.1);
  }
});

test('nečinný brigádník dostane padáka za tři stížnosti', () => {
  const state = createGame({ seed: 3 });
  const result = run(state, SHIFT_TIME + 5) as ShiftResult;
  assert.equal(result.cause, 'padak');
  assert.equal(result.won, false);
  assert.equal(result.missed, MAX_COMPLAINTS);
  assert.equal(result.stars, 0);
});

test('směna bez výdělku končí časem a událostí finished', () => {
  const state = quietGame();
  state.player.x = KIOSK.x;
  state.player.z = KIOSK.z;
  const result = run(state, SHIFT_TIME + 1) as ShiftResult;
  assert.equal(result.cause, 'cas');
  const finished = drainEvents(state).filter((e) => e.type === 'finished');
  assert.equal(finished.length, 1);
  const before = state.time;
  step(state, NO_INPUT, DT);
  assert.equal(state.time, before);
});

test('splněný cíl na konci směny znamená výhru s hvězdami', () => {
  const state = quietGame();
  state.player.x = KIOSK.x;
  state.player.z = KIOSK.z;
  state.tips = STAR_GOALS[1];
  const result = run(state, SHIFT_TIME + 1) as ShiftResult;
  assert.equal(result.cause, 'win');
  assert.equal(result.stars, 2);
  assert.equal(state.player.state, 'cheer');
});

test('hvězdy a hodiny směny', () => {
  assert.equal(starsFor(0), 0);
  assert.equal(starsFor(STAR_GOALS[0]), 1);
  assert.equal(starsFor(STAR_GOALS[2] + 10), 3);
  assert.equal(clockMinutes(0, 780, 1080), 780);
  assert.equal(clockMinutes(SHIFT_TIME / 2, 780, 1080), 930);
  assert.equal(clockMinutes(SHIFT_TIME * 2, 780, 1080), 1080);
});

test('prošlá trpělivost je stížnost a host se zamračí', () => {
  const state = quietGame();
  const guest = state.guests[0];
  const order = addOrder(state, guest.id, 'limo');
  run(state, order.maxPatience + 0.2);
  assert.equal(state.missed, 1);
  assert.equal(state.orders.length, 0);
  assert.equal(guest.state, 'grumpy');
  run(state, 3);
  assert.equal(guest.state, 'idle');
});
