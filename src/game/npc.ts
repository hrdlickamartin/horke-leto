import {
  GUARD_COOLDOWN, GUARD_INSET, GUARD_RADIUS, GUARD_SPEED, HEAT, KID_JUMP_HEIGHT, KID_JUMP_TIME, KID_SPEED, KID_WAIT, LINES, POOL, PUDDLE_RADIUS,
  PUDDLE_TTL, SPLASH_RADIUS, SWIM_SPEED, WHISTLE_TIME,
} from './constants.ts';
import { coolDown } from './heat.ts';
import { between } from './rng.ts';
import type { Actor, GameState } from './types.ts';
import { distance, emit, say, spanAt, splashFx, surfaceAt } from './world.ts';

const TOP_EDGE = POOL.z1 - GUARD_INSET;
const BOTTOM_EDGE = POOL.z2 + GUARD_INSET;
const CORNERS = [
  { x: spanAt(POOL, TOP_EDGE)[0] - GUARD_INSET, z: TOP_EDGE },
  { x: spanAt(POOL, TOP_EDGE)[1] + GUARD_INSET, z: TOP_EDGE },
  { x: spanAt(POOL, BOTTOM_EDGE)[1] + GUARD_INSET, z: BOTTOM_EDGE },
  { x: spanAt(POOL, BOTTOM_EDGE)[0] - GUARD_INSET, z: BOTTOM_EDGE },
];

export const guardCorner = (index: number) => CORNERS[index % CORNERS.length];

function moveTo(actor: Actor, x: number, z: number, speed: number, dt: number) {
  const dx = x - actor.x;
  const dz = z - actor.z;
  const dist = Math.hypot(dx, dz);
  const stepSize = speed * dt;
  if (dist <= stepSize) {
    actor.x = x;
    actor.z = z;
    actor.vx = 0;
    actor.vz = 0;
    return true;
  }
  actor.vx = (dx / dist) * speed;
  actor.vz = (dz / dist) * speed;
  actor.x += actor.vx * dt;
  actor.z += actor.vz * dt;
  if (Math.abs(dx) > 2) actor.facing = dx > 0 ? 1 : -1;
  return false;
}

function setState(actor: Actor, next: Actor['state']) {
  if (actor.state === next) return;
  actor.state = next;
  actor.stateTime = 0;
}

export function runningOnTiles(state: GameState) {
  const p = state.player;
  return p.state === 'run' && surfaceAt(p.x, p.z) === 'tiles';
}

export function updateGuard(state: GameState, dt: number) {
  const guard = state.guard;
  const actor = guard.actor;
  const p = state.player;
  guard.cooldown = Math.max(0, guard.cooldown - dt);
  if (actor.state === 'whistle') {
    actor.vx = 0;
    actor.vz = 0;
    if (actor.stateTime >= WHISTLE_TIME) setState(actor, 'walk');
    return;
  }
  if (guard.cooldown <= 0 && runningOnTiles(state) && distance(actor, p) < GUARD_RADIUS) {
    setState(actor, 'whistle');
    actor.facing = p.x >= actor.x ? 1 : -1;
    guard.cooldown = GUARD_COOLDOWN;
    p.state = 'caught';
    p.stateTime = 0;
    p.vx = 0;
    p.vz = 0;
    state.streak = 0;
    state.whistles++;
    emit(state, { type: 'whistle' });
    emit(state, { type: 'shake', power: 4 });
    say(state, actor.id, LINES.whistle, true);
    return;
  }
  if (state.quiet) return;
  setState(actor, 'walk');
  const target = guardCorner(guard.corner);
  if (moveTo(actor, target.x, target.z, GUARD_SPEED, dt)) guard.corner = (guard.corner + 1) % CORNERS.length;
}

function splash(state: GameState, x: number, z: number) {
  emit(state, { type: 'splash', x, z });
  emit(state, { type: 'shake', power: 3 });
  splashFx(state, x, z, 14);
  for (const offset of [-52, 40]) {
    state.puddles.push({ id: state.nextId++, x: x + offset, z: POOL.z1 - 16, radius: PUDDLE_RADIUS, ttl: PUDDLE_TTL, life: PUDDLE_TTL });
  }
  if (distance(state.player, { x, z }) < SPLASH_RADIUS) {
    coolDown(state, HEAT.splash);
    say(state, state.player.id, LINES.splash);
  }
}

export function updateKid(state: GameState, dt: number) {
  const kid = state.kid;
  const actor = kid.actor;
  if (state.quiet) return;
  kid.timer -= dt;
  switch (kid.phase) {
    case 'wait':
      setState(actor, 'idle');
      if (kid.timer <= 0) {
        kid.phase = 'run';
        kid.targetX = between(state, POOL.x1 + 70, POOL.x2 - 70);
      }
      break;
    case 'run':
      setState(actor, 'run');
      if (moveTo(actor, kid.targetX, POOL.z1 - 12, KID_SPEED, dt)) {
        kid.phase = 'jump';
        kid.timer = KID_JUMP_TIME;
        kid.jumpFromZ = actor.z;
        setState(actor, 'jump');
      }
      break;
    case 'jump': {
      const k = 1 - Math.max(0, kid.timer) / KID_JUMP_TIME;
      actor.z = kid.jumpFromZ + (POOL.z1 + 62 - kid.jumpFromZ) * k;
      actor.y = Math.sin(k * Math.PI) * KID_JUMP_HEIGHT;
      if (kid.timer <= 0) {
        actor.y = 0;
        kid.phase = 'swim';
        kid.timer = 1.4;
        setState(actor, 'swim');
        splash(state, actor.x, actor.z);
      }
      break;
    }
    case 'swim':
      if (kid.timer <= 0 && moveTo(actor, spanAt(POOL, actor.z)[0] + 8, actor.z, SWIM_SPEED, dt)) kid.phase = 'back';
      break;
    case 'back':
      setState(actor, surfaceAt(actor.x, actor.z) === 'water' ? 'swim' : 'walk');
      if (moveTo(actor, kid.homeX, kid.homeZ, KID_SPEED * 0.55, dt)) {
        kid.phase = 'wait';
        kid.timer = between(state, KID_WAIT[0], KID_WAIT[1]);
        actor.facing = 1;
      }
      break;
  }
}

export function updatePuddles(state: GameState, dt: number) {
  for (const puddle of state.puddles) puddle.ttl -= dt;
  state.puddles = state.puddles.filter((puddle) => puddle.ttl > 0);
}

export const puddleAt = (state: GameState, x: number, z: number) =>
  state.puddles.find((puddle) => Math.hypot(x - puddle.x, (z - puddle.z) * 2) < puddle.radius) ?? null;
