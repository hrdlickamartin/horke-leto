import { BASE_HEIGHT } from '../game/constants';
import { SCENES } from '../game/story';
import type { GameState } from '../game/types';
import { depthAt } from '../game/path';
import { blendPose, neutralPose, targetPose, type Motion, type Pose3 } from './pose';
import { headFor, rigPuppet, type PuppetKind, type Rigged } from './rig';

export interface CastMember {
  key: string;
  kind: PuppetKind;
  x: number;
  y: number;
  facing: 1 | -1;
  height: number;
  rigged: Rigged;
}

const IDLE: Motion = { state: 'idle', stateTime: 0, walk: 0, stride: 0 };

export class Cast {
  private poses = new Map<string, Pose3>();

  reset() {
    this.poses.clear();
  }

  private blend(key: string, target: Pose3, dt: number) {
    let pose = this.poses.get(key);
    if (!pose) {
      pose = neutralPose();
      blendPose(pose, target, 1);
      this.poses.set(key, pose);
    } else blendPose(pose, target, dt);
    return pose;
  }

  update(state: GameState, dt: number): CastMember[] {
    const scene = SCENES[state.logic.scene];
    const talker = state.line?.speaker;
    const time = state.time;
    const members: CastMember[] = [];
    const p = state.player;
    const playerTalking = talker === 'vojta';
    const playerPose = this.blend('vojta', targetPose(p, time, playerTalking), dt);
    const playerHeight = BASE_HEIGHT * depthAt(scene.depth, p.y);
    members.push({ key: 'vojta', kind: 'vojta', x: p.x, y: p.y, facing: p.facing, height: playerHeight, rigged: rigPuppet('vojta', playerPose, headFor('vojta', p.state, playerTalking, time), playerHeight) });
    for (const hotspot of scene.hotspots) {
      const art = hotspot.actor;
      if (!art?.puppet) continue;
      const talking = !!hotspot.speaker && talker === hotspot.speaker;
      const key = `${scene.id}:${hotspot.id}`;
      const pose = this.blend(key, targetPose(IDLE, time + art.x * 0.01, talking), dt);
      const facing: 1 | -1 = art.flip ? -1 : p.x >= art.x ? 1 : -1;
      members.push({ key, kind: art.puppet, x: art.x, y: art.y, facing, height: art.height, rigged: rigPuppet(art.puppet, pose, headFor(art.puppet, 'idle', talking, time), art.height) });
    }
    return members;
  }
}
