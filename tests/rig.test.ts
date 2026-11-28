import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createGame } from '../src/game/engine.ts';
import type { ActorState } from '../src/game/types.ts';
import { neutralPose, targetPose } from '../src/render/pose.ts';
import { headFor, isPuppet, naturalHeight, rigPuppet } from '../src/render/rig.ts';
import { SPRITE_SIZES } from '../src/render/spriteSizes.ts';

const COOL = { heat: 10, carrying: false };

test('loutky jsou Vojta, plavčík a kluk, hosté jsou celé obrázky', () => {
  const state = createGame({ seed: 1 });
  assert.ok(isPuppet(state.player.kind));
  assert.ok(isPuppet(state.guard.actor.kind));
  assert.ok(isPuppet(state.kid.actor.kind));
  for (const guest of state.guests) {
    assert.ok(!isPuppet(guest.kind));
    assert.ok(guest.kind in SPRITE_SIZES, guest.kind);
  }
  assert.ok(state.vendor.kind in SPRITE_SIZES);
});

test('každá vybraná hlava má sprite', () => {
  const state = createGame({ seed: 1 });
  const states: ActorState[] = ['idle', 'walk', 'run', 'swim', 'slip', 'caught', 'eat', 'collapse', 'cheer', 'whistle', 'jump'];
  for (const actor of [state.player, state.guard.actor, state.kid.actor]) {
    for (const s of states) {
      actor.state = s;
      for (const heat of [10, 95]) {
        const head = headFor(actor, targetPose(actor, 1, { heat, carrying: false }), { heat, carrying: false });
        assert.ok(`${actor.kind}_${head}` in SPRITE_SIZES, `${actor.kind} ${s} ${head}`);
      }
    }
  }
});

test('stojící loutka má zadanou výšku a chodidla na zemi', () => {
  for (const kind of ['vojta', 'plavcik', 'kluk'] as const) {
    const rigged = rigPuppet(kind, neutralPose(), 'head_neutral', 150);
    assert.ok(Math.abs(rigged.top + 150) < 25, `${kind} top ${rigged.top}`);
    assert.ok(naturalHeight(kind, 'head_neutral') > 0);
    assert.equal(rigged.parts.length, 6);
    assert.ok(rigged.parts.every((p) => [p.x, p.y, p.w, p.h, p.angle].every(Number.isFinite)));
  }
});

test('ležící postava je nízko a nesoucí ruka míří dopředu', () => {
  const state = createGame({ seed: 1 });
  const p = state.player;
  p.state = 'collapse';
  p.stateTime = 2;
  const lying = rigPuppet('vojta', targetPose(p, 1, COOL), 'head_hot', 150);
  assert.ok(lying.top > -80);
  p.state = 'walk';
  const carrying = rigPuppet('vojta', targetPose(p, 1, { heat: 10, carrying: true }), 'head_neutral', 150);
  assert.ok(carrying.hand.x > 20);
});
