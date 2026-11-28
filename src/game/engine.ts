import { squash, updateAnimation } from './animation.ts';
import {
  DEPTH_SPEED, EAT_TIME, GUEST_SPOTS, HEAT_START, HEIGHTS, ITEMS, KID_HOME, KID_WAIT, LANE_BOTTOM, LANE_TOP, LINES, MAX_COMPLAINTS, ORDER_FIRST, PLAYER_START,
  RUN_SPEED, SHIFT_TIME, SLIP_TIME, STAR_GOALS, SWIM_SPEED, TIP_GOAL, TRAY_SWIM_FACTOR, VENDOR_SPOT, WALK_SPEED, WALL_LEFT, WALL_RIGHT, WHISTLE_TIME,
} from './constants.ts';
import { bandOf, coolDown, updateHeat } from './heat.ts';
import { guardCorner, puddleAt, updateGuard, updateKid, updatePuddles } from './npc.ts';
import { dropTray, edible, reconcile, updateOrders, performAction } from './orders.ts';
import { clamp } from './rng.ts';
import type { Actor, ActorKind, ActorState, FinishCause, GameEvent, GameState, Input, Posture, ShiftResult } from './types.ts';
import { emit, say, splashFx, surfaceAt } from './world.ts';

export const NO_INPUT: Input = { x: 0, y: 0, use: false, eat: false, run: false };

export interface GameOptions {
  seed?: number;
  quiet?: boolean;
}

function makeActor(state: { nextId: number }, kind: ActorKind, x: number, z: number, posture: Posture = 'stand', facing: 1 | -1 = 1): Actor {
  return {
    id: state.nextId++,
    kind,
    posture,
    x,
    z,
    y: 0,
    vx: 0,
    vz: 0,
    vy: 0,
    facing,
    state: 'idle',
    stateTime: 0,
    anim: { walk: 0, stride: 0, turn: facing, squash: 0, sway: 0 },
  };
}

export function createGame(options: GameOptions = {}): GameState {
  const seed = options.seed ?? Math.floor(Math.random() * 0xffffffff);
  const ids = { nextId: 1 };
  const player = makeActor(ids, 'vojta', PLAYER_START.x, PLAYER_START.z);
  const start = guardCorner(1);
  const guard = makeActor(ids, 'plavcik', start.x, start.z, 'stand', -1);
  const kid = makeActor(ids, 'kluk', KID_HOME.x, KID_HOME.z);
  const vendor = makeActor(ids, 'vlasta', VENDOR_SPOT.x, VENDOR_SPOT.z, 'counter');
  const guests = GUEST_SPOTS.map((spot) => makeActor(ids, spot.kind, spot.x, spot.z, spot.posture, spot.facing));
  return {
    seed,
    rngState: seed >>> 0,
    time: 0,
    nextId: ids.nextId,
    quiet: options.quiet ?? false,
    player,
    guests,
    vendor,
    guard: { actor: guard, corner: 2, cooldown: 0 },
    kid: { actor: kid, phase: 'wait', timer: KID_WAIT[0], homeX: KID_HOME.x, homeZ: KID_HOME.z, targetX: 0, jumpFromZ: 0 },
    tray: [],
    orders: [],
    orderTimer: ORDER_FIRST,
    puddles: [],
    fx: [],
    heat: HEAT_START,
    band: bandOf(HEAT_START).id,
    upalTime: 0,
    maxHeat: HEAT_START,
    tips: 0,
    streak: 0,
    bestStreak: 0,
    hearts: 0,
    delivered: 0,
    missed: 0,
    whistles: 0,
    slips: 0,
    line: null,
    lineCooldown: 0,
    finished: null,
    events: [],
  };
}

export function drainEvents(state: GameState): GameEvent[] {
  const events = state.events;
  state.events = [];
  return events;
}

export const starsFor = (tips: number) => STAR_GOALS.filter((goal) => tips >= goal).length;

export function clockMinutes(time: number, from: number, to: number) {
  return Math.floor(from + (to - from) * Math.min(1, time / SHIFT_TIME));
}

function setState(actor: Actor, next: ActorState) {
  if (actor.state === next) return;
  actor.state = next;
  actor.stateTime = 0;
}

function finish(state: GameState, cause: FinishCause) {
  const result: ShiftResult = {
    won: cause === 'win',
    cause,
    tips: state.tips,
    goal: TIP_GOAL,
    stars: cause === 'win' ? starsFor(state.tips) : 0,
    delivered: state.delivered,
    missed: state.missed,
    hearts: state.hearts,
    bestStreak: state.bestStreak,
    maxHeat: state.maxHeat,
    whistles: state.whistles,
    slips: state.slips,
    time: state.time,
  };
  state.finished = result;
  state.player.vx = 0;
  state.player.vz = 0;
  setState(state.player, cause === 'win' ? 'cheer' : cause === 'upal' ? 'collapse' : 'idle');
  emit(state, { type: 'finished', result });
}

const LOCK_TIMES: Partial<Record<ActorState, number>> = { slip: SLIP_TIME, caught: WHISTLE_TIME, eat: EAT_TIME };

function slip(state: GameState) {
  const p = state.player;
  setState(p, 'slip');
  p.vx *= 0.6;
  p.vz *= 0.6;
  state.slips++;
  state.streak = 0;
  squash(p, 0.3);
  dropTray(state);
  emit(state, { type: 'slip' });
  emit(state, { type: 'shake', power: 5 });
  say(state, p.id, LINES.slip, true);
}

function eat(state: GameState) {
  const p = state.player;
  const item = edible(state);
  if (!item) return;
  state.tray = state.tray.filter((other) => other !== item);
  coolDown(state, ITEMS[item.kind].cool);
  reconcile(state);
  setState(p, 'eat');
  p.vx = 0;
  p.vz = 0;
  emit(state, { type: 'eat', kind: item.kind });
  say(state, p.id, LINES.eat);
}

function updatePlayer(state: GameState, input: Input, dt: number) {
  const p = state.player;
  const lock = LOCK_TIMES[p.state];
  if (lock !== undefined) {
    if (p.stateTime < lock) {
      if (p.state === 'slip') {
        p.x = clamp(p.x + p.vx * dt, WALL_LEFT, WALL_RIGHT);
        p.z = clamp(p.z + p.vz * dt, LANE_TOP, LANE_BOTTOM);
        p.vx *= 1 - Math.min(1, dt * 3);
        p.vz *= 1 - Math.min(1, dt * 3);
      }
      return;
    }
    setState(p, 'idle');
  }

  if (input.use && performAction(state)) squash(p, 0.12);
  if (input.eat) {
    eat(state);
    if (p.state === 'eat') return;
  }

  const wasSwimming = p.state === 'swim';
  const swimming = surfaceAt(p.x, p.z) === 'water';
  const length = Math.hypot(input.x, input.y);
  const scale = length > 1 ? 1 / length : 1;
  const moving = length > 0.12;
  const running = input.run && moving && !swimming;
  const base = swimming ? SWIM_SPEED * (state.tray.length ? TRAY_SWIM_FACTOR : 1) : running ? RUN_SPEED : WALK_SPEED;
  const speed = base * bandOf(state.heat).speed;
  p.vx = moving ? input.x * scale * speed : 0;
  p.vz = moving ? input.y * scale * speed * DEPTH_SPEED : 0;
  p.x = clamp(p.x + p.vx * dt, WALL_LEFT, WALL_RIGHT);
  p.z = clamp(p.z + p.vz * dt, LANE_TOP, LANE_BOTTOM);
  if (Math.abs(input.x) > 0.12) p.facing = input.x > 0 ? 1 : -1;

  const nowSwimming = surfaceAt(p.x, p.z) === 'water';
  setState(p, nowSwimming ? 'swim' : !moving ? 'idle' : running ? 'run' : 'walk');
  if (nowSwimming && !wasSwimming) {
    emit(state, { type: 'dive' });
    splashFx(state, p.x, p.z, 7);
    squash(p, 0.2);
    say(state, p.id, LINES.dive);
  }
  if (p.state === 'run' && surfaceAt(p.x, p.z) === 'tiles' && puddleAt(state, p.x, p.z)) slip(state);
}

function updateFx(state: GameState, dt: number) {
  for (const fx of state.fx) {
    fx.ttl -= dt;
    fx.x += fx.vx * dt;
    fx.y += fx.vy * dt;
    if (fx.kind === 'drop' || fx.kind === 'sweat') fx.vy -= 620 * dt;
  }
  state.fx = state.fx.filter((fx) => fx.ttl > 0 && fx.y > -10);
}

export function step(state: GameState, input: Input, dt: number) {
  if (state.finished) {
    updateAnimation(state, dt);
    return;
  }
  state.time += dt;
  state.lineCooldown = Math.max(0, state.lineCooldown - dt);
  if (state.line) {
    state.line.ttl -= dt;
    if (state.line.ttl <= 0) state.line = null;
  }

  updatePlayer(state, input, dt);
  updateGuard(state, dt);
  updateKid(state, dt);
  updatePuddles(state, dt);
  updateOrders(state, dt);
  const collapsed = updateHeat(state, dt);
  updateFx(state, dt);
  updateAnimation(state, dt);

  if (collapsed) finish(state, 'upal');
  else if (state.missed >= MAX_COMPLAINTS) finish(state, 'padak');
  else if (state.time >= SHIFT_TIME) finish(state, state.tips >= TIP_GOAL ? 'win' : 'cas');
}

export const heightOf = (actor: Actor) => HEIGHTS[actor.kind];
