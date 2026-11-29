# Horké léto

Point-and-click adventura (Expo SDK 58, React Native 0.88, React 19, TypeScript) pro iOS, Android a web, na šířku. Brigádník Vojta v Kapří Lhotě zachraňuje sobotní letní kino, aby mohl pozvat Kláru: mluví s lidmi, sbírá a kombinuje předměty a řeší hádanky ve čtyřech scénách (koupaliště, letní kino, kemp, rybník). Vizuální styl odpovídá ručně malovaným českým adventurám konce 90. let; postavy, příběh, scény a hádanky jsou vlastní. Návrh hry je v `docs/Horke-leto-GDD.pdf`, příběh a texty v `docs/story-bible.md`. Hra běží na https://hrdlickamartin.github.io/horke-leto/.

## Pravidla

- Texty ve hře, commity i odpovědi uživateli jsou česky.
- Kód bez komentářů; srozumitelnost nese pojmenování.
- Původní postavy, příběh, scény a hádanky. Nekopíruj postavy, dialogy, scény ani vzhled žádné existující hry či filmu, žádné reálné značky, osoby ani obce. Humor míří na situace a archetypy.
- Rodinný tón: bez vulgarit a alkoholu, první láska je nevinná, nikdo není terčem kvůli vzhledu.
- Každá hádanka má nápovědu (v rozhovoru nebo popisu) a nesmí vzniknout slepá ulička; test prohledávání stavů v `tests/story.test.ts` to hlídá.
- Před dokončením spusť `npm run check` (typy, lint, testy).
- Commituj a pushuj jen na výslovný pokyn. Push do `main` automaticky nasadí web.

## Struktura

- `App.tsx` – načte fonty Baloo 2, Nunito a Courier Prime a vykreslí `GameScreen`.
- `src/GameScreen.tsx` – orchestrátor: obrazovky úvod (Pokračovat / Nová hra), hra, menu a závěr; pevný krok 60 Hz s akumulátorem; ťuknutí se převádějí ze souřadnic obrazovky do světa 1280 × 720; repliky, popisky, inventář, volby rozhovoru a mapa se kreslí v souřadnicích obrazovky; automatické ukládání.
- `src/game/` – čistý TypeScript engine bez React Native a Expo, importy s příponou `.ts`:
  - `story.ts` – veškerý obsah: `SCENES` (pozadí, chodící plocha jako sjednocení mnohoúhelníků, hloubkové měřítko, dekorace, místa s klikací plochou, místem pro postavu, podmínkou viditelnosti, vzhledem postavy nebo předmětu a pravidly), `ITEMS`, `COMBOS`, `DIALOGS` (pozdrav a témata s podmínkou a volbou `once`), `OPENING`, `ENDING_TEXT`, `SCENE_ORDER`.
  - `logic.ts` – čistá logika hádanek nad `Logic` (scéna, inventář, příznaky, otevřený rozhovor): `holds`, `resolve` (akce → příkazy, výchozí hlášky), `apply`/`applyAll`, `obstacles` (aktivní překážky scény), `possibleActions` a `stateKey` pro prohledávání stavů.
  - `engine.ts` – běh hry: `createGame`, `step(state, input, dt)`, fronta příkazů (replika, předmět, příznak, rozhovor, přesun, póza, konec), chůze k místu a provedení akce po příchodu, `hotspotAt`, `options`.
  - `path.ts` – chodící plocha, překážky (natočené elipsy), nejbližší povolený bod, A* po mřížce 16 px a vyhlazení cesty přímou viditelností, `depthAt`.
  - `types.ts`, `constants.ts`.
- `src/render/` – `World.tsx` (malované pozadí scény, dekorace, postavy, předměty na zemi a animované postavy seřazené podle hloubky; kioskářka ořezaná okénkem, děda ořezaný hladinou; postavy z obrázků jemně dýchají a při mluvení se víc pohnou, deka pod ležící postavou zůstává v klidu), `frames.ts` (výběr malovaného snímku Vojty, plavčíka a Bomby podle stavu: chůze v šesti fázích, stání, mluvení, sebrání, natažení, skok, radost), `cast.ts` (`castMembers` sestaví animované postavy scény). Postavy se neskládají z dílů, každý snímek je celá namalovaná postava. `spriteSizes.ts`, `spriteSources.ts` a `frameAnchors.ts` generuje `tools/assets/sprites.py`, ručně je neupravuj.
- `src/ui/` – `Hud.tsx` (replika nad mluvčím, popisek místa, inventář, volby rozhovoru, tlačítka, mapa), `TapLayer.tsx` / `TapLayer.web.tsx` (ťuk = použít, dlouhý stisk nebo pravé tlačítko = prohlédnout, najetí myší = popisek), `ItemIcon`, `GameButton`, `Panel`, `theme.ts` (paleta a fonty, hex hodnoty ber jen odtud).
- `src/hooks/` – `useGameLoop`, `Live`/`nextFrame`, `useKeys`.
- `src/save.ts` – uložení `Logic` do AsyncStorage.
- `assets/backgrounds/`, `assets/sprites/` – malované obrázky.
- `tools/assets/` – pipeline obrázků: `generate.sh` (generování přes skill generate-media, sady `test`, `cast`, `kluk`, `adventure`, `frames`; stylová předloha `docs/images`, která je jen lokálně a mimo repozitář), `raw/` (surové výstupy a logy), `sprites.py` (rozstříhání sad, snímky postav ve společném měřítku s kotvou na chodidlech, výřezy pozadí 1280 × 720, zápis `spriteSizes.ts` a `spriteSources.ts`), `preview.py`, `guide.py`. Když se změní malba scény, přeměř chodící plochu, klikací plochy a místa pro postavu ve `story.ts`.
- `tests/` – `node:test`: `story.test.ts` (prohledání všech logických stavů: konec dosažitelný odevšad, každý předmět jde získat a uplatnit, data scén), `engine.test.ts` (dohrání celé hry ťukáním, chůze kolem bazénu, prohlížení, rozhovory, mapa), `helpers.ts` (`WALKTHROUGH` = oficiální řešení).
- `docs/` – `Horke-leto-GDD.pdf`, `Horke-leto-Story-Bible.pdf`, `story-bible.md`. Generátory v `tools/docs/` (`brand.py`, `gdd.py`, `story.py`); PDF se needitují ručně. Paleta v `brand.py` a `theme.ts` musí sedět.
- `.github/workflows/pages.yml` – při pushi do `main` spustí `npm run check`, vyexportuje web s podcestou z `EXPO_BASE_URL` (viz `app.config.js`) a nasadí na GitHub Pages.

## Jak přidat obsah

- Nové místo: záznam v `SCENES[scena].hotspots` (klikací plocha, `at` uvnitř chodící plochy, pravidla `look`/`use`, případně s předmětem a podmínkou).
- Postava nebo věc, kterou nejde přejít: `block` (elipsa `x`, `y`, `rx`, `ry`, natočení `tilt`) u `actor`, `prop` nebo dekorace. Ležící postava na dece dostane elipsu přes celou deku natočenou podle ní, stojící postava malou elipsu u chodidel. `at` musí ležet mimo překážky. U ležící postavy nastav i `seam` (y linie boků nad dekou): deka pod ní stojí a dýchá jen horní část postavy. Bez `seam` dýchá celá postava ukotvená u chodidel.
- Nový předmět: `ItemId` v `types.ts`, záznam v `ITEMS`, ikona `item_<id>` v `assets/sprites` (přes `sprites.py`).
- Nový rozhovor: `DialogId` a `SpeakerId`, záznam v `DIALOGS` a `SPEAKER_NAMES`, místo s `speaker`.
- Nová scéna: `SceneId`, záznam v `SCENES` a `SCENE_ORDER`, pozadí v `assets/backgrounds` a `BACKGROUNDS` ve `World.tsx`, podmínka `unlock`.
- Po každé změně obsahu doplň `WALKTHROUGH` a spusť testy; prohledání stavů odhalí slepé uličky.

## Ovládání

Myš: levé tlačítko jít a použít, pravé prohlédnout, najetí ukáže název místa. Dotyk: ťuk jít a použít, podržet prohlédnout, tlačítko Oko přepne další ťuk na prohlížení, Místa ukáže názvy všech míst. Předmět vybereš ťukem v inventáři, pak ťukneš na místo (použít na) nebo na jiný předmět (kombinovat). Klávesy: mezerník nebo Enter přeskočí repliku, číslice vyberou téma rozhovoru, H místa, M mapa, Esc menu.

## Expo

Expo mění API každým SDK. Než napíšeš kód sahající na Expo/RN API, ověř ho v dokumentaci pro verzi z `package.json` (`https://docs.expo.dev/versions/v58.0.0/`, index `https://docs.expo.dev/llms.txt`). Balíčky přidávej přes `npx expo install`. Složky `ios/` a `android/` se generují (CNG), nativní nastavení patří do `app.json`.

```bash
npx expo start --web   # web na portu 8081
npm run check          # typy, lint a testy
npm test               # jen testy
npm run docs           # přegenerování PDF (docs:gdd, docs:story)
```
