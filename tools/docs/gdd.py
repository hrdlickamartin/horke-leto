import sys
from reportlab.lib import colors
from brand import (
    Doc, DOCS, summer_cover, flow, label_box, arrow, C, accent, PALETTE, LOCATION_ACCENTS,
    DEEP, SEA, INK, SUN, SUN_LIGHT, SAND, TOWEL, HAZE, GRASS, GRASS_DARK, WATER, WATER_LIGHT, MELON, BERRY,
    TILE, WOOD, HEAT, is_light,
)

VERSION = "v0.2"

d = Doc()
H1, H2, P, S, Q, UL, T, CODE = d.H1, d.H2, d.P, d.S, d.Q, d.UL, d.T, d.CODE

CHAPTERS = [
    "Přehled a vize", "Pilíře designu", "Cílová skupina", "Hlavní herní smyčka", "Mechaniky",
    "Ovládání: dotyk, myš a klávesnice", "Progrese", "Ekonomika předmětů", "Kampaň, kapitoly a lokace",
    "Řešení kapitoly 1", "Postavy a archetypy", "UI a HUD", "Art direction a animace", "Zvuk a hudba",
    "Přístupnost", "Technická architektura", "Milníky a roadmapa rozšíření", "Rizika",
]


def chapter(n):
    H1(f"{n}. {CHAPTERS[n - 1]}")


SEASON = [
    ("koupaliste", "1 · Kino v ohrožení", "M1 hotovo"),
    ("kemp", "2 · Noc v kempu", "M3 návrh"),
    ("tabor", "3 · Tábor", "M4 návrh"),
    ("pout", "4 · Pouť na návsi", "M5 návrh"),
    ("rybnik", "5 · Rybářské závody", "M5 návrh"),
    ("letniKino", "6 · Poslední sobota", "M6 návrh"),
]

SCENES_K1 = [
    ("koupaliste", "Koupaliště U Tří vrb", "od začátku"),
    ("letniKino", "Letní kino", "cil_kino"),
    ("kemp", "Kemp Borůvka", "cvak_mluvil"),
    ("rybnik", "Rybník Žabák", "cvak_mluvil"),
]


def cover(c, doc):
    summer_cover(c, "Game Design Document", "Point-and-click adventura o jednom horkém létě, letním kině a první lásce.",
                 "„Dva? To se šikne.“", f"Verze {VERSION[1:]} · kapitola 1 hratelná · 28. 11. 2026")


def strip(entries, compact=False):
    def draw(c, w, h):
        gap = 6
        n = len(entries)
        bw = (w - gap * (n - 1)) / n
        for i, (key, name, note) in enumerate(entries):
            x = i * (bw + gap)
            c.setStrokeColor(INK)
            c.setLineWidth(1.2)
            c.setFillColor(accent(key, 0))
            c.roundRect(x, 16, bw, h - 16, 6, stroke=1, fill=1)
            c.setFillColor(accent(key, 1))
            c.rect(x, 16, bw, 12, stroke=1, fill=1)
            c.setFillColor(SAND)
            if compact:
                number, title = name.split(" · ")
                c.setFont("Display", 17)
                c.drawCentredString(x + bw / 2, h - 24, number)
                c.setFont("Sans-Bold", 7.4)
                c.drawCentredString(x + bw / 2, h - 38, title)
            else:
                c.setFont("Display", 10)
                c.drawCentredString(x + bw / 2, h - 26, name)
            c.setFillColor(INK)
            c.setFont("Sans-Bold", 6.8)
            c.drawCentredString(x + bw / 2, 19, note)
            if not compact:
                c.setFont("Sans", 6.4)
                c.drawCentredString(x + bw / 2, 4, LOCATION_ACCENTS[key][3])
    return draw


def screen_mock(c, w, h):
    gap = 14
    sw = (w - gap) / 2
    bar = 26
    sh = h - bar - 14

    def scene(x0):
        c.setStrokeColor(INK)
        c.setLineWidth(1.4)
        c.setFillColor(WATER_LIGHT)
        c.rect(x0, 14 + bar, sw, sh, stroke=1, fill=1)
        c.setFillColor(GRASS)
        c.rect(x0, 14 + bar, sw, sh * 0.55, stroke=0, fill=1)
        c.setFillColor(TILE)
        c.rect(x0 + sw * 0.34, 14 + bar + sh * 0.18, sw * 0.42, sh * 0.26, stroke=0, fill=1)
        c.setFillColor(WATER)
        c.rect(x0 + sw * 0.37, 14 + bar + sh * 0.21, sw * 0.36, sh * 0.2, stroke=0, fill=1)
        c.setFillColor(WOOD)
        c.rect(x0 + 8, 14 + bar + sh * 0.5, 40, 34, stroke=1, fill=1)
        for i, label in enumerate(["Menu", "Mapa", "Oko", "Místa"]):
            bx = x0 + sw - 6 - (i + 1) * 30 - i * 3
            c.setFillColor(colors.Color(0.25, 0.25, 0.25, alpha=0.85))
            c.rect(bx, 14 + bar + sh - 18, 30, 13, stroke=0, fill=1)
            c.setFillColor(colors.white)
            c.setFont("Sans", 6.2)
            c.drawCentredString(bx + 15, 14 + bar + sh - 14, label)
        c.setFillColor(SUN)
        c.setStrokeColor(INK)
        c.setLineWidth(1)
        px, py = x0 + sw * 0.25, 14 + bar + sh * 0.2
        c.roundRect(px - 5, py, 10, 30, 4, stroke=1, fill=1)
        c.circle(px, py + 36, 6, stroke=1, fill=1)
        return px, py

    px, py = scene(0)
    c.setFillColor(colors.Color(0.25, 0.25, 0.25, alpha=0.85))
    c.rect(54, py + 48, 150, 26, stroke=0, fill=1)
    c.setFillColor(SUN_LIGHT)
    c.setFont("Sans-Bold", 6.4)
    c.drawString(59, py + 65, "Paní Vlasta:")
    c.setFillColor(colors.white)
    c.setFont("Sans", 6.4)
    c.drawString(59, py + 54, "Co to bude? Rychle, roztaje mi i pult.")
    c.setFillColor(colors.Color(0.25, 0.25, 0.25, alpha=0.85))
    c.rect(sw * 0.6, 14 + bar + 6, 74, 12, stroke=0, fill=1)
    c.setFillColor(colors.white)
    c.setFont("Sans", 6.2)
    c.drawString(sw * 0.6 + 4, 14 + bar + 10, "Převlékací kabinky")
    c.setFillColor(colors.Color(0.16, 0.16, 0.16, alpha=0.95))
    c.rect(0, 14, sw, bar, stroke=1, fill=1)
    for i, fill in enumerate([WATER, SUN, BERRY, HAZE]):
        x = 6 + i * 24
        c.setStrokeColor(SUN if i == 1 else HAZE)
        c.setLineWidth(1.6 if i == 1 else 0.8)
        c.setFillColor(colors.Color(1, 1, 1, alpha=0.08))
        c.rect(x, 17, 20, 20, stroke=1, fill=1)
        c.setFillColor(fill)
        c.circle(x + 10, 27, 5, stroke=0, fill=1)
    c.setFillColor(INK)
    c.setFont("Body-Italic", 7.6)
    c.drawCentredString(sw / 2, 2, "Průzkum: replika, popisek místa, inventář")

    x0 = sw + gap
    scene(x0)
    c.setFillColor(colors.Color(0.16, 0.16, 0.16, alpha=0.95))
    c.setStrokeColor(INK)
    c.setLineWidth(1.4)
    c.rect(x0, 14, sw, bar + 22, stroke=1, fill=1)
    c.setFillColor(SUN_LIGHT)
    c.setFont("Sans", 6.6)
    for i, text in enumerate(["1. Jeden nanuk, prosím.", "2. Neviděla jste tu něco lesklého?", "3. Tak zatím."]):
        c.drawString(x0 + 8, 14 + bar + 12 - i * 11, text)
    c.setFillColor(INK)
    c.setFont("Body-Italic", 7.6)
    c.drawCentredString(x0 + sw / 2, 2, "Rozhovor: číslované volby místo inventáře")


def layers(c, w, h):
    items = [("4 · UI v souřadnicích obrazovky", "repliky, popisky, tlačítka, inventář, volby, mapa", DEEP),
             ("3 · Rekvizity a předměty na zemi", "alobal, cívka, slunečníky, řazené podle hloubky", SEA),
             ("2 · Postavy", "malované snímky postav, okénko a hladina", HEAT),
             ("1 · Malované pozadí", "jeden obraz 1280 × 720 na scénu", GRASS)]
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


d.TOC([f"{i + 1}. {name}" for i, name in enumerate(CHAPTERS)])

chapter(1)
Q("Sobota. Letní kino. Klára. Dneska se to musí povést. Jenže promítač přišel o film i o klíč od kabiny "
  "a do večera zbývá pár hodin.")
T(["Parametr", "Hodnota"], [
    ["Název", "Horké léto"],
    ["Žánr", "Klasická point-and-click adventura ve stylu českých adventur konce 90. let"],
    ["Platformy", "Web (hratelný), iOS a Android z jedné kódové základny: Expo SDK 58, React Native 0.88, React 19, TypeScript"],
    ["Orientace", "Na šířku; herní svět 1280 × 720 jednotek, škáluje se na displej, pod ním pruh inventáře"],
    ["Cílová skupina", "Rodinná hra 7+; děti se čtenářem vedle sebe, náctiletí a dospělí, kteří pamatují adventury konce 90. let"],
    ["Hodnocení (cíl)", "PEGI 3 / App Store 4+: žádné násilí, alkohol, vulgarita ani nákupy uvnitř hry"],
    ["Délka", "Kapitola 1: čtyři scény, 17 kroků řešení, odhad 20–40 minut. Celé léto (návrh): šest kapitol"],
    ["Ovládání", "Ťuk / levé tlačítko jít a použít, podržet / pravé tlačítko prohlédnout, inventář dole, klávesové zkratky"],
    ["Jazyk", "Čeština; lokalizace je návrh pro pozdější milníky"],
    ["Stav", "M1 hotovo: kapitola 1 „Letní kino v ohrožení“ je hratelná na webu"],
], [0.22, 0.78])
P("Hra běží na GitHub Pages: <b>https://hrdlickamartin.github.io/horke-leto/</b>")
H2("High concept")
P("Hráč vede brigádníka <b>Vojtu</b> po smyšleném městečku <b>Kapří Lhota</b>. Vojta chce vzít <b>Kláru</b> do letního "
  "kina, ale promítači panu Cvakovi ukradla straka cívku s filmem a při honičce na loďce mu do rybníka spadl klíč od "
  "promítací kabiny. Vojta proto obchází koupaliště, kemp a rybník, mluví s lidmi, sbírá a kombinuje věci a skládá "
  "řetěz drobných výměn: hodnocení skoku za brýle, brýle za desetikorunu, desetikorunu za nanuk, nanuk za magnet, "
  "magnet se šňůrou za klíč a alobal za film.")
P("Hra vypadá a ovládá se jako ručně malovaná adventura konce 90. let: malované pozadí, karikaturní postavy, šedý pruh "
  "replik se strojopisem a inventář dole. Postavy, příběh, scény i hádanky jsou vlastní a nepřebírají se z žádné "
  "existující hry, filmu ani knihy.")
H2("Čím se hra liší")
UL([
    "<b>Adventura na jeden palec.</b> Žádná slovesná nabídka: ťuk znamená jít a použít, podržení prohlédnout. Na webu levé a pravé tlačítko myši.",
    "<b>Žádné slepé uličky, ověřeno strojem.</b> Test prohledá všechny dosažitelné stavy hry a ověří, že konec jde dohrát z každého.",
    "<b>Česká letní komedie.</b> Koupaliště s kioskem, plavčík s píšťalkou, děda v kruhu, správce kempu v ponožkách. Humor ze situací a archetypů.",
    "<b>Krátké kapitoly.</b> Jedna kapitola je jedno odpoledne a jedno sezení. Hra se ukládá sama.",
    "<b>Rodinný tón.</b> Nikdo není terčem kvůli vzhledu, první láska je nevinná, chyba je jen vtipná hláška.",
])

chapter(2)
T(["Pilíř", "Co znamená", "Jak ho poznáme ve hře"], [
    ["Každé ťuknutí odpoví", "Prohlédnout nebo použít jde cokoli a vždy přijde replika, nejlépe s pointou.",
     "Každé místo má vlastní popis; špatný předmět vyvolá aspoň výchozí hlášku a nic nerozbije."],
    ["Logika světa, ne autora", "Řešení vyplývá z toho, jak se postavy a věci chovají.",
     "Straka krade lesklé věci, tak dostane alobal. Správce se peče, tak chce nanuk."],
    ["Nikdy se nezasekneš", "Žádný stav hry nevede do slepé uličky.",
     "Test BFS v tests/story.test.ts; předměty potřebné později se jinde nespotřebují."],
    ["Nápověda je v příběhu", "Každá hádanka má nápovědu v rozhovoru nebo popisu místa.",
     "Děda Kruh ví o desetikoruně na dně, Šupinová ví, kde spadl klíč, Cvak umí shrnout úkol."],
    ["Malované léto", "Jeden malovaný obraz na scénu, karikaturní postavy, teplé barvy.",
     "Pozadí 1280 × 720, malované snímky postav, šedý pruh replik se strojopisem."],
    ["Laskavý tón", "Hra se směje s postavami. Chyba je trapas, ne trest.",
     "Ríša odejde, ne prohraje. Plavčík jen píská. Žádná smrt ani prohra."],
], [0.22, 0.38, 0.40])

chapter(3)
T(["Skupina", "Co hledá", "Co jí hra dává"], [
    ["Děti 7–10 let s rodičem", "Legrační postavy, jasný cíl, nic strašidelného.", "Jednoduché ťukání, čtení nahlas s rodičem, žádný časový tlak."],
    ["Děti a náctiletí 10–15 let", "Samostatné hraní, hádanky, které jdou vyřešit.", "Logické výměny, nápovědy v rozhovorech, krátké kapitoly."],
    ["Dospělí 30–45 let", "Nostalgii po adventurách konce 90. let a krátkou hru na večer.", "Malovaný styl, suchý humor, kapitola na jedno sezení."],
    ["Rodiny", "Hru, kterou lze dát dítěti bez obav.", "Žádné nákupy, reklamy, chat ani sběr dat; vše offline, ukládá se samo."],
], [0.22, 0.36, 0.42])
P("Hra předpokládá čtení. Pro nejmenší je určená ke společnému hraní s rodičem; namluvení replik se posoudí v M2 "
  "(kapitola 17).")

chapter(4)
P("Smyčka adventury je krátká a opakuje se v každé scéně: hráč prozkoumá místa, promluví s postavami, sebere, co jde, "
  "použije nebo zkombinuje předměty a tím nastaví příznak, který otevře další scénu nebo další část hádanky.")
d.DRAW(92, flow([
    ("Prozkoumej", "prohlédni místa\na předměty"),
    ("Mluv", "témata rozhovoru,\nnápovědy, lest"),
    ("Seber", "předměty z míst\na od postav"),
    ("Použij", "předmět na místo\nnebo zkombinuj"),
    ("Odemkni", "příznak otevře\ndalší scénu"),
], "nová scéna znamená nová místa, postavy a hádanky", [SEA, BERRY, GRASS, SUN, DEEP]))
H2("Smyčka kapitoly")
d.DRAW(60, flow([
    ("Cíl", "Klára: pozvání\ndo kina"),
    ("Problém", "Cvak: film\na klíč"),
    ("Dvě vlákna", "film a klíč\nv libovolném pořadí"),
    ("Odevzdání", "film Cvakovi,\nklíč do kabiny"),
    ("Závěr", "dva lístky\na obrázek"),
], None, [BERRY, MELON, SEA, GRASS, DEEP]))
P("Jedna kapitola odpovídá jednomu odpolednímu příběhu. Kapitola začíná vysloveným cílem, pokračuje bránou (scény se "
  "odemknou rozhovorem), pak běží dvě až tři souběžná vlákna hádanek a končí jedním finálním rozhovorem.")

chapter(5)
H2("5.1 Slovesa")
P("Hra má dvě slovesa a předmět. Nabídka sloves z klasických adventur je nahrazená gesty, aby šla hrát palcem.")
T(["Sloveso", "Jak", "Co se stane"], [
    ["Jít", "Ťuk do prázdného místa", "Vojta dojde k nejbližšímu povolenému bodu chodící plochy."],
    ["Použít", "Ťuk na místo", "Vojta dojde k místu, otočí se k němu a provede pravidlo „use“. U postavy otevře rozhovor."],
    ["Prohlédnout", "Podržet, pravé tlačítko nebo Oko", "Vojta se k místu jen otočí a řekne popis. Nikam nechodí."],
    ["Použít na", "Ťuk na předmět, pak na místo", "Pravidlo „use“ s předmětem. Bez pravidla zazní výchozí hláška a předmět zůstane."],
    ["Zkombinovat", "Ťuk na předmět, pak na jiný předmět", "Recept z COMBOS, jinak „Tyhle dvě věci k sobě nepatří.“"],
    ["Prohlédnout předmět", "Podržet předmět v inventáři", "Vojtův popis předmětu."],
], [0.17, 0.30, 0.53])
H2("5.2 Inventář a předměty")
UL([
    "Inventář je pruh pod scénou. Předměty jsou čtvercové ikony; vybraný předmět má žlutý rámeček a popisek „Použít … na“.",
    "Kapitola 1 má <b>9 předmětů</b>: potápěčské brýle, desetikoruna, nanuk, alobal, šňůra na prádlo, magnet, magnet na šňůře, cívka s filmem, klíč od kabiny.",
    "Předmět vzniká příkazem give a mizí příkazem take. Špatné použití předmět nikdy nespotřebuje.",
    "Každý předmět jde získat a každý se někde uplatní; hlídá to test.",
])
H2("5.3 Kombinace")
P("Kombinace jsou recepty dvou předmětů v poli COMBOS, pořadí nehraje roli. Kapitola 1 má jednu: <b>magnet + šňůra na "
  "prádlo = magnet na šňůře</b>. Nápovědu dává paní Šupinová („magnet na provázku dělal můj nebožtík taky“) a molo, "
  "když na něj hráč zkusí samotný magnet.")
H2("5.4 Rozhovory s tématy")
UL([
    "Ťuk na postavu otevře rozhovor: postava pozdraví a místo inventáře se ukáže číslovaný seznam témat.",
    "Téma může mít podmínku (předmět v kapse, příznak) a může být jednorázové (once); vyčerpané téma zmizí.",
    "Rozloučení „Tak zatím.“ přidává engine ke každému rozhovoru sám.",
    "Rozhovor nese tři druhy obsahu: <b>vtip</b> (plavčíkovo jméno), <b>nápovědu</b> (Děda o desetikoruně) a <b>akci</b> (lest na Ríšu, nákup nanuku, odevzdání filmu).",
])
H2("5.5 Mapa")
P("Tlačítko Mapa (klávesa M) se objeví, jakmile jsou odemčené aspoň dvě scény. Mapa „Kapří Lhota“ ukazuje náhledy "
  "odemčených scén v pořadí SCENE_ORDER. Cestování je okamžité, Vojta se objeví na startovním bodě scény.")
H2("5.6 Příznaky a podmínky")
P("Celý logický stav hry je čtveřice <b>scéna, inventář, příznaky, otevřený rozhovor</b>. Příznak je pojmenovaná "
  "událost (risa_odesel, klic_nalezen). Podmínka má čtyři části a všechny musí platit:")
T(["Část", "Význam", "Příklad z kapitoly 1"], [
    ["has", "Vojta má všechny tyto předměty.", "Volba „Dejte si nanuk.“ jen s nanukem."],
    ["lacks", "Vojta nemá žádný z těchto předmětů.", "„Zatím hledám.“ jen bez cívky a bez klíče."],
    ["flags", "Všechny příznaky jsou nastavené.", "Alobal na trávě je vidět až po risa_odesel."],
    ["not", "Žádný z příznaků není nastavený.", "Ríša je vidět jen bez risa_odesel."],
], [0.12, 0.40, 0.48])
P("Podmínky řídí viditelnost míst, výběr pravidla, nabídku témat a odemčení scén.")
H2("5.7 Nápovědy přes postavy")
UL([
    "Každá hádanka má aspoň jednu nápovědu v rozhovoru nebo popisu místa, většina dvě z různých míst.",
    "Lákavé omyly mají vlastní hlášku, která zároveň napoví (desetikorunu straka nedostane, samotný magnet potřebuje provázek).",
    "Postavy pro rekapitulaci: pan Cvak („Zatím hledám.“ zopakuje, kde hledat) a Klára („Už vím, co se v kině stalo.“).",
    "Tlačítko Místa (klávesa H) na 2,5 s ukáže popisky všech míst ve scéně, takže hráč nemusí hledat pixely.",
])
H2("5.8 Žádné slepé uličky")
P("Test v <i>tests/story.test.ts</i> projde prohledáváním do šířky (BFS) všechny stavy dosažitelné ze startu a pro "
  "každý ověří, že z něj vede cesta ke konci hry. Dále hlídá, že každý předmět jde získat a uplatnit, že místa leží "
  "v chodící ploše a mají jedinečná id, a přehraje oficiální řešení. Stav, ve kterém by hráč spotřeboval potřebný "
  "předmět nebo zavřel cestu, by test okamžitě odhalil.")

chapter(6)
P("Hra se ovládá jedním prstem nebo myší. Klávesnice na webu jen zrychluje.")
T(["Akce", "Dotyk", "Myš", "Klávesnice"], [
    ["Jít / použít", "Ťuk", "Levé tlačítko", "–"],
    ["Prohlédnout", "Podržet (déle než 0,45 s) nebo Oko a ťuk", "Pravé tlačítko nebo Oko", "–"],
    ["Název místa", "Tlačítko Místa", "Najetí kurzorem", "H"],
    ["Vybrat předmět", "Ťuk v inventáři", "Klik v inventáři", "–"],
    ["Použít předmět na", "Ťuk na předmět, pak na místo", "Klik na předmět, pak na místo", "–"],
    ["Zkombinovat", "Ťuk na předmět, pak na jiný", "Klik na předmět, pak na jiný", "–"],
    ["Zrušit výběr", "Ťuk na stejný předmět nebo do prázdna", "Totéž", "–"],
    ["Přeskočit repliku", "Ťuk", "Klik", "Mezerník, Enter"],
    ["Téma rozhovoru", "Ťuk na volbu", "Klik na volbu", "Číslice 1–9"],
    ["Mapa", "Tlačítko Mapa", "Tlačítko Mapa", "M"],
    ["Menu", "Tlačítko Menu", "Tlačítko Menu", "Esc"],
], [0.20, 0.32, 0.28, 0.20])
UL([
    "Ťuk během repliky jen přeskočí repliku; nepohne Vojtou. Během rozhovoru scéna na ťuk nereaguje.",
    "Když se klikací plochy překrývají, vyhrává menší (alobal na trávě před Ríšou, cívka před břízou).",
    "Úvodní obrazovka nabízí <b>Pokračovat</b> (když existuje uložená hra) a <b>Nová hra</b>; Enter nebo mezerník spustí výchozí volbu.",
])

chapter(7)
P("V kapitole 1 je progrese čistě příběhová: scény se odemykají příznaky z rozhovorů a místa se objevují podle "
  "příznaků. Nejsou body, úrovně ani měny.")
d.DRAW(78, strip(SCENES_K1))
T(["Scéna", "Podmínka odemčení", "Kdo příznak nastaví", "Co scéna přinese"], [
    ["Koupaliště U Tří vrb", "od začátku", "–", "Brýle, desetikoruna, nanuk, alobal, šňůra; zadání od Kláry"],
    ["Letní kino", "cil_kino", "Klára: „Půjdeš se mnou v sobotu do letního kina?“", "Zadání od Cvaka, kabina, finále"],
    ["Kemp Borůvka", "cvak_mluvil", "Cvak: „Co se stalo?“", "Magnet, výměna se strakou, cívka"],
    ["Rybník Žabák", "cvak_mluvil", "Cvak: „Co se stalo?“", "Rada Šupinové, klíč z konce mola"],
], [0.20, 0.16, 0.34, 0.30])
H2("Progrese mezi kapitolami (návrh)")
UL([
    "Po závěru kapitoly se odemkne další kapitola léta; dokončené kapitoly jdou hrát znovu.",
    "Každá kapitola začíná s prázdnými kapsami. Jeden předmět si Vojta odnese jako suvenýr (např. potápěčské brýle) a v pozdější kapitole se hodí.",
    "Mapa Kapří Lhoty se rozrůstá: kapitoly přidávají nové scény a vracejí se do starých v jiné denní době.",
])

chapter(8)
P("V adventuře nejsou měny, jen předměty a jejich směna. Ekonomika je řetěz výměn, který dává smysl ve světě "
  "a zároveň tvoří hádanku.")
T(["Předmět", "Jak ho Vojta získá", "Co za něj dostane"], [
    ["Hodnocení „za deset“", "Vlastní pohotovost", "Potápěčské brýle od Bomby (půjčka „až budeš slavnej“)"],
    ["Potápěčské brýle", "Bomba", "Desetikoruna ze dna bazénu"],
    ["Desetikoruna", "Dno bazénu", "Nanuk za osm korun; dvě koruny paní Vlasta dluží „do konce prázdnin“"],
    ["Nanuk", "Kiosk", "Magnet z lednice od správce Lojzy"],
    ["Šňůra na prádlo", "Převlékací kabinky („Půjčuju si ji. Na neurčito.“)", "S magnetem udici na železo"],
    ["Alobal", "Tráva po Ríšovi", "Cívku s filmem od straky („lesklé za lesklé“)"],
    ["Magnet na šňůře", "Kombinace", "Klíč od kabiny z rybníka"],
    ["Film a klíč", "Straka a rybník", "Dva lístky do kina zdarma"],
], [0.20, 0.34, 0.46])
UL([
    "<b>Ceny jsou vtip i nápověda.</b> Ceník: nanuk osm, limonáda šest, langoš jedenáct. Loďka 50 Kč na hodinu, na tu Vojta nemá.",
    "<b>Každá výměna je jednorázová</b> a nedá se promarnit: desetikorunu jde utratit jen za nanuk, nanuk dát jen Lojzovi.",
    "<b>Žádné mikrotransakce.</b> Žádná měna za peníze, nápovědy za peníze, reklamy ani energie.",
    "<b>Obchodní model (návrh):</b> web zdarma; v obchodech první kapitola zdarma a celé léto jednorázovou koupí, bez nákupů uvnitř hry.",
])

chapter(9)
P("Smyšlené městečko <b>Kapří Lhota</b> má koupaliště, kemp v borovém lese, rybník, náves a letní kino. Celá hra je "
  "jedno léto rozdělené do kapitol; každá kapitola je jedna příhoda na jedno odpoledne nebo jednu noc.")
d.DRAW(72, strip(SEASON, True))
T(["Kapitola", "Stav", "Premisa", "Scény", "Nový prvek"], [
    ["1 · Letní kino v ohrožení", "M1 hotovo", "Straka ukradla film, klíč od kabiny je v rybníce. Vojta chce vzít Kláru do kina.",
     "Koupaliště, Letní kino, Kemp, Rybník", "Základ: rozhovory, výměny, kombinace, mapa"],
    ["2 · Noc v kempu", "návrh, M3", "Vojta s Klárou chtějí z vyhlídky vidět padat hvězdy, ale v kempu platí noční klid a Lojza zamkl závoru.",
     "Kemp v noci, Vyhlídka, Umývárna, Les", "Tma: místa vidět jen s baterkou"],
    ["3 · Tábor", "návrh, M4", "Klára vypomáhá na dětském táboře a před nástupem zmizela oddílová vlajka. Bomba je táborník.",
     "Tábořiště, Kuchyně, Potok, Les", "Šifra v popisech, hádanka s pořadím"],
    ["4 · Pouť na návsi", "návrh, M5", "Vojta chce Kláře vystřelit růži, kolotoč stojí a Ríša má vlastní plán.",
     "Náves, Střelnice, Kolotoč, Kašna", "Delší řetěz směn mezi stánky"],
    ["5 · Rybářské závody", "návrh, M5", "Paní Šupinová závodí o pohár a někdo jí schoval návnadu.",
     "Hráz, Ostrůvek, Loděnice, Molo", "Výslech: témata odemykaná odpověďmi"],
    ["6 · Poslední prázdninová sobota", "návrh, M6", "Poslední promítání léta ohrožuje bouřka. Pomůže každý, komu Vojta pomohl.",
     "Letní kino, Náves, Koupaliště v dešti", "Finále z úkolů všech postav"],
], [0.18, 0.10, 0.32, 0.20, 0.20])
H2("Kapitola 1: Letní kino v ohrožení (M1, hotovo)")
T(["Scéna", "Místa", "Postavy", "Hádanky"], [
    ["Koupaliště U Tří vrb", "10: Paní Vlasta, Klára, Bomba, Ríša, Alobal, Plavčík, Děda Kruh, Bazén, Převlékací kabinky, Ceník",
     "Vlasta, Klára, Bomba, Ríša, Plavčík, Děda Kruh", "Brýle za hodnocení, mince z bazénu, nanuk, lest na Ríšu, šňůra"],
    ["Letní kino", "5: Pan Cvak, Promítací kabina, Plátno, Lavičky, Pokladna", "Pan Cvak", "Zadání, odemčení kabiny, odevzdání filmu"],
    ["Kemp Borůvka", "8: Správce Lojza, Straka na hnízdě, Cívka s filmem, Bříza, Karavan, Stany, Ohniště, Rozcestník",
     "Lojza, Straka", "Nanuk za magnet, alobal za cívku"],
    ["Rybník Žabák", "5: Paní Šupinová, Konec mola, Loďky, Loděnice, Rybník", "Paní Šupinová", "Kde spadl klíč, lovení magnetem"],
], [0.18, 0.40, 0.18, 0.24])
H2("Pravidla pro každou další kapitolu")
UL([
    "3–5 scén, z toho aspoň jedna nová; 12–20 kroků řešení; 2–3 souběžná vlákna po úvodní bráně.",
    "Aspoň jedna kombinace, jedna lest v rozhovoru, jedna výměna a jedna postava pro rekapitulaci úkolu.",
    "Každá hádanka má nápovědu; test BFS a oficiální řešení se rozšíří o novou kapitolu.",
])

chapter(10)
P("Oficiální řešení je <i>WALKTHROUGH</i> v <i>tests/helpers.ts</i>; testy ho přehrávají logikou i ťukáním. Rozloučení "
  "„Tak zatím.“ za rozhovory je vynechané.")
T(["#", "Scéna", "Akce", "Výsledek"], [
    ["1", "Koupaliště", "Klára: „Půjdeš se mnou v sobotu do letního kina?“", "cil_kino, odemkne Letní kino"],
    ["2", "Letní kino", "Pan Cvak: „Co se stalo?“", "cvak_mluvil, odemkne Kemp a Rybník"],
    ["3", "Koupaliště", "Bomba: „Za deset. Hasiči volali, jestli neprotekla hráz.“", "potápěčské brýle"],
    ["4", "Koupaliště", "Brýle na Bazén", "desetikoruna"],
    ["5", "Koupaliště", "Desetikoruna na paní Vlastu, „Jeden nanuk, prosím.“", "nanuk"],
    ["6", "Koupaliště", "Ríša: „Plavčík říkal, že se na dece nesmí jíst.“", "Ríša odejde, alobal na trávě"],
    ["7", "Koupaliště", "Seber Alobal", "alobal"],
    ["8", "Koupaliště", "Použij Převlékací kabinky", "šňůra na prádlo"],
    ["9", "Kemp", "Nanuk na správce Lojzu, „Dejte si nanuk.“", "magnet"],
    ["10", "kdekoli", "Zkombinuj magnet a šňůru", "magnet na šňůře"],
    ["11", "Kemp", "Alobal na Straku na hnízdě", "straka shodí cívku"],
    ["12", "Kemp", "Seber Cívku s filmem", "cívka s filmem"],
    ["13", "Rybník", "Šupinová: „Neviděla jste, kam panu Cvakovi spadl klíč?“", "supina_poradila"],
    ["14", "Rybník", "Magnet na šňůře na Konec mola", "klíč od kabiny"],
    ["15", "Letní kino", "Klíč na Promítací kabinu", "kabina_odemcena"],
    ["16", "Letní kino", "Cívka na pana Cvaka, „Mám vaši cívku s filmem!“", "film_predan"],
    ["17", "Letní kino", "„Takže se dneska hraje?“", "konec, závěrečný obrázek"],
], [0.05, 0.13, 0.50, 0.32])
S("Alternativy: krok 15 nahradí volba „Mám váš klíč!“ u Cvaka. Kroky 3–8 jdou udělat i před rozhovorem s Klárou. "
  "Vlákna film a klíč jdou prokládat v libovolném pořadí.")
H2("Graf závislostí")
S("Brána")
d.DRAW(56, flow([
    ("Klára", "pozvání do kina\ncil_kino"),
    ("Letní kino", "Cvak: Co se stalo?\ncvak_mluvil"),
    ("Kemp, Rybník", "odemčené\nna mapě"),
    ("Finále", "film_predan +\nkabina_odemcena"),
], None, [BERRY, accent("letniKino"), GRASS, DEEP]))
S("Vlákno film")
d.DRAW(56, flow([
    ("Ríša", "lest s plavčíkem\nrisa_odesel"),
    ("Alobal", "zůstal na trávě"),
    ("Straka", "lesklé za lesklé"),
    ("Cívka", "spadla pod břízu"),
    ("Pan Cvak", "film_predan"),
], None, [HAZE, SUN_LIGHT, INK, SEA, accent("letniKino")]))
S("Vlákno klíč, část 1: řetěz výměn")
d.DRAW(56, flow([
    ("Bomba", "za deset\npotápěčské brýle"),
    ("Bazén", "brýle\ndesetikoruna"),
    ("Paní Vlasta", "desetikoruna\nnanuk"),
    ("Lojza", "nanuk\nmagnet"),
], None, [WATER_LIGHT, WATER, WOOD, GRASS_DARK]))
S("Vlákno klíč, část 2: udice a molo")
d.DRAW(56, flow([
    ("Kabinky", "šňůra na prádlo"),
    ("Kombinace", "magnet + šňůra\nmagnet na šňůře"),
    ("Šupinová", "klíč spadl u mola\nsupina_poradila"),
    ("Konec mola", "udice\nklíč od kabiny"),
    ("Kabina", "kabina_odemcena"),
], None, [TOWEL, SUN, accent("rybnik"), SEA, accent("letniKino")]))
T(["Předmět / příznak", "Kde se získá", "Předpoklad", "K čemu je", "Spotřebuje se"], [
    ["potápěčské brýle", "Bomba, hodnocení za deset", "–", "Bazén", "ne"],
    ["desetikoruna", "Bazén", "brýle", "Nanuk u Vlasty", "ano"],
    ["nanuk", "Paní Vlasta", "desetikoruna", "Magnet od Lojzy", "ano"],
    ["magnet", "Správce Lojza", "nanuk, Kemp", "Kombinace", "ano"],
    ["šňůra na prádlo", "Převlékací kabinky", "–", "Kombinace", "ano"],
    ["magnet na šňůře", "Kombinace", "magnet, šňůra", "Konec mola", "ne"],
    ["risa_odesel", "Ríša, lest s plavčíkem", "–", "Ukáže alobal", "–"],
    ["alobal", "Tráva po Ríšovi", "risa_odesel", "Straka", "ano"],
    ["cívka s filmem", "Pod břízou", "výměna se strakou", "Pan Cvak", "ano"],
    ["supina_poradila", "Paní Šupinová", "Rybník", "Lovení u mola", "–"],
    ["klíč od kabiny", "Konec mola", "udice, rada", "Kabina nebo Cvak", "ano"],
    ["kabina_odemcena", "Kabina nebo Cvak", "klíč", "Finále", "–"],
    ["film_predan", "Pan Cvak", "cívka", "Finále", "–"],
], [0.20, 0.26, 0.20, 0.20, 0.14])

chapter(11)
P("Postavy jsou původní. Humor míří na roli a situaci, nikdy na tělo, věk nebo původ. Hlas postav a ukázky replik "
  "jsou v <i>docs/story-bible.md</i>.")
T(["Postava", "Archetyp", "Role v kapitole 1", "Typická replika"], [
    ["Vojta", "Brigádník, který slibuje víc, než umí", "Hrdina. Všechny popisy jsou jeho komentáře.", "„Dno bazénu je nejlepší banka v okrese.“"],
    ["Klára", "Holka s knížkou", "Zadá cíl, shrne úkol.", "„Hned? Ty? Tak to jsem zvědavá.“"],
    ["Paní Vlasta", "Kioskářka", "Prodá nanuk, napoví alobal.", "„Brigádník dostane zadarmo radu: nanuk je za osm.“"],
    ["Bomba", "Osmiletý skokan", "Půjčí brýle za hodnocení.", "„Konečně odborník!“"],
    ["Ríša", "Frajer se zrcadlovkami", "Hlídá alobal, naletí na lest.", "„Tobě nedám ani alobal.“"],
    ["Plavčík", "Plavčík s píšťalkou", "Komická autorita, munice pro lest.", "„Neběhat!“"],
    ["Děda Kruh", "Děda v nafukovacím kruhu", "Nápověda k desetikoruně.", "„Babička myslí, že jsem na rybách.“"],
    ["Správce Lojza", "Správce kempu", "Magnet za nanuk, nápověda ke strace.", "„Peču se tu jak buchta na plechu.“"],
    ["Paní Šupinová", "Rybářka", "Kde spadl klíč, nápověda k udici.", "„Ššš! Plašíš mi kapry.“"],
    ["Pan Cvak", "Promítač", "Zadání, převzetí, finále.", "„Katastrofa! Tragédie! Drama!“"],
    ["Straka", "Zlodějka lesklých věcí", "Výměna alobalu za cívku.", "„Krrrák!“"],
], [0.15, 0.24, 0.29, 0.32])
S("Na koupališti jsou navíc dvě němé kulisy: teta na lehátku a tatínek pod slunečníkem.")
H2("Postavy dalších kapitol (návrh)")
T(["Postava", "Kapitola", "Role"], [
    ["Hlavní vedoucí tábora", "3 · Tábor", "Píšťalka, nástupy, bodování; autorita jako plavčík, ale s megafonem."],
    ["Táborová kuchařka", "3 · Tábor", "Várnice čaje je její svátost. Nápověda výměnou za pomoc v kuchyni."],
    ["Střelmistr", "4 · Pouť", "Majitel střelnice. Všechno je u něj „skoro největší v okrese“."],
    ["Rybář soupeř", "5 · Rybářské závody", "Šupinové věčný rival. Podezřelý číslo jedna, ale nevinný."],
    ["Bouřka", "6 · Finále", "Nemluví, ale hrozí. Každá kapitola ji ohlašuje v jedné replice."],
], [0.24, 0.20, 0.56])

chapter(12)
d.DRAW(196, screen_mock)
T(["Prvek", "Kde", "Co ukazuje"], [
    ["Replika", "Nad hlavou mluvčího", "Šedý poloprůhledný pruh, strojopis, jméno mluvčího žlutě (u Vojty bez jména). Přeskočí se ťukem."],
    ["Popisek místa", "U kurzoru", "Název místa; s vybraným předmětem „Použít … na …“, v režimu Oko „Prohlédnout …“."],
    ["Místa", "Vpravo nahoře", "Na 2,5 s ukáže popisky všech viditelných míst."],
    ["Oko", "Vpravo nahoře", "Přepne další ťuk na prohlížení; aktivní tlačítko je žluté."],
    ["Mapa", "Vpravo nahoře", "Jen když jsou odemčené aspoň dvě scény. Náhledy scén, aktuální má žlutý rámeček."],
    ["Menu", "Vpravo nahoře", "Pokračovat, Nová hra; postup se ukládá automaticky."],
    ["Inventář", "Pruh pod scénou", "Ikony předmětů, vybraný má žlutý rámeček. Prázdný: „Kapsy prázdné. Zatím.“"],
    ["Volby rozhovoru", "Místo inventáře", "Číslovaný seznam témat, žlutý strojopis."],
    ["Závěr", "Celá obrazovka", "Malovaný obrázek, nadpis Konec, tři věty závěru, tlačítko Hrát znovu."],
], [0.17, 0.20, 0.63])
H2("Obrazovky")
d.DRAW(58, flow([
    ("Úvod", "Pokračovat,\nNová hra"), ("Hra", "scéna, inventář,\nrepliky"), ("Rozhovor", "témata\nmísto inventáře"),
    ("Mapa", "odemčené\nscény"), ("Menu", "Esc"), ("Závěr", "obrázek,\nHrát znovu"),
], None, [SUN, WATER, BERRY, GRASS, SEA, DEEP]))
UL([
    "Pruh inventáře má výšku 11 % obrazovky (54–80 bodů); scéna se škáluje do zbytku a centruje.",
    "Všechny panely jsou šedé poloprůhledné pruhy s téměř ostrými rohy, jak bývaly v adventurách konce 90. let.",
    "Nadpisy a tlačítka úvodu používají Baloo 2 a Nunito, vše ve hře strojopis Courier Prime.",
])

chapter(13)
P("Hra vypadá jako ručně malovaná adventura konce 90. let: pozadí je jeden malovaný obraz se znatelným tahem štětce "
  "a jemným rastrem, postavy jsou karikatury s protáhlými končetinami a velkými nosy, s tenkou tmavou linkou a měkkým "
  "stínováním. Předloha stylu je lokálně v <i>docs/images</i> a není v repozitáři. Postavy, místa a scény jsou vlastní.")
H2("Pozadí a scény")
UL([
    "Každá scéna je jeden malovaný obraz <b>1280 × 720</b> (assets/backgrounds) a závěrečný obrázek konec.jpg.",
    "Nad obrazem leží neviditelná data: chodící plocha (sjednocení mnohoúhelníků), překážky (natočené elipsy přes deky s ležícími postavami a malé elipsy u nohou stojících postav, které Vojta obchází), hloubkové měřítko postav (např. na koupališti 0,92 vzadu až 1,45 vpředu), klikací obdélníky a místa pro postavu.",
    "Když se změní malba, přeměří se chodící plocha, klikací plochy a místa pro postavu ve story.ts.",
])
H2("Postavy")
UL([
    "<b>Malované snímky:</b> Vojta, plavčík a Bomba jsou celé postavy namalované v několika fázích. Vojta má šest snímků chůze a pózy stání, mluvení, sebrání, natažení, radost a skok; plavčík stání, mluvení a píšťalku; Bomba stání, křik a smích. Snímky jsou zarovnané na chodidla (src/render/frameAnchors.ts).",
    "<b>Celé obrázky:</b> Klára, paní Vlasta, Ríša, Děda Kruh, Lojza, Šupinová, pan Cvak, straka a kulisy (teta, tatínek, slunečník). Paní Vlasta je ořezaná okénkem kiosku, Děda hladinou bazénu.",
    "<b>Předměty</b> mají ikonu item_&lt;id&gt; pro inventář; alobal a cívka leží i ve scéně jako rekvizity.",
    "<b>Řazení:</b> postavy a rekvizity se kreslí podle hloubky (y), postava v okénku vždy vzadu.",
    "<b>Karikatura bez posměchu:</b> nosy, uši a protáhlé končetiny přehání styl u všech stejně; vtip nestojí na vzhledu.",
])
H2("Animace postav")
P("Snímek je čistá funkce stavu: ze stavu Vojty (stav, čas ve stavu, fáze kroku, mluví / nemluví) se vybere "
  "malovaný snímek (src/render/frames.ts). Postava se nikdy neskládá z dílů, takže se nemůže rozpadnout.")
T(["Stav", "Póza", "Kdy"], [
    ["Stání a mluvení", "Stojící snímek; při replice se střídá se snímkem s gestem a otevřenou pusou", "Když postava mluví"],
    ["Chůze", "Šest malovaných fází kroku podle ušlé fáze", "Cesta k místu"],
    ["pick", "Předklon a sebrání ze země", "Alobal, cívka"],
    ["reach", "Natažení ruky", "Šňůra, straka, kabina, molo"],
    ["dive", "Skok do bazénu", "Brýle na bazén"],
    ["cheer", "Radost s rukama nahoře", "Závěr"],
    ["give", "Podání předmětu (stejná póza jako reach)", "Připraveno pro další kapitoly"],
], [0.18, 0.44, 0.38])
H2("Pipeline obrázků")
T(["Krok", "Nástroj", "Výstup"], [
    ["Generování", "tools/assets/generate.sh (sady test, cast, kluk, adventure)", "Surové listy snímků postav, postavy, předměty a pozadí v tools/assets/raw; stylová předloha docs/images"],
    ["Rozstříhání", "tools/assets/sprites.py", "Snímky ve společném měřítku s kotvou na chodidlech, výřezy pozadí 1280 × 720, spriteSizes.ts, spriteSources.ts a frameAnchors.ts"],
    ["Kontrola ve hře", "tests/render.test.ts", "Každý předmět, postava a rekvizita má obrázek, každý stav postavy má snímek s kotvou"],
], [0.18, 0.40, 0.42])
H2("Paleta")
d.DRAW(164, swatches(PALETTE, list(PALETTE.keys()), 5))
S("Hodnoty odpovídají <i>src/ui/theme.ts</i>. Ve hře: Panel je pruh replik, popisků a tlačítek; Slunce světlé jméno "
  "mluvčího a volby rozhovoru; Slunce rámeček vybraného předmětu a aktivní tlačítko; Opar tlumený text. Ostatní barvy "
  "nesou úvod, tlačítka a dokumenty.")

chapter(14)
P("Zvuk je plán pro M2. Kapitola 1 je zatím tichá a musí fungovat bez zvuku i potom.")
T(["Vrstva", "Obsah", "Pravidlo"], [
    ["Hudba", "Jeden motiv na scénu: kytara a ukulele na koupališti, harmonika v kempu, smyčce u rybníka, šramlík v kině.", "Smyčka 60–90 s, při rozhovoru se ztiší."],
    ["Atmosféra", "Cikády, šplouchání, děti, vítr v borovicích, kachny, cvrčci v kině.", "Každá scéna má vlastní smyčku."],
    ["Efekty", "Kroky podle povrchu, cinknutí mince, šplouchnutí, píšťalka, Krrrák, cvaknutí zámku.", "Každý zisk předmětu má krátký zvuk."],
    ["Hlasy", "Varianta A: brblání podle postavy. Varianta B: český dabing hlavních postav.", "Rozhodne se v M2 podle ceny a testů s dětmi."],
], [0.14, 0.52, 0.34])
UL([
    "Všechna hudba a zvuky jsou původní; žádné převzaté písně ani znělky.",
    "Text replik zůstává vždy zobrazený, i s dabingem (titulky jsou základ, ne volba).",
    "Na telefonu hra respektuje tichý režim.",
])

chapter(15)
T(["Oblast", "Stav v M1", "Plán"], [
    ["Bez reflexů a časového tlaku", "Nic nespěchá, nejde prohrát.", "Zachovat i v dalších kapitolách."],
    ["Hledání míst", "Tlačítko Místa / klávesa H ukáže popisky všech míst.", "Volitelně trvalé zvýraznění míst."],
    ["Alternativy gest", "Podržet = pravé tlačítko = Oko.", "Nastavitelná doba podržení."],
    ["Čtení", "Repliky jdou přeskočit, délka podle počtu znaků.", "Volba: replika čeká na ťuk. Větší písmo. Dabing (M2)."],
    ["Barvy", "Výběr předmětu: rámeček i popisek, ne jen barva.", "Kontrola kontrastu pruhu na světlých pozadích."],
    ["Velikost cílů", "Klikací plochy aspoň 21 × 21 jednotek světa, tlačítka s velkou plochou.", "Kontrola na malých telefonech."],
    ["Děti", "Žádné nákupy, odkazy ven, reklamy ani sběr dat.", "Zachovat."],
], [0.22, 0.40, 0.38])

chapter(16)
P("Herní logika je čistý TypeScript bez závislosti na React Native. Vykreslení jen čte stav. Engine se testuje v Node "
  "bez emulátoru a stejný kód běží na webu, iOS i Androidu.")
d.DRAW(128, layers)
T(["Část", "Soubor", "Odpovědnost"], [
    ["Obsah", "src/game/story.ts", "Scény, místa, pravidla, předměty, kombinace, rozhovory, úvod, závěr, pořadí scén."],
    ["Typy", "src/game/types.ts", "Logic, Command, Condition, Hotspot, Scene, Dialog, GameState, Tap, GameEvent."],
    ["Logika", "src/game/logic.ts", "holds (podmínky), resolve (akce na příkazy), výchozí hlášky, apply, possibleActions, stateKey."],
    ["Engine", "src/game/engine.ts", "createGame, step, fronta příkazů, chůze a akce po příchodu, hotspotAt, options."],
    ["Chůze", "src/game/path.ts", "Chodící plocha, nejbližší povolený bod, A* po mřížce 16, vyhlazení cesty, depthAt."],
    ["Konstanty", "src/game/constants.ts", "Svět 1280 × 720, krok 1/60 s, rychlost chůze 230, délka replik LINE_*."],
    ["Smyčka", "src/hooks", "useGameLoop, Live a nextFrame, useKeys."],
    ["Vykreslení", "src/render", "World.tsx, cast.ts, pose.ts, rig.ts, rigs.ts, Puppet.tsx, generované zdroje obrázků."],
    ["UI", "src/ui, src/GameScreen.tsx", "Hud.tsx, TapLayer (dotyk a web), Panel, Button, ItemIcon, theme.ts; obrazovky, škálování, autosave."],
    ["Uložení", "src/save.ts", "Logic do AsyncStorage pod klíčem horke-leto:save:1, rozhovor se neukládá."],
    ["Testy", "tests/*.test.ts", "story (BFS, předměty, data scén), engine (dohrání ťukáním, chůze, rozhovory, mapa), render (pózy, obrázky)."],
], [0.13, 0.25, 0.62])
CODE("const state = createGame();<br/>"
     "step(state, { taps: [{ kind: 'point', x: 640, y: 400, look: false }] }, 1 / 60);<br/>"
     "const events = drainEvents(state);")
UL([
    "<b>Logický stav</b> je jen scéna, inventář, příznaky a otevřený rozhovor. Z něj se počítá vše ostatní; ukládá se a prohledává v testech.",
    "<b>Pravidla s podmínkami:</b> resolve vybere první pravidlo místa, kde sedí sloveso, předmět a podmínka; jinak výchozí hlášku.",
    "<b>Fronta příkazů:</b> replika, předmět, příznak, rozhovor, přesun, póza, konec. Replika čeká na dočtení, póza na svůj čas.",
    "<b>Chůze:</b> ťuk se převede do souřadnic světa, cesta se najde A* po mřížce uvnitř mnohoúhelníků a zkrátí přímou viditelností. Rychlost se násobí hloubkovým měřítkem.",
    "<b>Pevný krok 60 Hz:</b> čas snímku se střádá a odbavuje po krocích 1/60 s, nejvýš 5 kroků na snímek.",
    "<b>Události:</b> engine nic nekreslí ani nepřehrává; vrací události replika, předmět, scéna, rozhovor a konec.",
    "<b>Autosave:</b> po každé změně logického stavu mimo rozhovor. Úvod nabídne Pokračovat.",
    "<b>Nasazení:</b> push do main spustí npm run check, export webu a nasazení na GitHub Pages.",
])

chapter(17)
T(["Milník", "Obsah", "Hotovo, když"], [
    ["M1 · Kapitola 1 (hotovo)", "Čtyři scény, 11 postav, 9 předmětů, rozhovory, mapa, autosave, animované postavy, dotyk, myš a klávesnice, testy včetně BFS. Hratelné na webu.", "Kapitolu jde dohrát na webu i v testu a BFS nenajde slepou uličku."],
    ["M2 · Zvuk a hudba", "Hudba scén, atmosféra, efekty, nastavení hlasitosti; rozhodnutí o dabingu; volba „replika čeká na ťuk“; mobilní buildy.", "Kapitola 1 zní kompletně a dá se hrát na iOS a Androidu."],
    ["M3 · Kapitola 2 (návrh)", "Noc v kempu: noční varianta scén, baterka a tma, výběr kapitol.", "Kapitola 2 projde BFS a navazuje na kapitolu 1."],
    ["M4 · Kapitola 3 (návrh)", "Tábor: nové scény, šifra, Bomba jako táborník.", "Hráči ji dohrají bez návodu."],
    ["M5 · Kapitoly 4 a 5 (návrh)", "Pouť na návsi a Rybářské závody.", "Léto má pět hratelných kapitol."],
    ["M6 · Finále a vydání (návrh)", "Poslední prázdninová sobota, epilog, lokalizace, obchody, hodnocení.", "Hra je v obchodech a celé léto jde dohrát."],
], [0.24, 0.46, 0.30])
P("Web s kapitolou 1: <b>https://hrdlickamartin.github.io/horke-leto/</b>")
H2("Možná rozšíření po vydání (návrh)")
T(["Rozšíření", "Popis", "Co musí jádro umět"], [
    ["Režim nápověd", "Tlačítko, které nechá Vojtu nahlas přemýšlet o dalším kroku.", "Výběr nejbližšího kroku z WALKTHROUGH podle příznaků."],
    ["Komentář autorů", "Po dohrání odemčené poznámky ke scénám a hádankám.", "Texty jako data."],
    ["Zimní speciál", "Kluziště, sněhulák a ztracené brusle.", "Další scény a předměty bez změny enginu."],
    ["Lokalizace", "Slovenština, angličtina, polština.", "Texty mimo kód, limity délky z bible."],
], [0.20, 0.46, 0.34])

chapter(18)
T(["Riziko", "Dopad", "Opatření"], [
    ["Hádanky jsou pro děti příliš těžké.", "Vysoký", "Dvě nápovědy na hádanku, rekapitulace u Cvaka a Kláry, tlačítko Místa; testy s dětmi v M2."],
    ["Hra vyžaduje čtení.", "Vysoký", "Krátké repliky, hraní s rodičem, rozhodnutí o dabingu v M2."],
    ["Slepá ulička v nové kapitole.", "Vysoký", "BFS test v npm run check a v nasazení; nic bez zeleného testu nejde na web."],
    ["Styl obrázků mezi scénami ujíždí.", "Střední", "Jedna stylová předloha, ruční kontrola, náhledy loutek, společná paleta."],
    ["Podobnost s existujícími díly.", "Střední", "Vlastní postavy, jména, scény a hádanky; žádné reálné značky, osoby ani obce; revize před vydáním."],
    ["Dlouhý stisk na dotyku je neobjevitelný.", "Střední", "Tlačítko Oko, nápověda na úvodní obrazovce."],
    ["Výkon na slabších telefonech.", "Střední", "Jedno pozadí na scénu, jeden obrázek na postavu; měření v M2."],
    ["Výchozí hlášky působí obecně.", "Nízký", "Formulace bez skloňování, vlastní pravidla pro lákavé omyly."],
    ["Uložená hra po změně obsahu.", "Nízký", "Verzovaný klíč uložení, ověření uložené scény při načtení."],
    ["Rozsah šesti kapitol.", "Střední", "Kapitoly jako data nad stejným enginem; vydat lze i s méně kapitolami."],
], [0.30, 0.10, 0.60])
Q("„Hraje! V osm. A ty máš dva lístky zdarma, zachránce.“")

OUTPUT = sys.argv[1] if len(sys.argv) > 1 else str(DOCS / "Horke-leto-GDD.pdf")
d.build(OUTPUT, "Game Design Document", "Game Design Document", cover, VERSION)
