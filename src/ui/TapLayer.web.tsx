import { createElement, useEffect, useRef } from 'react';
import type { TapLayerProps } from './TapLayer';

const LONG_PRESS = 450;

export function TapLayer({ style, onTap, onHover }: TapLayerProps) {
  const node = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onTap, onHover });
  handlers.current = { onTap, onHover };

  useEffect(() => {
    const el = node.current;
    if (!el) return;
    let downAt = 0;
    let touch = false;
    const local = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const down = (e: PointerEvent) => {
      if (e.button === 2) return;
      downAt = Date.now();
      touch = e.pointerType !== 'mouse';
    };
    const up = (e: PointerEvent) => {
      if (e.button === 2 || !downAt) return;
      const { x, y } = local(e);
      handlers.current.onTap(x, y, touch && Date.now() - downAt > LONG_PRESS);
      downAt = 0;
    };
    const menu = (e: MouseEvent) => {
      e.preventDefault();
      const { x, y } = local(e);
      if (!touch) handlers.current.onTap(x, y, true);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') handlers.current.onHover(local(e));
    };
    const leave = () => handlers.current.onHover(null);
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    el.addEventListener('contextmenu', menu);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('contextmenu', menu);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  return createElement('div', { ref: node, style: { position: 'absolute', touchAction: 'none', userSelect: 'none', cursor: 'pointer', ...(style as object) } });
}
