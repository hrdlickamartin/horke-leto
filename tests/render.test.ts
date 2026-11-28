import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blendPose, neutralPose, targetPose } from '../src/render/pose.ts';
import { headFor, rigPuppet } from '../src/render/rig.ts';
import { SPRITE_SIZES } from '../src/render/spriteSizes.ts';
import { ITEMS, SCENES } from '../src/game/story.ts';

const STATES = ['idle', 'walk', 'pick', 'reach', 'give', 'dive', 'cheer'];

test('póza je konečná pro každý stav a mluvení', () => {
  for (const state of STATES) {
    for (const talking of [false, true]) {
      const pose = targetPose({ state, stateTime: 0.3, walk: 1.2, stride: 1 }, 2, talking);
      const values = [pose.hipsY, pose.lean, pose.headPitch, ...Object.values(pose.lead), ...Object.values(pose.rear)];
      assert.ok(values.every(Number.isFinite), state);
    }
  }
});

test('loutka má zadanou výšku a hlavy existují', () => {
  for (const kind of ['vojta', 'plavcik', 'kluk'] as const) {
    for (const talking of [false, true]) {
      const head = headFor(kind, 'idle', talking, 0.1);
      assert.ok(`${kind}_${head}` in SPRITE_SIZES, `${kind}_${head}`);
      const rigged = rigPuppet(kind, neutralPose(), head, 150);
      assert.ok(Math.abs(rigged.top + 150) < 30, `${kind}: ${rigged.top}`);
    }
  }
});

test('blendPose se blíží cíli', () => {
  const current = neutralPose();
  const target = targetPose({ state: 'cheer', stateTime: 0, walk: 0, stride: 0 }, 1, false);
  for (let i = 0; i < 120; i++) blendPose(current, target, 1 / 60);
  assert.ok(Math.abs(current.lead.sh - target.lead.sh) < 0.01);
});

test('každý předmět, postava a rekvizita má obrázek', () => {
  for (const item of Object.keys(ITEMS)) assert.ok(`item_${item}` in SPRITE_SIZES, item);
  for (const scene of Object.values(SCENES)) {
    for (const prop of scene.decor) assert.ok(prop.sprite in SPRITE_SIZES, prop.sprite);
    for (const h of scene.hotspots) {
      if (h.actor?.sprite) assert.ok(h.actor.sprite in SPRITE_SIZES, h.actor.sprite);
      if (h.prop) assert.ok(h.prop.sprite in SPRITE_SIZES, h.prop.sprite);
    }
  }
});
