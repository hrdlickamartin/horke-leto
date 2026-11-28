import { RUN_SPEED, WALK_SPEED } from './constants.ts';
import type { Actor, GameState } from './types.ts';

const approach = (value: number, target: number, rate: number, dt: number) => value + (target - value) * Math.min(1, dt * rate);
const steady = (value: number, target: number, speed: number, dt: number) =>
  value < target ? Math.min(target, value + speed * dt) : Math.max(target, value - speed * dt);

export const allActors = (state: GameState): Actor[] => [state.player, state.guard.actor, state.kid.actor, state.vendor, ...state.guests];

export function updateAnimation(state: GameState, dt: number) {
  for (const actor of allActors(state)) {
    actor.stateTime += dt;
    const anim = actor.anim;
    const speed = Math.hypot(actor.vx, actor.vz);
    const moving = (actor.state === 'walk' || actor.state === 'run' || actor.state === 'swim') && speed > 8;
    const pace = actor.state === 'run' ? speed / RUN_SPEED + 0.5 : speed / WALK_SPEED;
    anim.stride = approach(anim.stride, moving ? Math.min(1, 0.4 + pace * 0.6) : 0, 10, dt);
    anim.walk += dt * (moving ? (actor.state === 'run' ? 15 : actor.state === 'swim' ? 7 : 6 + pace * 4) : 0);
    anim.turn = steady(anim.turn, actor.facing, 7, dt);
    anim.squash = approach(anim.squash, 0, 10, dt);
    anim.sway += dt * (actor.kind === 'kluk' ? 2.2 : 1.1);
  }
}

export function squash(actor: Actor, amount: number) {
  actor.anim.squash = Math.max(actor.anim.squash, amount);
}
