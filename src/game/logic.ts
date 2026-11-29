import { COMBOS, DIALOGS, ITEMS, SCENE_ORDER, SCENES } from './story.ts';
import type { Action, Command, Condition, DialogOption, Ellipse, FlagId, Hotspot, ItemId, Logic, SceneId } from './types.ts';

export const START_LOGIC: Logic = { scene: 'koupaliste', inventory: [], flags: [], dialog: null };

export function holds(logic: Logic, cond?: Condition) {
  if (!cond) return true;
  if (cond.has && !cond.has.every((item) => logic.inventory.includes(item))) return false;
  if (cond.lacks && cond.lacks.some((item) => logic.inventory.includes(item))) return false;
  if (cond.flags && !cond.flags.every((flag) => logic.flags.includes(flag))) return false;
  if (cond.not && cond.not.some((flag) => logic.flags.includes(flag))) return false;
  return true;
}

export const visibleHotspots = (logic: Logic) => SCENES[logic.scene].hotspots.filter((h) => holds(logic, h.when));

export function obstacles(logic: Logic, sceneId: SceneId = logic.scene): Ellipse[] {
  const scene = SCENES[sceneId];
  const blocks = scene.decor.flatMap((prop) => (prop.block ? [prop.block] : []));
  for (const h of scene.hotspots) {
    if (!holds(logic, h.when)) continue;
    if (h.actor?.block) blocks.push(h.actor.block);
    if (h.prop?.block) blocks.push(h.prop.block);
  }
  return blocks;
}

export const findHotspot = (logic: Logic, id: string) => visibleHotspots(logic).find((h) => h.id === id) ?? null;

export const unlockedScenes = (logic: Logic): SceneId[] => SCENE_ORDER.filter((id) => holds(logic, SCENES[id].unlock));

const onceFlag = (dialog: string, option: string): FlagId => `hovor:${dialog}.${option}`;

export function dialogOptions(logic: Logic): DialogOption[] {
  if (!logic.dialog) return [];
  const dialog = DIALOGS[logic.dialog];
  const open = dialog.options.filter((o) => holds(logic, o.when) && !(o.once && logic.flags.includes(onceFlag(dialog.id, o.id))));
  return [...open, { id: 'nashle', text: 'Tak zatím.', then: [{ say: 'vojta', text: 'Tak zatím.' }, { endDialog: true }] }];
}

const vojta = (text: string): Command[] => [{ say: 'vojta', text }];

function fallback(hotspot: Hotspot, verb: 'use' | 'look', item?: ItemId): Command[] {
  if (verb === 'look') return vojta(`${hotspot.name}. Nic zvláštního.`);
  if (item) return hotspot.speaker ? vojta(`Tohle ${hotspot.name} chtít nebude.`) : vojta(`${ITEMS[item].name.charAt(0).toUpperCase()}${ITEMS[item].name.slice(1)} a ${hotspot.name.toLowerCase()}? To nepůjde.`);
  if (hotspot.speaker && DIALOG_SPEAKERS.has(hotspot.speaker)) return [{ dialog: hotspot.speaker as keyof typeof DIALOGS }];
  return vojta('Tohle nepůjde.');
}

const DIALOG_SPEAKERS = new Set<string>(Object.keys(DIALOGS));

export function resolve(logic: Logic, action: Action): Command[] {
  switch (action.kind) {
    case 'hotspot': {
      const hotspot = findHotspot(logic, action.id);
      if (!hotspot) return [];
      const rule = hotspot.rules.find((r) => r.verb === action.verb && r.item === action.item && holds(logic, r.when));
      return rule ? rule.then : fallback(hotspot, action.verb, action.item);
    }
    case 'combine': {
      const combo = COMBOS.find((c) => (c.a === action.a && c.b === action.b) || (c.a === action.b && c.b === action.a));
      return combo ? combo.then : vojta('Tyhle dvě věci k sobě nepatří.');
    }
    case 'lookItem':
      return vojta(ITEMS[action.item].look);
    case 'choose': {
      const dialog = logic.dialog;
      const option = dialogOptions(logic).find((o) => o.id === action.option);
      if (!dialog || !option) return [];
      return option.once ? [{ set: onceFlag(dialog, option.id) }, ...option.then] : option.then;
    }
    case 'travel': {
      if (!unlockedScenes(logic).includes(action.scene) || action.scene === logic.scene) return [];
      const scene = SCENES[action.scene];
      return [{ go: scene.id, at: scene.start, facing: 1 }];
    }
  }
}

export function apply(logic: Logic, command: Command): Logic {
  if ('give' in command) return logic.inventory.includes(command.give) ? logic : { ...logic, inventory: [...logic.inventory, command.give] };
  if ('take' in command) return { ...logic, inventory: logic.inventory.filter((item) => item !== command.take) };
  if ('set' in command) return logic.flags.includes(command.set) ? logic : { ...logic, flags: [...logic.flags, command.set] };
  if ('dialog' in command) return { ...logic, dialog: command.dialog };
  if ('endDialog' in command) return { ...logic, dialog: null };
  if ('go' in command) return { ...logic, scene: command.go, dialog: null };
  return logic;
}

export function applyAll(logic: Logic, commands: Command[]): Logic {
  let next = logic;
  for (const command of commands) {
    next = apply(next, command);
    if ('dialog' in command) next = applyAll(next, DIALOGS[command.dialog].greeting);
  }
  return next;
}

export function possibleActions(logic: Logic): Action[] {
  if (logic.dialog) return dialogOptions(logic).filter((o) => o.then.some((c) => !('say' in c))).map((o) => ({ kind: 'choose', option: o.id }));
  const actions: Action[] = [];
  for (const hotspot of visibleHotspots(logic)) {
    actions.push({ kind: 'hotspot', id: hotspot.id, verb: 'use' });
    for (const item of logic.inventory) actions.push({ kind: 'hotspot', id: hotspot.id, verb: 'use', item });
    if (hotspot.rules.some((r) => r.verb === 'look' && r.then.some((c) => !('say' in c)))) actions.push({ kind: 'hotspot', id: hotspot.id, verb: 'look' });
  }
  for (const a of logic.inventory) for (const b of logic.inventory) if (a < b) actions.push({ kind: 'combine', a, b });
  for (const scene of unlockedScenes(logic)) if (scene !== logic.scene) actions.push({ kind: 'travel', scene });
  return actions;
}

export const stateKey = (logic: Logic) => `${logic.scene}|${[...logic.inventory].sort().join(',')}|${[...logic.flags].sort().join(',')}|${logic.dialog ?? ''}`;

export const isEnded = (logic: Logic) => logic.flags.includes('konec');
