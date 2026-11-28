import assert from 'node:assert/strict';
import { test } from 'node:test';
import { allActors } from '../src/game/animation.ts';
import { createGame } from '../src/game/engine.ts';
import type { Actor, ActorState } from '../src/game/types.ts';
import { blendPose, neutralPose, targetPose, type Pose3 } from '../src/render/pose.ts';

const COOL = { heat: 10, carrying: false };

function numbers(pose: Pose3): number[] {
  const { lead, rear, ...rest } = pose;
  return [...Object.values(lead), ...Object.values(rear), ...Object.values(rest).filter((v): v is number => typeof v === 'number')];
}

function vojta(state: ActorState): Actor {
  const actor = createGame({ seed: 1 }).player;
  actor.state = state;
  actor.stateTime = 0.4;
  actor.anim.stride = 1;
  actor.anim.walk = 1.3;
  return actor;
}

test('póza je konečná pro každou postavu a každý stav', () => {
  const states: ActorState[] = ['idle', 'walk', 'run', 'swim', 'slip', 'caught', 'eat', 'collapse', 'cheer', 'whistle', 'jump', 'wave', 'happy', 'grumpy'];
  for (const actor of allActors(createGame({ seed: 2 }))) {
    for (const state of states) {
      actor.state = state;
      for (const carrying of [false, true]) {
        const pose = targetPose(actor, 3.7, { heat: 95, carrying });
        assert.ok(numbers(pose).every(Number.isFinite), `${actor.kind} ${state}`);
      }
    }
  }
});

test('póza je čistá funkce stavu', () => {
  const actor = vojta('run');
  assert.deepEqual(targetPose(actor, 2, COOL), targetPose(actor, 2, COOL));
});

test('tác je vidět jen při nesení a ne při pádu', () => {
  assert.equal(targetPose(vojta('walk'), 1, COOL).tray, false);
  assert.equal(targetPose(vojta('walk'), 1, { heat: 10, carrying: true }).tray, true);
  assert.equal(targetPose(vojta('swim'), 1, { heat: 10, carrying: true }).tray, true);
  assert.equal(targetPose(vojta('slip'), 1, { heat: 10, carrying: true }).tray, false);
});

test('plavec je ponořený, s tácem šlape vodu vzpřímeně', () => {
  const crawl = targetPose(vojta('swim'), 1, COOL);
  const tread = targetPose(vojta('swim'), 1, { heat: 10, carrying: true });
  assert.ok(crawl.sink > 40);
  assert.ok(tread.sink > crawl.sink);
  assert.ok(crawl.lean > tread.lean);
  assert.equal(targetPose(vojta('walk'), 1, COOL).sink, 0);
});

test('horko se propíše do zčervenání a úpal do vrávorání', () => {
  assert.equal(targetPose(vojta('idle'), 1, COOL).flush, 0);
  const hot = targetPose(vojta('idle'), 1, { heat: 96, carrying: false });
  assert.ok(hot.flush > 0.8);
  assert.ok(hot.lids > 0.4);
  assert.notEqual(hot.side, 0);
});

test('hosté leží, sedí a plavou podle svého místa', () => {
  const state = createGame({ seed: 3 });
  const pose = (posture: Actor['posture']) => targetPose(state.guests.find((g) => g.posture === posture)!, 1, COOL);
  assert.equal(pose('lie').lie, 1);
  assert.ok(pose('sit').hipsY < -30);
  assert.ok(pose('float').sink > 40);
  assert.equal(targetPose(state.guests[0], 1, COOL).book, true);
  state.guests[0].state = 'wave';
  assert.equal(targetPose(state.guests[0], 1, COOL).book, false);
});

test('blendPose se plynule blíží k cíli', () => {
  const current = neutralPose();
  const target = targetPose(vojta('cheer'), 1, COOL);
  blendPose(current, target, 1 / 60);
  assert.ok(current.lead.sh > 0 && current.lead.sh < target.lead.sh);
  for (let i = 0; i < 120; i++) blendPose(current, target, 1 / 60);
  assert.ok(Math.abs(current.lead.sh - target.lead.sh) < 0.01);
});
