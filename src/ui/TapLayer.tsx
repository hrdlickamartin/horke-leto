import { useRef } from 'react';
import { View, type GestureResponderEvent, type ViewStyle } from 'react-native';

export interface TapLayerProps {
  style: ViewStyle;
  onTap: (x: number, y: number, look: boolean) => void;
  onHover: (point: { x: number; y: number } | null) => void;
}

const LONG_PRESS = 0.45;

export function TapLayer({ style, onTap }: TapLayerProps) {
  const start = useRef(0);
  const point = (e: GestureResponderEvent) => ({ x: e.nativeEvent.locationX, y: e.nativeEvent.locationY });
  return (
    <View
      style={style}
      onStartShouldSetResponder={() => true}
      onResponderGrant={() => {
        start.current = Date.now();
      }}
      onResponderRelease={(e) => {
        const { x, y } = point(e);
        onTap(x, y, (Date.now() - start.current) / 1000 > LONG_PRESS);
      }}
    />
  );
}
