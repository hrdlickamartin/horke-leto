import assert from 'node:assert/strict';
import { test } from 'node:test';
import { frameName, layout, lift, WALK_FRAMES, type FigureKind } from '../src/render/frames.ts';
import { FRAME_ANCHORS } from '../src/render/frameAnchors.ts';
import { SPRITE_SIZES } from '../src/render/spriteSizes.ts';
import { ITEMS, SCENES } from '../src/game/story.ts';

const STATES = ['idle', 'walk', 'pick', 'reach', 'give', 'dive', 'cheer'];

test('každý stav postavy má snímek s kotvou', () => {
  for (const kind of ['vojta', 'plavcik', 'kluk'] as FigureKind[]) {
    for (const state of STATES) {
      for (const talking of [false, true]) {
        for (const time of [0, 0.13, 0.4, 1.7, 8.6]) {
          const motion = { state, stateTime: time, walk: time * 9, stride: 1 };
          const name = frameName(kind, motion, talking, time);
          assert.ok(name in SPRITE_SIZES && name in FRAME_ANCHORS, name);
          assert.ok(Number.isFinite(lift(motion, time)));
        }
      }
    }
  }
});

test('chůze projde všechny snímky a stojící postava má zadanou výšku', () => {
  const seen = new Set<string>();
  for (let walk = 0; walk < Math.PI * 2; walk += 0.1) seen.add(frameName('vojta', { state: 'walk', stateTime: 0, walk, stride: 1 }, false, 0));
  assert.deepEqual([...seen].sort(), [...WALK_FRAMES].sort());
  for (const sprite of ['vojta_stand', 'plavcik_stand', 'kluk_stand'] as const) {
    const frame = layout(sprite, 150);
    assert.ok(Math.abs(frame.top + 150) < 1, sprite);
    assert.ok(frame.left < 0 && frame.left + frame.width > 0, sprite);
  }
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
