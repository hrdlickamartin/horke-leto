export type ActorKind = 'vojta' | 'plavcik' | 'kluk' | 'klara' | 'teta' | 'tata' | 'deda' | 'risa' | 'vlasta';

export type GuestKind = 'klara' | 'teta' | 'tata' | 'deda' | 'risa';

export type ActorState =
  | 'idle'
  | 'walk'
  | 'run'
  | 'swim'
  | 'slip'
  | 'caught'
  | 'eat'
  | 'collapse'
  | 'cheer'
  | 'whistle'
  | 'jump'
  | 'wave'
  | 'happy'
  | 'grumpy';

export type Posture = 'stand' | 'sit' | 'lie' | 'float' | 'counter';

export type Surface = 'grass' | 'tiles' | 'water';

export type ItemKind = 'nanuk' | 'limo' | 'langos';

export type Band = 'svezi' | 'rozehraty' | 'rozpaleny' | 'upal';

export interface Anim {
  walk: number;
  stride: number;
  turn: number;
  squash: number;
  sway: number;
}

export interface Actor {
  id: number;
  kind: ActorKind;
  posture: Posture;
  x: number;
  z: number;
  y: number;
  vx: number;
  vz: number;
  vy: number;
  facing: 1 | -1;
  state: ActorState;
  stateTime: number;
  anim: Anim;
}

export interface Carried {
  kind: ItemKind;
  fresh: number;
}

export type OrderStage = 'prep' | 'ready' | 'taken';

export interface Order {
  id: number;
  guestId: number;
  kind: ItemKind;
  stage: OrderStage;
  prep: number;
  patience: number;
  maxPatience: number;
}

export interface Zone {
  id: number;
  x: number;
  z: number;
  radius: number;
  ttl: number;
  life: number;
}

export type KidPhase = 'wait' | 'run' | 'jump' | 'swim' | 'back';

export interface Kid {
  actor: Actor;
  phase: KidPhase;
  timer: number;
  homeX: number;
  homeZ: number;
  targetX: number;
  jumpFromZ: number;
}

export interface Guard {
  actor: Actor;
  corner: number;
  cooldown: number;
}

export interface Input {
  x: number;
  y: number;
  use: boolean;
  eat: boolean;
  run: boolean;
}

export type FxKind = 'tip' | 'drop' | 'heart' | 'sweat' | 'melt';

export interface Fx {
  kind: FxKind;
  x: number;
  z: number;
  y: number;
  vx: number;
  vy: number;
  ttl: number;
  life: number;
  value: number;
}

export interface Line {
  text: string;
  ttl: number;
  speakerId: number;
}

export type FinishCause = 'win' | 'cas' | 'upal' | 'padak';

export interface ShiftResult {
  won: boolean;
  cause: FinishCause;
  tips: number;
  goal: number;
  stars: number;
  delivered: number;
  missed: number;
  hearts: number;
  bestStreak: number;
  maxHeat: number;
  whistles: number;
  slips: number;
  time: number;
}

export type GameEvent =
  | { type: 'order'; guestId: number; kind: ItemKind }
  | { type: 'ready'; kind: ItemKind }
  | { type: 'take'; kind: ItemKind }
  | { type: 'deliver'; kind: ItemKind; tip: number; perfect: boolean }
  | { type: 'heart'; hearts: number }
  | { type: 'missed'; guestId: number }
  | { type: 'melted'; kind: ItemKind }
  | { type: 'eat'; kind: ItemKind }
  | { type: 'band'; band: Band }
  | { type: 'whistle' }
  | { type: 'slip' }
  | { type: 'dive' }
  | { type: 'splash'; x: number; z: number }
  | { type: 'line'; text: string }
  | { type: 'shake'; power: number }
  | { type: 'finished'; result: ShiftResult };

export interface GameState {
  seed: number;
  rngState: number;
  time: number;
  nextId: number;
  quiet: boolean;
  player: Actor;
  guests: Actor[];
  vendor: Actor;
  guard: Guard;
  kid: Kid;
  tray: Carried[];
  orders: Order[];
  orderTimer: number;
  puddles: Zone[];
  fx: Fx[];
  heat: number;
  band: Band;
  upalTime: number;
  maxHeat: number;
  tips: number;
  streak: number;
  bestStreak: number;
  hearts: number;
  delivered: number;
  missed: number;
  whistles: number;
  slips: number;
  line: Line | null;
  lineCooldown: number;
  finished: ShiftResult | null;
  events: GameEvent[];
}
