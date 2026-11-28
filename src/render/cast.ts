import { allActors } from '../game/animation';
import { DEPTH_SCALE_MIN, LANE_BOTTOM, LANE_TOP } from '../game/constants';
import type { Actor, GameState } from '../game/types';
import { blendPose, neutralPose, targetPose, type Pose3, type PoseContext } from './pose';

export const depthScale = (z: number) => DEPTH_SCALE_MIN + (1 - DEPTH_SCALE_MIN) * Math.max(0, (z - LANE_TOP) / (LANE_BOTTOM - LANE_TOP));

export const contextFor = (actor: Actor, state: GameState): PoseContext =>
  actor === state.player ? { heat: state.heat, carrying: state.tray.length > 0 } : { heat: 0, carrying: false };

export class Cast {
  private poses = new Map<number, Pose3>();

  reset() {
    this.poses.clear();
  }

  update(state: GameState, dt: number) {
    const seen = new Set<number>();
    for (const actor of allActors(state)) {
      seen.add(actor.id);
      const time = state.time + actor.id * 0.37;
      const target = targetPose(actor, time, contextFor(actor, state));
      const pose = this.poses.get(actor.id);
      if (pose) blendPose(pose, target, dt);
      else {
        const fresh = neutralPose();
        blendPose(fresh, target, 1);
        this.poses.set(actor.id, fresh);
      }
    }
    for (const id of this.poses.keys()) if (!seen.has(id)) this.poses.delete(id);
  }

  pose(id: number) {
    return this.poses.get(id) ?? neutralPose();
  }
}
