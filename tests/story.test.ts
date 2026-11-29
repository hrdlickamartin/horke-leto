import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyAll, isEnded, possibleActions, resolve, START_LOGIC, stateKey, visibleHotspots } from '../src/game/logic.ts';
import { walkable } from '../src/game/path.ts';
import { COMBOS, DIALOGS, ITEMS, SCENES } from '../src/game/story.ts';
import type { Command, ItemId, Logic } from '../src/game/types.ts';
import { WALKTHROUGH } from './helpers.ts';

function explore() {
  const seen = new Map<string, Logic>([[stateKey(START_LOGIC), START_LOGIC]]);
  const edges = new Map<string, string[]>();
  const queue = [START_LOGIC];
  while (queue.length) {
    const logic = queue.shift()!;
    const key = stateKey(logic);
    const next: string[] = [];
    for (const action of possibleActions(logic)) {
      const after = applyAll(logic, resolve(logic, action));
      const k = stateKey(after);
      next.push(k);
      if (!seen.has(k)) {
        seen.set(k, after);
        if (!isEnded(after)) queue.push(after);
      }
    }
    edges.set(key, next);
    assert.ok(seen.size < 200000, 'stavový prostor je příliš velký');
  }
  return { seen, edges };
}

test('konec hry je dosažitelný ze startu', () => {
  const { seen } = explore();
  assert.ok([...seen.values()].some(isEnded));
});

test('ze žádného stavu se nedá zaseknout', () => {
  const { seen, edges } = explore();
  const good = new Set([...seen].filter(([, logic]) => isEnded(logic)).map(([k]) => k));
  let changed = true;
  while (changed) {
    changed = false;
    for (const [key, next] of edges) {
      if (!good.has(key) && next.some((k) => good.has(k))) {
        good.add(key);
        changed = true;
      }
    }
  }
  const stuck = [...seen.keys()].filter((k) => !good.has(k));
  assert.deepEqual(stuck.slice(0, 3), []);
});

test('skriptovaný průchod logikou končí koncem hry', () => {
  let logic = START_LOGIC;
  for (const action of WALKTHROUGH) {
    const commands = resolve(logic, action);
    assert.ok(commands.length > 0, `akce nic nedělá: ${JSON.stringify(action)} ve stavu ${stateKey(logic)}`);
    logic = applyAll(logic, commands);
  }
  assert.ok(isEnded(logic));
});

test('každý předmět jde získat a každý je k něčemu', () => {
  const commands: Command[] = [
    ...Object.values(SCENES).flatMap((s) => s.hotspots.flatMap((h) => h.rules.flatMap((r) => r.then))),
    ...Object.values(DIALOGS).flatMap((d) => d.options.flatMap((o) => o.then)),
    ...COMBOS.flatMap((c) => c.then),
  ];
  const given = new Set(commands.filter((c) => 'give' in c).map((c) => (c as { give: ItemId }).give));
  const taken = new Set(commands.filter((c) => 'take' in c).map((c) => (c as { take: ItemId }).take));
  for (const rule of Object.values(SCENES).flatMap((s) => s.hotspots.flatMap((h) => h.rules))) if (rule.item && rule.then.some((c) => !('say' in c))) taken.add(rule.item);
  for (const combo of COMBOS) taken.add(combo.a).add(combo.b);
  for (const item of Object.keys(ITEMS) as ItemId[]) {
    assert.ok(given.has(item), `${item} nejde získat`);
    assert.ok(taken.has(item), `${item} se nikde neuplatní`);
  }
});

test('místa ve scénách jsou dosažitelná a mají jedinečná id', () => {
  for (const scene of Object.values(SCENES)) {
    const always = scene.hotspots.filter((h) => !h.when);
    const blocks = [...scene.decor.flatMap((p) => p.block ?? []), ...always.flatMap((h) => [h.actor?.block ?? [], h.prop?.block ?? []].flat())];
    assert.ok(walkable(scene, scene.start, blocks), `${scene.id}: start mimo plochu`);
    const ids = scene.hotspots.map((h) => h.id);
    assert.equal(new Set(ids).size, ids.length, scene.id);
    for (const h of scene.hotspots) {
      assert.ok(walkable(scene, h.at, blocks), `${scene.id}/${h.id}: místo pro postavu mimo plochu nebo v překážce`);
      assert.ok(h.rect.w > 20 && h.rect.h > 20, `${scene.id}/${h.id}: malá klikací plocha`);
    }
  }
});

test('na začátku je vidět koupaliště bez alobalu a bez cívky na zemi', () => {
  const ids = visibleHotspots(START_LOGIC).map((h) => h.id);
  assert.ok(ids.includes('klara') && ids.includes('risa'));
  assert.ok(!ids.includes('alobal'));
});
