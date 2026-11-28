import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import type { Input } from '../game/types';

export type Action = 'use' | 'eat';
export type Hold = 'run';

export interface Controls {
  stick: { x: number; y: number };
  keys: { x: number; y: number };
  pad: { x: number; y: number };
  pressed: Set<Action>;
  held: Set<Hold>;
  touchHeld: Set<Hold>;
  padHeld: Set<Hold>;
  keyboardActive: boolean;
}

const LEFT = ['ArrowLeft', 'KeyA'];
const RIGHT = ['ArrowRight', 'KeyD'];
const UP = ['ArrowUp', 'KeyW'];
const DOWN = ['ArrowDown', 'KeyS'];
const ACTION_KEYS: Record<string, Action> = { KeyJ: 'use', Space: 'use', KeyE: 'use', KeyL: 'eat', KeyQ: 'eat' };
const HOLD_KEYS: Record<string, Hold> = { ShiftLeft: 'run', ShiftRight: 'run', KeyK: 'run' };
const PAD_ACTIONS: Record<number, Action> = { 0: 'use', 2: 'eat' };
const PAD_HOLDS: Record<number, Hold> = { 1: 'run', 5: 'run', 7: 'run' };
const PAD_PAUSE = 9;
const DEAD_ZONE = 0.2;

export function useControls(onPause: () => void, onKey: (code: string) => void) {
  const controls = useRef<Controls>({ stick: { x: 0, y: 0 }, keys: { x: 0, y: 0 }, pad: { x: 0, y: 0 }, pressed: new Set(), held: new Set(), touchHeld: new Set(), padHeld: new Set(), keyboardActive: false });
  const handlers = useRef({ onPause, onKey });
  handlers.current = { onPause, onKey };
  const padDown = useRef<Record<number, boolean>>({});

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const held = new Set<string>();
    const recompute = () => {
      const has = (codes: string[]) => codes.some((c) => held.has(c));
      controls.current.keys = { x: (has(RIGHT) ? 1 : 0) - (has(LEFT) ? 1 : 0), y: (has(DOWN) ? 1 : 0) - (has(UP) ? 1 : 0) };
      controls.current.held = new Set(Object.entries(HOLD_KEYS).filter(([code]) => held.has(code)).map(([, hold]) => hold));
    };
    const down = (e: KeyboardEvent) => {
      if ([...LEFT, ...RIGHT, ...UP, ...DOWN, 'Space'].includes(e.code)) e.preventDefault();
      controls.current.keyboardActive = true;
      if (!e.repeat) {
        const action = ACTION_KEYS[e.code];
        if (action) controls.current.pressed.add(action);
        if (e.code === 'Escape' || e.code === 'KeyP') handlers.current.onPause();
        handlers.current.onKey(e.code);
      }
      held.add(e.code);
      recompute();
    };
    const up = (e: KeyboardEvent) => {
      held.delete(e.code);
      recompute();
    };
    const blur = () => {
      held.clear();
      recompute();
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', blur);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', blur);
    };
  }, []);

  const pollPad = () => {
    if (Platform.OS !== 'web' || typeof navigator === 'undefined' || !navigator.getGamepads) return;
    const pad = Array.from(navigator.getGamepads()).find((p) => !!p);
    if (!pad) return;
    pad.buttons.forEach((button, i) => {
      const isDown = button.pressed || button.value > 0.5;
      if (isDown && !padDown.current[i]) {
        const action = PAD_ACTIONS[i];
        if (action) controls.current.pressed.add(action);
        if (i === PAD_PAUSE) handlers.current.onPause();
        controls.current.keyboardActive = true;
      }
      padDown.current[i] = isDown;
    });
    controls.current.padHeld = new Set(Object.entries(PAD_HOLDS).filter(([i]) => pad.buttons[Number(i)]?.pressed).map(([, hold]) => hold));
    const ax = pad.axes[0] ?? 0;
    const ay = pad.axes[1] ?? 0;
    const dx = (pad.buttons[15]?.pressed ? 1 : 0) - (pad.buttons[14]?.pressed ? 1 : 0);
    const dy = (pad.buttons[13]?.pressed ? 1 : 0) - (pad.buttons[12]?.pressed ? 1 : 0);
    controls.current.pad = { x: dx || (Math.abs(ax) > DEAD_ZONE ? ax : 0), y: dy || (Math.abs(ay) > DEAD_ZONE ? ay : 0) };
  };

  const take = (): Input => {
    pollPad();
    const c = controls.current;
    const pick = (a: number, b: number, d: number) => (a !== 0 ? a : b !== 0 ? b : d);
    const pressed = new Set(c.pressed);
    c.pressed.clear();
    return {
      x: Math.max(-1, Math.min(1, pick(c.keys.x, c.pad.x, c.stick.x))),
      y: Math.max(-1, Math.min(1, pick(c.keys.y, c.pad.y, c.stick.y))),
      use: pressed.has('use'),
      eat: pressed.has('eat'),
      run: c.held.has('run') || c.touchHeld.has('run') || c.padHeld.has('run'),
    };
  };

  const press = (action: Action) => controls.current.pressed.add(action);
  const hold = (what: Hold, down: boolean) => {
    if (down) controls.current.touchHeld.add(what);
    else controls.current.touchHeld.delete(what);
  };
  const release = () => {
    controls.current.touchHeld.clear();
    controls.current.stick = { x: 0, y: 0 };
    controls.current.pressed.clear();
  };

  return { controls, take, press, hold, release };
}
