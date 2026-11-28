import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BANDS, CARRY_MAX, CLOCK_END, CLOCK_START, HEAT_MAX, MAX_COMPLAINTS, MAX_HEARTS, SHIFT_TIME, STAR_GOALS, TIP_GOAL, UPAL_LIMIT } from '../game/constants';
import { clockMinutes } from '../game/engine';
import { bandOf } from '../game/heat';
import type { GameState } from '../game/types';
import { Heart } from './Heart';
import { ItemIcon } from './ItemIcon';
import { COLORS, FONTS, HEAT_COLORS, METERS, textShadow } from './theme';

interface Props {
  state: GameState;
  onPause: () => void;
  insetLeft: number;
  insetRight: number;
  showKeys: boolean;
}

function Thermometer({ heat, color, blink }: { heat: number; color: string; blink: boolean }) {
  return (
    <View style={styles.thermo}>
      <View style={styles.tube}>
        <View style={[styles.mercury, { height: `${(heat / HEAT_MAX) * 100}%`, backgroundColor: color, opacity: blink ? 0.55 : 1 }]} />
        {BANDS.slice(1).map((b) => (
          <View key={b.id} style={[styles.tick, { bottom: `${(b.from / HEAT_MAX) * 100}%` }]} />
        ))}
      </View>
      <View style={[styles.bulb, { backgroundColor: color }]} />
    </View>
  );
}

const clockText = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

export function HUD({ state, onPause, insetLeft, insetRight, showKeys }: Props) {
  const band = bandOf(state.heat);
  const color = HEAT_COLORS[band.id];
  const blink = Math.floor(state.time * 4) % 2 === 0;
  const danger = band.id === 'upal';
  const goalMax = STAR_GOALS[STAR_GOALS.length - 1];
  const shift = Math.min(1, state.time / SHIFT_TIME);
  return (
    <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
      <View style={[styles.left, { left: 10 + insetLeft }]}>
        <Thermometer heat={state.heat} color={color} blink={danger && blink} />
        <View style={styles.leftColumn}>
          <Text style={styles.small}>Horko {Math.round(state.heat)}</Text>
          <Text style={[styles.band, { color }]}>{band.label}</Text>
          <View style={styles.row}>
            {Array.from({ length: CARRY_MAX }, (_, i) => {
              const item = state.tray[i];
              return (
                <View key={i} style={styles.slot}>
                  {item ? <ItemIcon kind={item.kind} size={26} fresh={item.fresh} /> : null}
                  {item ? (
                    <View style={styles.freshBack}>
                      <View style={[styles.freshFill, { width: `${item.fresh * 100}%`, backgroundColor: item.fresh > 0.35 ? METERS.cerstvost : COLORS.meloun }]} />
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>
        </View>
      </View>

      <View style={styles.center} pointerEvents="none">
        <View style={styles.clockPill}>
          <Text style={styles.clock}>{clockText(clockMinutes(state.time, CLOCK_START, CLOCK_END))}</Text>
          <View style={styles.shiftBack}>
            <View style={[styles.shiftFill, { width: `${shift * 100}%` }]} />
          </View>
        </View>
        <View style={styles.cash}>
          <Text style={[styles.cashText, state.tips >= TIP_GOAL && { color: COLORS.trava }]}>
            {state.tips} / {TIP_GOAL} Kč
          </Text>
          <View style={styles.cashBack}>
            <View style={[styles.cashFill, { width: `${Math.min(1, state.tips / goalMax) * 100}%` }]} />
            {STAR_GOALS.map((goal) => (
              <View key={goal} style={[styles.star, { left: `${(goal / goalMax) * 100}%`, backgroundColor: state.tips >= goal ? COLORS.pisek : COLORS.kontura }]} />
            ))}
          </View>
        </View>
      </View>

      <View style={[styles.right, { right: 10 + insetRight }]}>
        <View style={styles.pill}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <Heart key={i} size={18} filled={i < state.hearts} />
          ))}
        </View>
        <View style={styles.pill}>
          {Array.from({ length: MAX_COMPLAINTS }, (_, i) => (
            <View key={i} style={[styles.complaint, i < state.missed && styles.complaintOn]}>
              <Text style={styles.complaintText}>{i < state.missed ? '!' : ''}</Text>
            </View>
          ))}
        </View>
        <Pressable onPress={onPause} style={styles.pause} accessibilityLabel="Pauza">
          <Text style={styles.pauseText}>II</Text>
        </Pressable>
      </View>
      {state.streak >= 2 ? <Text style={[styles.streak, { right: 16 + insetRight }]}>Šňůra {state.streak}×</Text> : null}

      {danger ? (
        <View style={styles.warning} pointerEvents="none">
          <Text style={styles.warningText}>
            {state.upalTime > 0 ? `Úpal! Kolaps za ${Math.max(1, Math.ceil(UPAL_LIMIT - state.upalTime))} s` : 'Úpal na obzoru!'}
          </Text>
          <Text style={styles.warningHint}>Do bazénu, do stínu, nebo sněz nanuk</Text>
        </View>
      ) : null}
      {showKeys ? <Text style={styles.keys}>WASD / šipky pohyb · J nebo mezerník akce · Shift nebo K běh · L sněz · Esc pauza</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  left: { position: 'absolute', top: 8, flexDirection: 'row', gap: 8 },
  leftColumn: { gap: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
  thermo: { alignItems: 'center' },
  tube: { width: 18, height: 58, borderTopLeftRadius: 9, borderTopRightRadius: 9, borderWidth: 2.5, borderBottomWidth: 0, borderColor: COLORS.kontura, backgroundColor: 'rgba(255, 244, 214, 0.9)', justifyContent: 'flex-end', overflow: 'hidden' },
  mercury: { width: '100%' },
  tick: { position: 'absolute', right: 0, width: 7, height: 2, backgroundColor: COLORS.kontura },
  bulb: { width: 28, height: 28, borderRadius: 14, marginTop: -6, borderWidth: 2.5, borderColor: COLORS.kontura },
  small: { fontFamily: FONTS.dialog, fontSize: 11, color: COLORS.pisek, ...textShadow },
  band: { fontFamily: FONTS.dialog, fontSize: 17, lineHeight: 20, ...textShadow },
  slot: { width: 38, height: 40, borderRadius: 2, backgroundColor: COLORS.panel, alignItems: 'center', justifyContent: 'center' },
  freshBack: { width: 28, height: 5, borderRadius: 3, backgroundColor: COLORS.hlubinaTmava, overflow: 'hidden' },
  freshFill: { height: '100%' },
  center: { position: 'absolute', top: 6, left: 0, right: 0, alignItems: 'center', gap: 3 },
  clockPill: { backgroundColor: COLORS.panel, borderRadius: 2, paddingHorizontal: 14, paddingTop: 1, paddingBottom: 4, alignItems: 'center' },
  clock: { fontFamily: FONTS.dialog, fontSize: 20, lineHeight: 24, color: COLORS.pisek },
  shiftBack: { width: 84, height: 5, borderRadius: 3, backgroundColor: COLORS.hlubinaTmava, overflow: 'hidden' },
  shiftFill: { height: '100%', backgroundColor: COLORS.voda },
  cash: { alignItems: 'center' },
  cashText: { fontFamily: FONTS.dialog, fontSize: 16, lineHeight: 19, color: COLORS.slunce, ...textShadow },
  cashBack: { width: 150, height: 9, borderRadius: 5, backgroundColor: COLORS.hlubinaTmava, borderWidth: 2, borderColor: COLORS.kontura },
  cashFill: { height: '100%', borderRadius: 3, backgroundColor: METERS.spropitne },
  star: { position: 'absolute', top: -3, width: 9, height: 9, marginLeft: -6, borderRadius: 2, borderWidth: 1.5, borderColor: COLORS.kontura, transform: [{ rotate: '45deg' }] },
  right: { position: 'absolute', top: 8, flexDirection: 'row', gap: 6, alignItems: 'center' },
  pill: { flexDirection: 'row', gap: 4, alignItems: 'center', backgroundColor: COLORS.panel, borderRadius: 2, paddingHorizontal: 8, height: 32 },
  complaint: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: COLORS.opar, alignItems: 'center', justifyContent: 'center' },
  complaintOn: { backgroundColor: COLORS.meloun, borderColor: COLORS.kontura },
  complaintText: { fontFamily: FONTS.dialog, fontSize: 11, lineHeight: 13, color: COLORS.pisek },
  pause: { width: 44, height: 44, borderRadius: 2, backgroundColor: COLORS.panel, alignItems: 'center', justifyContent: 'center' },
  pauseText: { fontFamily: FONTS.dialog, fontSize: 16, color: COLORS.pisek },
  streak: { position: 'absolute', top: 58, fontFamily: FONTS.dialog, fontSize: 22, color: COLORS.slunceSvetle, ...textShadow },
  warning: { position: 'absolute', top: 78, left: 0, right: 0, alignItems: 'center' },
  warningText: { fontFamily: FONTS.dialog, fontSize: 24, color: COLORS.meloun, ...textShadow },
  warningHint: { fontFamily: FONTS.dialog, fontSize: 13, color: COLORS.pisek, ...textShadow },
  keys: { position: 'absolute', bottom: 6, left: 0, right: 0, textAlign: 'center', fontFamily: FONTS.dialog, fontSize: 12, color: COLORS.pisek, ...textShadow },
});
