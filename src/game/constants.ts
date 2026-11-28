import type { ActorKind, Band, GuestKind, ItemKind, Posture } from './types.ts';

export const WORLD_W = 1280;
export const WORLD_H = 720;
export const DT = 1 / 60;
export const MAX_STEPS_PER_FRAME = 5;

export const LANE_TOP = 214;
export const LANE_BOTTOM = 692;
export const WALL_LEFT = 40;
export const WALL_RIGHT = 1240;
export const DEPTH_SCALE_MIN = 0.8;

export interface Trapezoid {
  z1: number;
  z2: number;
  x1: number;
  x2: number;
  dx1: number;
  dx2: number;
}

export const POOL: Trapezoid = { z1: 354, z2: 512, x1: 393, x2: 948, dx1: -11, dx2: 58 };
export const TILES: Trapezoid = { z1: 322, z2: 546, x1: 346, x2: 996, dx1: -32, dx2: 96 };

export const KIOSK = { x: 180, z: 232, radius: 82 };
export const VENDOR_SPOT = { x: 180, z: 160 };
export const COUNTER_Y = 158;
export const PLAYER_START = { x: 200, z: 262 };

export const SHADES = [
  { x: KIOSK.x, z: KIOSK.z, radius: 92 },
  { x: 1160, z: 300, radius: 80 },
  { x: 200, z: 610, radius: 80 },
];

export const SHIFT_TIME = 150;
export const CLOCK_START = 13 * 60;
export const CLOCK_END = 18 * 60;
export const TIP_GOAL = 90;
export const STAR_GOALS = [TIP_GOAL, 130, 170];
export const MAX_COMPLAINTS = 3;
export const MAX_HEARTS = 3;

export const WALK_SPEED = 150;
export const RUN_SPEED = 255;
export const SWIM_SPEED = 105;
export const TRAY_SWIM_FACTOR = 0.72;
export const DEPTH_SPEED = 0.72;
export const CARRY_MAX = 2;
export const DELIVER_RADIUS = 78;

export const HEAT_START = 18;
export const HEAT_MAX = 100;
export const UPAL_LIMIT = 4;
export const HEAT = {
  sun: 4,
  tiles: 1,
  run: 2.5,
  carry: 0.6,
  shade: 3,
  water: 11,
  splash: 14,
};

export interface BandSpec {
  id: Band;
  from: number;
  label: string;
  speed: number;
  melt: number;
}

export const BANDS: BandSpec[] = [
  { id: 'svezi', from: 0, label: 'Svěží', speed: 1, melt: 1 },
  { id: 'rozehraty', from: 35, label: 'Rozehřátý', speed: 1.1, melt: 1.25 },
  { id: 'rozpaleny', from: 65, label: 'Rozpálený', speed: 1.22, melt: 1.7 },
  { id: 'upal', from: 90, label: 'Úpal!', speed: 0.72, melt: 2.2 },
];

export interface ItemSpec {
  label: string;
  tip: number;
  prep: number;
  shelf: number;
  cool: number;
  weight: number;
}

export const ITEMS: Record<ItemKind, ItemSpec> = {
  nanuk: { label: 'Nanuk', tip: 8, prep: 1.5, shelf: 17, cool: 40, weight: 0.4 },
  limo: { label: 'Limonáda', tip: 6, prep: 2.5, shelf: 32, cool: 25, weight: 0.35 },
  langos: { label: 'Langoš', tip: 11, prep: 6, shelf: 0, cool: 0, weight: 0.25 },
};

export const ITEM_KINDS: ItemKind[] = ['nanuk', 'limo', 'langos'];

export const ORDER_PATIENCE = 32;
export const ORDER_FIRST = 1.2;
export const ORDER_INTERVAL_START = 7.5;
export const ORDER_INTERVAL_END = 4.6;
export const MAX_ACTIVE_ORDERS = 4;
export const STREAK_BONUS_MAX = 3;
export const PERFECT_FRESH = 0.6;
export const PERFECT_PATIENCE = 0.4;

export interface GuestSpot {
  kind: GuestKind;
  name: string;
  x: number;
  z: number;
  posture: Posture;
  facing: 1 | -1;
  tipFactor: number;
  patienceFactor: number;
}

export const GUEST_SPOTS: GuestSpot[] = [
  { kind: 'klara', name: 'Klára', x: 520, z: 288, posture: 'sit', facing: -1, tipFactor: 1, patienceFactor: 1 },
  { kind: 'teta', name: 'Teta Květa', x: 800, z: 286, posture: 'lie', facing: -1, tipFactor: 1.2, patienceFactor: 0.9 },
  { kind: 'tata', name: 'Pan Opálený', x: 1170, z: 470, posture: 'sit', facing: -1, tipFactor: 1, patienceFactor: 1 },
  { kind: 'deda', name: 'Děda Kruh', x: 680, z: 450, posture: 'float', facing: 1, tipFactor: 1.1, patienceFactor: 1.25 },
  { kind: 'risa', name: 'Ríša', x: 660, z: 640, posture: 'lie', facing: 1, tipFactor: 0.5, patienceFactor: 0.8 },
];

export const HEIGHTS: Record<ActorKind, number> = {
  vojta: 150,
  plavcik: 172,
  kluk: 104,
  klara: 146,
  teta: 156,
  tata: 166,
  deda: 156,
  risa: 158,
  vlasta: 160,
};

export const GUARD_SPEED = 62;
export const GUARD_RADIUS = 190;
export const GUARD_COOLDOWN = 3.5;
export const WHISTLE_TIME = 1.3;
export const GUARD_INSET = 24;

export const KID_HOME = { x: 300, z: 276 };
export const KID_SPEED = 215;
export const KID_WAIT: [number, number] = [5, 9];
export const KID_JUMP_TIME = 0.62;
export const KID_JUMP_HEIGHT = 90;
export const SPLASH_RADIUS = 135;
export const PUDDLE_RADIUS = 44;
export const PUDDLE_TTL = 9;

export const SLIP_TIME = 1.15;
export const EAT_TIME = 0.75;
export const MOOD_TIME = 1.8;
export const LINE_TIME = 2.6;
export const LINE_COOLDOWN = 4;

export const LINES = {
  whistle: ['Neběhat kolem bazénu!', 'Pomalu, mladej! Tady se chodí!', 'Ještě jednou a jdeš plít záhon!', 'Dlaždice nejsou dráha!'],
  slip: ['Au. Mokrá dlažba, jedna nula.', 'To jsem chtěl. Úplně.', 'Tác letěl dál než já.'],
  melted: ['Nanuk to vzdal dřív než já.', 'Teď je z toho polévka.', 'Tohle už nikomu nedám.'],
  eat: ['Kontrola kvality. Prošlo.', 'Jeden pro podnik.', 'Tohle jsem potřeboval víc než oni.'],
  rozehraty: ['Začíná to hřát.', 'Dlaždice pálí. Aspoň kmitám.'],
  rozpaleny: ['Jsem rychlej, protože hořím.', 'Kdo má stín, má všechno.'],
  upal: ['Točí se mi koupaliště.', 'Do vody. Hned. Prosím.'],
  dive: ['Ááách.', 'Nejlepší část směny.'],
  splash: ['Bomba! Díky, mladej.', 'Sprcha zdarma.'],
  vendor: ['Langoš je hotovej, až je hotovej.', 'Kečup je za příplatek. Úsměv taky.', 'Nes to, než to roztaje!', 'Česnek dávám od oka. Mám velký oko.'],
  thanks: ['Díky, zlatíčko!', 'No konečně něco studenýho.', 'Drobný si nech.', 'To je servis jak u moře.'],
  missed: ['Tak to už nechci.', 'Půjdu si stěžovat na obecní úřad.', 'Za nás se obsluhovalo rychlejc.'],
  klara: ['Díky. Ty jsi tu novej?', 'Zase ty? To je náhoda.', 'V sobotu je letní kino. Jen tak říkám.'],
  risa: ['Dýško? Rada zní: zrychli.', 'Já bych to donesl rychlejc.', 'Tak aspoň že to teče.'],
};

export const RESULT_LINES = {
  win: ['Dva lístky do letního kina jsou doma.', 'Kasička cinká. Sobota je zachráněná.', 'Paní Vlasta tě pochválila. Skoro.'],
  cas: ['Směna skončila dřív než kasička.', 'Na jeden lístek to je. Na dva ne.', 'Zítra je taky den. A taky vedro.'],
  upal: ['Probral ses pod slunečníkem s mokrým ručníkem na čele.', 'Plavčík tě vytáhl ze záhonu. Hlásil to rozhlasem.', 'Slunce vyhrálo. Vezmi si příště kšiltovku naostro.'],
  padak: ['Tři stížnosti a jdeš sbírat papírky.', 'Paní Vlasta ti sebrala tác. Dočasně.', 'Kniha přání a stížností má novou kapitolu.'],
};
