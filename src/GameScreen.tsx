import { useEffect, useRef, useState } from 'react';
import { Image, Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { BASE_HEIGHT, DT, MAX_STEPS_PER_FRAME, WORLD_H, WORLD_W } from './game/constants';
import { busy, createGame, hotspotAt, options, step } from './game/engine';
import { START_LOGIC, stateKey, unlockedScenes, visibleHotspots } from './game/logic';
import { depthAt } from './game/path';
import { ENDING_TEXT, ITEMS, SCENES } from './game/story';
import type { GameState, ItemId, Logic, SpeakerId, Tap } from './game/types';
import { Live, nextFrame } from './hooks/useFrame';
import { useGameLoop } from './hooks/useGameLoop';
import { useKeys } from './hooks/useKeys';
import { Cast, type CastMember } from './render/cast';
import { BACKGROUNDS, World } from './render/World';
import { clearSave, loadSave, writeSave } from './save';
import { GameButton } from './ui/Button';
import { Choices, Inventory, Label, LineBox, MapPanel, TopButton } from './ui/Hud';
import { Overlay, Panel, Title } from './ui/Panel';
import { TapLayer } from './ui/TapLayer';
import { COLORS, FONTS } from './ui/theme';

type Screen = 'intro' | 'play' | 'menu';

const touchDevice = Platform.OS !== 'web' || (typeof window !== 'undefined' && 'ontouchstart' in window);
const REVEAL_TIME = 2.5;

function speakerHead(state: GameState, speaker: SpeakerId) {
  const scene = SCENES[state.logic.scene];
  if (speaker === 'vojta') return { x: state.player.x, y: state.player.y - BASE_HEIGHT * depthAt(scene.depth, state.player.y) };
  const hotspot = scene.hotspots.find((h) => h.speaker === speaker && h.actor);
  if (!hotspot?.actor) return { x: WORLD_W / 2, y: 120 };
  const art = hotspot.actor;
  return { x: art.x, y: art.window ? art.window.y : art.y - art.height };
}

export function GameScreen() {
  const { width, height } = useWindowDimensions();
  const gameRef = useRef<GameState>(createGame());
  const [cast] = useState(() => new Cast());
  const members = useRef<CastMember[]>([]);
  const taps = useRef<Tap[]>([]);
  const accumulator = useRef(0);
  const savedKey = useRef('');
  const hover = useRef<{ x: number; y: number } | null>(null);
  const reveal = useRef(0);
  const [screen, setScreen] = useState<Screen>('intro');
  const [saved, setSaved] = useState<Logic | null>(null);
  const [lookMode, setLookMode] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const screenRef = useRef(screen);
  screenRef.current = screen;

  useEffect(() => {
    loadSave().then((logic) => setSaved(logic && stateKey(logic) !== stateKey(START_LOGIC) ? logic : null));
  }, []);

  const begin = (logic: Logic | null) => {
    if (!logic) clearSave();
    gameRef.current = logic ? createGame(logic, false) : createGame();
    cast.reset();
    taps.current = [];
    accumulator.current = 0;
    savedKey.current = stateKey(gameRef.current.logic);
    setMapOpen(false);
    setLookMode(false);
    setScreen('play');
  };

  const push = (tap: Tap) => {
    if (screenRef.current === 'play') taps.current.push(tap);
  };

  useKeys((code) => {
    if (screenRef.current === 'intro') {
      if (code === 'Enter' || code === 'Space') begin(saved);
      return;
    }
    if (code === 'Escape') {
      setMapOpen(false);
      setScreen((s) => (s === 'play' ? 'menu' : 'play'));
      return;
    }
    if (screenRef.current !== 'play') return;
    if (code === 'Space' || code === 'Enter') push({ kind: 'skip' });
    if (code === 'KeyM') setMapOpen((open) => !open);
    if (code === 'KeyH') reveal.current = REVEAL_TIME;
    const digit = code.startsWith('Digit') ? Number(code.slice(5)) : 0;
    const opts = options(gameRef.current);
    if (digit > 0 && digit <= opts.length) push({ kind: 'choose', option: opts[digit - 1].id });
  });

  useGameLoop((dt) => {
    const game = gameRef.current;
    if (screenRef.current === 'play') {
      accumulator.current = Math.min(accumulator.current + dt, DT * MAX_STEPS_PER_FRAME);
      let first = true;
      while (accumulator.current >= DT) {
        step(game, { taps: first ? taps.current.splice(0) : [] }, DT);
        first = false;
        accumulator.current -= DT;
      }
      game.events = [];
      reveal.current = Math.max(0, reveal.current - dt);
      const key = stateKey(game.logic);
      if (key !== savedKey.current && !game.logic.dialog) {
        savedKey.current = key;
        writeSave(game.logic);
      }
    }
    members.current = cast.update(game, Math.min(dt, 0.05));
    nextFrame();
  }, screen !== 'menu');

  const compact = height < 520;
  const barHeight = Math.round(Math.max(54, Math.min(80, height * 0.11)));
  const areaHeight = height - barHeight;
  const scale = Math.min(width / WORLD_W, areaHeight / WORLD_H);
  const worldW = WORLD_W * scale;
  const worldH = WORLD_H * scale;
  const offsetX = (width - worldW) / 2;
  const offsetY = Math.max(0, (areaHeight - worldH) / 2);
  const toScreen = (x: number, y: number) => ({ x: offsetX + x * scale, y: offsetY + y * scale });

  const onTap = (x: number, y: number, look: boolean) => {
    if (mapOpen) return;
    push({ kind: 'point', x: x / scale, y: y / scale, look: look || lookMode });
    if (lookMode) setLookMode(false);
  };

  const onItem = (item: ItemId, look: boolean) => {
    push({ kind: 'item', item, look: look || lookMode });
    if (lookMode) setLookMode(false);
  };

  return (
    <View style={styles.root}>
      <Live>
        {() => (
          <View style={{ position: 'absolute', left: offsetX + (worldW - WORLD_W) / 2, top: offsetY + (worldH - WORLD_H) / 2, transform: [{ scale }] }}>
            <World state={gameRef.current} members={members.current} />
          </View>
        )}
      </Live>
      {screen === 'play' ? <TapLayer style={{ left: offsetX, top: offsetY, width: worldW, height: worldH }} onTap={onTap} onHover={(p) => (hover.current = p)} /> : null}
      {screen === 'play' ? (
        <Live>
          {() => {
            const game = gameRef.current;
            const line = game.line;
            const head = line ? speakerHead(game, line.speaker) : null;
            const anchor = head ? toScreen(head.x, head.y) : null;
            const h = hover.current;
            const hovered = h && !line && !game.logic.dialog ? hotspotAt(game, h.x / scale, h.y / scale) : null;
            const selected = game.selected;
            const prefix = selected ? `Použít ${ITEMS[selected].name} na ` : lookMode ? 'Prohlédnout ' : '';
            const labelText = hovered ? `${prefix}${hovered.name}` : selected ? `Použít ${ITEMS[selected].name} na…` : null;
            const opts = options(game);
            const ending = game.ended && !busy(game);
            return (
              <>
                {reveal.current > 0
                  ? visibleHotspots(game.logic).map((spot) => {
                      const p = toScreen(spot.rect.x + spot.rect.w / 2, spot.rect.y + spot.rect.h / 2);
                      return <Label key={spot.id} text={spot.name} x={p.x - 40} y={p.y - 20} />;
                    })
                  : null}
                {labelText && h ? <Label text={labelText} x={offsetX + h.x} y={offsetY + h.y} /> : null}
                {labelText && !h && selected ? <Label text={labelText} x={offsetX + 4} y={offsetY + 40} /> : null}
                {line && anchor ? <LineBox speaker={line.speaker} text={line.text} x={anchor.x} y={Math.max(offsetY + 46, anchor.y - 74)} screenW={width} /> : null}
                <View style={[styles.top, { top: offsetY + 6, right: offsetX + 6 }]}>
                  <TopButton label="Místa" onPress={() => (reveal.current = REVEAL_TIME)} />
                  <TopButton label="Oko" active={lookMode} onPress={() => setLookMode((v) => !v)} />
                  {unlockedScenes(game.logic).length > 1 ? <TopButton label="Mapa" onPress={() => !busy(game) && !game.logic.dialog && setMapOpen(true)} /> : null}
                  <TopButton label="Menu" onPress={() => setScreen('menu')} />
                </View>
                <View style={[styles.bottom, { bottom: Math.max(0, height - offsetY - worldH - barHeight), minHeight: barHeight }]}>
                  {opts.length ? (
                    <Choices options={opts} onChoose={(id) => push({ kind: 'choose', option: id })} height={barHeight} />
                  ) : (
                    <Inventory items={game.logic.inventory} selected={selected} onItem={onItem} height={barHeight} />
                  )}
                </View>
                {mapOpen ? (
                  <MapPanel
                    scenes={unlockedScenes(game.logic)}
                    current={game.logic.scene}
                    onTravel={(scene) => {
                      push({ kind: 'travel', scene });
                      setMapOpen(false);
                    }}
                    onClose={() => setMapOpen(false)}
                  />
                ) : null}
                {ending ? (
                  <View style={styles.ending}>
                    <Image source={BACKGROUNDS.konec} style={[StyleSheet.absoluteFill, { width, height }]} resizeMode="cover" />
                    <View style={styles.endingText}>
                      <Title size={34}>Konec</Title>
                      {ENDING_TEXT.map((t) => (
                        <Text key={t} style={styles.endingLine}>
                          {t}
                        </Text>
                      ))}
                      <GameButton label="Hrát znovu" onPress={() => begin(null)} />
                    </View>
                  </View>
                ) : null}
              </>
            );
          }}
        </Live>
      ) : null}
      {screen === 'intro' ? (
        <Overlay>
          <Panel style={[styles.panel, compact && styles.panelCompact]}>
            <Title size={compact ? 28 : 40}>Horké léto</Title>
            <Text style={styles.subtitle}>Letní kino v ohrožení</Text>
            <Text style={[styles.text, compact && styles.textCompact]}>
              Sobota v Kapří Lhotě. Vojta chce vzít Kláru do letního kina, jenže promítač pan Cvak přišel o film i o klíč od kabiny. Projdi koupaliště, kemp, rybník a kino, mluv s lidmi a řeš hádanky.
            </Text>
            <Text style={[styles.hint, compact && styles.hintCompact]}>{touchDevice ? 'Ťuk: jít a použít · Podržet: prohlédnout · Předmět ťukem vybereš a pak ťukneš, kam ho použít.' : 'Levé tlačítko: jít a použít · Pravé: prohlédnout · Předmět vyber a klikni, kam ho použít · H místa · M mapa · Esc menu'}</Text>
            <View style={compact ? styles.rowButtons : styles.columnButtons}>
              {saved ? <GameButton label="Pokračovat" size={compact ? 'sm' : 'md'} style={compact && styles.grow} onPress={() => begin(saved)} /> : null}
              <GameButton label="Nová hra" size={compact ? 'sm' : 'md'} style={compact && styles.grow} variant={saved ? 'more' : 'slunce'} onPress={() => begin(null)} />
            </View>
          </Panel>
        </Overlay>
      ) : null}
      {screen === 'menu' ? (
        <Overlay>
          <Panel style={styles.panel}>
            <Title>Menu</Title>
            <Text style={styles.text}>Postup se ukládá automaticky.</Text>
            <GameButton label="Pokračovat" onPress={() => setScreen('play')} />
            <GameButton label="Nová hra" variant="more" size="sm" onPress={() => begin(null)} />
          </Panel>
        </Overlay>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#111', overflow: 'hidden' },
  top: { position: 'absolute', flexDirection: 'row', gap: 6 },
  bottom: { position: 'absolute', left: 0, right: 0 },
  panel: { minWidth: 300, maxWidth: 520, gap: 12, alignItems: 'stretch' },
  panelCompact: { maxWidth: 640, gap: 6, paddingVertical: 10 },
  textCompact: { fontSize: 13, lineHeight: 17 },
  hintCompact: { fontSize: 11, lineHeight: 14 },
  rowButtons: { flexDirection: 'row', gap: 10 },
  columnButtons: { gap: 12 },
  grow: { flex: 1 },
  subtitle: { fontFamily: FONTS.dialog, fontSize: 17, color: COLORS.slunceSvetle, textAlign: 'center' },
  text: { fontFamily: FONTS.body, fontSize: 15, lineHeight: 21, color: COLORS.pisek, textAlign: 'center' },
  hint: { fontFamily: FONTS.dialog, fontSize: 13, lineHeight: 18, color: COLORS.opar, textAlign: 'center' },
  ending: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, justifyContent: 'flex-end', alignItems: 'center' },
  endingText: { backgroundColor: COLORS.panel, padding: 14, gap: 6, marginBottom: 16, maxWidth: 640, alignItems: 'stretch' },
  endingLine: { fontFamily: FONTS.dialog, fontSize: 16, lineHeight: 21, color: '#F2F2F2', textAlign: 'center' },
});
