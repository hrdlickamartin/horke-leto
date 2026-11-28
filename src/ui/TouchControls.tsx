import { Platform, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import type { Action, Hold } from '../hooks/useControls';
import { Joystick } from './Joystick';
import { COLORS, FONTS, METERS, TOUCH } from './theme';

const RAW_TOUCH = Platform.OS !== 'web' || (typeof window !== 'undefined' && 'ontouchstart' in window);

interface Props {
  onMove: (x: number, y: number) => void;
  onAction: (action: Action) => void;
  onHold: (what: Hold, down: boolean) => void;
  action: 'deliver' | 'take' | null;
  canEat: boolean;
  insetLeft: number;
  insetRight: number;
  insetBottom: number;
}

interface ButtonProps {
  label: string;
  size: number;
  color: string;
  text: string;
  dim?: boolean;
  onDown: () => void;
  onUp?: () => void;
  style: ViewStyle;
}

function TouchButton({ label, size, color, text, dim, onDown, onUp, style }: ButtonProps) {
  const look = [styles.button, { width: size, height: size, borderRadius: size / 2, backgroundColor: color, opacity: dim ? 0.45 : 0.92 }, style];
  const content = <Text style={[styles.label, { color: text, fontSize: size * 0.23 }]}>{label}</Text>;
  if (!RAW_TOUCH) {
    return (
      <Pressable onPressIn={onDown} onPressOut={onUp} style={look}>
        {content}
      </Pressable>
    );
  }
  return (
    <View style={look} onTouchStart={onDown} onTouchEnd={onUp} onTouchCancel={onUp}>
      <View pointerEvents="none">{content}</View>
    </View>
  );
}

const ACTION_LABELS = { deliver: 'PODEJ', take: 'VEZMI' };

export function TouchControls({ onMove, onAction, onHold, action, canEat, insetLeft, insetRight, insetBottom }: Props) {
  const right = 16 + insetRight;
  const bottom = 16 + insetBottom;
  const p = TOUCH.primary;
  const s = TOUCH.secondary;
  const g = TOUCH.gap;
  return (
    <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
      <Joystick size={TOUCH.joystick} onMove={onMove} left={20 + insetLeft} bottom={bottom} />
      <TouchButton label={action ? ACTION_LABELS[action] : 'AKCE'} size={p} color={COLORS.slunce} text={COLORS.kontura} dim={!action} onDown={() => onAction('use')} style={{ right, bottom }} />
      <TouchButton label="BĚH" size={s} color={COLORS.more} text={COLORS.pisek} onDown={() => onHold('run', true)} onUp={() => onHold('run', false)} style={{ right: right + p + g, bottom }} />
      {canEat ? <TouchButton label="SNĚZ" size={s} color={METERS.srdce} text={COLORS.kontura} onDown={() => onAction('eat')} style={{ right: right + 4, bottom: bottom + p + g }} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  button: { position: 'absolute', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: COLORS.kontura },
  label: { fontFamily: FONTS.title },
});
