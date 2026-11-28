# Horké léto – Story Bible

Příběh • Postavy • Kapitoly • Hlášky • Formáty textů

Navazuje na GDD (`tools/docs/gdd.py` → `docs/Horke-leto-GDD.pdf`). Čísla vyvážení a kanonické hlášky M1 žijí v `src/game/constants.ts`; kde se dokumenty rozcházejí s kódem, platí kód a tato bible se upraví. Krátká PDF verze: `tools/docs/story.py` → `docs/Horke-leto-Story-Bible.pdf`.

> Základní princip: hráč roznáší kvůli spropitnému, ale vrací se kvůli jedné holce s knížkou, dvěma lístkům do kina a otázce, jestli se ta sobota vůbec někdy povede.

---

## 1. Vize a tón

Horké léto je česká letní komedie o první brigádě a první lásce. Vojta má jednoduchý plán: vydělat na dva lístky do letního kina a pozvat Kláru. Plán je hotový za jedno odpoledne. Zbytek léta se ho pak snaží dotáhnout do konce, protože mezi lístkem v kapse a sobotou v kině stojí rozbitá promítačka, kemp, tábor, rybník, pouť a hlavně vedro.

### Tři motivace hráče

| Motivace | Co hráče žene | Jak ji hra živí |
|---|---|---|
| Osobní | Dostat Vojtu a Kláru do letního kina. | Srdíčka odemykají scény, každá kapitola končí háčkem k další sobotě. |
| Praktická | Vydělat, nepřehřát se, nedostat padáka. | Spropitné, hvězdy, vybavení, nové lokace na mapě léta. |
| Komická | Vidět, co se pokazí tentokrát. | Hlášky, výsledkové obrazovky, hlášení rozhlasu, pohlednice Šimonovi. |

### Tón

- **Letní komedie ze situací.** Vtip je v tom, co se stalo: uklouznutí s plným tácem, písknutí uprostřed sprintu, nanuk, který to vzdal metr před dekou.
- **Terčem jsou role a archetypy.** Plavčík, kioskářka, správce kempu, hlavní vedoucí, principál. Nikdy skuteční lidé, místa, značky ani skupiny lidí.
- **Laskavost.** Hra se směje s postavami. Každá postava je v něčem směšná a v něčem dobrá. Ani Ríša není padouch.
- **První láska je nevinná.** Pohledy, limonáda, knížka, letní kino, trapasy. Největší gesto celé hry je sednout si vedle sebe.
- **Rodinný obsah.** Žádný alkohol, vulgarita, násilí ani dvojsmysly. Prohra je trapas, nikdy tragédie.
- **Nostalgie bez data.** Léto je „tohle léto“. Žádné letopočty, značky ani dobové reálie, které by hru přivázaly ke konkrétnímu roku.
- **Původnost.** Postavy, scény a dialogy jsou vlastní. Nic se nepřebírá z existujících filmů, seriálů ani knih, a to ani jako pocta.

### Tři věty, které shrnují hru

1. „Je vedro, mám tác a dva nanuky. Jeden z nich to nestihne.“
2. „Čím víc ti je horko, tím rychleji běžíš. A tím rychleji to taje.“
3. „V sobotu je letní kino. Jen tak říkám.“

---

## 2. Svět – Kapří Lhota

Smyšlené městečko u říčky Šplouchavky. Náves s kašnou, koupaliště, kemp v borovém lese, rybník za hrází a letní kino na louce za školou. Všechna jména jsou vymyšlená a mají tak znít. Žádné skutečné obce, podniky ani výrobky.

| Místo | Co to je | Kapitola |
|---|---|---|
| Koupaliště U Tří vrb | Bazén, dlaždice, trávník, kiosk Vlastovka. | 1 |
| Kemp Borůvka | Borovice, stany, ohniště, sprchy na žeton. | 2 |
| Tábor Stříbrná šipka | Louka v lese, stany s podsadou, vlajka, polní kuchyně. | 3 |
| Rybník Žabák | Hráz, molo, půjčovna šlapadel, rákosí, rybáři. | 4 |
| Náves | Kašna, lípa, jednou za léto pouť. | 5 |
| Letní kino | Louka za školou, plátno, lavice, promítací kabina. | 6 |

**Říčka Šplouchavka** teče od tábora přes kemp kolem koupaliště do rybníka. Na mapě léta je to modrá linka, která spojuje lokace.

**Kiosk Vlastovka** paní Vlasty je na kolečkách. Na koupališti stojí pod markýzou, do kempu, na pouť i do kina ho paní Vlasta přitáhne za traktůrkem. Díky tomu je kioskářka ve všech kapitolách kromě tábora a rybníka.

**Místní rozhlas** hlásí každé ráno. Hlasatelka paní Hlásná je vypravěčem zadání směn.

**Smyšlené zboží:** nanuk „Rampouch“, limonáda „Šplouchanda“ (žlutá a růžová), langoš „Vlastin“, malinovka „Borůvka, která není borůvka“, čaj „táborový, sladký, vlažný“. Žádný skutečný výrobek ani jeho zkomolenina.

**Film v letním kině:** celé léto se chystá jediný film, dobrodružná komedie „Poslední prázdniny na Marsu“. Je smyšlený, hráč z něj vidí jen světlo na plátně a slyší reakce hlediště.

### Mapa léta

Lokace se odemykají hvězdami (GDD kap. 8). Pořadí je pevné: koupaliště → kemp → tábor → rybník → pouť → letní kino. Mezi kapitolami se čas posouvá zhruba o týden a půl; celá hra je červenec a srpen.

---

## 3. Vojta Kadlec

### Kdo to je

Šestnáct let, první brigáda. Hubený, snaživý, trochu moc přemýšlí. Nosí tričko, kraťasy a zástěru po předchozím brigádníkovi, která je mu velká. Nemá kšiltovku, protože si myslel, že to nebude potřeba.

### Motivace

Chce vydělat na dva lístky do letního kina. Jeden lístek stojí 45 Kč, dva tedy 90 Kč, což je cíl první směny. Druhý lístek je pro Kláru, které to zatím neřekl.

### Povaha

- Bere brigádu vážněji, než je nutné. Počítá kroky, plánuje trasy, a pak uklouzne.
- Komentuje vlastní trapasy suše a krátce. Nikdy nenadává, nikdy si nestěžuje na hosty nahlas.
- Před Klárou mluví o polovinu méně a o polovinu hůř.
- Je poctivý. Když sní cizí nanuk, říká tomu „kontrola kvality“, ale ví, že to tak není.

### Oblouk

| Kapitola | Kde je Vojta |
|---|---|
| 1 | Chce lístky. Dostane je. Zjistí, že lístky nestačí. |
| 2 | Naučí se, že nejde všechno oběhnout. Někdy se musí jít pomalu. |
| 3 | Poprvé něco vede: děti ho berou jako dospělého, což ho děsí. |
| 4 | Poprvé je s Klárou sám. Pokazí se řetěz, ne rozhovor. |
| 5 | Ztratí lístky a zjistí, že Ríša není nepřítel. |
| 6 | Obslouží celé kino a teprve pak si sedne. Paní Vlasta mu dá padla. |

### Hlášky (výběr)

1. „Jsem rychlej, protože hořím.“
2. „Kontrola kvality. Prošlo.“
3. „Tác letěl dál než já.“
4. „Do vody. Hned. Prosím.“
5. „Nanuk to vzdal dřív než já.“
6. „Kdo má stín, má všechno.“

---

## 4. Postavy

### Klára

Šestnáct let, z města, na léto u tety Květy. Sedí na dece s knížkou a čte ji celé léto, protože ji pořád někdo ruší. Je pohotovější než Vojta a ví to. Nemluví moc, ale každá její věta něco znamená. Není cena za výhru: má vlastní léto, vlastní názor na Ríšu a v kapitole 3 vlastní oddíl.

- Srdíčka dává za perfektní donášky (čerstvé a včas), nejvýš 3 za směnu.
- Tři repliky M1 jdou za sebou podle počtu srdíček: „Díky. Ty jsi tu novej?“ → „Zase ty? To je náhoda.“ → „V sobotu je letní kino. Jen tak říkám.“
- Píše krátké vzkazy na účtenky a záložky (kap. 10).

### Ríša

Sedmnáct, zrcadlovky, nafukovací lehátko, přenosné rádio, které nehraje. Dává poloviční dýško a rady zdarma. Není zlý, jen se bojí, že kdyby sundal brýle, nebylo by za nimi dost. V kapitole 5 vyhraje v tombole Vojtovy lístky a vrátí je.

- Typická hláška: „Dýško? Rada zní: zrychli.“
- Nikdy neponižuje. Frajeří, radí, komentuje. Když prohraje, mlčí a upraví si brýle.

### Pan Píšťala

Plavčík a správce koupaliště. Píšťalka na krku, sešit s řádem, opálené předloktí. Koupaliště je jeho loď a řád je jeho kompas. Píská za běh po dlaždicích, ale když je Vojtovi opravdu zle, je první, kdo ho odnese do stínu.

- Typická hláška: „Neběhat kolem bazénu!“
- Mluví v rozkazech. Nejdelší věta, kterou kdy řekl, má šest slov.

### Paní Vlasta

Kioskářka, majitelka kiosku Vlastovka a Vojtova šéfová. Suchý humor, velké naběračky, žádné sentimenty. Vojtu má ráda a dává to najevo tím, že mu nic neodpustí. Vede tutoriál a je hlasem praktické nápovědy.

- Typická hláška: „Kečup je za příplatek. Úsměv taky.“
- Nikdy nechválí přímo. Nejvyšší pochvala: „No. Šlo to.“

### Teta Květa

Klářina teta. Slamák, křížovky, nejlepší dýška na koupališti. Všechno vidí, všechno komentuje a nenápadně dohazuje. Je netrpělivá, protože „v jejím věku se na limonádu nečeká“.

- Typická hláška: „Díky, zlatíčko!“

### Pan Opálený

Tatínek, který si přišel na deset minut lehnout a probudil se o tři hodiny později. Je červený po jedné straně a tvrdí, že to tak chtěl. Táta Bomby. Vtip je v tom, že usnul, ne v tom, jak vypadá.

- Typická hláška: „No konečně něco studenýho.“

### Děda Kruh

Plave v nafukovacím kruhu uprostřed bazénu od otevření do zavření. Nikam nespěchá, všechno už viděl a ke všemu má přirovnání z doby, kdy „tady ještě bazén nebyl a koupali jsme se taky“.

- Typická hláška: „To je servis jak u moře.“

### Bomba

Devět let, syn pana Opáleného. Skáče bomby. Nic jiného na koupališti nedělá a nic jiného dělat nechce. Jeho cáknutí chladí a jeho louže kloužou. V kapitole 3 je táborník v oddíle Sršňů.

- Typická hláška: „Bombááá!“

### Paní Hlásná

Hlas místního rozhlasu. Nikdy ji není vidět. Hlásí počasí, ztráty a nálezy a mimochodem i to, co se Vojtovi včera nepovedlo.

- Typická hláška: „Hlášení místního rozhlasu. Bude vedro. Opakuji: vedro.“

### Šimon

Vojtův kamarád, který je celé léto s rodiči u moře. Není ho vidět do epilogu. Vojta mu píše pohlednice, ve kterých tvrdí, že se nic neděje.

### Postavy dalších kapitol

| Postava | Kapitola | Kdo to je | Typická hláška |
|---|---|---|---|
| Pan Kolík | 2 – Kemp | Správce kempu. Hlídá polední klid a rovné řady stanů, stížnosti zapisuje do sešitu. | „Polední klid! Platí i pro nohy!“ |
| Toník Tříakord | 2 – Kemp | Kytarista u ohně. Umí tři akordy a všechny písničky na ně. | „Tuhle znáte. Je jako ta minulá.“ |
| Manželé Plachtovi | 2 – Kemp | Staví stan celé léto. Jejich šňůry jsou všude. | „Podle návodu to má stát samo.“ |
| Hlavní vedoucí Bobr | 3 – Tábor | Megafon, nástupy, bodování. Všechno je u něj bojovka. | „Nástup! I ty s tím čajem!“ |
| Paní Vařečková | 3 – Tábor | Táborová kuchařka. Várnice čaje je její svátost. | „Čaj se doprovází, ne nosí.“ |
| Oddíly Sršni a Rosničky | 3 – Tábor | Děti. Sršni spěchají, Rosničky zpívají. | „My jsme byli první!“ |
| Kapitán Bidlo | 4 – Rybník | Majitel půjčovny šlapadel. Mluví jako na moři, vyplul nejdál k hrázi. | „Na palubě se nešplíchá!“ |
| Pan Splávek | 4 – Rybník | Rybář. Chce ticho a klidnou hladinu. | „Pšššt. Bere.“ |
| Labuť Generál | 4 – Rybník | Hlídá zátoku. Nesyčí, jen se dívá. | (dívá se) |
| Pan Cukrkandl | 5 – Pouť | Principál pouti. Všechno je u něj největší na světě. | „Největší kolotoč v okrese! Skoro!“ |
| Pan Cívka | 6 – Kino | Promítač. Film má na třech kotoučích a jeden vždycky hledá. | „Druhý kotouč. Kde je druhý kotouč.“ |
| Paní Baterková | 6 – Kino | Uvaděčka s baterkou. Svítí na každého, kdo ruší. | „Pšššt! Vidím vás!“ |

---

## 5. Prolog – první den prázdnin

### Scéna 1: Plakát

Koupaliště U Tří vrb, první den prázdnin. Vojta stojí u vývěsky. Plakát: „LETNÍ KINO – každou sobotu. Vstupné 45 Kč.“ V kapse má 12 Kč a žeton od nákupního vozíku.

> **Vojta:** „Čtyřicet pět. Krát dva. To je… hodně nanuků.“

### Scéna 2: Deka

Na dece u bazénu sedí Klára a čte. Vojta se dívá o vteřinu déle, než je slušné. Bomba mu skočí za zády do bazénu a celého ho zcáká.

> **Bomba:** „Bombááá!“
> **Klára** (aniž zvedne oči od knížky): „Aspoň ti není horko.“

### Scéna 3: Cedule

Na kiosku Vlastovka visí cedule: „Přijmu nohy. Hlava výhodou.“

> **Paní Vlasta:** „Umíš nosit?“
> **Vojta:** „Asi jo.“
> **Paní Vlasta:** „Umíš neběhat?“
> **Vojta:** „Proč bych neměl běhat?“
> **Pan Píšťala** (z dálky, píšťalka): „Neběhat kolem bazénu!“
> **Paní Vlasta:** „Proto.“

### Scéna 4: Zástěra

Paní Vlasta podá Vojtovi tác a zástěru. Hodiny v HUD ukážou 13:00. Směna začíná.

### Úkoly tutoriálu (GDD kap. 7, plán M2)

| Krok | Hláška paní Vlasty | Učí hráče |
|---|---|---|
| 1 | „Vidíš tu bublinu? Někdo má žízeň.“ | Objednávka, bublina, trpělivost |
| 2 | „Je to na pultě. Ber.“ | AKCE u kiosku, tác |
| 3 | „Nes to, než to roztaje!“ | Čerstvost, tání |
| 4 | „Je ti horko? Bazén. Stín. Vyber si.“ | Horko, chlazení |
| 5 | „Po dlaždicích se chodí. Jinak píská.“ | Běh, písknutí |
| 6 | „Louže obcházej. Nebo choď.“ | Uklouznutí |
| 7 | „Hoříš? Sněz to. Udělám nový.“ | SNĚZ: ochlazení za cenu zdržení zakázky |
| 8 | „Devadesát korun do šesti. Jdi.“ | Cíl směny, hodiny |

---

## 6. Šest kapitol

Každá kapitola = jedna lokace = pět směn. Pravidelný rytmus: **hlášení rozhlasu → příchod a první hláška strážce pravidel → směny → scény s Klárou za srdíčka → finální směna Tropický den → háček k další sobotě.**

Směny mají v každé lokaci stejné role: 1 Seznámení, 2 Přitvrzení, 3 Zvláštní den, 4 Zkouška, 5 Tropický den.

### Kapitola 1 – Koupaliště U Tří vrb

**Téma:** první brigáda, první pohled.
**Zvrat mechaniky:** bazén jako zkratka. Voda chladí a zkracuje cestu, dlaždice hlídá plavčík, Bomba dělá louže.
**Strážce pravidel:** pan Píšťala.
**Zboží:** nanuk, limonáda, langoš.

| Směna | Název | Co se děje |
|---|---|---|
| 1 | První den | Tutoriál paní Vlasty. Odpovídá směně M1. |
| 2 | Vlna veder | Slunce hřeje víc, přibude jeden slunečník. |
| 3 | Dětský den | Dva skokani, dvojnásobek louží i cáknutí. |
| 4 | Kontrola | Pan Píšťala má větší dohled a kratší pauzu mezi písknutími. |
| 5 | Tropická sobota | Plné koupaliště, šest hostů, nejvyšší cíl. |

| Scéna | Srdíčka | Obsah |
|---|---|---|
| Novej | 3 | Klára se poprvé zeptá, jak se jmenuje. Vojta řekne „Tác“. Opraví se. |
| Knížka | 8 | Bomba zcáká Klářinu knížku. Vojta ji suší na slunečníku. Klára: „Stejně jsem byla na nudné straně.“ |
| Sobota | 13 | Klára: „V sobotu je letní kino. Jen tak říkám.“ Vojta: „Já mám dva lístky. Jen tak mám.“ |

> **Paní Vlasta** (po poslední směně): „No. Šlo to.“
**Háček:** Vojta má lístky. V sobotu ráno hlásí rozhlas: „Promítání se odkládá. Panu Cívkovi praskla žárovka. Nová jede poštou.“ Teta Květa bere Kláru na týden do kempu. Kiosk Vlastovka jede taky.

### Kapitola 2 – Kemp Borůvka

**Téma:** trpělivost. Ne všechno se dá oběhnout.
**Zvrat mechaniky:** polední klid a oheň. V zónách klidu spí kempaři a běh je budí (stížnost). Přes stanové šňůry se při běhu zakopává. Špekáčky si Vojta opéká sám u ohniště a musí trefit okno „akorát“; oheň přidává Horko.
**Strážce pravidel:** pan Kolík.
**Zboží:** špekáček, malinovka, meloun.
**Chlazení:** sprcha na žeton (stojí 2 Kč), stín borovic.

| Směna | Název | Co se děje |
|---|---|---|
| 1 | Příjezd | Kemp se plní, zóny klidu jsou malé. |
| 2 | Polední klid | Zóny klidu pokrývají polovinu kempu. |
| 3 | Táborák | Všichni chtějí špekáčky, ohniště je jen jedno. |
| 4 | Kontrola parcel | Pan Kolík chodí s metrem; kde měří, tam se nesmí projít. |
| 5 | Tropický den | Sprchy mají frontu, stín se s hodinami stěhuje. |

| Scéna | Srdíčka | Obsah |
|---|---|---|
| Stan | 3 | Klára staví stan. Plachtovi radí. Vojta taky. Stan postaví teta Květa. |
| Špekáček | 8 | Vojta spálí špekáček na uhel. Klára ho sní. „Křupe. To je plus.“ |
| Hvězda | 13 | Leží na louce, padá hvězda. Vojta se nadechne. Megafon: „Noční klid!“ |

> **Pan Kolík:** „Tady se neběhá, tady se rekreuje.“
**Háček:** Klára odjíždí dělat praktikantku na tábor Stříbrná šipka. Paní Vařečková shání někoho, kdo unese várnici.

### Kapitola 3 – Tábor Stříbrná šipka

**Téma:** zodpovědnost. Poprvé je Vojta ten starší.
**Zvrat mechaniky:** pohyblivé cíle a nástup. Oddíly se přesouvají mezi stanovišti, objednávka se hýbe s nimi. Na povel „Nástup!“ musí všichni 3 s stát; kdo se hne, ztrácí šňůru. Čaj při běhu šplíchá (čerstvost = plnost hrnku).
**Strážce pravidel:** hlavní vedoucí Bobr.
**Zboží:** čaj z várnice, chleba s máslem, meloun.
**Chlazení:** umývárna, les.

| Směna | Název | Co se děje |
|---|---|---|
| 1 | Příjezdový den | Oddíly stojí na místě, učí se nástup. |
| 2 | Olympiáda | Oddíly rotují mezi čtyřmi stanovišti. |
| 3 | Bojovka | Podvečer, dlouhé stíny, oddíly jdou po fáborcích lesem. |
| 4 | Návštěvní den | Přijeli rodiče včetně pana Opáleného. Dvojnásobek hostů. |
| 5 | Tropický den | Nástupy jsou častější, protože Bobr rozdává kšiltovky. |

| Scéna | Srdíčka | Obsah |
|---|---|---|
| Uzel | 3 | Klára učí Rosničky uzly. Vojta se nabídne jako stožár. Rozvazují ho dvacet minut. |
| Vlajka | 8 | Noční hlídka. Sršni ukradnou vlajku. Vojta s Klárou ji hledají s jednou baterkou. |
| Šátek | 13 | Poslední táborák. Klára dá Vojtovi oddílový šátek Rosniček. „Zasloužil sis ho. Nosil jsi čaj.“ |

> **Hlavní vedoucí Bobr:** „Kdo nese čaj, nese odpovědnost!“
**Háček:** Tábor končí výletem k rybníku. Kapitán Bidlo hledá posádku, která umí nosit a nespadne do vody. Jedno z toho Vojta umí.

### Kapitola 4 – Rybník Žabák

**Téma:** být spolu a nemít co roznášet.
**Zvrat mechaniky:** šlapadlo. Vojta rozváží po vodě: šlapadlo má setrvačnost, dělá vlny a v rákosí zpomaluje. Kolem rybářů se musí šlapat pomalu, jinak vlny plaší ryby (stížnost). Kachny kradou z tácu, když šlapadlo stojí. Na hladině není stín; ochladit se dá skokem do vody, ale šlapadlo mezitím odplouvá.
**Strážce pravidel:** kapitán Bidlo.
**Zboží:** limonáda, rybí bageta, nanuk.
**Chlazení:** skok do vody, vrby na břehu.

| Směna | Název | Co se děje |
|---|---|---|
| 1 | Vyplouváme | Tři šlapadla, klidná hladina. |
| 2 | Rybářské závody | Polovina břehu je tichá zóna. |
| 3 | Kachní den | Kachen je dvakrát víc a jsou dvakrát drzejší. |
| 4 | Regata | Šlapadla závodí přes rybník, Ríša vede. Hosté se hýbou. |
| 5 | Tropický den | Bezvětří, žádný stín, labuť Generál zavřela zátoku. |

| Scéna | Srdíčka | Obsah |
|---|---|---|
| Molo | 3 | Klára čte na molu. Vojta přirazí moc rychle a zcáká knížku. Podruhé za léto. |
| Řetěz | 8 | Plují spolu. Uprostřed rybníka spadne řetěz. Pádlují rukama, labuť Generál je doprovází. |
| Západ | 13 | Sedí na molu. Klára: „Máš ještě ty lístky?“ Vojta je má. Jsou trochu mokré. |

> **Kapitán Bidlo:** „Muž přes palubu! To je v pořádku, je horko.“
**Háček:** Rozhlas: „Žárovka dorazila. Promítá se poslední sobotu prázdnin.“ Tedy hned po pouti.

### Kapitola 5 – Pouť na návsi

**Téma:** ztratit a dostat zpátky. Rival není nepřítel.
**Zvrat mechaniky:** dav a kolotoč. Proudy lidí brzdí cestu a mění se s atrakcemi. Hosty na kolotoči a houpačkách lze obsloužit jen při zastávce. Cukrová vata se v horku scvrkává a při běhu ulétá. Ríša roznáší pro stánek pana Cukrkandla a bere objednávky, které Vojta nestihne.
**Strážce pravidel:** pan Cukrkandl.
**Zboží:** cukrová vata, jablko v karamelu, limonáda.
**Chlazení:** kašna, stín kolotoče (točí se).

| Směna | Název | Co se děje |
|---|---|---|
| 1 | Stavění | Atrakce se teprve staví, dav je řídký. |
| 2 | Kolotočový den | Hosté jsou hlavně na atrakcích. |
| 3 | Souboj stánků | Ríša roznáší naplno. Kdo dřív donese, bere dýško. |
| 4 | Tombola | Dav stojí u pódia. Vojta potřebuje na losy. |
| 5 | Tropický den | Kašna je jediné chlazení a všichni to vědí. |

**Zápletka s lístky:** Vojta nosí lístky v kapse zástěry. Paní Vlasta daruje do tomboly cenu „zástěra kioskářky, málo nošená“. Je to ta zástěra. Vojta kupuje losy za spropitné. Zástěru vyhraje Ríša.

| Scéna | Srdíčka | Obsah |
|---|---|---|
| Kolotoč | 3 | Klára letí na řetízkáči a pokaždé mává. Vojta pokaždé něco nese. |
| Střelnice | 8 | Vojta netrefí nic. Klára trefí všechno a dá mu papírovou růži. |
| Zástěra | 13 | Ríša najde v zástěře lístky. Sundá brýle. Vrátí je. |

> **Ríša:** „Stejně bych nevěděl, s kým jít. Teda věděl. Ale nešla by.“
> **Vojta:** „Díky.“
> **Ríša** (nasadí brýle): „Dýško nechci. Rada zní: nezkaz to.“
**Háček:** Poslední sobota prázdnin. Pan Cívka zkouší promítačku. Paní Vlasta: „Kino má dvě stě míst a jeden kiosk. Hádej, kdo roznáší.“

### Kapitola 6 – Letní kino

**Téma:** dodělat práci a pak si sednout.
**Zvrat mechaniky:** tma a ticho. Běh mezi řadami dělá hluk (paní Baterková posvítí = stání). Kužel projektoru se nesmí křížit, stín na plátně je stížnost celého hlediště. Přestávka mezi kotouči je špička objednávek. Je dusno před bouřkou: Horko roste všude stejně, chladí jen větrák u kabiny.
**Strážce pravidel:** paní Baterková.
**Zboží:** limonáda, pražená kukuřice, nanuk.
**Chlazení:** větrák u promítací kabiny, ve finále první kapky.

| Směna | Název | Co se děje |
|---|---|---|
| 1 | Zkouška | Poloprázdné hlediště, pan Cívka ladí ostrost. |
| 2 | Premiéra | Plné řady, jedna přestávka. |
| 3 | Dvojprogram | Dvě přestávky, delší směna. |
| 4 | Plný dům | Přistavené lavice, užší uličky. |
| 5 | Poslední sobota | Finále. Viz kap. 7. |

| Scéna | Srdíčka | Obsah |
|---|---|---|
| Řada | 3 | Klára drží Vojtovi místo. Vojta jde kolem pošesté a pořád stojí. |
| Kotouč | 8 | Pan Cívka nemůže najít druhý kotouč. Klára na něm sedí. Hledají ho všichni tři. |
| Padla | 13 | Paní Vlasta sundá Vojtovi zástěru. „Máš padla. Běž. Teda jdi.“ |

---

## 7. Finále a epilog

### Finále: Poslední sobota

Poslední směna hry. Film „Poslední prázdniny na Marsu“ běží na třech kotoučích. Směna má tři části oddělené přestávkami.

| Část | Co se děje | Hlášky |
|---|---|---|
| 1. kotouč | Běžná směna v kině. Na obzoru se blýská. | Paní Baterková: „Pšššt!“ |
| 2. kotouč | Film se přetrhne. Hlediště chce všechno naráz. Horko roste rychleji. | Pan Cívka: „Vydržte! Lepím!“ |
| 3. kotouč | Poslední objednávka je od Kláry: dvě limonády. | Klára: „Jedna je tvoje. Sedni si.“ |

Když Vojta podá poslední limonádu, spadne první kapka. Teploměr Horko poprvé za celou hru klesne na nulu a zůstane tam. Diváci se nahrnou pod markýzu promítací kabiny, pan Cívka nevypne promítačku a film doběhne v dešti na mokrém plátně.

> **Pan Píšťala** (pod markýzou, všichni běží): „Neběhat ko… Ale běžte.“
> **Paní Vlasta:** „No. Šlo to.“
> **Klára:** „Bylo to dobrý léto.“
> **Vojta:** „Bylo horký.“

### Varianty epilogu

Varianta závisí na počtu odemčených scén s Klárou (nejvýš 18).

| Varianta | Podmínka | Epilog |
|---|---|---|
| Pohlednice | 0–8 scén | Klára odjíždí hned ráno. Za týden přijde pohlednice: „Příští léto mi dones ten nanuk rychlejc.“ |
| Dva lístky | 9–15 scén | Sedí spolu pod markýzou až do konce filmu. Klára si nechá útržek lístku jako záložku. |
| Příští léto | 16–18 scén | Paní Vlasta vyvěsí ceduli: „Příští léto přijmu dvoje nohy.“ Klára se podepíše první. |

### Po titulcích

První zářijový den. Šimon se vrátil od moře.

> **Šimon:** „Tak co tady? Nuda, ne?“
> **Vojta:** „Jo. Úplná.“

### Léto+

Po dohrání se odemkne režim Tropy (GDD kap. 15): všechny směny znovu s vyšším Horkem, novými úkoly a druhou sadou pohlednic. Příběhové scény se neopakují; místo nich přibývají vzkazy od Kláry z města.

---

## 8. Vedlejší úkoly

Každá směna má jeden úkol. Za splnění je pohlednice. Úkol je vidět před směnou i v pauze a nikdy není podmínkou výhry.

### Typy úkolů

| Typ | Příklad | Co hráče učí |
|---|---|---|
| Čistota | „Směna bez jediného písknutí.“ | Číst strážce pravidel. |
| Šňůra | „Osm donášek v řadě.“ | Plánovat trasy. |
| Chlad | „Nepřekroč pásmo Rozehřátý.“ | Chladit se průběžně. |
| Žár | „Vydělej 40 Kč v pásmu Rozpálený.“ | Využít rychlost Horka. |
| Host | „Obsluž Dědu Kruha třikrát perfektně.“ | Naučit se jednoho hosta. |
| Půst | „Nesněz za směnu nic.“ | Chladit se jinak než zbožím. |
| Zkratka | „Proplav bazén pětkrát s plným tácem.“ | Používat lokaci. |

### Pravidla úkolů

- Jeden úkol na směnu, jedna věta, nejvýš 44 znaků.
- Úkol nesmí odměňovat nečinnost ani úmyslnou prohru.
- Úkol nikdy nejde proti laskavosti: žádné „nech hosta čekat“ ani „způsob stížnost“.
- Skryté pohlednice (6, jedna na lokaci) jsou za nalezení momentu, ne za výkon. Například: zůstat stát vedle Dědy Kruha ve vodě 10 s a nechat ho domluvit.

### Příběhové odměny

| Počet pohlednic | Odměna |
|---|---|
| 5 | Šimon odepíše. První odpověď: „Tady taky vedro. Ale s vlnama.“ |
| 15 | Album dostane druhou stranu: pohlednice od Kláry z města. |
| 30 | Odznak „Brigádník léta“ na zástěru (kosmetický). Paní Vlasta: „Nenos to před hosty.“ |
| 36 | Fotka všech postav před kioskem Vlastovka. Pan Píšťala se na ní usmívá. Jednou. |

---

## 9. Banka hlášek

Kanonické hlášky M1 jsou převzaté doslova z `src/game/constants.ts` (`LINES`, `RESULT_LINES`) a jsou označené **M1**. Ostatní jsou zásoba pro další milníky. Všechny splňují limity z kap. 10.

### Bubliny Vojty

1. „Začíná to hřát.“ **M1**
2. „Dlaždice pálí. Aspoň kmitám.“ **M1**
3. „Jsem rychlej, protože hořím.“ **M1**
4. „Kdo má stín, má všechno.“ **M1**
5. „Točí se mi koupaliště.“ **M1**
6. „Do vody. Hned. Prosím.“ **M1**
7. „Ááách.“ **M1**
8. „Nejlepší část směny.“ **M1**
9. „Bomba! Díky, mladej.“ **M1**
10. „Sprcha zdarma.“ **M1**
11. „Au. Mokrá dlažba, jedna nula.“ **M1**
12. „To jsem chtěl. Úplně.“ **M1**
13. „Tác letěl dál než já.“ **M1**
14. „Nanuk to vzdal dřív než já.“ **M1**
15. „Teď je z toho polévka.“ **M1**
16. „Tohle už nikomu nedám.“ **M1**
17. „Kontrola kvality. Prošlo.“ **M1**
18. „Jeden pro podnik.“ **M1**
19. „Tohle jsem potřeboval víc než oni.“ **M1**
20. „Dva nanuky. Jeden to nestihne.“
21. „Langoš aspoň neteče.“
22. „Stín. Můj nejlepší kamarád.“
23. „Píšťala je na druhé straně. Asi.“
24. „Louže. Vidím tě.“
25. „Šňůra drží. Nedýchat.“
26. „Mozek mi měkne jako asfalt.“
27. „Ještě jeden a jdu do vody.“
28. „Tohle v inzerátu nebylo.“

### Hlášky kioskářky

1. „Langoš je hotovej, až je hotovej.“ **M1**
2. „Kečup je za příplatek. Úsměv taky.“ **M1**
3. „Nes to, než to roztaje!“ **M1**
4. „Česnek dávám od oka. Mám velký oko.“ **M1**
5. „Je to na pultě. Ber.“
6. „Tác má dvě místa. Ty máš dvě ruce.“
7. „Nanuk se nenosí. Nanuk se doručuje.“
8. „Na pultě to netaje. U tebe jo.“
9. „Stížnosti vyřizuju v zimě.“
10. „Limonáda je studená. Zatím.“
11. „Jsi červenej. Jdi do stínu.“
12. „No. Šlo to.“
13. „Snědl jsi to? Píšu si to.“
14. „Ubrousek je zdarma. Jeden.“

### Pískání plavčíka

1. „Neběhat kolem bazénu!“ **M1**
2. „Pomalu, mladej! Tady se chodí!“ **M1**
3. „Ještě jednou a jdeš plít záhon!“ **M1**
4. „Dlaždice nejsou dráha!“ **M1**
5. „Stůj! Dýchej! Jdi!“
6. „Řád! Bod tři! Neběhat!“
7. „Tác není štafeta!“
8. „Vidím tě i zády!“
9. „Chůze! Znáš to slovo?“
10. „Kam ten spěch? Voda neuteče!“

### Hlášky hostů – poděkování

1. „Díky, zlatíčko!“ **M1**
2. „No konečně něco studenýho.“ **M1**
3. „Drobný si nech.“ **M1**
4. „To je servis jak u moře.“ **M1**
5. „Ty jsi poklad. Mokrej, ale poklad.“
6. „Za nás se takhle nenosilo. Škoda.“
7. „Ještě to ani neteče. Zázrak.“
8. „Tomu říkám donáška do kruhu.“
9. „Šikula. Řeknu to paní Vlastě.“

### Hlášky hostů – stížnost

1. „Tak to už nechci.“ **M1**
2. „Půjdu si stěžovat na obecní úřad.“ **M1**
3. „Za nás se obsluhovalo rychlejc.“ **M1**
4. „Mezitím jsem uschl.“
5. „Objednával jsem v červnu.“
6. „Já počkám. Ne, nepočkám.“
7. „To už si radši skočím sám.“

### Hlášky Kláry

1. „Díky. Ty jsi tu novej?“ **M1**
2. „Zase ty? To je náhoda.“ **M1**
3. „V sobotu je letní kino. Jen tak říkám.“ **M1**
4. „Kapeš mi na knížku.“
5. „Tahle stránka je stejně nudná.“
6. „Jsi rychlej. Nebo jsem se začetla.“
7. „Díky. Ještě je studená.“
8. „Ty se nikdy nezastavíš?“
9. „Pozor, louže. Pozdě.“

### Hlášky Ríši

1. „Dýško? Rada zní: zrychli.“ **M1**
2. „Já bych to donesl rychlejc.“ **M1**
3. „Tak aspoň že to teče.“ **M1**
4. „Stíníš mi. Počkej, stůj. To je dobrý.“
5. „Hezkej tác. Skoro rovně.“
6. „Vidím se v brýlích. Sluší mi to.“
7. „Rada zdarma: neuklouzni.“
8. „Rádio nehraje. Hraje image.“

### Hlášky dalších kapitol

1. Pan Kolík: „Polední klid! Platí i pro nohy!“
2. Pan Kolík: „Tady se neběhá, tady se rekreuje.“
3. Pan Kolík: „Píšu si to. Mám na to sešit.“
4. Toník Tříakord: „Tuhle znáte. Je jako ta minulá.“
5. Plachtovi: „Podle návodu to má stát samo.“
6. Bobr: „Nástup! I ty s tím čajem!“
7. Bobr: „Kdo nese čaj, nese odpovědnost!“
8. Bobr: „Tohle není chůze, to je bojovka!“
9. Paní Vařečková: „Čaj se doprovází, ne nosí.“
10. Sršni: „My jsme byli první!“
11. Rosničky: „My zpíváme. Počkej na refrén.“
12. Kapitán Bidlo: „Na palubě se nešplíchá!“
13. Kapitán Bidlo: „Muž přes palubu! To nevadí.“
14. Pan Splávek: „Pšššt. Bere.“
15. Pan Cukrkandl: „Největší kolotoč v okrese! Skoro!“
16. Pan Cukrkandl: „Vata je vzduch. Drahej vzduch.“
17. Pan Cívka: „Druhý kotouč. Kde je druhý kotouč.“
18. Pan Cívka: „Vydržte! Lepím!“
19. Paní Baterková: „Pšššt! Vidím vás!“
20. Paní Baterková: „Stín na plátně! Dolů!“

### Výsledkové obrazovky – výhra

1. „Dva lístky do letního kina jsou doma.“ **M1**
2. „Kasička cinká. Sobota je zachráněná.“ **M1**
3. „Paní Vlasta tě pochválila. Skoro.“ **M1**
4. „Nikdo neuschl. Dobrá směna.“
5. „Pan Píšťala kývl. Jednou. Počítá se to.“
6. „Zástěra je mokrá, kasička plná.“

### Výsledkové obrazovky – čas

1. „Směna skončila dřív než kasička.“ **M1**
2. „Na jeden lístek to je. Na dva ne.“ **M1**
3. „Zítra je taky den. A taky vedro.“ **M1**
4. „Chybělo pár korun a jeden nanuk.“
5. „Šest hodin. Kasička říká: skoro.“

### Výsledkové obrazovky – úpal

1. „Probral ses pod slunečníkem s mokrým ručníkem na čele.“ **M1**
2. „Plavčík tě vytáhl ze záhonu. Hlásil to rozhlasem.“ **M1**
3. „Slunce vyhrálo. Vezmi si příště kšiltovku naostro.“ **M1**
4. „Děda Kruh ti půjčil kruh. Na hlavu. Pomohlo to.“
5. „Paní Vlasta tě polila limonádou. Růžovou.“

### Výsledkové obrazovky – padák

1. „Tři stížnosti a jdeš sbírat papírky.“ **M1**
2. „Paní Vlasta ti sebrala tác. Dočasně.“ **M1**
3. „Kniha přání a stížností má novou kapitolu.“ **M1**
4. „Tři stížnosti. Ríša jich stihl podat půlku.“
5. „Zítra to zkus znovu. Tác na tebe počká.“

### Hlášení místního rozhlasu

1. „Hlášení místního rozhlasu. Bude vedro. Opakuji: vedro.“
2. „Koupaliště otevírá ve třináct hodin. Brigádník už se potí.“
3. „Na koupališti je dětský den. Rodiče, držte si ručníky.“
4. „Promítání se odkládá. Panu Cívkovi praskla žárovka. Nová jede poštou.“
5. „V kempu Borůvka platí polední klid. Platí i pro brigádníky.“
6. „Tábor Stříbrná šipka hledá várnici. Naposledy viděna plná.“
7. „Na rybníku Žabák jsou rybářské závody. Prosíme, nevlňte.“
8. „Na návsi je pouť. Kašna není koupaliště. Zatím.“
9. „Žárovka dorazila. Promítá se poslední sobotu prázdnin.“
10. „Meteorologové slibují bouřku. Slibují ji od června.“
11. „Našla se zástěra. Majitel ať se přihlásí u tomboly.“
12. „Dnes tropický den. Kdo může, ať je ve stínu. Kdo nemůže, je Vojta.“

### Vzkazy od Kláry

1. „Díky za limonádu. Byla studená. Tys nebyl.“
2. „Na straně 112 je mokrá skvrna. Vím od koho.“
3. „Teta říká, že jsi šikovný. Teta říká hodně věcí.“
4. „V kempu spálíš i čaj. Stejně díky.“
5. „Rosničky ti vzkazují, že uzel pořád drží.“
6. „Šlapadlo číslo 7. V pět. Vezmi pádlo, pro jistotu.“
7. „Ta růže je papírová. Vydrží dýl než nanuk.“
8. „Držím ti místo. Řada 4. Tentokrát si sedni.“

### Pohlednice Šimonovi

1. „Ahoj Šimone. Tady nic. Mám brigádu. Nosím nanuky. Jeden jsem snědl. Vojta“
2. „Ahoj. Dneska jsem uklouzl třikrát. Plavčík říká, že je to rekord. Jinak nuda.“
3. „Ahoj. Je tu jedna holka. Čte knížku. Nic dalšího nevím. Zjišťuju.“
4. „Ahoj. Jsem v kempu. Spálil jsem špekáček. Někdo ho snědl. Dobrovolně.“
5. „Ahoj. Na táboře mě přivázali ke stožáru. Byla to výuka. Prý.“
6. „Ahoj. Máš moře, já mám rybník a labuť, co se na mě dívá. Vyhrávám.“
7. „Ahoj. Ztratil jsem lístky a vrátil mi je kluk se zrcadlovkami. Nechápu léto.“
8. „Ahoj. Zítra je kino. Jestli se to zase odloží, jdu k moři pěšky.“

---

## 10. Formáty textů

### Pravidla délky (mobil, na šířku)

Texty se čtou na telefonu na šířku, během akce a jedním okem. Limit znaků se počítá včetně mezer a interpunkce, bez uvozovek.

| Formát | Max. délka | Kde a kdy | Doba zobrazení |
|---|---|---|---|
| Bublina nad postavou | 8 slov / 44 znaků, 1–2 řádky | Nad hlavou, nejvýš 1 naráz | 2,6 s, pak 4 s pauza |
| Hláška kioskářky | 1–2 věty / 40 znaků | Bublina nad kioskem, tutoriál | 2,6 s |
| Pískání plavčíka | 1–2 krátké věty / 32 znaků, rozkaz | Bublina nad plavčíkem | 1,3 s stání + doznění |
| Úkol směny | 1 věta / 44 znaků | Před směnou, v pauze | bez limitu |
| Výsledková hláška | 1–2 věty / 60 znaků | Výsledková obrazovka | do klepnutí |
| Hlášení rozhlasu | 2–3 věty / 80 znaků | Před směnou | do klepnutí |
| Vzkaz od Kláry | 1–3 věty / 64 znaků | Účtenka nebo záložka, večer | do klepnutí |
| Pohlednice Šimonovi | 2–5 vět / 90 znaků | Album | do klepnutí |
| Replika ve scéně | 1–2 věty / 90 znaků, scéna nejvýš 6 replik | Scény s Klárou, prolog, háčky | krokuje hráč |

### Bubliny

- Jedna bublina naráz na celé obrazovce. Nová nahradí starou jen u důležité události (písknutí, uklouznutí, roztátí, úpal, stížnost, srdíčko).
- Bublina nikdy nezakrývá bublinu s objednávkou ani tác.
- Krátké věty, žádné souvětí. Tečka je pointa.
- Vojta mluví v první osobě a hlavně o sobě. Hosty nehodnotí.

### Hlášky kioskářky

- Suché, věcné, s jednou pointou. Paní Vlasta nekřičí; vykřičník má jen „Nes to, než to roztaje!“.
- V tutoriálu říká, co dělat, ne proč. Proč zjistí hráč sám.
- Nikdy nechválí přímo.

### Pískání plavčíka

- Vždy rozkaz, nejvýš šest slov na větu. Končí vykřičníkem, výjimečně řečnickou otázkou.
- Obsahuje pravidlo nebo hrozbu drobnou prací (plít záhon, sbírat papírky). Nikdy osobní urážku.
- Čte se během 1,3 s stání, proto je nejkratším formátem.

### Vzkazy a pohlednice

- **Vzkaz od Kláry** je psaný rukou na účtence nebo záložce. Jedna věc, kterou si všimla, a jedna, kterou neřekla nahlas.
- **Pohlednice Šimonovi** začíná „Ahoj“ a tvrdí, že se nic neděje. Vtip je v rozdílu mezi tím, co Vojta píše, a tím, co hráč právě odehrál.
- Pohlednice má vpředu obrázek lokace, vzadu text a razítko „Kapří Lhota“.

### Výsledkové obrazovky

- Čtyři banky podle příčiny konce: výhra, čas, úpal, padák.
- Hláška popisuje, co se stalo potom, ne co hráč udělal špatně. Nikdy nevyčítá.
- U prohry je trest drobný a směšný (sbírání papírků, mokrý ručník). Nové hlášky mají pokud možno naznačit další pokus.
- Druhý řádek obrazovky jsou čísla (Kč, hvězdy, donášky, šňůra); hláška je nesmí opakovat.

### Hlášení rozhlasu

- Začíná fakty, končí glosou. Úřední tón, neúřední obsah.
- Prozrazuje modifikátor dne („dětský den“, „rybářské závody“), takže je zároveň zadáním směny.

---

## 11. Glosář

| Výraz | Význam | Ve hře |
|---|---|---|
| Brigáda | Letní výdělek studenta | Celá hra |
| Směna | Jedno odpoledne práce | 150 s hry, hodiny 13:00–18:00 |
| Dýško | Spropitné | Kč za donášku |
| Kasička | Kam jdou dýška | Ukazatel Kč proti cíli |
| Šňůra | Donášky v řadě bez chyby | Bonus až +3 Kč |
| Tác | Na čem se nosí | Nejvýš 2 kusy |
| Nanuk | Zmrzlina na dřívku | Rychle taje, hodně chladí |
| Langoš | Smažená placka | Dlouho se dělá, netaje |
| Horko | Jak moc je Vojtovi teplo | Ukazatel 0–100 |
| Svěží / Rozehřátý / Rozpálený / Úpal! | Pásma Horka | Rychlost a tání |
| Úpal | Přehřátí | Konec směny po 4 s na stovce |
| Padák | Vyhazov z brigády | Konec směny po 3 stížnostech |
| Bomba | Skok do vody s pokrčenýma nohama; přezdívka kluka | Cáknutí a louže |
| Markýza | Plátěná stříška | Stín u kiosku |
| Polední klid | Doba, kdy má být ticho | Zóny klidu v kempu |
| Nástup | Seřazení tábora na povel | Všichni stojí 3 s |
| Bojovka | Táborová hra v terénu | Směna 3 na táboře |
| Várnice | Velká nádoba na čaj | Zdroj zboží na táboře |
| Šlapadlo | Plavidlo na šlapání | Vozidlo v kapitole 4 |
| Řetízkáč | Řetízkový kolotoč | Atrakce na pouti |
| Kotouč | Cívka s filmem | Části finální směny |
| Padla | Konec pracovní doby | Poslední slovo paní Vlasty |

---

## 12. Hranice humoru a kontrolní seznam

### Hranice (neporušitelné)

1. Žádné skutečné značky, výrobky, podniky, obce, osoby ani celebrity. Vše je vymyšlené a má to být zřejmé.
2. Nic se nepřebírá z existujících filmů, seriálů a knih: žádné dialogy, postavy, jména, scény ani poznatelné parafráze.
3. Terčem jsou situace a role. Ne tělo, váha, věk, vzhled, původ, národnost, víra, pohlaví, orientace ani postižení.
4. Žádný alkohol, cigarety ani jiné látky, ani jako kulisa. Na pouti, v kempu ani v kině se neprodává nic, co by se nedalo podat dítěti.
5. Žádná vulgarita a žádné dvojsmysly. Nejsilnější slovo ve hře je „au“.
6. První láska je nevinná: pohled, vzkaz, limonáda, místo vedle sebe. Žádné líbání na obrazovce, žádné narážky, žádné komentáře k tělu.
7. Nikdo se neztrapňuje kvůli vzhledu. Pan Opálený je vtipný tím, že usnul. Děda Kruh tím, že nikam nespěchá.
8. Úpal, uklouznutí a pád jsou kreslený vtip: hvězdičky, kapky, mokrý ručník. Žádné zranění, žádná sanitka.
9. Děti (Bomba, oddíly) nejsou nikdy v nebezpečí a nikdy nejsou terčem posměchu dospělých.
10. Autority (plavčík, správce, vedoucí, uvaděčka) jsou komické v rámci role, ale mají pravdu. Hra neučí, že pravidla jsou hloupá.
11. Ríša může frajeřit, ne šikanovat. Nikdo nikoho neponižuje.
12. Prohra nikdy nevyčítá a nezesměšňuje hráče. Následek je vždy drobný a vratný.

### KONTROLNÍ SEZNAM HUMORU

Projít u každé nové hlášky, scény, názvu i animace.

- [ ] Vejde se do limitu svého formátu (kap. 10)?
- [ ] Je vtipná situací, ne tím, kdo jak vypadá?
- [ ] Zasmálo by se jí sedmileté dítě i jeho babička, každý něčemu jinému?
- [ ] Neobsahuje skutečnou značku, obec, osobu ani výrobek?
- [ ] Nepřipomíná konkrétní repliku, postavu nebo scénu z existujícího díla?
- [ ] Neobsahuje alkohol, vulgaritu ani dvojsmysl?
- [ ] Mluví postava svým hlasem? (Vojta suše o sobě, Vlasta věcně, Píšťala rozkazem, Klára krátce a pohotově, Ríša radou, Květa zdrobnělinou, Děda přirovnáním.)
- [ ] Je laskavá i k tomu, komu se směje?
- [ ] Kdyby ji někdo řekl mně na koupališti, zasmál bych se taky?
- [ ] Nevyčítá hráči prohru?
- [ ] Má při opakování aspoň 3 další varianty?
- [ ] Nezakrývá během akce bublinu s objednávkou ani tác?
- [ ] Funguje bez zvuku a bez znalosti předchozích kapitol?

### Pravidla dialogu a tempa

- Krátké věty. Během směny jen bubliny, žádné rozhovory.
- Každá hláška má pobavit, napovědět, nebo posunout příběh. Ideálně dvě z toho.
- Scény mají nejvýš 6 replik a dají se přeskočit.
- Postavy mají vlastní rytmus: paní Vlasta odpovídá jednou větou, pan Píšťala jedním rozkazem, Klára jednou větou a jedním dovětkem, Vojta začne větu dvakrát.
- Po důležité replice Kláry nechat 2 s ticha. Vojta ho potřebuje taky.
- Opakovaný vtip se smí vrátit nejvýš třikrát za hru a potřetí musí dopadnout jinak (knížka, „No. Šlo to.“, „Neběhat…“).

---

## 13. Rytmus příběhu ve hře

Rytmus jedné směny a jedné kapitoly:

| Krok | Kde | Formát | Délka |
|---|---|---|---|
| Háček | Konec předchozí kapitoly | Hlášení rozhlasu + 1 replika | 10 s |
| Zadání | Před směnou | Hlášení rozhlasu, úkol směny | 5 s |
| Příchod | Prvních 10 s směny | Hláška strážce pravidel nebo kioskářky | 1 bublina |
| Směna | 150 s | Bubliny, nejvýš 1 naráz, pauza 4 s | průběžně |
| Srdíčko | Perfektní donáška Kláře | Replika Kláry | 1 bublina |
| Výsledek | Po směně | Výsledková hláška + čísla | do 10 s |
| Večer | Po výsledku | Vzkaz od Kláry nebo pohlednice, nákup | volitelné |
| Scéna | Po dosažení 3, 8, 13 srdíček v lokaci | Nejvýš 6 replik | do 30 s |
| Finále lokace | Směna 5 | Háček k další kapitole | 15 s |

Rytmus celého léta:

| Kapitola | Nálada | Kde je sobota |
|---|---|---|
| 1 Koupaliště | Nadšení | Lístky koupeny, promítání odloženo. |
| 2 Kemp | Zpomalení | Čeká se na žárovku. |
| 3 Tábor | Shon | Na sobotu není čas. |
| 4 Rybník | Klid | Žárovka dorazila, termín je daný. |
| 5 Pouť | Zmatek | Lístky jsou pryč a zase zpátky. |
| 6 Kino | Dusno, pak úleva | Sobota je tady. |

---

## 14. Implementační plán příběhu

Navazuje na milníky GDD (kap. 17).

| Milník | Příběhový rozsah |
|---|---|
| M1 – Vertikální řez (hotovo) | Hlášky `LINES` a `RESULT_LINES` v `constants.ts`: Vojta, plavčík, kioskářka, hosté, tři repliky Kláry, Ríša, čtyři banky výsledků. |
| M2 – Obsah koupaliště | Prolog, tutoriál paní Vlasty, pět směn kapitoly 1, hlášení rozhlasu, rozšíření bank na plný rozsah kap. 9, úkoly směn. |
| M3 – Meta a mapa léta | Scény s Klárou kapitoly 1, vzkazy, pohlednice Šimonovi, album, háček ke kempu. |
| M4 – Lokace 2–3 | Kapitoly 2 a 3: pan Kolík, Toník, Plachtovi, Bobr, paní Vařečková, oddíly; scény, hlášky, úkoly. |
| M5 – Lokace 4–6 a finále | Kapitoly 4–6: kapitán Bidlo, pan Splávek, labuť Generál, pan Cukrkandl, pan Cívka, paní Baterková; zápletka se zástěrou, finále, tři epilogy, Léto+. |
| M6 – Vydání | Revize všech textů podle kap. 12, kontrola limitů skriptem, varianty opakovaných hlášek, lokalizace. |

Texty mají být data, ne řetězce v komponentách. Návrh: banky hlášek zůstanou v modulu enginu (dnes `LINES` v `constants.ts`), postavy, scény, vzkazy a pohlednice dostanou vlastní datové soubory s klíčem lokace. Každý text má formát z kap. 10, aby šel limit délky kontrolovat testem.
