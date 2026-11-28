import AsyncStorage from '@react-native-async-storage/async-storage';
import { SCENES } from './game/story';
import type { Logic } from './game/types';

const KEY = 'horke-leto:save:1';

export async function loadSave(): Promise<Logic | null> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return null;
    const logic = JSON.parse(raw) as Logic;
    if (!SCENES[logic.scene] || !Array.isArray(logic.inventory) || !Array.isArray(logic.flags)) return null;
    return { ...logic, dialog: null };
  } catch {
    return null;
  }
}

export function writeSave(logic: Logic) {
  AsyncStorage.setItem(KEY, JSON.stringify({ ...logic, dialog: null })).catch(() => undefined);
}

export function clearSave() {
  AsyncStorage.removeItem(KEY).catch(() => undefined);
}
