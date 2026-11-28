import sys
from reportlab.lib import colors
from brand import (
    Doc, DOCS, summer_cover, flow, label_box, arrow, C, accent, PALETTE, METERS, HEAT_COLORS, ITEM_COLORS,
    LOCATION_ACCENTS, CHAPTER_ORDER, DEEP, SEA, INK, SUN, SUN_LIGHT, SAND, TOWEL, HAZE, GRASS, GRASS_DARK, WATER,
    WATER_LIGHT, MELON, BERRY, TILE, WOOD, HEAT, is_light,
)

VERSION = "v0.1"

d = Doc()
H1, H2, P, S, Q, UL, T, CODE = d.H1, d.H2, d.P, d.S, d.Q, d.UL, d.T, d.CODE


def cover(c, doc):
    summer_cover(c, "Game Design Document", "Rodinná letní komedie o brigádě, vedru a první lásce.",
                 "„Neběhat kolem bazénu!“", f"Verze {VERSION[1:]} · koncept · 28. 11. 2026")


def heat_meter(c, w, h):
    x0, bw, bh = 0, w, 26
    y = h - bh - 16
    bands = [("svezi", 0, 35, "rychlost ×1,00 · tání ×1,00"), ("rozehraty", 35, 65, "rychlost ×1,10 · tání ×1,25"),
             ("rozpaleny", 65, 90, "rychlost ×1,22 · tání ×1,70"), ("upal", 90, 100, "×0,72 · ×2,20")]
    for key, a, b, note in bands:
        x = x0 + bw * a / 100
        ww = bw * (b - a) / 100
        c.setFillColor(C(key))
        c.setStrokeColor(INK)
        c.setLineWidth(1.4)
        c.rect(x, y, ww, bh, stroke=1, fill=1)
        c.setFillColor(INK)
        c.setFont("Display", 10.5)
        c.drawCentredString(x + ww / 2, y + 8, HEAT_COLORS[key][0])
        c.setFont("Sans", 7.2)
        c.drawCentredString(x + ww / 2, y - 11, note)
        c.setFont("Sans-Bold", 7.6)
        c.drawString(x + 1, y + bh + 4, str(a))
    c.setFont("Sans-Bold", 7.6)
    c.setFillColor(INK)
    c.drawRightString(x0 + bw, y + bh + 4, "100")
    c.setFont("Body-Italic", 8)
    c.setFillColor(SEA)
    c.drawString(0, 4, "Start směny na hodnotě 18. Na hodnotě 100 běží odpočet 4 s do kolapsu; pod 100 se vrací dvojnásobnou rychlostí.")


def pool_map(c, w, h):
    wx1, wx2, wz1, wz2 = 40, 1240, 262, 692
    pad = 14

    def X(x):
        return (x - wx1) / (wx2 - wx1) * w

    def Y(z):
        return h - pad - (z - wz1) / (wz2 - wz1) * (h - pad - 10)

    c.setFillColor(GRASS)
    c.setStrokeColor(INK)
    c.setLineWidth(1.4)
    c.roundRect(0, 0, w, h, 8, stroke=1, fill=1)
    c.setFillColor(TILE)
    c.rect(X(400 - 46), Y(588 + 46), X(960 + 46) - X(400 - 46), Y(402 - 46) - Y(588 + 46), stroke=1, fill=1)
    c.setFillColor(WATER)
    c.rect(X(400), Y(588), X(960) - X(400), Y(402) - Y(588), stroke=1, fill=1)
    c.setFillColor(SAND)
    c.setFont("Display", 11)
    c.drawCentredString(X(830), Y(540), "BAZÉN")
    c.setFont("Sans", 7)
    c.drawCentredString(X(830), Y(566), "chladí 11/s · plavání 105")
    sx = w / (wx2 - wx1)
    sz = (h - pad - 10) / (wz2 - wz1)
    for x, z, r in [(170, 292, 88), (1140, 322, 74), (250, 650, 74)]:
        c.setFillColor(DEEP)
        c.setStrokeColor(INK)
        c.saveState()
        c.setFillAlpha(0.28)
        c.ellipse(X(x) - r * sx, Y(z) - r / 1.6 * sz, X(x) + r * sx, Y(z) + r / 1.6 * sz, stroke=0, fill=1)
        c.restoreState()
    c.setFillColor(WOOD)
    c.setStrokeColor(INK)
    c.roundRect(X(170) - 26, Y(292) + 2, 52, 20, 4, stroke=1, fill=1)
    c.setFillColor(SAND)
    c.setFont("Sans-Bold", 7.4)
    c.drawCentredString(X(170), Y(292) + 9, "KIOSK")
    c.setFillColor(INK)
    c.setFont("Sans", 6.8)
    c.drawString(4, Y(292) - 12, "stín markýzy")
    c.drawCentredString(X(1140), Y(322) - 3, "slunečník")
    c.drawCentredString(X(250), Y(650) - 3, "slunečník")
    c.setStrokeColor(MELON)
    c.setLineWidth(1.2)
    c.setDash(4, 3)
    g = 24
    c.rect(X(400 - 46 + g), Y(588 + 46 - g), X(960 + 46 - g) - X(400 - 46 + g), Y(402 - 46 + g) - Y(588 + 46 - g), stroke=1, fill=0)
    c.setDash()
    guests = [(560, 310, "Klára", BERRY), (840, 306, "Teta Květa", SUN), (1120, 500, "Pan Opálený", MELON),
              (690, 500, "Děda Kruh", SUN_LIGHT), (650, 672, "Ríša", HAZE), (330, 300, "Bomba", WATER_LIGHT)]
    for x, z, name, fill in guests:
        c.setFillColor(fill)
        c.setStrokeColor(INK)
        c.setLineWidth(1.2)
        c.circle(X(x), Y(z), 5, stroke=1, fill=1)
        c.setFillColor(SAND if name == "Děda Kruh" else INK)
        c.setFont("Sans-Bold", 7.2)
        if name == "Pan Opálený":
            c.drawRightString(X(x) - 8, Y(z) - 2.6, name)
        else:
            c.drawString(X(x) + 8, Y(z) - 2.6, name)
    c.setFillColor(SUN)
    c.setStrokeColor(INK)
    p = c.beginPath()
    px, py = X(190), Y(330)
    p.moveTo(px, py + 6)
    p.lineTo(px + 6, py - 5)
    p.lineTo(px - 6, py - 5)
    p.close()
    c.drawPath(p, stroke=1, fill=1)
    c.setFillColor(INK)
    c.setFont("Sans-Bold", 7.2)
    c.drawString(px + 9, py - 3, "Vojta (start)")


def hud_mock(c, w, h):
    sw = w
    sh = h
    c.setFillColor(WATER_LIGHT)
    c.setStrokeColor(INK)
    c.setLineWidth(1.6)
    c.roundRect(0, 0, sw, sh, 10, stroke=1, fill=1)
    c.setFillColor(GRASS)
    c.roundRect(0, 0, sw, sh * 0.62, 10, stroke=0, fill=1)
    c.setFillColor(TILE)
    c.rect(sw * 0.30, sh * 0.14, sw * 0.44, sh * 0.34, stroke=0, fill=1)
    c.setFillColor(WATER)
    c.rect(sw * 0.33, sh * 0.19, sw * 0.38, sh * 0.24, stroke=0, fill=1)
    c.setFillColor(DEEP)
    c.roundRect(8, sh - 42, 132, 34, 7, stroke=1, fill=1)
    segs = [("svezi", 35), ("rozehraty", 30), ("rozpaleny", 25), ("upal", 10)]
    x = 14
    for key, part in segs:
        ww = 86 * part / 100
        c.setFillColor(C(key))
        c.rect(x, sh - 24, ww, 9, stroke=0, fill=1)
        x += ww
    c.setFillColor(SAND)
    c.setFont("Sans-Bold", 6.6)
    c.drawString(14, sh - 36, "HORKO · Rozehřátý")
    c.setFillColor(INK)
    c.rect(14 + 86 * 0.48, sh - 27, 2, 15, stroke=0, fill=1)
    for i, key in enumerate(["nanuk", "limo"]):
        c.setFillColor(C(key))
        c.setStrokeColor(SAND)
        c.setLineWidth(1)
        c.roundRect(106 + i * 16, sh - 37, 12, 24, 3, stroke=1, fill=1)
    c.setStrokeColor(INK)
    c.setLineWidth(1.6)
    c.setFillColor(DEEP)
    c.roundRect(sw / 2 - 74, sh - 42, 148, 34, 7, stroke=1, fill=1)
    c.setFillColor(SAND)
    c.setFont("Display", 13)
    c.drawCentredString(sw / 2 - 34, sh - 30, "15:20")
    c.setFillColor(SUN)
    c.drawCentredString(sw / 2 + 32, sh - 30, "56 / 90 Kč")
    c.setFillColor(DEEP)
    c.roundRect(sw - 150, sh - 42, 142, 34, 7, stroke=1, fill=1)
    for i in range(3):
        c.setFillColor(BERRY if i < 2 else HAZE)
        c.circle(sw - 136 + i * 15, sh - 25, 5.2, stroke=0, fill=1)
    for i in range(3):
        c.setFillColor(MELON if i < 1 else HAZE)
        c.rect(sw - 86 + i * 13, sh - 30, 9, 10, stroke=0, fill=1)
    c.setFillColor(SEA)
    c.roundRect(sw - 38, sh - 37, 24, 24, 5, stroke=1, fill=1)
    c.setFillColor(SAND)
    c.rect(sw - 30.5, sh - 31, 3, 12, stroke=0, fill=1)
    c.rect(sw - 24.5, sh - 31, 3, 12, stroke=0, fill=1)
    c.setFont("Sans", 6.2)
    c.drawCentredString(sw - 121, sh - 39, "srdíčka")
    c.drawCentredString(sw - 68, sh - 39, "stížnosti")
    c.setFillColor(SAND)
    c.setStrokeColor(INK)
    c.setLineWidth(1.4)
    c.circle(62, 50, 34, stroke=1, fill=1)
    c.setFillColor(SEA)
    c.circle(72, 58, 15, stroke=1, fill=1)
    c.setFillColor(INK)
    c.setFont("Sans-Bold", 6.6)
    c.drawCentredString(62, 8, "JOYSTICK")
    buttons = [(sw - 54, 46, 27, SUN, "AKCE"), (sw - 114, 34, 21, SEA, "BĚH"), (sw - 72, 100, 21, BERRY, "SNĚZ")]
    for x, y, r, fill, text in buttons:
        c.setFillColor(fill)
        c.circle(x, y, r, stroke=1, fill=1)
        c.setFillColor(INK if is_light(fill) else SAND)
        c.setFont("Display", 9.5)
        c.drawCentredString(x, y - 3.4, text)
    bx, by = sw * 0.52, sh * 0.60
    c.setFillColor(SAND)
    c.roundRect(bx - 22, by, 44, 26, 8, stroke=1, fill=1)
    c.setFillColor(C("nanuk"))
    c.roundRect(bx - 5, by + 6, 10, 15, 3, stroke=1, fill=1)
    c.setStrokeColor(GRASS_DARK)
    c.setLineWidth(3)
    c.arc(bx - 30, by - 5, bx + 30, by + 31, 90, -250)
    c.setFillColor(INK)
    c.setFont("Sans", 6.6)
    c.drawCentredString(bx, by - 12, "bublina s objednávkou a kroužkem trpělivosti")


def swatches(table, keys, per_row):
    def draw(c, w, h):
        gap = 6
        sw = (w - gap * (per_row - 1)) / per_row
        row_h = 40
        for i, key in enumerate(keys):
            name, value = table[key][0], table[key][1]
            x = (i % per_row) * (sw + gap)
            y = h - (i // per_row + 1) * row_h + 4
            fill = C(key)
            c.setFillColor(colors.white)
            c.rect(x, y, sw, row_h - 8, stroke=0, fill=1)
            c.setFillColor(fill)
            c.setStrokeColor(INK)
            c.setLineWidth(1)
            c.roundRect(x, y, sw, row_h - 8, 5, stroke=1, fill=1)
            opaque = fill.alpha >= 0.9
            c.setFillColor(INK if (is_light(fill) and opaque) or not opaque and fill.alpha < 0.5 else SAND)
            c.setFont("Sans-Bold", 7.2)
            c.drawString(x + 5, y + 19, name)
            c.setFont("Sans", 6.2)
            c.drawString(x + 5, y + 8, value.replace("rgba(", "").replace(")", "") if value.startswith("rgba") else value)
    return draw


def location_strip(c, w, h):
    gap = 6
    n = len(CHAPTER_ORDER)
    bw = (w - gap * (n - 1)) / n
    for i, key in enumerate(CHAPTER_ORDER):
        name, primary, secondary, _ = LOCATION_ACCENTS[key]
        x = i * (bw + gap)
        c.setStrokeColor(INK)
        c.setLineWidth(1.2)
        c.setFillColor(accent(key, 0))
        c.roundRect(x, 16, bw, h - 16, 6, stroke=1, fill=1)
        c.setFillColor(accent(key, 1))
        c.rect(x, 16, bw, 12, stroke=1, fill=1)
        c.setFillColor(SAND)
        c.setFont("Display", 16)
        c.drawCentredString(x + bw / 2, h - 28, str(i + 1))
        c.setFont("Sans", 6.2)
        c.drawCentredString(x + bw / 2, 34, f"{primary} · {secondary}")
        c.setFillColor(INK)
        c.setFont("Sans-Bold", 6.6)
        c.drawCentredString(x + bw / 2, 4, name)


def layers(c, w, h):
    items = [("4 · HUD a ovládání", "teploměr, tác, hodiny, kasička, tlačítka", DEEP),
             ("3 · 2D efekty a bubliny", "kapky, dýška, srdíčka, objednávky, hlášky", SEA),
             ("2 · Postavy", "malované 2D loutky a hosté, řazení podle hloubky", HEAT),
             ("1 · Malované pozadí", "obraz 1280 × 720, louže, stíny, třpyt vody", GRASS)]
    bh = (h - 6 * (len(items) - 1)) / len(items)
    for i, (title, sub, fill) in enumerate(items):
        y = h - (i + 1) * bh - i * 6
        x = i * 14
        c.setFillColor(fill)
        c.setStrokeColor(INK)
        c.setLineWidth(1.3)
        c.roundRect(x, y, w - 42, bh, 6, stroke=1, fill=1)
        c.setFillColor(INK if is_light(fill) else SAND)
        c.setFont("Display", 10.5)
        c.drawString(x + 10, y + bh / 2 - 3.6, title)
        c.setFont("Sans", 7.6)
        c.drawRightString(x + w - 52, y + bh / 2 - 2.8, sub)


d.TOC([
    "1. Přehled a vize", "2. Pilíře designu", "3. Cílová skupina", "4. Herní smyčka: okamžik, směna, den, kampaň",
    "5. Mechaniky", "6. Ovládání: dotyk a klávesnice", "7. Vertikální řez M1: Směna na koupališti",
    "8. Progrese", "9. Ekonomika", "10. Kampaň: šest lokací jednoho léta", "11. Postavy a archetypy",
    "12. UI a HUD", "13. Art direction a animace", "14. Zvuk a hudba", "15. Přístupnost",
    "16. Technická architektura", "17. Milníky a roadmapa rozšíření", "18. Rizika",
])

H1("1. Přehled a vize")
Q("Je červenec, asfalt měkne a Vojta má první brigádu. Stačí roznést pár nanuků, neuvařit se a nenechat se "
  "vypísknout plavčíkem. A možná pozvat Kláru do letního kina.")
T(["Parametr", "Hodnota"], [
    ["Název", "Horké léto"],
    ["Žánr", "2,5D arkádová obsluhovačka (roznáška) s řízením rizika"],
    ["Platformy", "iOS, Android, web – jedna kódová základna (Expo SDK 58, React Native 0.88, React 19, TypeScript)"],
    ["Orientace", "Na šířku; herní svět 1280 × 720 jednotek, škáluje se na displej"],
    ["Cílová skupina", "Rodinná hra 7+; jádro publika 10–40 let, děti i rodiče, kteří pamatují koupaliště"],
    ["Hodnocení (cíl)", "PEGI 3–7 / App Store 4+: žádné násilí, alkohol, vulgarita ani nákupy uvnitř hry"],
    ["Délka ponoru", "Jedna směna = 150 s; kampaň 30 směn, první průchod cca 3 hodiny, lov hvězd 8+ hodin"],
    ["Režimy", "Kampaň pro 1 hráče; po vydání denní výzva „Tropický den“ a lokální kooperace"],
    ["Jazyk", "Čeština; později slovenština a angličtina"],
    ["Stav", "M1 – vertikální řez „Směna na koupališti“ je hratelný"],
], [0.22, 0.78])
H2("High concept")
P("Hráč je šestnáctiletý brigádník <b>Vojta Kadlec</b>. V městečku Kapří Lhota roznáší nanuky, limonády a langoše "
  "z kiosku hostům na dekách. Za čerstvou a včasnou donášku dostane spropitné. Proti němu stojí vedro: ukazatel "
  "<b>Horko</b> roste na slunci a při běhu, zrychluje mu nohy, ale rozpouští nanuky a nakonec ho složí úpal. "
  "Chladit se dá vodou, stínem nebo snězením vlastní zakázky. Každá cesta přes koupaliště je malé rozhodnutí: "
  "oběhnout bazén po trávě, vzít to zkratkou přes vodu, nebo riskovat běh po dlaždicích pod píšťalkou plavčíka.")
P("Jedno léto má šest lokací: koupaliště, kemp, tábor, rybník, pouť a letní kino. Všechny stojí na stejném jádru "
  "(roznáška a Horko) a každá přidává jeden vlastní zvrat. Příběhem je nevinná první láska: Vojta šetří na dva "
  "lístky do letního kina a každou sobotu se něco pokazí.")
H2("Čím se hra liší")
UL([
    "<b>Horko je výhoda i hrozba.</b> Rozpálený Vojta je o 22 % rychlejší, ale nanuk mu taje o 70 % rychleji. Hráč si sám volí, jak blízko k úpalu poběží.",
    "<b>Chlazení něco stojí.</b> Bazén je pomalý, stín je zastávka, snězený nanuk musí kiosk připravit znovu a host mezitím čeká. Nic není zadarmo.",
    "<b>Česká letní komedie bez cizích předloh.</b> Vlastní postavy a archetypy: plavčík s píšťalkou, kioskářka, spálený tatínek, děda v kruhu.",
    "<b>Krátké směny, které se vejdou do kapsy.</b> Dvě a půl minuty, jasný cíl, tři hvězdy, výsledek s pointou.",
    "<b>Rodinný tón.</b> Nikdo není terčem kvůli vzhledu, nikdo neprohrává krutě. Úpal končí mokrým ručníkem na čele.",
])

H1("2. Pilíře designu")
T(["Pilíř", "Co znamená", "Jak ho poznáme ve hře"], [
    ["Vedro je spoluhráč i soupeř", "Horko nikdy není jen trest. V každém pásmu něco dává a něco bere.",
     "Hráč vědomě drží Vojtu v pásmu Rozpálený a chladí se až těsně před úpalem."],
    ["Každá cesta je rozhodnutí", "Mezi kioskem a hostem vždy existují aspoň dvě trasy s jinou cenou.",
     "Tráva okolo, plavání napříč, běh po dlaždicích, zastávka ve stínu. Žádná není vždy nejlepší."],
    ["Komedie ze situací", "Smích přichází z toho, co se stalo, ne z toho, kdo jak vypadá.",
     "Uklouznutí s tácem, písknutí uprostřed sprintu, nanuk, který to vzdal metr před dekou."],
    ["Čitelnost na první pohled", "Na malém displeji musí být jasné, kdo co chce a jak je na tom Vojta.",
     "Bubliny s ikonou, kroužek trpělivosti, barva teploměru, kapky potu, výrazy hlav."],
    ["Krátká směna, dlouhé léto", "Jedno sezení je jedna směna. Dál táhnou hvězdy, vybavení a příběh.",
     "Směna 150 s, výsledek do 10 s, další směna na jedno klepnutí."],
    ["Laskavý tón", "Hra se směje s postavami. Prohra je trapas, ne tragédie.",
     "Padák znamená sbírání papírků, úpal mokrý ručník. Vždy lze hned zkusit znovu."],
], [0.22, 0.38, 0.40])

H1("3. Cílová skupina")
T(["Skupina", "Co hledá", "Co jí hra dává"], [
    ["Děti 7–12 let", "Rychlou, srozumitelnou hru s legračními postavami.", "Jednoduché ovládání, tři tlačítka, okamžitá odezva, Bomba a cákání."],
    ["Náctiletí 12–17 let", "Výzvu, skóre, příběh o někom v jejich věku.", "Tři hvězdy, šňůry, optimalizace tras, linka s Klárou a Ríšou."],
    ["Dospělí 25–45 let", "Krátkou hru na cestu a špetku nostalgie.", "Směna na jednu zastávku, archetypy z koupališť, suchý humor kioskářky."],
    ["Rodiny", "Hru, kterou lze půjčit dítěti bez dozoru.", "Žádné nákupy, žádná reklama v jádru, žádný chat, vše offline."],
], [0.2, 0.38, 0.42])
P("Hra nemá mikrotransakce, loot boxy ani časovače, které by se daly přeskočit penězi. Obchodní model jádra je "
  "jednorázová prémiová koupě nebo zdarma šířené demo první lokace s jednorázovým odemčením zbytku léta.")

H1("4. Herní smyčka")
P("Hra má čtyři vnořené smyčky. Každá vyšší smyčka dává té nižší důvod a každá nižší té vyšší materiál.")
H2("Okamžik (5–20 s): jedna donáška")
d.DRAW(88, flow([
    ("Objednávka", "bublina nad hostem\nběží trpělivost"),
    ("Kiosk", "paní Vlasta připraví\n1,5–6 s"),
    ("Tác", "AKCE u pultu\nnejvýš 2 kusy"),
    ("Trasa", "tráva, dlažba,\nvoda nebo stín"),
    ("Dýško", "čerstvost × čas\n+ šňůra"),
], "další objednávka už čeká", [SUN, WOOD, SEA, WATER, GRASS]))
H2("Směna (150 s): jedno odpoledne")
d.DRAW(60, flow([
    ("13:00 Rozjezd", "objednávka\nkaždých 7,5 s"),
    ("Špička", "až 4 objednávky\nnaráz"),
    ("Horko roste", "chlazení stojí\nčas nebo dýško"),
    ("17:30 Finiš", "objednávka\nkaždých 4,6 s"),
    ("18:00 Kasa", "cíl 90 Kč\n1 až 3 hvězdy"),
], None, [WATER_LIGHT, SUN, HEAT, MELON, DEEP]))
H2("Den (5–8 min): směna a to kolem ní")
d.DRAW(88, flow([
    ("Rozhlas", "ranní hlášení:\nzvrat dne"),
    ("Výbava", "kšiltovka, žabky,\ntaška, tác"),
    ("Směna", "150 s roznášky"),
    ("Výsledek", "Kč, hvězdy,\nsrdíčka, hláška"),
    ("Večer", "nákup, pohlednice,\nscéna s Klárou"),
], "zítra je taky den. A taky vedro.", [SEA, GRASS, SUN, DEEP, BERRY]))
H2("Kampaň (jedno léto): šest lokací")
d.DRAW(58, flow([
    ("Koupaliště", "5 směn"), ("Kemp", "5 směn"), ("Tábor", "5 směn"),
    ("Rybník", "5 směn"), ("Pouť", "5 směn"), ("Letní kino", "finále"),
], None, [accent(k) for k in CHAPTER_ORDER]))
P("Smyčky den a kampaň jsou návrh pro milníky M2 až M5. Vertikální řez M1 obsahuje kompletní okamžik a směnu.")

H1("5. Mechaniky")
H2("5.1 Horko")
P("Horko je ukazatel 0–100 a hlavní zdroj napětí. Roste, kdykoli je Vojta na slunci, a klesá ve stínu a ve vodě. "
  "Čtyři pásma mění rychlost pohybu a rychlost tání zboží na tácu.")
d.DRAW(74, heat_meter)
T(["Zdroj", "Změna Horka", "Poznámka"], [
    ["Slunce (mimo stín a vodu)", "+4 za sekundu", "Základ. Z počátečních 18 do pásma Úpal za 18 s chůze po trávě."],
    ["Dlaždice kolem bazénu", "+1,0 za sekundu", "Přičítá se ke slunci. Dlažba pálí."],
    ["Běh", "+2,5 za sekundu", "Přičítá se ke slunci."],
    ["Kus na tácu", "+0,6 za sekundu a kus", "Plný tác = +1,2. Běh s plným tácem po dlažbě dává +8,7 za sekundu."],
    ["Stín (markýza kiosku, slunečníky)", "−3 za sekundu", "Ruší všechny přírůstky. Zboží ve stínu taje jen 0,4× rychlostí."],
    ["Voda (bazén)", "−11 za sekundu", "Ze 100 na 0 za zhruba 9 s. Zboží ve vodě taje 0,4× rychlostí."],
    ["Cáknutí od Bomby", "−14 jednorázově", "Když je Vojta do 135 jednotek od dopadu. Zároveň vzniknou dvě louže."],
    ["Snězený nanuk / limonáda", "−40 / −25 jednorázově", "Vojta 0,75 s stojí, kus mizí z tácu a kiosk ho připravuje znovu. Langoš sníst nejde."],
], [0.30, 0.22, 0.48])
P("<b>Úpal.</b> V pásmu Úpal! (od 90) Vojta zpomalí na 72 % rychlosti a kape z něj pot. Jakmile Horko dosáhne 100, "
  "běží čtyřsekundový odpočet; po něm Vojta zkolabuje a směna končí. Když Horko klesne pod 100, odpočet se vrací "
  "dvojnásobnou rychlostí, takže krátké škrtnutí o strop je přežitelné.")
H2("5.2 Objednávky a kiosk")
UL([
    "Hosté objednávají jeden kus: <b>nanuk</b> (váha výběru 40 %), <b>limonádu</b> (35 %) nebo <b>langoš</b> (25 %).",
    "První objednávka přijde 1,2 s po začátku. Interval mezi objednávkami se během směny plynule zkracuje ze 7,5 s na 4,6 s.",
    "Současně mohou být aktivní nejvýš 4 objednávky; host s aktivní objednávkou další nezadá.",
    "Kiosk začne připravovat hned. Příprava trvá 1,5 s (nanuk), 2,5 s (limonáda) nebo 6 s (langoš). Hotový kus čeká na pultu a netaje.",
    "Trpělivost hosta běží od chvíle objednání, tedy i během přípravy. Základ je 32 s krát faktor hosta.",
    "Když trpělivost vyprší, host podá <b>stížnost</b> a šňůra se vynuluje. Třetí stížnost znamená padáka.",
])
H2("5.3 Tác, čerstvost a tání")
P("Na tác se vejdou nejvýš <b>2 kusy</b>. Každý kus má čerstvost od 1 do 0. Nanuk vydrží na slunci v pásmu Svěží 17 s, "
  "limonáda 32 s, langoš se nekazí. Pásmo Horka tání násobí (až ×2,2 v úpalu), stín a voda ho násobí 0,4. Kus s nulovou "
  "čerstvostí z tácu zmizí a kiosk začne připravovat náhradu, trpělivost hosta ale běží dál. V nejhorším pásmu vydrží "
  "nanuk necelých 8 sekund.")
H2("5.4 Dýško")
CODE("dýško = max(1, zaokrouhli(základ × (0,4 + 0,6 × čerstvost) × (0,55 + 0,45 × trpělivost) × host)) + šňůra<br/>"
     "šňůra = min(celá část(donášky v řadě / 2), 3)")
T(["Zboží", "Základ", "Příprava", "Výdrž na slunci", "Chlazení při snězení", "Role v rozhodování"], [
    ["Nanuk", "8 Kč", "1,5 s", "17 s", "−40 Horka", "Rychlý výdělek, ale závod s táním. Nouzová brzda proti úpalu."],
    ["Limonáda", "6 Kč", "2,5 s", "32 s", "−25 Horka", "Bezpečná zakázka, dobrá do dvojice na tác."],
    ["Langoš", "11 Kč", "6 s", "nekazí se", "nelze sníst", "Nejvyšší dýško, dlouhá příprava ukrajuje trpělivost."],
], [0.13, 0.10, 0.12, 0.15, 0.18, 0.32])
UL([
    "<b>Čerstvost</b> a <b>trpělivost</b> jsou podíly 0–1 v okamžiku předání. I úplně rozteklá a pozdní donáška dá aspoň 1 Kč.",
    "<b>Šňůra</b> roste každou donáškou a dává +1 Kč za každé dvě donášky v řadě, nejvýš +3 Kč. Nuluje ji stížnost, uklouznutí a písknutí.",
    "<b>Perfektní donáška</b> má čerstvost aspoň 0,6 a zbývající trpělivost aspoň 0,4. Perfektní donáška Kláře přidá srdíčko (nejvýš 3 za směnu).",
])
H2("5.5 Pohyb a povrchy")
T(["Povrch / režim", "Rychlost", "Horko", "Riziko a užitek"], [
    ["Tráva, chůze", "150", "slunce", "Bezpečný základ. Dlouhé obcházení bazénu."],
    ["Tráva, běh (držet BĚH)", "255", "slunce + běh", "Bez postihu, jen rychle hřeje."],
    ["Dlaždice, chůze", "150", "slunce + dlažba", "Nejkratší suchá cesta kolem bazénu."],
    ["Dlaždice, běh", "255", "slunce + dlažba + běh", "V dohledu plavčíka písknutí, v louži uklouznutí."],
    ["Voda, plavání", "105 (s tácem 76)", "−11 za sekundu", "Zkratka napříč bazénem a nejsilnější chlazení. Běžet nejde."],
    ["Stín", "podle povrchu", "−3 za sekundu", "Zastávka: chladí pomaleji než voda, ale šetří zboží."],
], [0.25, 0.17, 0.22, 0.36])
S("Rychlosti jsou v herních jednotkách za sekundu a násobí se pásmem Horka (×1 / ×1,1 / ×1,22 / ×0,72). Pohyb do hloubky "
  "scény je zpomalen na 72 %, aby odpovídal perspektivě.")
H2("5.6 Plavčík, Bomba a louže")
UL([
    "<b>Pan Píšťala</b> obchází bazén po dlaždicích rychlostí 62. Když Vojta běží po dlaždicích blíž než 190 jednotek, zapíská: "
    "Vojta stojí 1,3 s a šňůra padá. Po písknutí má plavčík 3,5 s pauzu.",
    "<b>Bomba</b> vyčkává 5 až 9 s, rozběhne se a skočí do bazénu. Dopad ochladí Vojtu, je-li do 135 jednotek, a nechá na dlažbě u horní "
    "hrany bazénu dvě louže na 9 s.",
    "<b>Louže</b> je neškodná při chůzi. Běh přes louži na dlaždicích znamená uklouznutí: 1,15 s na zemi, prázdný tác a konec šňůry. "
    "Kiosk rozsypané kusy připraví znovu, trpělivost hostů ale běží.",
])
H2("5.7 Konce směny")
T(["Konec", "Podmínka", "Výsledek"], [
    ["Výhra", "V 18:00 je v kasičce aspoň 90 Kč.", "1 až 3 hvězdy (90 / 130 / 170 Kč), Vojta jásá."],
    ["Čas", "V 18:00 je v kasičce méně než 90 Kč.", "Bez hvězd. „Na jeden lístek to je. Na dva ne.“"],
    ["Úpal", "Horko drží 100 po dobu 4 s.", "Okamžitý konec. Vojta se probere pod slunečníkem."],
    ["Padák", "Tři stížnosti.", "Okamžitý konec. Paní Vlasta sebere tác. Dočasně."],
], [0.14, 0.42, 0.44])

H1("6. Ovládání")
P("Hra se ovládá dvěma palci. Levý palec řídí pohyb, pravý tři tlačítka. Žádná gesta, žádné dvojité klepnutí, "
  "žádný text, který by bylo nutné číst během akce.")
T(["Akce", "Dotyk", "Klávesnice (web)", "Chování"], [
    ["Pohyb", "Virtuální joystick vlevo (průměr 120)", "WASD nebo šipky", "Analogový; mrtvá zóna 12 %. Ve vodě se automaticky plave."],
    ["AKCE", "Velké tlačítko vpravo dole (78)", "J nebo mezerník", "Kontextové: u hosta s odpovídající objednávkou podej, u pultu vezmi. Podání má přednost."],
    ["BĚH", "Tlačítko vlevo od AKCE (60), držet", "Shift nebo K, držet", "Rychlost 255 místo 150. Ve vodě nefunguje."],
    ["SNĚZ", "Tlačítko nad AKCÍ (60)", "L", "Sní první nanuk nebo limonádu z tácu. Tlačítko je vidět jen s jedlým kusem na tácu."],
    ["Pauza", "Tlačítko vpravo nahoře (min. 44)", "Esc nebo P", "Zastaví simulaci, nabídne Pokračovat a Znovu (Nastavení od M2)."],
], [0.11, 0.28, 0.19, 0.42])
UL([
    "Tlačítko AKCE mění popisek a ikonu podle toho, co právě udělá (Vezmi / Podej). Když nic udělat nejde, je ztlumené.",
    "Dosah podání je 78 jednotek, dosah pultu také 78. Hráč nemusí mířit přesně; vybere se nejbližší host, kterému lze něco podat.",
    "Joystick má v M1 pevné místo vlevo dole. Plovoucí varianta (objeví se pod palcem) a režim pro leváky jsou plán pro M2.",
    "Na webu se hraje klávesnicí. Gamepad je zapojený (levá páčka, A akce, B/RB/RT běh, X sněz, Start pauza), ale zatím neotestovaný na zařízení.",
])

d.BREAK()
H1("7. Vertikální řez M1: Směna na koupališti")
P("M1 dokazuje, že jádro baví: jedna lokace, jedna směna, kompletní smyčka od objednávky po výsledkovou obrazovku. "
  "Čísla v této kapitole i v kapitole 5 odpovídají souboru <i>src/game/constants.ts</i>, který je zdrojem pravdy.")
d.DRAW(190, pool_map)
S("Tmavé ovály jsou stín, červená čárkovaná linka je obchůzka plavčíka (dohled 190 jednotek), trojúhelník je start Vojty.")
T(["Host", "Kde", "Dýško", "Trpělivost", "Čím je zajímavý"], [
    ["Klára", "Deka nahoře u bazénu", "×1,0", "×1,0 (32 s)", "Perfektní donášky dávají srdíčka a tři příběhové repliky."],
    ["Teta Květa", "Lehátko vpravo nahoře", "×1,2", "×0,9 (28,8 s)", "Nejlepší dýška, ale čeká nerada."],
    ["Pan Opálený", "Pravý okraj bazénu", "×1,0", "×1,0 (32 s)", "Nejdál od kiosku. Nejkratší cesta vede vodou, nejrychlejší po dlažbě."],
    ["Děda Kruh", "Plave uprostřed bazénu", "×1,1", "×1,25 (40 s)", "Obsloužit ho lze jen z vody. Trpělivý."],
    ["Ríša", "Lehátko dole pod bazénem", "×0,5", "×0,8 (25,6 s)", "Poloviční dýško, nejmenší trpělivost. Zdroj stížností."],
], [0.15, 0.22, 0.09, 0.15, 0.39])
H2("Rozhodnutí, která M1 nabízí")
UL([
    "<b>Co vzít na tác:</b> dva nanuky jsou 16 Kč základu, ale druhý se rozteče, když je první host daleko.",
    "<b>Kudy jít:</b> k Opálenému vede cesta vodou (chladí, je pomalá, míjí Dědu) nebo po dlaždicích (rychlá, hřeje, hlídá ji plavčík).",
    "<b>Kdy běžet:</b> běh je bezpečný na trávě a podezřele výhodný na dlažbě, dokud je plavčík na druhé straně bazénu.",
    "<b>Kdy se chladit:</b> skočit do vody cestou, nebo dojít ještě jednu donášku v pásmu Rozpálený, kde jsou nohy nejrychlejší?",
    "<b>Koho obětovat:</b> když hoří dvě objednávky, Ríšovo poloviční dýško za stížnost stojí. Nebo ne, když je to třetí stížnost.",
    "<b>Sníst, nebo donést:</b> snězený nanuk srazí Horko o 40, ale kiosk ho připravuje znovu a hostovi dál ubývá trpělivost. V úpalu je to přesto nejrychlejší záchrana.",
])
H2("Orientační vyvážení")
P("Průměrný základ dýška podle vah výběru je zhruba 8 Kč. Za směnu přijde nejvýš kolem 24 objednávek. Cíl 90 Kč "
  "odpovídá přibližně 12 slušným donáškám, tři hvězdy (170 Kč) vyžadují téměř bezchybnou směnu s držením šňůry. "
  "Hodnoty jsou odhad z konstant; cílová úspěšnost prvního pokusu je 40–60 % a ověří se herními testy v M2.")
H2("Co M1 obsahuje a co ne")
T(["Hotovo v M1", "Odloženo"], [
    ["Engine směny: Horko, objednávky, tác, tání, dýško, šňůra, srdíčka", "Více směn a modifikátory dne (M2)"],
    ["Plavčík, Bomba, louže, uklouznutí, písknutí", "Náhodné události: bouřka, zmrzlinář, výpadek proudu (M2)"],
    ["Pět hostů, kioskářka, čtyři konce směny, výsledková obrazovka", "Uložení postupu, nastavení, zvuk a hudba (M2)"],
    ["Malované pozadí a 2D loutky ve stylu adventur konce 90. let, HUD, dotyk i klávesnice", "Mapa léta, vybavení, pohlednice, scény s Klárou (M3)"],
    ["Testy enginu přes node:test (horko, obsluha, směna)", "Tutoriál vedený hláškami paní Vlasty (M2)"],
], [0.5, 0.5])

H1("8. Progrese")
P("Progrese je návrh pro milníky M3 až M5. Stojí na čtyřech měnách, z nichž každá odpovídá jinému důvodu hrát "
  "a žádná se nedá koupit za skutečné peníze.")
T(["Měna", "Jak se získává", "K čemu je", "Motivace"], [
    ["Spropitné (Kč)", "Donášky během směny.", "Vybavení a spotřební drobnosti.", "Chci být silnější."],
    ["Hvězdy", "1–3 za vyhranou směnu podle kasičky.", "Odemykají další lokace na mapě léta.", "Chci vidět, co je dál."],
    ["Srdíčka", "Perfektní donášky Kláře, nejvýš 3 za směnu.", "Odemykají příběhové scény s Klárou.", "Chci vědět, jak to dopadne."],
    ["Pohlednice", "Úkoly směn a skryté momenty.", "Sběratelské album s texty.", "Chci mít všechno."],
], [0.16, 0.30, 0.30, 0.24])
H2("Vybavení (návrh hodnot)")
T(["Vybavení", "Cena", "Účinek", "Odemčení"], [
    ["Kšiltovka", "60 Kč", "Přírůstek Horka ze slunce −15 %.", "Od začátku"],
    ["Žabky", "90 Kč", "Dlaždice nepřidávají Horko.", "Po 2. směně koupaliště"],
    ["Mokrý ručník", "120 Kč", "Po vylezení z vody 4 s bez přírůstku Horka.", "Kemp"],
    ["Chladicí taška", "150 Kč", "Tání na tácu −30 %.", "Kemp"],
    ["Větší tác", "220 Kč", "Kapacita 3 kusy místo 2.", "Tábor"],
    ["Zvonek na kolo", "180 Kč", "Dav na pouti uhýbá z cesty.", "Pouť"],
    ["Slamák od tety Květy", "příběh", "Stín chladí o třetinu rychleji.", "3 hvězdy ve všech směnách koupaliště"],
], [0.22, 0.10, 0.40, 0.28])
P("Do směny si Vojta bere nejvýš <b>dva</b> kusy vybavení. Vybavení neruší jádro: Horko dál roste, jen se mění, "
  "které riziko si hráč může dovolit. Tři hvězdy musí být dosažitelné i bez vybavení.")
H2("Hvězdy a mapa léta")
T(["Lokace", "Potřebné hvězdy", "Směn", "Hvězd k zisku"], [
    ["1 · Koupaliště U Tří vrb", "0", "5", "15"],
    ["2 · Kemp Borůvka", "6", "5", "15"],
    ["3 · Tábor Stříbrná šipka", "15", "5", "15"],
    ["4 · Rybník Žabák", "26", "5", "15"],
    ["5 · Pouť na návsi", "38", "5", "15"],
    ["6 · Letní kino", "50", "5", "15"],
], [0.40, 0.22, 0.16, 0.22])
P("Prahy rostou pomaleji než nabídka hvězd: k odemčení další lokace stačí zhruba dvě hvězdy na směnu, takže hráč "
  "nemusí být dokonalý, ale nemůže lokace jen proběhnout na jednu hvězdu.")
H2("Srdíčka a scény s Klárou")
P("Každá lokace má tři scény (za 3, 8 a 13 srdíček získaných v dané lokaci). Scény jsou krátké, nejvýš šest replik, "
  "a dají se přeskočit. Počet scén rozhoduje o variantě epilogu, viz <i>docs/story-bible.md</i>.")

H1("9. Ekonomika")
T(["Tok", "Zdroj", "Odtok", "Pojistka"], [
    ["Spropitné", "90–170 Kč za vyhranou směnu, i prohraná směna dává vydělané Kč.", "Vybavení 60–220 Kč, opakovatelné drobnosti.", "Opakování směny dává jen rozdíl proti osobnímu rekordu."],
    ["Hvězdy", "Nejvýš 3 za směnu, celkem 90.", "Neutrácejí se, jen se počítají.", "Práh další lokace je vždy splnitelný na 2 hvězdy za směnu."],
    ["Srdíčka", "Nejvýš 3 za směnu.", "Neutrácejí se.", "Scény se odemykají součtem, nikdy se neztrácí."],
    ["Pohlednice", "1 za splněný úkol směny, 6 skrytých.", "Neutrácejí se.", "Úkoly jsou vidět předem, skryté mají nápovědu."],
], [0.14, 0.32, 0.26, 0.28])
UL([
    "<b>Žádné mikrotransakce</b> v návrhu jádra: žádná prémiová měna, energie ani reklama za odměnu.",
    "<b>Opakovatelné drobnosti</b> (návrh): opalovací krém 15 Kč (první minuta směny s polovičním sluncem), láhev vody 20 Kč (jedno ochlazení −30 bez snězení zboží).",
    "<b>Příběhový nákup:</b> dva lístky do letního kina stojí 90 Kč, tedy přesně cíl první směny. Lístky jsou příběhový předmět, ne měna.",
    "<b>Tempo:</b> první vybavení si hráč koupí po první vyhrané směně, poslední kolem páté lokace. Kasička se nikdy nenuluje.",
    "<b>Obtížnost:</b> cíle směn rostou v rámci lokace (návrh 90 / 100 / 110 / 120 / 130 Kč), vybavení a znalost tras růst vyrovnávají.",
])

H1("10. Kampaň: šest lokací jednoho léta")
P("Smyšlené městečko <b>Kapří Lhota</b> leží u říčky <b>Šplouchavky</b>. Každá lokace je jedna kapitola příběhu "
  "a pět směn. Jádro zůstává: někdo něco chce, Vojta to donese, Horko roste. Každá lokace k tomu přidává jeden zvrat, "
  "který mění čtení mapy.")
d.DRAW(92, location_strip)
T(["Lokace", "Co se roznáší", "Zvrat mechaniky", "Strážce pravidel", "Chlazení"], [
    ["1 · Koupaliště U Tří vrb", "Nanuk, limonáda, langoš z kiosku", "<b>Bazén jako zkratka.</b> Voda chladí a zkracuje cestu, dlaždice hlídá plavčík, Bomba dělá louže.", "Pan Píšťala, plavčík", "Bazén, slunečníky, markýza"],
    ["2 · Kemp Borůvka", "Špekáček, malinovka, meloun", "<b>Polední klid a oheň.</b> Zóny spících kempařů, kde běh budí; stanové šňůry; špekáčky si Vojta opéká sám a hlídá okno „akorát“.", "Pan Kolík, správce kempu", "Sprcha na žeton, stín borovic"],
    ["3 · Tábor Stříbrná šipka", "Čaj z várnice, chleba s máslem, meloun", "<b>Pohyblivé cíle a nástup.</b> Oddíly se přesouvají mezi stanovišti; na povel „Nástup!“ musí všichni 3 s stát; čaj při běhu šplíchá.", "Hlavní vedoucí Bobr", "Umývárna, les"],
    ["4 · Rybník Žabák", "Limonáda, rybí bageta, nanuk", "<b>Šlapadlo.</b> Vojta rozváží po vodě: setrvačnost, vlny, rákosí. Rybáři chtějí klid, kachny kradou z tácu.", "Kapitán Bidlo, půjčovna", "Skok do vody, vrby na břehu"],
    ["5 · Pouť na návsi", "Cukrová vata, jablko v karamelu, limonáda", "<b>Dav a kolotoč.</b> Proudy lidí brzdí cestu, hosty na atrakcích lze obsloužit jen při zastávce. Ríša roznáší z konkurenčního stánku.", "Pan Cukrkandl, principál", "Kašna, stín kolotoče"],
    ["6 · Letní kino", "Limonáda, pražená kukuřice, nanuk", "<b>Tma a ticho.</b> Běh dělá hluk, kužel projektoru se nesmí křížit, přestávka mezi kotouči je špička. Dusno před bouřkou.", "Paní Baterková, uvaděčka", "Větrák u kabiny, první kapky"],
], [0.17, 0.17, 0.36, 0.15, 0.15])
H2("Stavba lokace: pět směn")
T(["Směna", "Role", "Příklad na koupališti"], [
    ["1 · Seznámení", "Představí zvrat lokace v klidném tempu.", "„První den“: základní pravidla, vedení hláškami paní Vlasty."],
    ["2 · Přitvrzení", "Více objednávek, první modifikátor dne.", "„Vlna veder“: slunce hřeje o čtvrtinu víc, jeden slunečník navíc."],
    ["3 · Zvláštní den", "Jedno pravidlo se dočasně změní.", "„Dětský den“: dva skokani, dvojnásobek louží i cáknutí."],
    ["4 · Zkouška", "Strážce pravidel je přísnější.", "„Kontrola“: plavčík má větší dohled a kratší pauzu mezi písknutími."],
    ["5 · Tropický den", "Finále lokace, všechno naráz.", "„Tropická sobota“: plno hostů, šest míst, cíl 130 Kč."],
], [0.2, 0.36, 0.44])
H2("Příběhová linka")
P("Vojta si v první kapitole vydělá na dva lístky do letního kina. Promítačka se ale porouchá a promítání se odkládá. "
  "Léto pak Vojtu i Kláru vede přes kemp, tábor, rybník a pouť, kde lístky málem skončí v tombole. Finále je poslední "
  "prázdninová sobota v letním kině: Vojta nejdřív obslouží celé hlediště a teprve potom si sedne. Léto končí první "
  "bouřkou. Podrobnosti, scény a hlášky jsou v <i>docs/story-bible.md</i>.")

H1("11. Postavy a archetypy")
P("Postavy jsou původní. Jména jsou mluvicí a přehnaná, aby bylo zřejmé, že nejde o skutečné lidi. Humor míří na "
  "roli a situaci, nikdy na tělo, věk nebo původ.")
T(["Postava", "Archetyp", "Role ve hře", "Typická hláška"], [
    ["Vojta Kadlec (16)", "Brigádník, který to myslí vážně", "Hrdina. Roznáší, potí se, komentuje vlastní trapasy.", "„Jsem rychlej, protože hořím.“"],
    ["Klára (16)", "Holka s knížkou", "První láska. Zdroj srdíček a příběhových scén. Neteř tety Květy.", "„V sobotu je letní kino. Jen tak říkám.“"],
    ["Ríša (17)", "Frajer se zrcadlovkami", "Rival. Poloviční dýško, malá trpělivost. Na pouti soupeř v roznášce.", "„Dýško? Rada zní: zrychli.“"],
    ["Pan Píšťala", "Plavčík a správce", "Strážce pravidel koupaliště. Píská za běh po dlaždicích.", "„Neběhat kolem bazénu!“"],
    ["Paní Vlasta", "Kioskářka", "Připravuje zboží, vede tutoriál, suše glosuje. Vojtova šéfová.", "„Kečup je za příplatek. Úsměv taky.“"],
    ["Teta Květa", "Teta se slamákem", "Nejlepší dýška, nejhlasitější pochvaly. Nenápadně dohazuje.", "„Díky, zlatíčko!“"],
    ["Pan Opálený", "Tatínek, co usnul na slunci", "Host na vzdáleném konci. Táta Bomby.", "„No konečně něco studenýho.“"],
    ["Děda Kruh", "Děda v nafukovacím kruhu", "Host uprostřed bazénu. Trpělivý, obsluha jen z vody.", "„To je servis jak u moře.“"],
    ["Bomba (9)", "Kluk, co skáče bomby", "Chodící událost: cáknutí chladí, louže kloužou.", "„Bombááá!“"],
], [0.18, 0.20, 0.36, 0.26])
H2("Postavy dalších lokací")
T(["Postava", "Lokace", "Role"], [
    ["Pan Kolík", "Kemp Borůvka", "Správce kempu. Hlídá polední klid a rovné řady stanů. Stížnosti zapisuje do sešitu."],
    ["Toník Tříakord", "Kemp Borůvka", "Kytarista u ohně. Umí tři akordy a všechny písničky na ně."],
    ["Manželé Plachtovi", "Kemp Borůvka", "Staví stan celé léto. Jejich šňůry jsou všude."],
    ["Hlavní vedoucí Bobr", "Tábor Stříbrná šipka", "Megafon, nástupy, bodování. Všechno je u něj „bojovka“."],
    ["Paní Vařečková", "Tábor Stříbrná šipka", "Kuchařka. Várnice čaje je její svátost."],
    ["Oddíly Sršni a Rosničky", "Tábor Stříbrná šipka", "Pohybliví zákazníci. Sršni spěchají, Rosničky zpívají."],
    ["Kapitán Bidlo", "Rybník Žabák", "Majitel půjčovny šlapadel. Mluví jako na moři, vyplul nejdál k hrázi."],
    ["Pan Splávek", "Rybník Žabák", "Rybář. Chce ticho a klidnou hladinu."],
    ["Labuť Generál", "Rybník Žabák", "Hlídá zátoku. Nesyčí, jen se dívá."],
    ["Pan Cukrkandl", "Pouť na návsi", "Principál pouti. Všechno je u něj „největší na světě“."],
    ["Pan Cívka", "Letní kino", "Promítač. Film má na třech kotoučích a jeden vždycky hledá."],
    ["Paní Baterková", "Letní kino", "Uvaděčka s baterkou. Svítí na každého, kdo ruší."],
    ["Paní Hlásná", "Celá Kapří Lhota", "Hlas místního rozhlasu. Uvádí každou směnu."],
    ["Šimon", "Mimo obraz", "Vojtův kamarád u moře. Adresát pohlednic."],
], [0.24, 0.24, 0.52])

H1("12. UI a HUD")
d.DRAW(232, hud_mock)
T(["Oblast", "Prvek", "Co ukazuje"], [
    ["Vlevo nahoře", "Teploměr Horko", "Čtyři barevná pásma, jezdec, název pásma. V úpalu pulzuje a ukazuje odpočet."],
    ["Vlevo nahoře", "Tác", "Dvě pozice s ikonou zboží; výplň ukazuje čerstvost, pod 30 % bliká."],
    ["Uprostřed", "Hodiny směny", "13:00 až 18:00; posledních 30 minut herního času zčervenají."],
    ["Uprostřed", "Kasička", "Vydělané Kč a cíl; po splnění cíle se rozsvítí první hvězda."],
    ["Vpravo nahoře", "Srdíčka", "Tři pozice, plní se při perfektní donášce Kláře."],
    ["Vpravo nahoře", "Stížnosti", "Tři pozice; třetí znamená padáka. Při druhé se panel zachvěje."],
    ["Vpravo nahoře", "Pauza", "Dotykový cíl aspoň 44 bodů."],
    ["Nad hosty", "Bublina objednávky", "Ikona zboží, kroužek trpělivosti (zelená, žlutá, červená), stav: připravuje se / hotovo / na cestě."],
    ["Nad postavou", "Hláška", "Jeden šedý pruh se strojopisem naráz, 2,6 s, nejvýš 44 znaků."],
    ["Dole", "Ovládání", "Joystick 120, AKCE 78, BĚH a SNĚZ 60, rozestup 12."],
], [0.18, 0.22, 0.60])
H2("Obrazovky")
d.DRAW(58, flow([
    ("Titul", "Hrát, Nastavení"), ("Mapa léta", "lokace a směny"), ("Rozhlas", "zadání směny"),
    ("Směna", "HUD"), ("Výsledek", "Kč, hvězdy, hláška"), ("Večer", "nákup, album"),
], None, [SUN, GRASS, SEA, WATER, DEEP, BERRY]))
UL([
    "<b>Výsledková obrazovka</b> ukazuje příčinu konce, kasičku proti cíli, hvězdy, donášky, stížnosti, nejdelší šňůru, nejvyšší Horko, písknutí a uklouznutí a jednu hlášku.",
    "<b>Panely a HUD</b> jsou šedé poloprůhledné pruhy (Panel) s téměř ostrými rohy a strojopisem jako repliky v adventurách. Tlačítka mají spodní hranu a při stisku se o ni zamáčknou.",
    "<b>Text v akci</b> je nejvýš jeden řádek. Všechno důležité má ikonu a barvu, text je jen potvrzení.",
    "M1 má titul, směnu, pauzu a výsledek. Mapa léta, rozhlas a večer přijdou v M2 a M3.",
])

H1("13. Art direction a animace")
P("Hra vypadá jako ručně malovaná česká adventura z konce 90. let: pozadí je jeden malovaný obraz se znatelným "
  "tahem štětce a jemným rastrem, postavy jsou karikatury s protáhlými končetinami a velkými nosy, s tenkou tmavou "
  "linkou a měkkým stínováním. Předlohou stylu jsou obrázky v <i>docs/images</i>; postavy, místa a scény jsou vlastní. "
  "Repliky se ukazují v šedém poloprůhledném pruhu se strojopisným písmem.")
H2("Paleta")
d.DRAW(164, swatches(PALETTE, list(PALETTE.keys()), 5))
H2("Ukazatele, pásma Horka a zboží")
d.DRAW(44, swatches({**METERS, **HEAT_COLORS}, list(METERS.keys()) + list(HEAT_COLORS.keys()), 9))
d.DRAW(44, swatches(ITEM_COLORS, list(ITEM_COLORS.keys()), 9))
S("Hodnoty odpovídají <i>src/ui/theme.ts</i> (COLORS, METERS, HEAT_COLORS, ITEM_COLORS, LOCATION_ACCENTS). Akcenty lokací jsou v kapitole 10.")
H2("Postavy")
UL([
    "<b>Loutky z dílů:</b> Vojta, plavčík a Bomba se skládají z trupu, ruky, nohy a hlavy ve čtyřech výrazech. Díly se otáčejí kolem kloubů (krk, rameno, kyčel); kotvy jsou v <i>src/render/rigs.ts</i>.",
    "<b>Hosté a kioskářka</b> jsou celé malované obrázky v pozici (sedí, leží, plave v kruhu); náladu ukazuje poskok, mávnutí nebo zavrtění.",
    "<b>Pipeline:</b> <i>tools/assets/generate.sh</i> vygeneruje sady dílů a pozadí podle stylové předlohy, <i>sprites.py</i> je rozstříhá, ořízne hlavy u krku a zapíše velikosti, <i>rig_preview.py</i> složí náhled loutek bez prohlížeče.",
    "<b>Silueta na prvním místě:</b> každou postavu určuje jeden rekvizit: píšťalka, slamák, zrcadlovky, nafukovací kruh, tác, knížka.",
    "<b>Výšky:</b> Vojta 150, Klára 146, Bomba 104, plavčík 172 herních jednotek. Postavy v hloubce scény se zmenšují až na 80 %.",
    "<b>Karikatura bez posměchu:</b> nosy, uši a protáhlé končetiny přehání styl u všech stejně; vtip nikdy nestojí na tom, jak kdo vypadá. Pan Opálený je vtipný tím, že usnul.",
])
H2("Animace")
P("Póza postavy je <b>čistá funkce stavu</b>: ze stavu postavy (stav, čas ve stavu, fáze kroku, squash) se každý snímek "
  "spočítají úhly kloubů. Nejsou žádné klipy ani přechodové stromy, takže animace je deterministická a testovatelná.")
T(["Stav", "Póza", "Důraz"], [
    ["Chůze / běh", "Fáze kroku řídí nohy a protipohyb rukou; tác drží rovinu.", "V běhu náklon vpřed a delší krok."],
    ["Plavání", "Trup napůl pod hladinou, tác nad hlavou.", "Kruhy na vodě ve 2D vrstvě."],
    ["Uklouznutí", "Nohy vpřed, tác letí.", "Squash při dopadu, otřes kamery 5."],
    ["Písknutí", "Vojta ztuhne v půlkroku, plavčík ukazuje prstem.", "Otřes kamery 4, hláška."],
    ["Jídlo", "Ruka k ústům, 0,75 s.", "Obláček úlevy, teploměr skočí dolů."],
    ["Úpal a kolaps", "Vrávorání, pak pomalý sed.", "Kapky potu každých 0,25 s, tetelení vzduchu."],
    ["Nálady hostů", "Mávání při objednávce, radost, mračení.", "1,8 s, pak návrat do klidu."],
], [0.2, 0.46, 0.34])
UL([
    "<b>Squash a stretch</b> na všem, co dopadá, bere nebo podává. Krátké (do 0,2 s) a nikdy nemění herní kolizi.",
    "<b>2D efekty:</b> kapky, cáknutí, letící dýško s částkou, srdíčko, roztékající se nanuk, louže s odleskem.",
    "<b>Světlo:</b> slunce je namalované v pozadí; stíny postav jsou 2D elipsy. Denní doba posouvá odstín oblohy od poledne k podvečeru.",
    "<b>Písmo:</b> repliky, HUD a čísla ve hře strojopisem Courier Prime na šedém pruhu; nabídky a tlačítka Baloo 2 a Nunito.",
])

H1("14. Zvuk a hudba")
P("Zvuk je naplánován na M2. Léto má znít dřív, než je vidět: cikády, šplouchání, vzdálený rozhlas.")
T(["Vrstva", "Obsah", "Pravidlo"], [
    ["Hudba", "Lehká kytara, ukulele, foukací harmonika, perkuse. Jeden motiv na lokaci.", "Tempo a hustota aranže rostou s pásmem Horka; v úpalu se hudba rozladí a ztlumí."],
    ["Atmosféra", "Cikády, děti, šplouchání, vítr v topolech, hlášení rozhlasu.", "Cikády sílí s Horkem. Ve vodě je zvuk přidušený."],
    ["Efekty hry", "Cinknutí dýška, píšťalka, šplouchnutí, uklouznutí, syčení langoše, zvonek kiosku.", "Každá herní událost enginu má právě jeden zvuk."],
    ["Hlasy", "Krátké nesrozumitelné slabiky podle postavy místo dabingu.", "Text je v bublině; hlas nese náladu, ne význam."],
    ["Výstraha", "Tlukot srdce a pískání v uších v úpalu, tikání při docházející trpělivosti.", "Vždy spolu s vizuálním signálem, nikdy samostatně."],
], [0.16, 0.44, 0.40])
UL([
    "Píšťalka pana Píšťaly je nejhlasitější zvuk ve hře a má vlastní posuvník hlasitosti.",
    "Šňůra donášek stoupá po tónech stupnice; přerušení zahraje krátký sestupný tón.",
    "Všechna hudba a zvuky jsou původní. Žádné převzaté písně ani znělky.",
    "Na telefonu hra respektuje tichý režim a umí běžet úplně bez zvuku.",
])

H1("15. Přístupnost")
T(["Oblast", "Opatření"], [
    ["Zrak a barvy", "Pásma Horka se liší barvou, názvem i polohou jezdce. Trpělivost je barva i úbytek kroužku. Režim pro barvoslepé mění paletu pásem a přidává vzory."],
    ["Čitelnost", "Nejmenší text 12 bodů, vysoký kontrast Písek na Hlubině, obrysy postav. Volitelně větší bubliny."],
    ["Motorika", "Tři tlačítka, cíle 60–78 bodů. Volitelně přepínací běh místo držení, plovoucí joystick, režim pro leváky, nastavitelná velikost ovládání."],
    ["Sluch", "Každý zvukový signál má vizuální dvojníka (písknutí = ikona a otřes, úpal = pulz okraje). Vibrace lze vypnout."],
    ["Pohyb obrazu", "Otřesy kamery a tetelení vzduchu lze vypnout. Žádné rychlé blikání."],
    ["Obtížnost", "Režim Pohoda: Horko roste o 30 % pomaleji a trpělivost je o 25 % delší; hvězdy se počítají stejně. Režim Tropy pro zkušené."],
    ["Čtení", "Akce nevyžaduje čtení. Hlášky jsou ozdoba. Texty scén lze krokovat vlastním tempem."],
    ["Děti", "Žádné nákupy, odkazy ven, reklamy ani sběr dat. Pauza kdykoli, směna se dá hned opakovat."],
], [0.2, 0.8])

d.BREAK()
H1("16. Technická architektura")
P("Herní logika je čistý TypeScript bez závislosti na React Native. Vykreslení jen čte stav. Díky tomu se engine "
  "testuje v Node bez emulátoru a stejný kód běží na iOS, Androidu i webu.")
d.DRAW(128, layers)
T(["Část", "Soubor", "Odpovědnost"], [
    ["Konstanty", "src/game/constants.ts", "Všechna čísla vyvážení, pozice, texty hlášek. Zdroj pravdy pro tento dokument."],
    ["Typy", "src/game/types.ts", "GameState, Actor, Order, Input, GameEvent, ShiftResult."],
    ["Náhoda", "src/game/rng.ts", "Deterministický generátor se semínkem uloženým ve stavu."],
    ["Svět", "src/game/world.ts", "Povrchy (tráva, dlažba, voda), stín, vzdálenosti, fronta událostí, hlášky, efekty."],
    ["Horko", "src/game/heat.ts", "Přírůstek Horka, pásma, odpočet úpalu."],
    ["Objednávky", "src/game/orders.ts", "Vznik objednávek, příprava, tání, podání, dýško, srdíčka."],
    ["Postavy", "src/game/npc.ts", "Plavčík, Bomba, louže."],
    ["Animace", "src/game/animation.ts", "Fáze kroku, squash, otáčení. Vstup pro pózy."],
    ["Engine", "src/game/engine.ts", "createGame, step, drainEvents, konce směny."],
    ["Smyčka", "src/hooks", "useGameLoop (requestAnimationFrame), useFrame."],
    ["Loutky", "src/render", "pose.ts (čistá póza), rig.ts (skládání dílů), cast.ts (plynulé dotažení póz), Puppet.tsx."],
    ["2D a UI", "src/render, src/ui", "Svět, efekty, bubliny, HUD, Joystick, Button, Panel, theme.ts."],
    ["Testy", "tests/*.test.ts", "node:test: horko, obsluha, směna, pózy, skládání loutek."],
], [0.15, 0.27, 0.58])
CODE("const state = createGame({ seed });<br/>"
     "step(state, input, 1 / 60);<br/>"
     "const events = drainEvents(state);")
UL([
    "<b>Stav v refu:</b> GameState žije mimo React stav. Komponenty se překreslují ze smyčky, ne z každé změny pole.",
    "<b>Pevný krok 60 Hz:</b> čas snímku se střádá a odbavuje po krocích 1/60 s, nejvýš 5 kroků na snímek. Pomalý telefon zpomalí obraz, ne pravidla.",
    "<b>Události:</b> engine nic nepřehrává ani nekreslí. Vrací seznam GameEvent (objednávka, hotovo, podání, srdíčko, stížnost, roztátí, pásmo, písknutí, uklouznutí, skok do vody, cáknutí, hláška, otřes, konec) a vrstvy nad ním na ně reagují.",
    "<b>Determinismus:</b> stejné semínko a stejné vstupy dají stejnou směnu. To umožní denní výzvu a záznam směny.",
    "<b>Data místo kódu:</b> další lokace jsou popis mapy, hostů, zboží a zvratu; engine dostane rozšiřující body, ne kopie.",
    "<b>Kontrola:</b> npm run check spouští typovou kontrolu, lint a testy. Dokumenty generují npm run docs:gdd a docs:story.",
])

H1("17. Milníky a roadmapa rozšíření")
T(["Milník", "Obsah", "Hotovo, když"], [
    ["M1 · Vertikální řez (hotovo)", "Jedna lokace, jedna směna, kompletní smyčka, malované 2D postavy, HUD, dotyk a klávesnice, testy enginu.", "Směna se dá vyhrát i prohrát všemi čtyřmi způsoby a hráč chce hrát znovu."],
    ["M2 · Obsah koupaliště", "Pět směn s modifikátory, náhodné události, tutoriál paní Vlasty, zvuk a hudba, uložení, nastavení a přístupnost.", "Koupaliště vydrží hodinu hraní bez opakování."],
    ["M3 · Meta-progrese a mapa léta", "Mapa léta, hvězdy, vybavení, večerní obrazovka, pohlednice, první scény s Klárou, rozhlas.", "Hráč má důvod vrátit se ke směně kvůli hvězdě, věci nebo scéně."],
    ["M4 · Lokace 2–3", "Kemp Borůvka a Tábor Stříbrná šipka, rozšiřující body enginu, nové zboží a postavy.", "Zvraty obou lokací mění trasy, ne jen kulisy."],
    ["M5 · Lokace 4–6 a finále", "Rybník Žabák, Pouť na návsi, Letní kino, epilog a jeho varianty.", "Kampaň se dá dohrát od první směny po titulky."],
    ["M6 · Vydání", "Ladění obtížnosti, výkon na slabších telefonech, lokalizace, obchody, podklady pro hodnocení.", "Stabilních 60 snímků na cílových zařízeních a schválení v obchodech."],
], [0.24, 0.44, 0.32])
H2("Roadmapa po vydání")
T(["Rozšíření", "Popis", "Co musí jádro umět už teď"], [
    ["Denní výzva „Tropický den“", "Jedna směna denně se stejným semínkem pro všechny, tabulka přátel.", "Determinismus enginu, záznam vstupů."],
    ["Lokální kooperace", "Dva brigádníci na jednom zařízení nebo dvou ovladačích; druhou postavou je Klára.", "Více hráčů ve stavu, sdílený kiosk, vlastní Horko."],
    ["Zimní speciál", "Kluziště a svařený mošt pro děti: ukazatel Zima místo Horka, obrácená logika.", "Ukazatel jako vyměnitelný modul."],
    ["Nekonečná směna", "Směna bez konce se zrychlujícími objednávkami, hraje se na rekord.", "Plynulé škálování intervalu objednávek."],
    ["Editor směn", "Vlastní rozmístění hostů a stínů, sdílení kódem.", "Lokace jako data."],
    ["Lokalizace", "Slovenština, angličtina, němčina, polština.", "Texty v datech, limity délky z bible."],
], [0.24, 0.44, 0.32])

H1("18. Rizika")
T(["Riziko", "Dopad", "Opatření"], [
    ["Jádro se okouká po pár směnách.", "Vysoký", "Každá lokace přidává zvrat, každá směna modifikátor. M2 ověří hodinu hraní na jedné lokaci dřív, než vzniknou další."],
    ["Horko je vnímáno jen jako trest.", "Vysoký", "Pásmo Rozpálený zřetelně zrychluje, chlazení je vždy na dosah. Sledovat, kolik času hráči tráví v jednotlivých pásmech."],
    ["Dotykové ovládání je nepřesné.", "Vysoký", "Jen tři tlačítka, velkorysé dosahy, kontextová AKCE, velký joystick. Testy na malých telefonech od M1."],
    ["Výkon mnoha obrázků nad React Native.", "Střední", "Loutka má šest dílů, hosté jeden obrázek, pozadí jeden JPEG. Měřit na slabém Androidu v každém milníku."],
    ["Čitelnost při čtyřech objednávkách naráz.", "Střední", "Ikony místo textu, jedna hláška naráz, barvy bublin podle stavu, zvýraznění hosta, kterému lze podat."],
    ["Rozsah šesti lokací.", "Střední", "Lokace jako data nad společným enginem. Pořadí M4 a M5 dovoluje vydat i se čtyřmi lokacemi a zbytek doplnit."],
    ["Tón sklouzne k posměchu nebo k nevhodnému obsahu.", "Střední", "Hranice humoru a kontrolní seznam ve story bible platí pro každý text i animaci."],
    ["Podobnost s existujícími díly.", "Střední", "Původní postavy, jména i scény. Žádné reálné značky, osoby ani obce. Revize před vydáním."],
    ["Vyvážení se rozejde s dokumenty.", "Nízký", "Zdroj pravdy je constants.ts; tento dokument se při změně čísel vygeneruje znovu."],
    ["Obtížnost je pro děti příliš vysoká.", "Střední", "Režim Pohoda, okamžité opakování, laskavé prohry, cíl první směny nastavený na úspěch do tří pokusů."],
], [0.30, 0.10, 0.60])
Q("„Zítra je taky den. A taky vedro.“")

OUTPUT = sys.argv[1] if len(sys.argv) > 1 else str(DOCS / "Horke-leto-GDD.pdf")
d.build(OUTPUT, "Game Design Document", "Game Design Document", cover, VERSION)
