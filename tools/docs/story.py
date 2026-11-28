import sys
from reportlab.platypus import Paragraph, Spacer
from brand import Doc, Drawing, h2, DOCS, summer_cover, flow, accent, LOCATION_ACCENTS, INK, SAND, SUN, SEA, DEEP, BERRY, GRASS, WATER, HAZE

VERSION = "v0.2"

d = Doc()
H1, H2, P, S, Q, UL, T = d.H1, d.H2, d.P, d.S, d.Q, d.UL, d.T

SEASON = [
    ("koupaliste", "Kino v ohrožení", "M1 hotovo"),
    ("kemp", "Noc v kempu", "návrh M3"),
    ("tabor", "Tábor", "návrh M4"),
    ("pout", "Pouť na návsi", "návrh M5"),
    ("rybnik", "Rybářské závody", "návrh M5"),
    ("letniKino", "Poslední sobota", "návrh M6"),
]


def cover(c, doc):
    summer_cover(c, "Story Bible", "Příběh, postavy, scény a repliky jednoho léta v Kapří Lhotě.",
                 "„Lesklé za lesklé?“", f"Verze {VERSION[1:]} · kapitola 1 · 28. 11. 2026")


def summer_line(c, w, h):
    n = len(SEASON)
    step = w / n
    y = h - 18
    c.setStrokeColor(WATER)
    c.setLineWidth(5)
    c.setLineCap(1)
    c.line(step / 2, y, w - step / 2, y)
    for i, (key, name, note) in enumerate(SEASON):
        x = step / 2 + i * step
        c.setFillColor(accent(key, 0))
        c.setStrokeColor(INK)
        c.setLineWidth(1.6)
        c.circle(x, y, 13, stroke=1, fill=1)
        c.setFillColor(SAND)
        c.setFont("Display", 13)
        c.drawCentredString(x, y - 4.6, str(i + 1))
        c.setFillColor(INK)
        c.setFont("Sans-Bold", 7.4)
        c.drawCentredString(x, y - 26, name)
        c.setFillColor(SEA)
        c.setFont("Body-Italic", 7)
        c.drawCentredString(x, y - 37, note)


H1("1. Vize a tón")
Q("Sobota. Letní kino. Klára. Dneska se to musí povést.")
P("Horké léto je point-and-click adventura ve stylu českých adventur konce 90. let. Brigádník <b>Vojta</b> chce vzít "
  "<b>Kláru</b> do letního kina, ale promítači panu Cvakovi ukradla straka film a do rybníka mu spadl klíč od kabiny. "
  "Během jednoho horkého odpoledne Vojta obejde koupaliště, kemp a rybník a večer sedí ve druhé řadě zleva, na kraji.")
P("Výtah z <i>docs/story-bible.md</i>; zdrojem pravdy je <i>src/game/story.ts</i>. Kapitola 1 je hratelná na "
  "<b>https://hrdlickamartin.github.io/horke-leto/</b>")
UL([
    "<b>Komedie ze situací.</b> Mokrá desetikoruna, straka, která obchoduje jako na burze, klíč s kusem leknínu.",
    "<b>Suchý komentář hrdiny.</b> Všechny popisy jsou Vojtovy repliky: krátce, s pointou na konci, často sebeironicky.",
    "<b>Laskavost.</b> Každá postava je v něčem směšná a v něčem užitečná. Ríša frajeří, ale není padouch.",
    "<b>Rodinný obsah.</b> Žádný alkohol, vulgarita, násilí ani dvojsmysly. První láska je nevinná: pozvání do kina a místo vedle sebe.",
    "<b>Původnost.</b> Postavy, scény, hádanky i repliky jsou vlastní; nic se nepřebírá z existujících her, filmů ani knih.",
])
d.DRAW(60, summer_line)
S("Kapitoly 2–6 jsou návrh pro rozšíření; podrobnosti ve story bible a v GDD.")
H2("Svět: Kapří Lhota")
P("Smyšlené městečko s koupalištěm U Tří vrb, kempem Borůvka v borovém lese, rybníkem Žabák a letním kinem. "
  "Mapa ve hře ukazuje jen odemčená místa. Kapitola 1 se odehrává v sobotu odpoledne, než zapadne slunce. "
  "Žádné letopočty, skutečné značky ani skutečná místa: léto je prostě „tohle léto“.")
H2("Hrdina: Vojta")
P("Brigádník z koupaliště („Jsem tu přece brigádník.“). Chce vzít Kláru do kina a slíbí: „Tak to zařídím. Hned.“ "
  "Celá kapitola je splácení toho slibu. Mluví krátce a suše, komentuje svět místo hráče a nikdy se nevysmívá "
  "druhým, spíš sám sobě. Klára čte „román o klukovi, co pořád něco slibuje“; na konci Vojta slib dodrží.")

H1("2. Postavy")
T(["Postava", "Kdo to je", "Hlas", "Typická replika"], [
    ["Vojta", "Brigádník z koupaliště. Slibuje víc, než umí, a pak to splní.", "Suše, krátce, sebeironicky.", "„Desetikoruna! Dno bazénu je nejlepší banka v okrese.“"],
    ["Klára", "Holka s knížkou. Zadá cíl a shrne úkol.", "Ironicky, laskavě.", "„Hned? Ty? Tak to jsem zvědavá.“"],
    ["Paní Vlasta", "Kioskářka. Prodá nanuk, napoví alobal.", "Věcně, ve spěchu, s pointou.", "„Brigádník dostane zadarmo radu: nanuk je za osm.“"],
    ["Bomba", "Osmiletý skokan. Půjčí brýle za hodnocení.", "Nadšeně, jako komentátor.", "„Sedm?! Sedm dávají babičkám, co skočí po nohách!“"],
    ["Ríša", "Frajer se zrcadlovkami a langošem. Naletí na lest.", "Znuděně nadřazeně.", "„Já vím. Všichni se dívají. Je to únavný.“"],
    ["Plavčík", "Plavčík s píšťalkou, bez jména. Komická autorita.", "Rozkazem, preventivně.", "„Jméno jsem si nechal doma, ať se nenamočí.“"],
    ["Děda Kruh", "Děda v kruhu uprostřed bazénu. Ví o minci.", "Rozvážně, s historkou.", "„Od června. Babička myslí, že jsem na rybách.“"],
    ["Správce Lojza", "Správce kempu. Magnet za nanuk.", "Úředně, pak lidsky.", "„Horko? Peču se tu jak buchta na plechu.“"],
    ["Paní Šupinová", "Rybářka. Ví, kde spadl klíč.", "Šeptem, stručně.", "„Berou. Hlavně nervy a svačinu.“"],
    ["Pan Cvak", "Promítač. Zadá úkol, převezme film a klíč.", "Ve třech vykřičnících.", "„Katastrofa! Tragédie! Drama!“"],
    ["Straka", "Zlodějka lesklých věcí. Alobal za cívku.", "Jedním slovem.", "„Krrrák!“"],
], [0.15, 0.33, 0.19, 0.33])
S("Na koupališti jsou navíc dvě němé kulisy: teta na lehátku a tatínek pod slunečníkem.")

H1("3. Kapitola 1: Letní kino v ohrožení")
T(["Scéna", "Odemčení", "Co je kde", "Kdo co ví (nápovědy)"], [
    ["Koupaliště U Tří vrb", "od začátku",
     "Klára (cíl), Bomba (brýle), Bazén (mince na dně), paní Vlasta (nanuk), Ríša (alobal), Převlékací kabinky (šňůra), Plavčík, Děda Kruh, Ceník",
     "Děda: mince na dně, bez brýlí ji nenajdeš. Vlasta: nanuk je za osm, lesklý je Ríšův alobal. Bomba: „Ta byla za deset!“"],
    ["Letní kino", "cil_kino",
     "Pan Cvak, Promítací kabina (zamčená), Plátno, Lavičky, Pokladna",
     "Cvak: straka odletěla ke kempu, klíč je v rybníce. „Zatím hledám.“ zopakuje úkol."],
    ["Kemp Borůvka", "cvak_mluvil",
     "Správce Lojza (magnet), Straka na hnízdě (cívka), Bříza, Karavan, Stany, Ohniště, Rozcestník",
     "Lojza: dal by cokoliv za něco studenýho; straka krade lesklé věci a letěla s něčím kulatým."],
    ["Rybník Žabák", "cvak_mluvil",
     "Paní Šupinová, Konec mola (klíč), Loďky, Loděnice, Rybník",
     "Šupinová: klíč spadl u konce mola; magnet na provázku. Molo bez rady: rybník je velký."],
], [0.16, 0.12, 0.36, 0.36])
d.KEEP(Paragraph("Dvě vlákna po bráně", h2), Drawing(54, flow([
    ("Ríša", "lest s plavčíkem"), ("Alobal", "na trávě"), ("Straka", "lesklé za lesklé"),
    ("Cívka", "pod břízou"), ("Pan Cvak", "film_predan"),
], None, [HAZE, SUN, INK, SEA, accent("letniKino")])), Spacer(1, 6), Drawing(54, flow([
    ("Bomba", "brýle"), ("Bazén", "desetikoruna"), ("Vlasta", "nanuk"), ("Lojza", "magnet"),
    ("+ šňůra", "magnet na šňůře"), ("Molo", "klíč do kabiny"),
], None, [WATER, SEA, SUN, GRASS, BERRY, DEEP])))

H1("4. Řešení kapitoly 1")
T(["#", "Scéna", "Akce", "Výsledek"], [
    ["1", "Koupaliště", "Klára: „Půjdeš se mnou v sobotu do letního kina?“", "odemkne Letní kino"],
    ["2", "Letní kino", "Pan Cvak: „Co se stalo?“", "odemkne Kemp a Rybník"],
    ["3", "Koupaliště", "Bomba: „Za deset. Hasiči volali, jestli neprotekla hráz.“", "potápěčské brýle"],
    ["4", "Koupaliště", "Brýle na Bazén", "desetikoruna"],
    ["5", "Koupaliště", "Desetikoruna na paní Vlastu: „Jeden nanuk, prosím.“", "nanuk"],
    ["6", "Koupaliště", "Ríša: „Plavčík říkal, že se na dece nesmí jíst.“", "Ríša odejde"],
    ["7", "Koupaliště", "Seber Alobal", "alobal"],
    ["8", "Koupaliště", "Použij Převlékací kabinky", "šňůra na prádlo"],
    ["9", "Kemp", "Nanuk na správce Lojzu: „Dejte si nanuk.“", "magnet"],
    ["10", "kdekoli", "Zkombinuj magnet a šňůru", "magnet na šňůře"],
    ["11", "Kemp", "Alobal na Straku na hnízdě", "straka shodí cívku"],
    ["12", "Kemp", "Seber Cívku s filmem", "cívka s filmem"],
    ["13", "Rybník", "Šupinová: „Neviděla jste, kam panu Cvakovi spadl klíč?“", "rada"],
    ["14", "Rybník", "Magnet na šňůře na Konec mola", "klíč od kabiny"],
    ["15", "Letní kino", "Klíč na Promítací kabinu (nebo Cvak: „Mám váš klíč!“)", "kabina odemčená"],
    ["16", "Letní kino", "Cívka na pana Cvaka: „Mám vaši cívku s filmem!“", "film předán"],
    ["17", "Letní kino", "„Takže se dneska hraje?“", "konec, dva lístky"],
], [0.05, 0.13, 0.57, 0.25])
S("Oficiální řešení je WALKTHROUGH v tests/helpers.ts. Vlákna film a klíč jdou prokládat; kroky 3–8 jdou i před rozhovorem s Klárou.")

H2("Pravidla hádanek")
UL([
    "Každá hádanka má nápovědu v rozhovoru nebo popisu místa, lépe dvě z různých míst.",
    "Žádné slepé uličky: předmět potřebný později se jinde nespotřebuje; test BFS v tests/story.test.ts musí projít.",
    "Špatný pokus jen okomentuje a předmět zůstane v inventáři.",
])
Q("„Hraje! V osm. A ty máš dva lístky zdarma, zachránce.“")


H1("5. Ukázky replik a formáty")
T(["Formát", "Limit", "Ukázky"], [
    ["Úvod", "1 replika", "„Sobota. Letní kino. Klára. Dneska se to musí povést.“"],
    ["Popis místa (Vojta)", "96 znaků", "„Nanuk osm, limonáda šest, langoš jedenáct. Úsměv paní Vlasty nemá cenu. Doslova.“ · „Bříza. Kmen hladký jak klouzačka. Nahoru se nedostanu.“"],
    ["Popis předmětu", "96 znaků", "„Bombovy brýle. Voní chlórem a dětskou sebedůvěrou.“ · „Starý železný klíč. Je na něm kus leknínu.“"],
    ["Akce s předmětem", "96 znaků", "„Plavky na plot, šňůra do kapsy. Půjčuju si ji. Na neurčito.“ · „Magnet dolů... chvilku počkat... cink!“"],
    ["Lákavý omyl", "96 znaků", "„Desetikorunu jí nedám. Ta mi ještě bude chybět.“ · „Hodit tam samotný magnet? Pak bude ležet na dně vedle klíče. Potřebuju k němu provázek.“"],
    ["Pozdrav postavy", "96 znaků", "„Ššš! Plašíš mi kapry.“ · „Mladej, nevlnit. Mám tu rozdělanou siestu.“ · „Neběhat!“"],
    ["Volba rozhovoru", "50 znaků", "„Tvoje bomba? Tak sedm.“ · „Plavčík říkal, že se na dece nesmí jíst.“ · „Tak zatím.“ (přidává engine)"],
    ["Popisek místa", "20 znaků", "„Převlékací kabinky“ · „Straka na hnízdě“ · „Konec mola“"],
    ["Výchozí hláška", "engine", "„{Místo}. Nic zvláštního.“ · „Tohle nepůjde.“ · „Tyhle dvě věci k sobě nepatří.“"],
    ["Závěr", "3 věty", "„Straka na bříze v kempu si leštila alobal a byla taky spokojená.“"],
], [0.19, 0.11, 0.70])
UL([
    "Replika je šedý pruh se strojopisem nad mluvčím; na řádek se vejde asi 48 znaků, limit jsou 2 řádky.",
    "Délka zobrazení: max(1,8; 0,9 + 0,055 × znaky) s podle LINE_* v constants.ts. Ťuk nebo mezerník repliku přeskočí.",
    "Volba rozhovoru se v první replice Vojty opakuje a může se rozvést; jednorázová témata po vyčerpání zmizí.",
])

H1("6. Kontrolní seznam humoru")
T(["", "Otázka pro každou repliku, popis, volbu i pózu"], [
    ["1", "Vejde se do limitu svého formátu (replika 96, volba 50, místo 20 znaků)?"],
    ["2", "Je vtipná situací, ne tím, kdo jak vypadá?"],
    ["3", "Zasmálo by se jí sedmileté dítě i jeho babička, každý něčemu jinému?"],
    ["4", "Mluví postava svým hlasem (Cvak ve vykřičnících, Šupinová šeptem, Ríša znuděně)?"],
    ["5", "Má pointu na konci věty?"],
    ["6", "Neobsahuje skutečnou značku, obec, osobu ani výrobek?"],
    ["7", "Nepřipomíná konkrétní repliku, postavu nebo scénu z existujícího díla?"],
    ["8", "Neobsahuje alkohol, cigarety, vulgaritu ani dvojsmysl?"],
    ["9", "Je laskavá i k tomu, komu se směje?"],
    ["10", "Je nápověda srozumitelná i bez pointy?"],
    ["11", "Nevyčítá hráči špatný pokus?"],
    ["12", "Opakuje se po třetím prohlédnutí pořád dobře?"],
], [0.07, 0.93])
OUTPUT = sys.argv[1] if len(sys.argv) > 1 else str(DOCS / "Horke-leto-Story-Bible.pdf")
d.build(OUTPUT, "Story Bible", "Story Bible", cover, VERSION)
