import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DT } from '../src/game/constants.ts';
import { createGame, drainEvents, hotspotAt, options, step } from '../src/game/engine.ts';
import { obstacles } from '../src/game/logic.ts';
import { walkable } from '../src/game/path.ts';
import { SCENES } from '../src/game/story.ts';
import { WALKTHROUGH, fresh, play, settle, tap, use } from './helpers.ts';

test('úvodní replika se přehraje a hra čeká na hráče', () => {
  const state = createGame();
  assert.ok(state.queue.length > 0);
  settle(state);
  assert.equal(state.line, null);
  assert.ok(drainEvents(state).some((e) => e.type === 'line' && e.speaker === 'vojta'));
});

test('celou hru jde dohrát ťukáním', () => {
  const state = fresh();
  for (const action of WALKTHROUGH) play(state, action);
  assert.ok(state.ended);
  assert.ok(state.logic.flags.includes('konec'));
});

test('ťuknutí do prázdna dojde k nejbližšímu povolenému bodu', () => {
  const state = fresh();
  tap(state, { kind: 'point', x: 640, y: 440, look: false });
  assert.ok(walkable(SCENES.koupaliste, state.player));
  assert.ok(state.player.y > 300 || state.player.y < 345);
});

test('cesta vede kolem bazénu, ne přes něj', () => {
  const state = fresh();
  state.player.x = 300;
  state.player.y = 300;
  step(state, { taps: [{ kind: 'point', x: 1100, y: 650, look: false }] }, DT);
  for (let i = 0; i < 1200 && state.path.length; i++) {
    step(state, { taps: [] }, DT);
    assert.ok(walkable(SCENES.koupaliste, state.player) || Math.hypot(state.player.x - 300, state.player.y - 300) < 2, `vkročil do vody u ${Math.round(state.player.x)},${Math.round(state.player.y)}`);
  }
  assert.ok(Math.hypot(state.player.x - 1100, state.player.y - 650) < 8);
});

test('ležící postavy na dekách se obcházejí', () => {
  for (const [from, to, sprite] of [
    [{ x: 410, y: 262 }, { x: 640, y: 262 }, 'klara'],
    [{ x: 500, y: 600 }, { x: 830, y: 600 }, 'risa'],
    [{ x: 1180, y: 380 }, { x: 1180, y: 500 }, 'tata'],
  ] as const) {
    const state = fresh();
    const blocks = obstacles(state.logic);
    const block = blocks.find((b) => [...SCENES.koupaliste.decor, ...SCENES.koupaliste.hotspots.map((h) => h.actor)].some((a) => a && 'sprite' in a && a.sprite === sprite && a.block === b))!;
    assert.ok(block, sprite);
    state.player.x = from.x;
    state.player.y = from.y;
    step(state, { taps: [{ kind: 'point', x: to.x, y: to.y, look: false }] }, DT);
    for (let i = 0; i < 1200 && state.path.length; i++) {
      step(state, { taps: [] }, DT);
      const c = Math.cos(block.tilt ?? 0);
      const s = Math.sin(block.tilt ?? 0);
      const dx = state.player.x - block.x;
      const dy = state.player.y - block.y;
      const inside = ((dx * c + dy * s) / block.rx) ** 2 + ((-dx * s + dy * c) / block.ry) ** 2 < 1;
      assert.ok(!inside, `${sprite}: šel přes deku u ${Math.round(state.player.x)},${Math.round(state.player.y)}`);
    }
    assert.ok(Math.hypot(state.player.x - to.x, state.player.y - to.y) < 8, sprite);
  }
});

test('prohlížení nepohne postavou a řekne popis', () => {
  const state = fresh();
  const { x, y } = state.player;
  tap(state, { kind: 'point', x: 520, y: 260, look: true });
  assert.equal(state.player.x, x);
  assert.equal(state.player.y, y);
  assert.ok(drainEvents(state).some((e) => e.type === 'line' && e.text.includes('Klára')));
});

test('rozhovor nabídne témata a rozloučení ho zavře', () => {
  const state = fresh();
  play(state, use('klara'));
  assert.equal(state.logic.dialog, 'klara');
  const ids = options(state).map((o) => o.id);
  assert.ok(ids.includes('kino') && ids.includes('nashle'));
  tap(state, { kind: 'choose', option: 'kniha' });
  assert.ok(!options(state).some((o) => o.id === 'kniha'));
  tap(state, { kind: 'choose', option: 'nashle' });
  assert.equal(state.logic.dialog, null);
});

test('do nezpřístupněné scény se cestovat nedá', () => {
  const state = fresh();
  tap(state, { kind: 'travel', scene: 'kemp' });
  assert.equal(state.logic.scene, 'koupaliste');
});

test('špatný předmět na místo jen okomentuje a předmět zůstane', () => {
  const state = fresh();
  state.logic = { ...state.logic, inventory: ['snura'] };
  play(state, use('bazen', 'snura'));
  assert.deepEqual(state.logic.inventory, ['snura']);
  assert.equal(state.selected, null);
});

test('ťuknutí během repliky ji jen přeskočí', () => {
  const state = fresh();
  tap(state, { kind: 'point', x: 520, y: 260, look: true });
  step(state, { taps: [{ kind: 'point', x: 520, y: 260, look: true }] }, DT);
  const { x, y } = state.player;
  step(state, { taps: [{ kind: 'point', x: 1100, y: 650, look: false }] }, DT);
  step(state, { taps: [] }, DT);
  assert.ok(state.line === null || state.line.ttl <= 0 || (state.player.x === x && state.player.y === y));
});

test('místo pod kurzorem se najde i v překryvu, vyhrává menší', () => {
  const state = fresh();
  assert.equal(hotspotAt(state, 680, 410)?.id, 'deda');
  assert.equal(hotspotAt(state, 450, 480)?.id, 'bazen');
  assert.equal(hotspotAt(state, 5, 700), null);
});
