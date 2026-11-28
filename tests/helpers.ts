import { DT } from '../src/game/constants.ts';
import { busy, createGame, step } from '../src/game/engine.ts';
import { findHotspot } from '../src/game/logic.ts';
import type { Action, GameState, Tap } from '../src/game/types.ts';

export function settle(state: GameState, limit = 60) {
  for (let i = 0; i < limit / DT; i++) {
    if (!busy(state) && !state.path.length && !state.pending) return;
    step(state, { taps: state.line ? [{ kind: 'skip' }] : [] }, DT);
  }
  throw new Error('Hra se neustálila');
}

export function tap(state: GameState, ...taps: Tap[]) {
  step(state, { taps }, DT);
  settle(state);
}

export function play(state: GameState, action: Action) {
  switch (action.kind) {
    case 'hotspot': {
      const hotspot = findHotspot(state.logic, action.id);
      if (!hotspot) throw new Error(`Místo ${action.id} není vidět ve scéně ${state.logic.scene}`);
      const point = { kind: 'point' as const, x: hotspot.rect.x + hotspot.rect.w / 2, y: hotspot.rect.y + hotspot.rect.h / 2, look: action.verb === 'look' };
      if (action.item) tap(state, { kind: 'item', item: action.item, look: false }, point);
      else tap(state, point);
      return;
    }
    case 'combine':
      tap(state, { kind: 'item', item: action.a, look: false }, { kind: 'item', item: action.b, look: false });
      return;
    case 'lookItem':
      tap(state, { kind: 'item', item: action.item, look: true });
      return;
    case 'choose':
      tap(state, { kind: 'choose', option: action.option });
      return;
    case 'travel':
      tap(state, { kind: 'travel', scene: action.scene });
      return;
  }
}

export const talk = (id: string): Action => ({ kind: 'hotspot', id, verb: 'use' });
export const use = (id: string, item?: Action extends never ? never : import('../src/game/types.ts').ItemId): Action => ({ kind: 'hotspot', id, verb: 'use', item });
export const choose = (option: string): Action => ({ kind: 'choose', option });
export const travel = (scene: import('../src/game/types.ts').SceneId): Action => ({ kind: 'travel', scene });

export const WALKTHROUGH: Action[] = [
  talk('klara'),
  choose('kino'),
  choose('nashle'),
  travel('kino'),
  talk('cvak'),
  choose('stalo'),
  choose('nashle'),
  travel('koupaliste'),
  talk('bomba'),
  choose('deset'),
  choose('nashle'),
  use('bazen', 'bryle'),
  use('vlasta', 'mince'),
  choose('nanuk'),
  choose('nashle'),
  talk('risa'),
  choose('plavcik'),
  use('alobal'),
  use('kabinky'),
  travel('kemp'),
  use('lojza', 'nanuk'),
  choose('nanuk'),
  choose('nashle'),
  { kind: 'combine', a: 'magnet', b: 'snura' },
  use('straka', 'alobal'),
  use('civka'),
  travel('rybnik'),
  talk('supina'),
  choose('klic'),
  choose('nashle'),
  use('molo', 'udice'),
  travel('kino'),
  use('kabina', 'klic'),
  use('cvak', 'civka'),
  choose('civka'),
  choose('hraje'),
];

export const fresh = () => createGame(undefined, false);
