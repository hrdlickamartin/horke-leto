import { ARRIVE, LINE_BASE, LINE_MIN, LINE_PER_CHAR, WALK_SPEED } from './constants.ts';
import { apply, dialogOptions, findHotspot, obstacles, resolve, START_LOGIC, visibleHotspots } from './logic.ts';
import { depthAt, findPath, nearestWalkable } from './path.ts';
import { DIALOGS, OPENING, SCENES } from './story.ts';
import type { Action, Command, GameEvent, GameState, Hotspot, Input, Logic, Point, Tap } from './types.ts';

export const NO_INPUT: Input = { taps: [] };

export function createGame(logic: Logic = START_LOGIC, opening = true): GameState {
  const scene = SCENES[logic.scene];
  return {
    logic,
    time: 0,
    player: { x: scene.start.x, y: scene.start.y, facing: 1, state: 'idle', stateTime: 0, walk: 0, stride: 0, target: null },
    path: [],
    pending: null,
    queue: opening ? [...OPENING] : [],
    wait: 0,
    line: null,
    selected: null,
    ended: logic.flags.includes('konec'),
    events: [],
  };
}

export function drainEvents(state: GameState): GameEvent[] {
  const events = state.events;
  state.events = [];
  return events;
}

export const busy = (state: GameState) => state.queue.length > 0 || state.line !== null || state.wait > 0;

export const scene = (state: GameState) => SCENES[state.logic.scene];

export const lineTime = (text: string) => Math.max(LINE_MIN, LINE_BASE + text.length * LINE_PER_CHAR);

export function hotspotAt(state: GameState, x: number, y: number): Hotspot | null {
  const hits = visibleHotspots(state.logic).filter((h) => x >= h.rect.x && x <= h.rect.x + h.rect.w && y >= h.rect.y && y <= h.rect.y + h.rect.h);
  if (!hits.length) return null;
  return hits.reduce((best, h) => (h.rect.w * h.rect.h < best.rect.w * best.rect.h ? h : best));
}

function walkTo(state: GameState, target: Point) {
  const path = findPath(scene(state), state.player, target, obstacles(state.logic));
  state.path = path;
  state.player.target = path[path.length - 1] ?? null;
}

function run(state: GameState, commands: Command[]) {
  state.queue.push(...commands);
}

function perform(state: GameState, action: Action) {
  run(state, resolve(state.logic, action));
}

function handleTap(state: GameState, tap: Tap) {
  if (state.ended) return;
  if (state.line && tap.kind !== 'travel') {
    if (tap.kind === 'point' || tap.kind === 'skip') state.line.ttl = 0;
    return;
  }
  if (busy(state)) return;
  const logic = state.logic;
  switch (tap.kind) {
    case 'choose':
      if (logic.dialog) perform(state, { kind: 'choose', option: tap.option });
      return;
    case 'travel':
      if (!logic.dialog) {
        state.pending = null;
        state.path = [];
        perform(state, { kind: 'travel', scene: tap.scene });
      }
      return;
    case 'deselect':
      state.selected = null;
      return;
    case 'skip':
      return;
    case 'item':
      if (logic.dialog) return;
      if (tap.look) {
        perform(state, { kind: 'lookItem', item: tap.item });
        return;
      }
      if (!state.selected) state.selected = tap.item;
      else if (state.selected === tap.item) state.selected = null;
      else {
        perform(state, { kind: 'combine', a: state.selected, b: tap.item });
        state.selected = null;
      }
      return;
    case 'point': {
      if (logic.dialog) return;
      const hotspot = hotspotAt(state, tap.x, tap.y);
      if (!hotspot) {
        if (state.selected) {
          state.selected = null;
          return;
        }
        state.pending = null;
        walkTo(state, { x: tap.x, y: tap.y });
        return;
      }
      if (tap.look) {
        state.player.facing = hotspot.rect.x + hotspot.rect.w / 2 >= state.player.x ? 1 : -1;
        perform(state, { kind: 'hotspot', id: hotspot.id, verb: 'look' });
        return;
      }
      state.pending = { kind: 'hotspot', id: hotspot.id, verb: 'use', item: state.selected ?? undefined };
      state.selected = null;
      walkTo(state, hotspot.at);
      return;
    }
  }
}

function setPlayerState(state: GameState, next: GameState['player']['state']) {
  if (state.player.state === next) return;
  state.player.state = next;
  state.player.stateTime = 0;
}

function execute(state: GameState, command: Command) {
  const before = state.logic;
  state.logic = apply(state.logic, command);
  if ('say' in command) {
    state.line = { speaker: command.say, text: command.text, ttl: lineTime(command.text) };
    state.events.push({ type: 'line', speaker: command.say, text: command.text });
  } else if ('give' in command && !before.inventory.includes(command.give)) {
    state.events.push({ type: 'item', item: command.give, gained: true });
  } else if ('take' in command && before.inventory.includes(command.take)) {
    if (state.selected === command.take) state.selected = null;
    state.events.push({ type: 'item', item: command.take, gained: false });
  } else if ('dialog' in command) {
    state.queue.unshift(...DIALOGS[command.dialog].greeting);
    state.events.push({ type: 'dialog', dialog: command.dialog });
  } else if ('endDialog' in command) {
    state.events.push({ type: 'dialog', dialog: null });
  } else if ('go' in command) {
    const target = nearestWalkable(SCENES[command.go], command.at, obstacles(state.logic, command.go));
    state.player.x = target.x;
    state.player.y = target.y;
    state.player.facing = command.facing;
    state.player.target = null;
    state.path = [];
    setPlayerState(state, 'idle');
    state.events.push({ type: 'scene', scene: command.go });
  } else if ('pose' in command) {
    setPlayerState(state, command.pose);
    state.wait = command.time;
  } else if ('end' in command) {
    state.ended = true;
    state.events.push({ type: 'end' });
  }
}

function updateQueue(state: GameState, dt: number) {
  if (state.line) {
    state.line.ttl -= dt;
    if (state.line.ttl > 0) return;
    state.line = null;
  }
  if (state.wait > 0) {
    state.wait -= dt;
    if (state.wait > 0) return;
    state.wait = 0;
    if (state.player.state !== 'cheer') setPlayerState(state, 'idle');
  }
  while (state.queue.length && !state.line && state.wait <= 0) execute(state, state.queue.shift()!);
}

function updateWalk(state: GameState, dt: number) {
  const p = state.player;
  const next = state.path[0];
  if (!next) {
    if (p.state === 'walk') setPlayerState(state, 'idle');
    p.stride = Math.max(0, p.stride - dt * 6);
    return;
  }
  const dx = next.x - p.x;
  const dy = next.y - p.y;
  const dist = Math.hypot(dx, dy);
  const speed = WALK_SPEED * depthAt(scene(state).depth, p.y);
  setPlayerState(state, 'walk');
  p.stride = Math.min(1, p.stride + dt * 6);
  p.walk += dt * 9;
  if (Math.abs(dx) > 1) p.facing = dx > 0 ? 1 : -1;
  if (dist <= Math.max(ARRIVE, speed * dt)) {
    p.x = next.x;
    p.y = next.y;
    state.path.shift();
    if (!state.path.length) {
      p.target = null;
      setPlayerState(state, 'idle');
      arrive(state);
    }
    return;
  }
  p.x += (dx / dist) * speed * dt;
  p.y += (dy / dist) * speed * dt;
}

function arrive(state: GameState) {
  const action = state.pending;
  state.pending = null;
  if (!action || action.kind !== 'hotspot') return;
  const hotspot = findHotspot(state.logic, action.id);
  if (!hotspot) return;
  state.player.facing = hotspot.facing;
  perform(state, action);
}

export function step(state: GameState, input: Input, dt: number) {
  state.time += dt;
  state.player.stateTime += dt;
  for (const tap of input.taps) handleTap(state, tap);
  updateQueue(state, dt);
  if (!busy(state) && !state.logic.dialog) updateWalk(state, dt);
  else if (state.player.state === 'walk') setPlayerState(state, 'idle');
}

export const options = (state: GameState) => (busy(state) ? [] : dialogOptions(state.logic));
