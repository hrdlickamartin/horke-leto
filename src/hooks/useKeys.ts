import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';

export function useKeys(onKey: (code: string) => void) {
  const handler = useRef(onKey);
  handler.current = onKey;
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const down = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.code === 'Space') e.preventDefault();
      handler.current(e.code);
    };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  }, []);
}
