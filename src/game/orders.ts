import {
  CARRY_MAX, DELIVER_RADIUS, GUEST_SPOTS, HEIGHTS, ITEM_KINDS, ITEMS, KIOSK, LINES, MAX_ACTIVE_ORDERS, MAX_HEARTS, MOOD_TIME, ORDER_INTERVAL_END,
  ORDER_INTERVAL_START, ORDER_PATIENCE, PERFECT_FRESH, PERFECT_PATIENCE, SHIFT_TIME, STREAK_BONUS_MAX,
} from './constants.ts';
import { bandOf } from './heat.ts';
import { nextRandom } from './rng.ts';
import type { Actor, GameState, ItemKind, Order } from './types.ts';
import { distance, emit, inShade, say, spawnFx, surfaceAt } from './world.ts';

const spotOf = (state: GameState, guest: Actor) => GUEST_SPOTS[state.guests.indexOf(guest)];

function setMood(guest: Actor, mood: Actor['state']) {
  guest.state = mood;
  guest.stateTime = 0;
}

export function addOrder(state: GameState, guestId: number, kind: ItemKind): Order {
  const guest = state.guests.find((g) => g.id === guestId)!;
  const patience = ORDER_PATIENCE * spotOf(state, guest).patienceFactor;
  const order: Order = { id: state.nextId++, guestId, kind, stage: 'prep', prep: ITEMS[kind].prep, patience, maxPatience: patience };
  state.orders.push(order);
  setMood(guest, 'wave');
  emit(state, { type: 'order', guestId, kind });
  return order;
}

function randomKind(state: GameState): ItemKind {
  let roll = nextRandom(state);
  for (const kind of ITEM_KINDS) {
    roll -= ITEMS[kind].weight;
    if (roll <= 0) return kind;
  }
  return 'nanuk';
}

function spawnOrders(state: GameState, dt: number) {
  if (state.quiet) return;
  state.orderTimer -= dt;
  if (state.orderTimer > 0) return;
  const free = state.guests.filter((g) => !state.orders.some((o) => o.guestId === g.id) && g.state === 'idle');
  if (state.orders.length >= MAX_ACTIVE_ORDERS || free.length === 0) {
    state.orderTimer = 0.5;
    return;
  }
  const guest = free[Math.floor(nextRandom(state) * free.length)];
  addOrder(state, guest.id, randomKind(state));
  const progress = Math.min(1, state.time / SHIFT_TIME);
  state.orderTimer = ORDER_INTERVAL_START + (ORDER_INTERVAL_END - ORDER_INTERVAL_START) * progress;
}

export function reconcile(state: GameState) {
  for (const kind of ITEM_KINDS) {
    const taken = state.orders.filter((o) => o.kind === kind && o.stage === 'taken');
    let surplus = taken.length - state.tray.filter((item) => item.kind === kind).length;
    while (surplus > 0) {
      const order = taken.pop()!;
      order.stage = 'prep';
      order.prep = ITEMS[kind].prep;
      surplus--;
    }
  }
}

export function dropTray(state: GameState) {
  state.tray = [];
  reconcile(state);
}

function miss(state: GameState, order: Order) {
  const guest = state.guests.find((g) => g.id === order.guestId)!;
  state.orders = state.orders.filter((o) => o !== order);
  state.missed++;
  state.streak = 0;
  setMood(guest, 'grumpy');
  emit(state, { type: 'missed', guestId: guest.id });
  say(state, guest.id, LINES.missed, true);
}

export function updateOrders(state: GameState, dt: number) {
  spawnOrders(state, dt);
  for (const order of [...state.orders]) {
    if (order.stage === 'prep') {
      order.prep -= dt;
      if (order.prep <= 0) {
        order.stage = 'ready';
        emit(state, { type: 'ready', kind: order.kind });
        if (nextRandom(state) < 0.3) say(state, state.vendor.id, LINES.vendor);
      }
    }
    order.patience -= dt;
    if (order.patience <= 0) miss(state, order);
  }
  reconcile(state);

  const p = state.player;
  const melt = bandOf(state.heat).melt * (surfaceAt(p.x, p.z) === 'water' || inShade(p.x, p.z) ? 0.4 : 1);
  for (const item of [...state.tray]) {
    const shelf = ITEMS[item.kind].shelf;
    if (shelf <= 0) continue;
    item.fresh -= (dt / shelf) * melt;
    if (item.fresh > 0) continue;
    state.tray = state.tray.filter((other) => other !== item);
    emit(state, { type: 'melted', kind: item.kind });
    spawnFx(state, 'melt', p.x, p.z, HEIGHTS.vojta);
    say(state, p.id, LINES.melted, true);
    reconcile(state);
  }

  for (const guest of state.guests) {
    if ((guest.state === 'happy' || guest.state === 'grumpy') && guest.stateTime > MOOD_TIME) setMood(guest, 'idle');
  }
}

const readyOrder = (state: GameState) => state.orders.find((o) => o.stage === 'ready');

export const nearKiosk = (state: GameState) => distance(state.player, KIOSK) < KIOSK.radius;

function deliverable(state: GameState) {
  const p = state.player;
  return state.orders
    .filter((o) => state.tray.some((item) => item.kind === o.kind))
    .map((order) => ({ order, guest: state.guests.find((g) => g.id === order.guestId)! }))
    .filter(({ guest }) => distance(p, guest) < DELIVER_RADIUS)
    .sort((a, b) => distance(p, a.guest) - distance(p, b.guest))[0];
}

export function availableAction(state: GameState): 'deliver' | 'take' | null {
  if (deliverable(state)) return 'deliver';
  if (nearKiosk(state) && state.tray.length < CARRY_MAX && readyOrder(state)) return 'take';
  return null;
}

function take(state: GameState) {
  const order = readyOrder(state)!;
  order.stage = 'taken';
  state.tray.push({ kind: order.kind, fresh: 1 });
  emit(state, { type: 'take', kind: order.kind });
}

function deliver(state: GameState) {
  const { order, guest } = deliverable(state)!;
  const spot = spotOf(state, guest);
  const item = state.tray.find((i) => i.kind === order.kind)!;
  if (order.stage !== 'taken') {
    const other = state.orders.find((o) => o !== order && o.kind === order.kind && o.stage === 'taken');
    if (other) {
      other.stage = order.stage;
      other.prep = order.prep;
    }
  }
  state.tray = state.tray.filter((i) => i !== item);
  state.orders = state.orders.filter((o) => o !== order);

  const patience = order.patience / order.maxPatience;
  const spec = ITEMS[order.kind];
  state.streak++;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const bonus = Math.min(Math.floor(state.streak / 2), STREAK_BONUS_MAX);
  const tip = Math.max(1, Math.round(spec.tip * (0.4 + 0.6 * item.fresh) * (0.55 + 0.45 * patience) * spot.tipFactor)) + bonus;
  const perfect = item.fresh >= PERFECT_FRESH && patience >= PERFECT_PATIENCE;
  state.tips += tip;
  state.delivered++;
  setMood(guest, 'happy');
  emit(state, { type: 'deliver', kind: order.kind, tip, perfect });
  spawnFx(state, 'tip', guest.x, guest.z, 110, tip);
  if (guest.kind === 'klara' && perfect && state.hearts < MAX_HEARTS) {
    state.hearts++;
    emit(state, { type: 'heart', hearts: state.hearts });
    spawnFx(state, 'heart', guest.x + 24, guest.z, 130);
    say(state, guest.id, [LINES.klara[state.hearts - 1]], true);
  } else {
    say(state, guest.id, guest.kind === 'risa' ? LINES.risa : LINES.thanks);
  }
  reconcile(state);
}

export function performAction(state: GameState) {
  const action = availableAction(state);
  if (action === 'deliver') deliver(state);
  if (action === 'take') take(state);
  return action;
}

export function edible(state: GameState) {
  return state.tray.find((item) => ITEMS[item.kind].cool > 0) ?? null;
}
