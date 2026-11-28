# Horké léto

2,5D arkádová roznáška z koupaliště (Expo SDK 58, React Native 0.88, React 19, TypeScript) pro iOS, Android a web, na šířku. Brigádník Vojta nosí z kiosku nanuky, limonády a langoše hostům na dekách; hlavní mechanikou je ukazatel Horko (víc horka = rychlejší nohy, ale taje zboží a hrozí úpal). Tón: česká letní komedie o prázdninách a první lásce, rodinná. Návrh hry je v `docs/Horke-leto-GDD.pdf`, příběh v `docs/story-bible.md`.

## Pravidla

- Texty ve hře, commity i odpovědi uživateli jsou česky.
- Kód bez komentářů; srozumitelnost nese pojmenování.
- Původní postavy, příběh a humor. Žádné dialogy, postavy ani scény z existujících filmů, žádné reálné značky, osoby, celebrity ani obce. Humor míří na situace a archetypy.
- Rodinný tón: bez vulgarit a alkoholu, první láska je nevinná, nikdo není terčem kvůli vzhledu.
- Před dokončením spusť `npm run check` (typy, lint, testy enginu).
- Commituj a pushuj jen na výslovný pokyn.

## Struktura

- `App.tsx` – načte fonty Baloo 2, Nunito a Courier Prime (repliky a HUD) a vykreslí `GameScreen`.
- `src/GameScreen.tsx` – orchestrátor: obrazovky úvod / hra / pauza / výsledek, pevný krok 60 Hz (akumulátor), vstupy, události enginu, otřes a záře horka.
- `src/game/` – čistý TypeScript engine (M1 směna na koupališti): `engine.ts` (`createGame`, `step`, pohyb hráče, uklouznutí, jídlo z tácu, konec směny), `heat.ts` (horko, pásma, úpal), `orders.ts` (objednávky, příprava v kiosku, tác, donáška, dýško, šňůra, srdíčka, tání), `npc.ts` (plavčík a písknutí, kluk Bomba, louže), `world.ts` (povrchy tráva / dlaždice / voda, stín, hlášky, efekty), `animation.ts` (fáze kroku, otočka, stlačení), `rng.ts` (seedovaný generátor), `constants.ts` (rozměry, čísla vyvážení, hosté, zboží, hlášky), `types.ts`. Importy uvnitř `src/game`, v `src/render/pose.ts`, `rig.ts`, `rigs.ts`, `spriteSizes.ts` a v testech mají příponu `.ts`, aby je Node spustil bez sestavení; engine nesmí táhnout React Native ani Expo. S okolím mluví jen přes `state.events`.
- `src/render/` – vrstvy světa 1280 × 720 z React Native Views a obrázků. `World.tsx`: malované pozadí `assets/backgrounds/koupaliste.jpg`, třpyt vody, kioskářka oříznutá okénkem kiosku, zboží na pultě, louže, dohled plavčíka, stíny; postavy a slunečníky seřazené podle hloubky `z`; bubliny objednávek, efekty a replika v šedém pruhu se strojopisem. Loutky (Vojta, plavčík, Bomba): `pose.ts` je čistá funkce `targetPose(actor, time, { heat, carrying })` s úhly kloubů pro každý stav (bez RN), `rig.ts` z pózy spočítá polohu, natočení a velikost dílů (trup, 2× ruka, 2× noha, hlava podle výrazu z `headFor`), `rigs.ts` drží kotvy kloubů ve zlomcích obrázku, `cast.ts` (`Cast`) póz plynule dotahuje (`blendPose`), `Puppet.tsx` je vykreslí. Plavci se ořezávají hladinou. Hosté jsou celé obrázky s konfigurací v `ART` ve `World.tsx`. `spriteSizes.ts` a `spriteSources.ts` generuje `tools/assets/sprites.py`, ručně je neupravuj. `clocks.ts` drží sdílené `Animated` hodiny. Render stav jen čte; `GameScreen` volá `cast.update(state, dt)` po každém snímku.
- `assets/sprites/`, `assets/backgrounds/` – malované obrázky ve stylu ručně kreslených adventur konce 90. let (předloha stylu je v `docs/images`, jen lokálně a mimo repozitář; postavy a scény jsou vlastní).
- `tools/assets/` – pipeline obrázků: `guide.py` (rozvržení scény jako podklad), `generate.sh` (generování přes skill generate-media, `test` / `cast` / `kluk`, stylová předloha `docs/images/horkeleto_5.png`), `raw/` (surové výstupy a logy), `sprites.py` (rozstříhání sad, ořez hlav u krku, pozadí 1280 × 720, zápis `spriteSizes.ts` a `spriteSources.ts`), `rig_preview.py` (náhled složených loutek bez prohlížeče), `preview.py` (náhledová mřížka). Když se změní malba, přeměř bazén, dlažbu a okénko kiosku a uprav `POOL`, `TILES`, `KIOSK`, `COUNTER_Y` v `constants.ts`.
- `src/hooks/` – herní smyčka (`useGameLoop`), `Live`/`nextFrame` (`useFrame`), `useControls` (klávesnice, gamepad, dotyk).
- `src/ui/` – `HUD` (šedé pruhy se strojopisem: teploměr, tác, hodiny, kasička, srdíčka, stížnosti), `ItemIcon` (malované zboží), `TouchControls`, `Joystick`, `GameButton`, `Panel`, `Heart`.
- `src/ui/theme.ts` – grafický styl v kódu: barvy (`COLORS`, `METERS`, `HEAT_COLORS`, `ITEM_COLORS`, `LOCATION_ACCENTS`), varianty tlačítek (`BUTTONS`), fonty, zaoblení, dotykové rozměry. Hex hodnoty a fonty ber jen odtud.
- `tests/` – testy enginu, póz a skládání loutek (`node:test`, spouští `npm test` přes nativní TypeScript v Node 24). `helpers.ts` má bota `waiter`, který odehraje celou směnu. Každá nová mechanika nebo oprava enginu dostane test.
- `docs/Horke-leto-GDD.pdf` – game design (smyčky, mechaniky, kampaň, roadmapa).
- `docs/story-bible.md` – příběh, postavy, kapitoly, hlášky, formáty herních textů, kontrolní seznam humoru; `docs/Horke-leto-Story-Bible.pdf` je její krátká verze. Nová jména a fakta drž v souladu s GDD.
- `tools/docs/` – generátory PDF (Python, reportlab): `brand.py` (paleta, fonty z `node_modules/@expo-google-fonts`, šablona stránky, kreslicí pomocníci, kontrola chybějících glyfů), `gdd.py`, `story.py`. PDF se needitují ručně; při změně designu uprav skript a přegeneruj. Paleta v `brand.py` a `src/ui/theme.ts` musí sedět, čísla v GDD a `src/game/constants.ts` také.

## Architektura

Jednosměrný tok, jedna obrazovka bez Expo Routeru.

```
useGameLoop (rAF) → step(state, input, dt) → GameEvent[] → GameScreen.handleEvents
```

- `GameState` je mutabilní objekt v refu, ne React state; React se o změnách dozví přes `nextFrame()` / `<Live>`.
- Konec směny = event `finished` s `ShiftResult` (`win` / `cas` / `upal` / `padak`).
- Souřadnice: `x` vodorovně, `z` hloubka (obrazovkové y chodidel), `y` výška nad zemí. Postavy se řadí a zmenšují podle `z`.
- Vrstvy: malované pozadí → postavy a slunečníky podle hloubky → efekty, bubliny a replika → HUD → dotykové ovládání → panely.

## Ovládání

Dotyk: joystick vlevo, vpravo AKCE (kontextově VEZMI / PODEJ), BĚH (držet), SNĚZ (jen s nanukem nebo limonádou na tácu). Web: WASD/šipky pohyb, J / mezerník / E akce, Shift nebo K běh, L nebo Q sněz, Esc/P pauza, Enter start. Gamepad: A akce, X sněz, B/RB/RT běh, Start pauza. Ve vývojovém buildu B přidá 25 horka, N 30 Kč, M přeskočí na konec směny.

## Expo

Expo mění API každým SDK. Než napíšeš kód sahající na Expo/RN API, ověř ho v dokumentaci pro verzi z `package.json` (`https://docs.expo.dev/versions/v58.0.0/`, index `https://docs.expo.dev/llms.txt`). Balíčky přidávej přes `npx expo install`. Složky `ios/` a `android/` se generují (CNG), nativní nastavení patří do `app.json`.

```bash
npx expo start --web   # web na portu 8081
npm run check          # typy, lint a testy
npm test               # jen testy
npm run docs           # přegenerování PDF (docs:gdd, docs:story)
```
