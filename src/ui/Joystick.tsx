import { useMemo, useRef, useState } from 'react';
import { type GestureResponderEvent, type NativeTouchEvent, PanResponder, Platform, StyleSheet, View } from 'react-native';
import { COLORS } from './theme';

interface Props {
  size: number;
  onMove: (x: number, y: number) => void;
  left: number;
  bottom: number;
}

const DEAD_ZONE = 0.15;
const RAW_TOUCH = Platform.OS !== 'web' || (typeof window !== 'undefined' && 'ontouchstart' in window);

export function Joystick({ size, onMove, left, bottom }: Props) {
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const radius = size / 2;
  const knobSize = size * 0.4;
  const touch = useRef<{ id: string | null; cx: number; cy: number }>({ id: null, cx: 0, cy: 0 });
  const move = useRef(onMove);
  move.current = onMove;

  const handlers = useMemo(() => {
    const update = (dx: number, dy: number) => {
      const max = radius * 0.7;
      const len = Math.hypot(dx, dy);
      const k = len > max ? max / len : 1;
      const x = dx * k;
      const y = dy * k;
      setKnob({ x, y });
      const nx = x / max;
      const ny = y / max;
      move.current(Math.abs(nx) < DEAD_ZONE ? 0 : nx, Math.abs(ny) < DEAD_ZONE ? 0 : ny);
    };
    const release = () => {
      touch.current.id = null;
      setKnob({ x: 0, y: 0 });
      move.current(0, 0);
    };

    if (!RAW_TOUCH) {
      const origin = { x: 0, y: 0 };
      return PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: (e) => {
          origin.x = e.nativeEvent.locationX;
          origin.y = e.nativeEvent.locationY;
          update(origin.x - radius, origin.y - radius);
        },
        onPanResponderMove: (_, g) => update(origin.x - radius + g.dx, origin.y - radius + g.dy),
        onPanResponderRelease: release,
        onPanResponderTerminate: release,
      }).panHandlers;
    }

    const touches = (e: GestureResponderEvent) => Array.from(e.nativeEvent.changedTouches as ArrayLike<NativeTouchEvent>);
    const find = (e: GestureResponderEvent) => touches(e).find((t) => String(t.identifier) === touch.current.id);
    return {
      onTouchStart: (e: GestureResponderEvent) => {
        if (touch.current.id !== null) return;
        const t = touches(e)[0] ?? e.nativeEvent;
        const rect = (e.currentTarget as unknown as { getBoundingClientRect?: () => { left: number; top: number } }).getBoundingClientRect?.();
        const cx = rect ? rect.left + radius : t.pageX - t.locationX + radius;
        const cy = rect ? rect.top + radius : t.pageY - t.locationY + radius;
        touch.current = { id: String(t.identifier), cx, cy };
        update(t.pageX - cx, t.pageY - cy);
      },
      onTouchMove: (e: GestureResponderEvent) => {
        const t = find(e);
        if (t) update(t.pageX - touch.current.cx, t.pageY - touch.current.cy);
      },
      onTouchEnd: (e: GestureResponderEvent) => {
        if (find(e)) release();
      },
      onTouchCancel: (e: GestureResponderEvent) => {
        if (find(e)) release();
      },
    };
  }, [radius]);

  return (
    <View style={[styles.base, { left, bottom, width: size, height: size, borderRadius: radius }]} {...handlers}>
      <View
        pointerEvents="none"
        style={[
          styles.knob,
          { width: knobSize, height: knobSize, borderRadius: knobSize / 2, left: radius - knobSize / 2 + knob.x, top: radius - knobSize / 2 + knob.y },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  base: { position: 'absolute', backgroundColor: 'rgba(14, 34, 51, 0.45)', borderWidth: 2, borderColor: 'rgba(255, 244, 214, 0.5)' },
  knob: { position: 'absolute', backgroundColor: COLORS.rucnik, borderWidth: 3, borderColor: COLORS.kontura },
});
