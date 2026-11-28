import sys
from brand import Doc, DOCS, summer_cover, flow, accent, CHAPTER_ORDER, LOCATION_ACCENTS, INK, SAND, SUN, SEA, DEEP, BERRY, GRASS, WATER, HEAT

VERSION = "v0.1"

d = Doc()
H1, H2, P, S, Q, UL, T = d.H1, d.H2, d.P, d.S, d.Q, d.UL, d.T


def cover(c, doc):
    summer_cover(c, "Story Bible", "Příběh, postavy, kapitoly a hlášky jednoho léta v Kapří Lhotě.",
                 "„V sobotu je letní kino. Jen tak říkám.“", f"Verze {VERSION[1:]} · koncept · 28. 11. 2026")


def summer_line(c, w, h):
    n = len(CHAPTER_ORDER)
    step = w / n
    y = h - 22
    c.setStrokeColor(WATER)
    c.setLineWidth(5)
    c.setLineCap(1)
    c.line(step / 2, y, w - step / 2, y)
    hooks = ["promítačka se rozbila", "Klára jede na tábor", "výlet k rybníku", "žárovka dorazila", "lístky v tombole", "první bouřka"]
    for i, key in enumerate(CHAPTER_ORDER):
        x = step / 2 + i * step
        c.setFillColor(accent(key, 0))
        c.setStrokeColor(INK)
        c.setLineWidth(1.6)
        c.circle(x, y, 13, stroke=1, fill=1)
        c.setFillColor(SAND)
        c.setFont("Display", 13)
        c.drawCentredString(x, y - 4.6, str(i + 1))
        c.setFillColor(INK)
        c.setFont("Sans-Bold", 7)
        c.drawCentredString(x, y - 27, LOCATION_ACCENTS[key][0])
        c.setFillColor(SEA)
        c.setFont("Body-Italic", 7)
        c.drawCentredString(x, y - 38, hooks[i])


H1("1. Vize a tón")
Q("Hráč roznáší kvůli spropitnému, ale vrací se kvůli jedné holce s knížkou, dvěma lístkům do kina a otázce, "
  "jestli se ta sobota vůbec někdy povede.")
P("Horké léto je česká letní komedie o první brigádě a první lásce. Šestnáctiletý <b>Vojta Kadlec</b> chce vydělat "
  "na dva lístky do letního kina a pozvat <b>Kláru</b>. Lístky má za jedno odpoledne. Zbytek léta se snaží dostat do "
  "kina: mezi lístkem v kapse a sobotou stojí rozbitá promítačka, kemp, tábor, rybník, pouť a hlavně vedro.")
P("Tento dokument je výtah. Úplný scénář, všechny scény a celá banka hlášek jsou v <i>docs/story-bible.md</i>; "
  "pravidla hry popisuje GDD.")
UL([
    "<b>Komedie ze situací.</b> Vtip je v tom, co se stalo: uklouznutí s plným tácem, písknutí uprostřed sprintu, nanuk, který to vzdal metr před dekou.",
    "<b>Terčem jsou role a archetypy.</b> Plavčík, kioskářka, správce kempu, hlavní vedoucí. Nikdy skuteční lidé, místa ani značky.",
    "<b>Laskavost.</b> Hra se směje s postavami. Ani rival Ríša není padouch.",
    "<b>První láska je nevinná.</b> Pohledy, limonáda, knížka, letní kino, trapasy. Největší gesto hry je sednout si vedle sebe.",
    "<b>Rodinný obsah.</b> Žádný alkohol, vulgarita, násilí ani dvojsmysly. Prohra je trapas, nikdy tragédie.",
    "<b>Původnost.</b> Postavy, scény i dialogy jsou vlastní. Nic se nepřebírá z existujících filmů, seriálů ani knih.",
])
H2("Tři věty, které shrnují hru")
UL([
    "„Je vedro, mám tác a dva nanuky. Jeden z nich to nestihne.“",
    "„Čím víc ti je horko, tím rychleji běžíš. A tím rychleji to taje.“",
    "„V sobotu je letní kino. Jen tak říkám.“",
])
H2("Svět: Kapří Lhota")
P("Smyšlené městečko u říčky <b>Šplouchavky</b>. Koupaliště U Tří vrb, kemp Borůvka v borovém lese, tábor Stříbrná "
  "šipka, rybník Žabák, náves s kašnou a letní kino na louce za školou. Kiosk <b>Vlastovka</b> paní Vlasty je na "
  "kolečkách a stěhuje se s příběhem. Každé ráno hlásí místní rozhlas. V kině se celé léto chystá jediný, smyšlený "
  "film „Poslední prázdniny na Marsu“.")

H1("2. Postavy")
T(["Postava", "Kdo to je", "Jak mluví", "Typická hláška"], [
    ["Vojta Kadlec (16)", "Brigádník. Bere práci vážněji, než je nutné, a pak uklouzne.", "Suše, krátce, o sobě.", "„Jsem rychlej, protože hořím.“"],
    ["Klára (16)", "Holka s knížkou, neteř tety Květy. Pohotovější než Vojta. Má vlastní léto.", "Jedna věta a dovětek.", "„V sobotu je letní kino. Jen tak říkám.“"],
    ["Ríša (17)", "Frajer se zrcadlovkami. Poloviční dýško, rady zdarma. Nakonec vrátí lístky.", "Radí a komentuje.", "„Dýško? Rada zní: zrychli.“"],
    ["Pan Píšťala", "Plavčík a správce. Řád je jeho kompas. Když je zle, pomůže první.", "Rozkazem, s vykřičníkem.", "„Neběhat kolem bazénu!“"],
    ["Paní Vlasta", "Kioskářka a Vojtova šéfová. Nic neodpustí, protože ho má ráda.", "Věcně, s jednou pointou.", "„Kečup je za příplatek. Úsměv taky.“"],
    ["Teta Květa", "Slamák, křížovky, nejlepší dýška. Nenápadně dohazuje.", "Zdrobnělinami.", "„Díky, zlatíčko!“"],
    ["Pan Opálený", "Tatínek, který si lehl na deset minut. Táta Bomby.", "Úlevně.", "„No konečně něco studenýho.“"],
    ["Děda Kruh", "Plave v kruhu od otevření do zavření. Nikam nespěchá.", "Přirovnáním.", "„To je servis jak u moře.“"],
    ["Bomba (9)", "Skáče bomby. Jeho cáknutí chladí, jeho louže kloužou.", "Jedním slovem.", "„Bombááá!“"],
    ["Paní Hlásná", "Hlas místního rozhlasu. Není vidět. Uvádí každou směnu.", "Úředně o neúředním.", "„Bude vedro. Opakuji: vedro.“"],
    ["Šimon", "Vojtův kamarád u moře. Adresát pohlednic.", "Až po titulcích.", "„Tak co tady? Nuda, ne?“"],
], [0.17, 0.39, 0.18, 0.26])
H2("Postavy dalších kapitol")
T(["Postava", "Kapitola", "Kdo to je", "Typická hláška"], [
    ["Pan Kolík", "2 · Kemp", "Správce kempu. Hlídá polední klid, stížnosti píše do sešitu.", "„Polední klid! Platí i pro nohy!“"],
    ["Toník Tříakord", "2 · Kemp", "Kytarista u ohně. Tři akordy, všechny písničky.", "„Tuhle znáte. Je jako ta minulá.“"],
    ["Manželé Plachtovi", "2 · Kemp", "Staví stan celé léto. Jejich šňůry jsou všude.", "„Podle návodu to má stát samo.“"],
    ["Hlavní vedoucí Bobr", "3 · Tábor", "Megafon, nástupy, bodování.", "„Nástup! I ty s tím čajem!“"],
    ["Paní Vařečková", "3 · Tábor", "Kuchařka. Várnice čaje je její svátost.", "„Čaj se doprovází, ne nosí.“"],
    ["Sršni a Rosničky", "3 · Tábor", "Oddíly. Sršni spěchají, Rosničky zpívají.", "„My jsme byli první!“"],
    ["Kapitán Bidlo", "4 · Rybník", "Půjčovna šlapadel. Mluví jako na moři.", "„Na palubě se nešplíchá!“"],
    ["Pan Splávek", "4 · Rybník", "Rybář. Chce ticho a klidnou hladinu.", "„Pšššt. Bere.“"],
    ["Labuť Generál", "4 · Rybník", "Hlídá zátoku. Nesyčí, jen se dívá.", "(dívá se)"],
    ["Pan Cukrkandl", "5 · Pouť", "Principál. Všechno je největší na světě.", "„Největší kolotoč v okrese! Skoro!“"],
    ["Pan Cívka", "6 · Kino", "Promítač. Jeden kotouč vždycky hledá.", "„Druhý kotouč. Kde je druhý kotouč.“"],
    ["Paní Baterková", "6 · Kino", "Uvaděčka. Svítí na každého, kdo ruší.", "„Pšššt! Vidím vás!“"],
], [0.19, 0.12, 0.38, 0.31])

H1("3. Šest kapitol jednoho léta")
d.DRAW(66, summer_line)
T(["Kapitola", "Téma", "Zvrat mechaniky", "Scény s Klárou", "Háček"], [
    ["1 · Koupaliště U Tří vrb", "První brigáda, první pohled.", "Bazén jako zkratka, plavčík hlídá dlaždice, Bomba dělá louže.", "Novej · Knížka · Sobota", "Vojta má lístky. Promítačce praskla žárovka."],
    ["2 · Kemp Borůvka", "Trpělivost. Ne všechno se dá oběhnout.", "Polední klid, stanové šňůry, opékání špekáčků u ohně.", "Stan · Špekáček · Hvězda", "Klára odjíždí dělat praktikantku na tábor."],
    ["3 · Tábor Stříbrná šipka", "Zodpovědnost. Vojta je poprvé ten starší.", "Oddíly se hýbou, na „Nástup!“ všichni stojí, čaj šplíchá.", "Uzel · Vlajka · Šátek", "Výlet k rybníku. Kapitán Bidlo hledá posádku."],
    ["4 · Rybník Žabák", "Být spolu a nemít co roznášet.", "Šlapadlo: setrvačnost, vlny, rybáři chtějí klid, kachny kradou.", "Molo · Řetěz · Západ", "Žárovka dorazila. Promítá se po pouti."],
    ["5 · Pouť na návsi", "Ztratit a dostat zpátky. Rival není nepřítel.", "Dav, kolotoč jako časové okno, cukrová vata ulétá, Ríša roznáší taky.", "Kolotoč · Střelnice · Zástěra", "Lístky skončí v tombole. Vyhraje je Ríša a vrátí je."],
    ["6 · Letní kino", "Dodělat práci a pak si sednout.", "Tma a ticho, kužel projektoru, přestávky mezi kotouči, dusno.", "Řada · Kotouč · Padla", "Poslední sobota prázdnin."],
], [0.17, 0.18, 0.28, 0.16, 0.21])
P("Každá kapitola má pět směn se stejnými rolemi: Seznámení, Přitvrzení, Zvláštní den, Zkouška a Tropický den. "
  "Scény s Klárou se odemykají za 3, 8 a 13 srdíček získaných v dané lokaci, mají nejvýš šest replik a dají se přeskočit.")
H2("Finále: Poslední sobota")
P("Film běží na třech kotoučích, směna má tři části. Ve druhé se film přetrhne a hlediště chce všechno naráz. "
  "Poslední objednávka je od Kláry: dvě limonády. „Jedna je tvoje. Sedni si.“ Když ji Vojta podá, spadne první "
  "kapka a teploměr Horko poprvé za celou hru klesne na nulu. Diváci se schovají pod markýzu promítací kabiny "
  "a film doběhne v dešti.")
T(["Epilog", "Podmínka", "Co se stane"], [
    ["Pohlednice", "0–8 scén s Klárou", "Klára odjíždí ráno. Za týden přijde pohlednice: „Příští léto mi dones ten nanuk rychlejc.“"],
    ["Dva lístky", "9–15 scén", "Sedí spolu pod markýzou do konce filmu. Klára si nechá útržek lístku jako záložku."],
    ["Příští léto", "16–18 scén", "Paní Vlasta vyvěsí ceduli „Příští léto přijmu dvoje nohy.“ Klára se podepíše první."],
], [0.16, 0.22, 0.62])

d.BREAK()
H1("4. Ukázky hlášek")
P("Hlášky označené M1 jsou ve hře už teď (<i>src/game/constants.ts</i>). Ostatní jsou zásoba pro další milníky.")
T(["Formát", "Limit", "Ukázky"], [
    ["Bublina Vojty", "44 znaků", "„Dlaždice pálí. Aspoň kmitám.“ (M1) · „Tác letěl dál než já.“ (M1) · „Dva nanuky. Jeden to nestihne.“ · „Tohle v inzerátu nebylo.“"],
    ["Hláška kioskářky", "40 znaků", "„Langoš je hotovej, až je hotovej.“ (M1) · „Česnek dávám od oka. Mám velký oko.“ (M1) · „Stížnosti vyřizuju v zimě.“ · „No. Šlo to.“"],
    ["Pískání plavčíka", "32 znaků", "„Ještě jednou a jdeš plít záhon!“ (M1) · „Dlaždice nejsou dráha!“ (M1) · „Tác není štafeta!“ · „Vidím tě i zády!“"],
    ["Hosté", "44 znaků", "„Drobný si nech.“ (M1) · „Půjdu si stěžovat na obecní úřad.“ (M1) · „Objednával jsem v červnu.“ · „Ty jsi poklad. Mokrej, ale poklad.“"],
    ["Klára", "44 znaků", "„Díky. Ty jsi tu novej?“ (M1) · „Zase ty? To je náhoda.“ (M1) · „Kapeš mi na knížku.“ · „Pozor, louže. Pozdě.“"],
    ["Ríša", "44 znaků", "„Já bych to donesl rychlejc.“ (M1) · „Tak aspoň že to teče.“ (M1) · „Hezkej tác. Skoro rovně.“ · „Rádio nehraje. Hraje image.“"],
    ["Výsledek: výhra", "60 znaků", "„Kasička cinká. Sobota je zachráněná.“ (M1) · „Pan Píšťala kývl. Jednou. Počítá se to.“"],
    ["Výsledek: čas", "60 znaků", "„Na jeden lístek to je. Na dva ne.“ (M1) · „Zítra je taky den. A taky vedro.“ (M1)"],
    ["Výsledek: úpal", "60 znaků", "„Probral ses pod slunečníkem s mokrým ručníkem na čele.“ (M1) · „Děda Kruh ti půjčil kruh. Na hlavu. Pomohlo to.“"],
    ["Výsledek: padák", "60 znaků", "„Paní Vlasta ti sebrala tác. Dočasně.“ (M1) · „Zítra to zkus znovu. Tác na tebe počká.“"],
    ["Hlášení rozhlasu", "80 znaků", "„Na rybníku Žabák jsou rybářské závody. Prosíme, nevlňte.“ · „Meteorologové slibují bouřku. Slibují ji od června.“"],
    ["Vzkaz od Kláry", "64 znaků", "„Díky za limonádu. Byla studená. Tys nebyl.“ · „Ta růže je papírová. Vydrží dýl než nanuk.“"],
    ["Pohlednice Šimonovi", "90 znaků", "„Ahoj. Máš moře, já mám rybník a labuť, co se na mě dívá. Vyhrávám.“"],
], [0.18, 0.11, 0.71])
UL([
    "Na obrazovce je vždy nejvýš jedna bublina. Zobrazuje se 2,6 s a po ní následuje 4 s pauza.",
    "Bublina nikdy nezakrývá objednávku ani tác. Akce nevyžaduje čtení; hlášky jsou ozdoba.",
    "Výsledková hláška popisuje, co se stalo potom, a nikdy hráči nevyčítá.",
])

H1("5. Hranice a kontrolní seznam humoru")
H2("Hranice")
UL([
    "Žádné skutečné značky, výrobky, podniky, obce, osoby ani celebrity.",
    "Nic se nepřebírá z existujících filmů, seriálů a knih, ani jako pocta.",
    "Terčem jsou situace a role. Ne tělo, věk, vzhled, původ, víra, pohlaví ani postižení.",
    "Žádný alkohol ani cigarety, ani jako kulisa. Žádná vulgarita, žádné dvojsmysly.",
    "První láska je nevinná: pohled, vzkaz, limonáda, místo vedle sebe.",
    "Úpal a uklouznutí jsou kreslený vtip. Žádné zranění. Děti nejsou nikdy v nebezpečí.",
    "Autority jsou komické v rámci role, ale mají pravdu. Ríša frajeří, nešikanuje.",
    "Prohra nevyčítá. Následek je vždy drobný a vratný.",
])
H2("Kontrolní seznam pro každou hlášku, scénu i animaci")
T(["", "Otázka"], [
    ["1", "Vejde se do limitu svého formátu?"],
    ["2", "Je vtipná situací, ne tím, kdo jak vypadá?"],
    ["3", "Zasmálo by se jí sedmileté dítě i jeho babička, každý něčemu jinému?"],
    ["4", "Neobsahuje skutečnou značku, obec, osobu ani výrobek?"],
    ["5", "Nepřipomíná konkrétní repliku, postavu nebo scénu z existujícího díla?"],
    ["6", "Neobsahuje alkohol, vulgaritu ani dvojsmysl?"],
    ["7", "Mluví postava svým hlasem?"],
    ["8", "Je laskavá i k tomu, komu se směje?"],
    ["9", "Kdyby ji někdo řekl mně na koupališti, zasmál bych se taky?"],
    ["10", "Nevyčítá hráči prohru?"],
    ["11", "Má při opakování aspoň 3 další varianty?"],
    ["12", "Nezakrývá během akce bublinu s objednávkou ani tác?"],
    ["13", "Funguje bez zvuku a bez znalosti předchozích kapitol?"],
], [0.07, 0.93])
Q("„No. Šlo to.“ – paní Vlasta, nejvyšší pochvala v Kapří Lhotě")

OUTPUT = sys.argv[1] if len(sys.argv) > 1 else str(DOCS / "Horke-leto-Story-Bible.pdf")
d.build(OUTPUT, "Story Bible", "Story Bible", cover, VERSION)
