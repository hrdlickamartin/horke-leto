import { useCallback, useRef, useState } from 'react';
import { Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { DT, MAX_STEPS_PER_FRAME, RESULT_LINES, SHIFT_TIME, TIP_GOAL, WORLD_H, WORLD_W } from './game/constants';
import { createGame, drainEvents, step } from './game/engine';
import { bandOf } from './game/heat';
import { availableAction, edible } from './game/orders';
import type { GameEvent, GameState, ShiftResult } from './game/types';
import { useControls } from './hooks/useControls';
import { Live, nextFrame } from './hooks/useFrame';
import { useGameLoop } from './hooks/useGameLoop';
import { Cast } from './render/cast';
import { useClocks } from './render/clocks';
import { World } from './render/World';
import { GameButton } from './ui/Button';
import { HUD } from './ui/HUD';
import { Overlay, Panel, Title } from './ui/Panel';
import { TouchControls } from './ui/TouchControls';
import { COLORS, FONTS } from './ui/theme';

type Screen = 'intro' | 'play' | 'paused' | 'result';

const touchDevice = Platform.OS !== 'web' || (typeof window !== 'undefined' && 'ontouchstart' in window);

const RESULT_TITLES = {
  win: 'Směna padla. Kino bude!',
  cas: 'Padla. Kasička poloprázdná.',
  upal: 'Úpal! Vojta leží v trávě.',
  padak: 'Tři stížnosti. Padák.',
};

export function GameScreen() {
  const { width, height } = useWindowDimensions();
  const gameRef = useRef<GameState>(createGame());
  const [screen, setScreen] = useState<Screen>('intro');
  const [result, setResult] = useState<ShiftResult | null>(null);
  useClocks();
  const [cast] = useState(() => new Cast());
  const accumulator = useRef(0);
  const shake = useRef(0);
  const jitter = useRef({ x: 0, y: 0 });
  const screenRef = useRef(screen);
  screenRef.current = screen;

  const togglePause = useCallback(() => {
    if (screenRef.current === 'play') setScreen('paused');
    else if (screenRef.current === 'paused') setScreen('play');
  }, []);

  const { controls, take, press, hold, release } = useControls(togglePause, (code) => {
    if (code === 'Enter' && (screenRef.current === 'intro' || screenRef.current === 'result')) start();
    if (!__DEV__) return;
    if (code === 'KeyB') gameRef.current.heat = Math.min(100, gameRef.current.heat + 25);
    if (code === 'KeyN') gameRef.current.tips += 30;
    if (code === 'KeyM') gameRef.current.time = Math.max(gameRef.current.time, SHIFT_TIME - 5);
  });

  const start = () => {
    gameRef.current = createGame();
    cast.reset();
    release();
    accumulator.current = 0;
    setResult(null);
    setScreen('play');
  };

  const handleEvents = (events: GameEvent[]) => {
    for (const event of events) {
      if (event.type === 'shake') shake.current = Math.max(shake.current, event.power);
      if (event.type === 'finished') {
        setResult(event.result);
        setScreen('result');
      }
    }
  };

  useGameLoop((dt) => {
    const game = gameRef.current;
    if (screenRef.current === 'intro') {
      take();
    } else {
      accumulator.current = Math.min(accumulator.current + dt, DT * MAX_STEPS_PER_FRAME);
      let first = true;
      while (accumulator.current >= DT) {
        const input = take();
        if (!first) {
          input.use = false;
          input.eat = false;
        }
        step(game, input, DT);
        first = false;
        accumulator.current -= DT;
      }
    }
    shake.current = Math.max(0, shake.current - dt * 30);
    const power = shake.current;
    jitter.current = power > 0 ? { x: (Math.random() - 0.5) * power * 2, y: (Math.random() - 0.5) * power * 2 } : { x: 0, y: 0 };
    handleEvents(drainEvents(game));
    cast.update(game, Math.min(dt, 0.05));
    nextFrame();
  }, screen !== 'paused');

  const scale = Math.min(width / WORLD_W, height / WORLD_H);
  const offsetX = (width - WORLD_W * scale) / 2;
  const offsetY = (height - WORLD_H * scale) / 2;

  return (
    <View style={styles.root}>
      <Live>
        {() => {
          const { x: jitterX, y: jitterY } = jitter.current;
          const game = gameRef.current;
          const tilt = game.band === 'upal' && !game.finished ? Math.sin(game.time * 1.6) * 1.2 : 0;
          return (
            <View
              style={{
                position: 'absolute',
                left: offsetX + (WORLD_W * scale - WORLD_W) / 2 + jitterX,
                top: offsetY + (WORLD_H * scale - WORLD_H) / 2 + jitterY,
                transform: [{ scale }, { rotate: `${tilt}deg` }],
              }}
            >
              <World state={game} cast={cast} />
            </View>
          );
        }}
      </Live>
      <Live>
        {() => {
          const game = gameRef.current;
          const band = bandOf(game.heat).id;
          const glow = band === 'upal' ? 0.45 + Math.sin(game.time * 6) * 0.2 : band === 'rozpaleny' ? 0.18 : 0;
          if (!glow) return null;
          return <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.heatGlow, { opacity: glow }]} />;
        }}
      </Live>
      {screen !== 'intro' ? (
        <Live>
          {() => <HUD state={gameRef.current} onPause={togglePause} insetLeft={0} insetRight={0} showKeys={!touchDevice && !controls.current.keyboardActive} />}
        </Live>
      ) : null}
      {touchDevice && screen === 'play' ? (
        <Live>
          {() => (
            <TouchControls
              onMove={(x, y) => {
                controls.current.stick = { x, y };
              }}
              onAction={press}
              onHold={hold}
              action={availableAction(gameRef.current)}
              canEat={!!edible(gameRef.current)}
              insetLeft={0}
              insetRight={0}
              insetBottom={0}
            />
          )}
        </Live>
      ) : null}
      {screen === 'intro' ? (
        <Overlay>
          <Panel style={styles.panel}>
            <Title size={38}>Horké léto</Title>
            <Text style={styles.subtitle}>Směna na koupališti U Tří vrb</Text>
            <Text style={styles.text}>
              Vojta potřebuje {TIP_GOAL} Kč na dva lístky do letního kina. Roznášej z kiosku nanuky, limonády a langoše, než hostům dojde trpělivost.
            </Text>
            <Text style={styles.text}>Hlídej horko: bazén a stín chladí. Po dlaždicích neběhej, plavčík píská. Přes louže taky ne.</Text>
            <GameButton label="Začít směnu" size="lg" onPress={start} />
          </Panel>
        </Overlay>
      ) : null}
      {screen === 'paused' ? (
        <Overlay>
          <Panel style={styles.panel}>
            <Title>Pauza</Title>
            <Text style={styles.text}>Pohyb joystickem nebo WASD. AKCE bere z pultu a podává hostům. BĚH je rychlý, ale ne po dlaždicích. SNĚZ tě zchladí, ale kiosk musí kus připravit znovu.</Text>
            <GameButton label="Pokračovat" onPress={() => setScreen('play')} />
            <GameButton label="Znovu" variant="more" size="sm" onPress={start} />
          </Panel>
        </Overlay>
      ) : null}
      {screen === 'result' && result ? (
        <Overlay>
          <Panel style={styles.panel}>
            <Title color={result.won ? COLORS.slunce : COLORS.meloun}>{RESULT_TITLES[result.cause]}</Title>
            <View style={styles.stars}>
              {[0, 1, 2].map((i) => (
                <View key={i} style={[styles.star, i < result.stars && styles.starOn]} />
              ))}
            </View>
            <Text style={styles.quote}>{RESULT_LINES[result.cause][(result.delivered + result.hearts) % 3]}</Text>
            <Text style={styles.stats}>
              Kasička {result.tips} / {result.goal} Kč · Donášky {result.delivered} · Stížnosti {result.missed} · Šňůra {result.bestStreak}× · Srdíčka {result.hearts} · Písknutí {result.whistles}
            </Text>
            {result.hearts >= 3 && result.won ? <Text style={styles.klara}>Klára: „V sobotu v osm. Lístky bereš ty.“</Text> : null}
            <GameButton label={result.won ? 'Další směna' : 'Zkusit znovu'} onPress={start} />
          </Panel>
        </Overlay>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.hlubinaTmava, overflow: 'hidden' },
  panel: { minWidth: 300, maxWidth: 470, gap: 10, alignItems: 'stretch' },
  subtitle: { fontFamily: FONTS.titleSemi, fontSize: 18, color: COLORS.vodaSvetla, textAlign: 'center', marginTop: -8 },
  text: { fontFamily: FONTS.body, fontSize: 14.5, lineHeight: 20, color: COLORS.pisek, textAlign: 'center' },
  quote: { fontFamily: FONTS.body, fontSize: 15, color: COLORS.pisek, textAlign: 'center', fontStyle: 'italic' },
  klara: { fontFamily: FONTS.bodyHeavy, fontSize: 15, color: COLORS.malina, textAlign: 'center' },
  stats: { fontFamily: FONTS.bodyHeavy, fontSize: 13, lineHeight: 18, color: COLORS.opar, textAlign: 'center' },
  stars: { flexDirection: 'row', gap: 16, justifyContent: 'center', paddingVertical: 6 },
  star: { width: 24, height: 24, borderRadius: 5, backgroundColor: COLORS.hlubinaTmava, borderWidth: 2.5, borderColor: COLORS.more, transform: [{ rotate: '45deg' }] },
  starOn: { backgroundColor: COLORS.slunce, borderColor: COLORS.kontura },
  heatGlow: { borderWidth: 46, borderColor: 'rgba(255, 140, 40, 0.85)', borderRadius: 60 },
});
