import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARRY_MAX, ITEMS, KIOSK, MAX_HEARTS } from '../src/game/constants.ts';
import { drainEvents } from '../src/game/engine.ts';
import { addOrder, availableAction } from '../src/game/orders.ts';
import { GRASS, guestOf, place, quietGame, run } from './helpers.ts';

function serve(kind: 'nanuk' | 'limo' | 'langos', guestKind: 'klara' | 'teta' | 'tata' | 'risa' = 'tata') {
  const state = quietGame();
  const guest = guestOf(state, guestKind);
  const order = addOrder(state, guest.id, kind);
  place(state, KIOSK.x, KIOSK.z);
  return { state, guest, order };
}

test('kiosk připraví objednávku a brigádník ji vezme na tác', () => {
  const { state, order } = serve('langos');
  assert.equal(availableAction(state), null);
  run(state, ITEMS.langos.prep - 0.5);
  assert.equal(order.stage, 'prep');
  run(state, 1);
  assert.equal(order.stage, 'ready');
  assert.equal(availableAction(state), 'take');
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  assert.equal(order.stage, 'taken');
  assert.deepEqual(state.tray.map((item) => item.kind), ['langos']);
});

test('donáška hostovi vynese dýško a šňůru', () => {
  const { state, guest } = serve('langos');
  run(state, ITEMS.langos.prep + 0.2);
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  place(state, guest.x - 30, guest.z + 10);
  assert.equal(availableAction(state), 'deliver');
  drainEvents(state);
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  const delivered = drainEvents(state).find((e) => e.type === 'deliver');
  assert.ok(delivered && delivered.type === 'deliver' && delivered.tip > 0);
  assert.equal(state.tips, delivered.tip);
  assert.equal(state.delivered, 1);
  assert.equal(state.streak, 1);
  assert.equal(state.orders.length, 0);
  assert.equal(state.tray.length, 0);
  assert.equal(guest.state, 'happy');
});

test('daleko od hosta ani od kiosku se nic nestane', () => {
  const { state } = serve('limo');
  run(state, ITEMS.limo.prep + 0.2);
  place(state, GRASS.x, GRASS.z);
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  assert.equal(state.tray.length, 0);
});

test('na tác se vejdou nejvýš dva kusy', () => {
  const state = quietGame();
  for (const guest of state.guests.slice(0, 3)) addOrder(state, guest.id, 'limo');
  place(state, KIOSK.x, KIOSK.z);
  run(state, ITEMS.limo.prep + 0.2);
  run(state, 0.5, (_, frame) => ({ use: frame % 6 === 0 }));
  assert.equal(state.tray.length, CARRY_MAX);
  assert.equal(state.orders.filter((o) => o.stage === 'ready').length, 1);
});

test('čerstvý nanuk dá víc než rozteklý a pozdní', () => {
  const tipFor = (fresh: number, wait: number) => {
    const { state, guest, order } = serve('nanuk');
    run(state, ITEMS.nanuk.prep + 0.2);
    run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
    state.tray[0].fresh = fresh;
    order.patience = order.maxPatience * wait;
    place(state, guest.x - 30, guest.z);
    run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
    return state.tips;
  };
  assert.ok(tipFor(1, 1) > tipFor(0.2, 1));
  assert.ok(tipFor(1, 1) > tipFor(1, 0.1));
  assert.ok(tipFor(0.05, 0.05) >= 1);
});

test('nanuk na slunci roztaje a kiosk dělá nový', () => {
  const { state, order } = serve('nanuk');
  order.patience = 999;
  order.maxPatience = 999;
  run(state, ITEMS.nanuk.prep + 0.2);
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  place(state, GRASS.x, GRASS.z);
  drainEvents(state);
  run(state, ITEMS.nanuk.shelf + 1);
  assert.ok(drainEvents(state).some((e) => e.type === 'melted'));
  assert.equal(state.tray.length, 0);
  assert.notEqual(order.stage, 'taken');
});

test('langoš neroztaje nikdy', () => {
  const { state } = serve('langos');
  state.orders[0].patience = 999;
  run(state, ITEMS.langos.prep + 0.2);
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  place(state, GRASS.x, GRASS.z);
  state.heat = 0;
  run(state, 20);
  assert.equal(state.tray[0].fresh, 1);
});

test('Klára dá srdíčko jen za čerstvou a včasnou donášku', () => {
  const { state, guest } = serve('limo', 'klara');
  run(state, ITEMS.limo.prep + 0.2);
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  place(state, guest.x + 30, guest.z);
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  assert.equal(state.hearts, 1);

  const late = serve('limo', 'klara');
  run(late.state, ITEMS.limo.prep + 0.2);
  run(late.state, 0.05, (_, frame) => ({ use: frame === 0 }));
  late.order.patience = late.order.maxPatience * 0.1;
  place(late.state, late.guest.x + 30, late.guest.z);
  run(late.state, 0.05, (_, frame) => ({ use: frame === 0 }));
  assert.equal(late.state.delivered, 1);
  assert.equal(late.state.hearts, 0);
  assert.ok(MAX_HEARTS >= 1);
});

test('Ríša dává horší dýško než teta', () => {
  const tipFrom = (kind: 'risa' | 'teta') => {
    const { state, guest } = serve('langos', kind);
    state.orders[0].patience = state.orders[0].maxPatience = 100;
    run(state, ITEMS.langos.prep + 0.2);
    run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
    state.orders[0].patience = 100;
    place(state, guest.x - 30, guest.z - 10);
    run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
    return state.tips;
  };
  assert.ok(tipFrom('teta') > tipFrom('risa'));
});

test('kus navíc na tácu uspokojí i objednávku, která se teprve připravuje', () => {
  const state = quietGame();
  const [first, second] = state.guests;
  const a = addOrder(state, first.id, 'limo');
  place(state, KIOSK.x, KIOSK.z);
  run(state, ITEMS.limo.prep + 0.2);
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  const b = addOrder(state, second.id, 'limo');
  place(state, second.x - 20, second.z + 10);
  run(state, 0.05, (_, frame) => ({ use: frame === 0 }));
  assert.equal(state.delivered, 1);
  assert.ok(!state.orders.includes(b));
  assert.equal(a.stage, 'prep');
  assert.equal(state.tray.length, 0);
});
