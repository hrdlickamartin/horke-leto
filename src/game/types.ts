export type SceneId = 'koupaliste' | 'kemp' | 'rybnik' | 'kino';

export type ItemId = 'bryle' | 'mince' | 'nanuk' | 'alobal' | 'snura' | 'magnet' | 'udice' | 'civka' | 'klic';

export type FlagId =
  | 'cil_kino'
  | 'cvak_mluvil'
  | 'bomba_hodnoceni'
  | 'mince_nalezena'
  | 'nanuk_koupen'
  | 'risa_odesel'
  | 'alobal_vzat'
  | 'snura_vzata'
  | 'magnet_dostal'
  | 'straka_vymenila'
  | 'civka_vzata'
  | 'supina_poradila'
  | 'klic_nalezen'
  | 'kabina_odemcena'
  | 'film_predan'
  | 'konec'
  | `hovor:${string}`;

export type DialogId = 'klara' | 'vlasta' | 'bomba' | 'risa' | 'plavcik' | 'deda' | 'lojza' | 'supina' | 'cvak';

export type SpeakerId = 'vojta' | 'klara' | 'vlasta' | 'bomba' | 'risa' | 'plavcik' | 'deda' | 'lojza' | 'supina' | 'cvak' | 'straka';

export type Verb = 'use' | 'look';

export type PoseId = 'pick' | 'reach' | 'dive' | 'cheer' | 'give';

export interface Point {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Condition {
  has?: ItemId[];
  lacks?: ItemId[];
  flags?: FlagId[];
  not?: FlagId[];
}

export type Command =
  | { say: SpeakerId; text: string }
  | { give: ItemId }
  | { take: ItemId }
  | { set: FlagId }
  | { dialog: DialogId }
  | { endDialog: true }
  | { go: SceneId; at: Point; facing: 1 | -1 }
  | { pose: PoseId; time: number }
  | { end: true };

export interface Rule {
  verb: Verb;
  item?: ItemId;
  when?: Condition;
  then: Command[];
}

export interface Hotspot {
  id: string;
  name: string;
  rect: Rect;
  at: Point;
  facing: 1 | -1;
  when?: Condition;
  speaker?: SpeakerId;
  prop?: Prop;
  actor?: ActorArt;
  rules: Rule[];
}

export interface Ellipse {
  x: number;
  y: number;
  rx: number;
  ry: number;
  tilt?: number;
}

export interface Prop {
  sprite: string;
  x: number;
  y: number;
  height: number;
  flip?: boolean;
  seam?: number;
  block?: Ellipse;
}

export interface ActorArt {
  sprite?: string;
  puppet?: 'plavcik' | 'kluk';
  x: number;
  y: number;
  height: number;
  flip?: boolean;
  water?: boolean;
  window?: Rect;
  seam?: number;
  block?: Ellipse;
}

export interface DepthScale {
  y1: number;
  s1: number;
  y2: number;
  s2: number;
}

export interface Scene {
  id: SceneId;
  name: string;
  walk: Point[][];
  depth: DepthScale;
  start: Point;
  unlock?: Condition;
  decor: Prop[];
  hotspots: Hotspot[];
}

export interface DialogOption {
  id: string;
  text: string;
  when?: Condition;
  once?: boolean;
  then: Command[];
}

export interface Dialog {
  id: DialogId;
  greeting: Command[];
  options: DialogOption[];
}

export interface ItemSpec {
  id: ItemId;
  name: string;
  look: string;
}

export interface Combo {
  a: ItemId;
  b: ItemId;
  then: Command[];
}

export interface Logic {
  scene: SceneId;
  inventory: ItemId[];
  flags: FlagId[];
  dialog: DialogId | null;
}

export type Target = { kind: 'hotspot'; id: string } | { kind: 'item'; id: ItemId };

export type Action =
  | { kind: 'hotspot'; id: string; verb: Verb; item?: ItemId }
  | { kind: 'combine'; a: ItemId; b: ItemId }
  | { kind: 'lookItem'; item: ItemId }
  | { kind: 'choose'; option: string }
  | { kind: 'travel'; scene: SceneId };

export type Tap =
  | { kind: 'point'; x: number; y: number; look: boolean }
  | { kind: 'item'; item: ItemId; look: boolean }
  | { kind: 'choose'; option: string }
  | { kind: 'travel'; scene: SceneId }
  | { kind: 'skip' }
  | { kind: 'deselect' };

export interface Input {
  taps: Tap[];
}

export type PlayerState = 'idle' | 'walk' | PoseId;

export interface Player {
  x: number;
  y: number;
  facing: 1 | -1;
  state: PlayerState;
  stateTime: number;
  walk: number;
  stride: number;
  target: Point | null;
}

export interface Line {
  speaker: SpeakerId;
  text: string;
  ttl: number;
}

export type GameEvent =
  | { type: 'line'; speaker: SpeakerId; text: string }
  | { type: 'item'; item: ItemId; gained: boolean }
  | { type: 'scene'; scene: SceneId }
  | { type: 'dialog'; dialog: DialogId | null }
  | { type: 'end' };

export interface GameState {
  logic: Logic;
  time: number;
  player: Player;
  path: Point[];
  pending: Action | null;
  queue: Command[];
  wait: number;
  line: Line | null;
  selected: ItemId | null;
  ended: boolean;
  events: GameEvent[];
}
