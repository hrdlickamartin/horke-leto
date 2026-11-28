import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { ITEMS, SCENES, SPEAKER_NAMES } from '../game/story';
import type { DialogOption, ItemId, SceneId, SpeakerId } from '../game/types';
import { BACKGROUNDS } from '../render/World';
import { ItemIcon } from './ItemIcon';
import { COLORS, FONTS } from './theme';

export function LineBox({ speaker, text, x, y, screenW }: { speaker: SpeakerId; text: string; x: number; y: number; screenW: number }) {
  const width = Math.min(screenW - 24, Math.max(220, Math.min(520, text.length * 9.5)));
  const left = Math.max(12, Math.min(screenW - width - 12, x - width / 2));
  return (
    <View pointerEvents="none" style={[styles.box, styles.line, { left, top: Math.max(8, y), width }]}>
      {speaker !== 'vojta' ? <Text style={styles.speaker}>{SPEAKER_NAMES[speaker]}:</Text> : null}
      <Text style={[styles.text, speaker === 'vojta' && styles.vojta]}>{text}</Text>
    </View>
  );
}

export function Label({ text, x, y }: { text: string; x: number; y: number }) {
  return (
    <View pointerEvents="none" style={[styles.box, styles.label, { left: x + 14, top: y + 14 }]}>
      <Text style={styles.labelText}>{text}</Text>
    </View>
  );
}

export function Inventory({ items, selected, onItem, height }: { items: ItemId[]; selected: ItemId | null; onItem: (item: ItemId, look: boolean) => void; height: number }) {
  const size = height - 14;
  return (
    <View style={[styles.bar, { height }]}>
      {items.length === 0 ? <Text style={styles.empty}>Kapsy prázdné. Zatím.</Text> : null}
      {items.map((item) => (
        <Pressable
          key={item}
          accessibilityLabel={ITEMS[item].name}
          onPress={() => onItem(item, false)}
          onLongPress={() => onItem(item, true)}
          style={[styles.slot, { width: size, height: size }, selected === item && styles.slotOn]}
        >
          <ItemIcon item={item} size={size - 10} />
        </Pressable>
      ))}
    </View>
  );
}

export function Choices({ options, onChoose, height }: { options: DialogOption[]; onChoose: (id: string) => void; height: number }) {
  return (
    <View style={[styles.box, styles.choices, { minHeight: height }]}>
      {options.map((o, i) => (
        <Pressable key={o.id} onPress={() => onChoose(o.id)} style={({ pressed }) => [styles.choice, pressed && styles.choicePressed]}>
          <Text style={styles.choiceText}>
            {i + 1}. {o.text}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

export function TopButton({ label, onPress, active = false }: { label: string; onPress: () => void; active?: boolean }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.box, styles.button, active && styles.buttonOn, pressed && styles.choicePressed]}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export function MapPanel({ scenes, current, onTravel, onClose }: { scenes: SceneId[]; current: SceneId; onTravel: (scene: SceneId) => void; onClose: () => void }) {
  return (
    <View style={styles.mapWrap}>
      <View style={[styles.box, styles.map]}>
        <Text style={styles.mapTitle}>Kapří Lhota</Text>
        <View style={styles.cards}>
          {scenes.map((id) => (
            <Pressable key={id} onPress={() => (id === current ? onClose() : onTravel(id))} style={({ pressed }) => [styles.card, id === current && styles.cardOn, pressed && styles.choicePressed]}>
              <Image source={BACKGROUNDS[id]} style={styles.thumb} />
              <Text style={styles.cardText}>{SCENES[id].name}</Text>
            </Pressable>
          ))}
        </View>
        <TopButton label="Zavřít" onPress={onClose} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: COLORS.panel, borderRadius: 2 },
  line: { position: 'absolute', paddingHorizontal: 10, paddingVertical: 6 },
  speaker: { fontFamily: FONTS.dialog, fontSize: 14, color: COLORS.slunceSvetle },
  text: { fontFamily: FONTS.dialog, fontSize: 17, lineHeight: 22, color: '#F2F2F2' },
  vojta: { color: '#FFFFFF' },
  label: { position: 'absolute', paddingHorizontal: 6, paddingVertical: 2 },
  labelText: { fontFamily: FONTS.dialog, fontSize: 14, color: '#FFFFFF' },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 10, backgroundColor: 'rgba(40, 40, 40, 0.92)' },
  empty: { fontFamily: FONTS.dialog, fontSize: 14, color: COLORS.opar },
  slot: { alignItems: 'center', justifyContent: 'center', borderRadius: 3, borderWidth: 2, borderColor: 'rgba(255,255,255,0.15)', backgroundColor: 'rgba(255,255,255,0.06)' },
  slotOn: { borderColor: COLORS.slunce, backgroundColor: 'rgba(255, 197, 51, 0.2)' },
  choices: { paddingHorizontal: 12, paddingVertical: 6, justifyContent: 'center' },
  choice: { paddingVertical: 5 },
  choicePressed: { opacity: 0.6 },
  choiceText: { fontFamily: FONTS.dialog, fontSize: 16, color: COLORS.slunceSvetle },
  button: { paddingHorizontal: 12, paddingVertical: 7, alignItems: 'center' },
  buttonOn: { backgroundColor: 'rgba(255, 197, 51, 0.55)' },
  buttonText: { fontFamily: FONTS.dialog, fontSize: 15, color: '#FFFFFF' },
  mapWrap: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.45)' },
  map: { padding: 14, gap: 10, alignItems: 'center', maxWidth: '96%' },
  mapTitle: { fontFamily: FONTS.dialog, fontSize: 20, color: COLORS.slunceSvetle },
  cards: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  card: { width: 150, borderWidth: 2, borderColor: 'rgba(255,255,255,0.15)', padding: 4, alignItems: 'center' },
  cardOn: { borderColor: COLORS.slunce },
  thumb: { width: 140, height: 79 },
  cardText: { fontFamily: FONTS.dialog, fontSize: 13, color: '#FFFFFF', marginTop: 4, textAlign: 'center' },
});
