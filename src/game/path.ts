import { CELL, WORLD_H, WORLD_W } from './constants.ts';
import type { DepthScale, Ellipse, Point, Scene } from './types.ts';

function inPolygon(p: Point, poly: Point[]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i];
    const b = poly[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

function closestOnSegment(p: Point, a: Point, b: Point): Point {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = dx * dx + dy * dy;
  const t = len === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len));
  return { x: a.x + dx * t, y: a.y + dy * t };
}

const BLOCK_MARGIN = 1.08;

function toLocal(p: Point, e: Ellipse) {
  const c = Math.cos(e.tilt ?? 0);
  const s = Math.sin(e.tilt ?? 0);
  const dx = p.x - e.x;
  const dy = p.y - e.y;
  return { u: (dx * c + dy * s) / e.rx, v: (-dx * s + dy * c) / e.ry };
}

const insideEllipse = (p: Point, e: Ellipse, grow = 1) => {
  const { u, v } = toLocal(p, e);
  return u * u + v * v < grow * grow;
};

const onFloor = (scene: Scene, p: Point) => scene.walk.some((poly) => inPolygon(p, poly));

export const walkable = (scene: Scene, p: Point, blocks: Ellipse[] = []) => onFloor(scene, p) && !blocks.some((e) => insideEllipse(p, e));

function outsideBlocks(p: Point, blocks: Ellipse[]): Point {
  const block = blocks.find((e) => insideEllipse(p, e));
  if (!block) return p;
  const { u, v } = toLocal(p, block);
  const len = Math.hypot(u, v);
  const lu = (len > 1e-6 ? u / len : 0) * block.rx * BLOCK_MARGIN;
  const lv = (len > 1e-6 ? v / len : 1) * block.ry * BLOCK_MARGIN;
  const c = Math.cos(block.tilt ?? 0);
  const s = Math.sin(block.tilt ?? 0);
  return { x: block.x + lu * c - lv * s, y: block.y + lu * s + lv * c };
}

export function nearestWalkable(scene: Scene, p: Point, blocks: Ellipse[] = []): Point {
  if (walkable(scene, p, blocks)) return p;
  const pushed = outsideBlocks(p, blocks);
  if (walkable(scene, pushed, blocks)) return pushed;
  const floor = nearestFloor(scene, p);
  if (walkable(scene, floor, blocks)) return floor;
  const g = grid(scene, blocks);
  const cell = nearestCell(g, p);
  return cell < 0 ? floor : center(cell);
}

function nearestFloor(scene: Scene, p: Point): Point {
  if (onFloor(scene, p)) return p;
  let best = p;
  let bestDist = Infinity;
  for (const poly of scene.walk) {
    for (let i = 0; i < poly.length; i++) {
      const q = closestOnSegment(p, poly[i], poly[(i + 1) % poly.length]);
      const d = Math.hypot(q.x - p.x, q.y - p.y);
      if (d < bestDist) {
        bestDist = d;
        best = q;
      }
    }
  }
  const cx = poly0Center(scene, best);
  return { x: best.x + (cx.x - best.x) * 0.02, y: best.y + (cx.y - best.y) * 0.02 };
}

function poly0Center(scene: Scene, p: Point): Point {
  const poly = scene.walk.reduce((acc, cur) => (distanceToPoly(p, cur) < distanceToPoly(p, acc) ? cur : acc), scene.walk[0]);
  return { x: poly.reduce((s, q) => s + q.x, 0) / poly.length, y: poly.reduce((s, q) => s + q.y, 0) / poly.length };
}

function distanceToPoly(p: Point, poly: Point[]) {
  let best = Infinity;
  for (let i = 0; i < poly.length; i++) {
    const q = closestOnSegment(p, poly[i], poly[(i + 1) % poly.length]);
    best = Math.min(best, Math.hypot(q.x - p.x, q.y - p.y));
  }
  return best;
}

export function clearLine(scene: Scene, a: Point, b: Point, blocks: Ellipse[] = []) {
  const steps = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 2);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (!walkable(scene, { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }, blocks)) return false;
  }
  return true;
}

const COLS = Math.ceil(WORLD_W / CELL);
const ROWS = Math.ceil(WORLD_H / CELL);
const grids = new Map<string, Uint8Array>();

function grid(scene: Scene, blocks: Ellipse[]) {
  const key = [scene.id, ...blocks.map((e) => `${e.x},${e.y},${e.rx},${e.ry},${e.tilt ?? 0}`)].join('|');
  let g = grids.get(key);
  if (!g) {
    g = new Uint8Array(COLS * ROWS);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = c * CELL;
        const y = r * CELL;
        const corners = [{ x: x + 1, y: y + 1 }, { x: x + CELL - 1, y: y + 1 }, { x: x + 1, y: y + CELL - 1 }, { x: x + CELL - 1, y: y + CELL - 1 }];
        g[r * COLS + c] = corners.every((p) => onFloor(scene, p) && !blocks.some((e) => insideEllipse(p, e, BLOCK_MARGIN))) ? 1 : 0;
      }
    }
    grids.set(key, g);
  }
  return g;
}

function nearestCell(g: Uint8Array, p: Point) {
  const c0 = Math.max(0, Math.min(COLS - 1, Math.floor(p.x / CELL)));
  const r0 = Math.max(0, Math.min(ROWS - 1, Math.floor(p.y / CELL)));
  let best = -1;
  let bestDist = Infinity;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (!g[r * COLS + c]) continue;
      const d = (c - c0) ** 2 + (r - r0) ** 2;
      if (d < bestDist) {
        bestDist = d;
        best = r * COLS + c;
      }
    }
  }
  return best;
}

function astar(g: Uint8Array, from: number, to: number): number[] {
  const open = new Set([from]);
  const came = new Map<number, number>();
  const cost = new Map<number, number>([[from, 0]]);
  const score = new Map<number, number>();
  const h = (i: number) => Math.hypot((i % COLS) - (to % COLS), Math.floor(i / COLS) - Math.floor(to / COLS));
  score.set(from, h(from));
  while (open.size) {
    let current = -1;
    let bestScore = Infinity;
    for (const i of open) {
      const s = score.get(i) ?? Infinity;
      if (s < bestScore) {
        bestScore = s;
        current = i;
      }
    }
    if (current === to) {
      const path = [current];
      while (came.has(current)) {
        current = came.get(current)!;
        path.unshift(current);
      }
      return path;
    }
    open.delete(current);
    const cx = current % COLS;
    const cy = Math.floor(current / COLS);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) continue;
        const n = ny * COLS + nx;
        if (!g[n]) continue;
        if (dx && dy && (!g[cy * COLS + nx] || !g[ny * COLS + cx])) continue;
        const tentative = (cost.get(current) ?? Infinity) + (dx && dy ? Math.SQRT2 : 1);
        if (tentative < (cost.get(n) ?? Infinity)) {
          came.set(n, current);
          cost.set(n, tentative);
          score.set(n, tentative + h(n));
          open.add(n);
        }
      }
    }
  }
  return [];
}

const center = (i: number): Point => ({ x: (i % COLS) * CELL + CELL / 2, y: Math.floor(i / COLS) * CELL + CELL / 2 });

export function findPath(scene: Scene, from: Point, to: Point, blocks: Ellipse[] = []): Point[] {
  const goal = nearestWalkable(scene, to, blocks);
  if (clearLine(scene, from, goal, blocks)) return [goal];
  const g = grid(scene, blocks);
  const cells = astar(g, nearestCell(g, from), nearestCell(g, goal));
  if (!cells.length) return [goal];
  const points = [...cells.map(center), goal];
  const path: Point[] = [];
  let anchor = from;
  let i = 0;
  while (i < points.length) {
    let j = points.length - 1;
    while (j > i && !clearLine(scene, anchor, points[j], blocks)) j--;
    path.push(points[j]);
    anchor = points[j];
    i = j + 1;
  }
  return path;
}

export const depthAt = (depth: DepthScale, y: number) => depth.s1 + ((depth.s2 - depth.s1) * (y - depth.y1)) / (depth.y2 - depth.y1);
