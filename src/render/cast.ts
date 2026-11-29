import { BASE_HEIGHT } from '../game/constants';
import { depthAt } from '../game/path';
import { SCENES } from '../game/story';
import type { GameState } from '../game/types';
import { frameName, layout, lift, type Frame, type Motion } from './frames';

export interface CastMember {
  key: string;
  x: number;
  y: number;
  lift: number;
  facing: 1 | -1;
  height: number;
  frame: Frame;
}

const IDLE: Motion = { state: 'idle', stateTime: 0, walk: 0, stride: 0 };

export function castMembers(state: GameState): CastMember[] {
  const scene = SCENES[state.logic.scene];
  const talker = state.line?.speaker;
  const time = state.time;
  const p = state.player;
  const height = BASE_HEIGHT * depthAt(scene.depth, p.y);
  const members: CastMember[] = [
    { key: 'vojta', x: p.x, y: p.y, lift: lift(p, time) * height, facing: p.facing, height, frame: layout(frameName('vojta', p, talker === 'vojta', time), height) },
  ];
  for (const hotspot of scene.hotspots) {
    const art = hotspot.actor;
    if (!art?.puppet) continue;
    const talking = !!hotspot.speaker && talker === hotspot.speaker;
    const facing: 1 | -1 = art.flip ? -1 : p.x >= art.x ? 1 : -1;
    const sprite = frameName(art.puppet, IDLE, talking, time + art.x * 0.01);
    members.push({ key: `${scene.id}:${hotspot.id}`, x: art.x, y: art.y, lift: 0, facing, height: art.height, frame: layout(sprite, art.height) });
  }
  return members;
}
