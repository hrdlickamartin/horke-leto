import { useEffect } from 'react';
import { Animated, Easing, Platform } from 'react-native';

const NATIVE = Platform.OS !== 'web';

export const glowClock = new Animated.Value(0);
export const bobClock = new Animated.Value(0);
export const waveClocks = [new Animated.Value(0), new Animated.Value(0)];
export const cloudClocks = [new Animated.Value(0), new Animated.Value(0)];

const LOOPS: [Animated.Value, number, (t: number) => number][] = [
  [glowClock, 2800, Easing.inOut(Easing.sin)],
  [bobClock, 1800, Easing.linear],
  [waveClocks[0], 5200, Easing.linear],
  [waveClocks[1], 7600, Easing.linear],
  [cloudClocks[0], 52000, Easing.linear],
  [cloudClocks[1], 78000, Easing.linear],
];

let started = false;

export function useClocks() {
  useEffect(() => {
    if (started) return;
    started = true;
    for (const [clock, duration, easing] of LOOPS) {
      const run = () => Animated.loop(Animated.timing(clock, { toValue: 1, duration, easing, useNativeDriver: NATIVE })).start(run);
      run();
    }
  }, []);
}

export const wobble = (clock: Animated.Value, amount: number) =>
  clock.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, amount, 0, -amount, 0] });

export const pulse = (clock: Animated.Value, from: number, to: number) =>
  clock.interpolate({ inputRange: [0, 0.5, 1], outputRange: [from, to, from] });

export const slide = (clock: Animated.Value, from: number, to: number) => clock.interpolate({ inputRange: [0, 1], outputRange: [from, to] });
