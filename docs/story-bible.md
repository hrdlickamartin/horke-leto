# Horké léto – Story Bible

Příběh · Postavy · Kapitola 1 · Řešení · Formáty textů · Pravidla hádanek

Zdrojem pravdy je `src/game/story.ts` (scény, místa, pravidla, předměty, kombinace, rozhovory, úvod a závěr). Kde se tento dokument rozchází s kódem, platí kód a bible se upraví. Pravidla hry popisuje GDD (`tools/docs/gdd.py`, výstup `docs/Horke-leto-GDD.pdf`), krátký výtah této bible je `tools/docs/story.py`, výstup `docs/Horke-leto-Story-Bible.pdf`. Kapitola 1 je hratelná na webu: https://hrdlickamartin.github.io/horke-leto/

Vše, co je v dokumentu označené jako **návrh**, ve hře zatím není.

> Sobota. Letní kino. Klára. Dneska se to musí povést.

---

## 1. Vize a tón

Horké léto je klasická point-and-click adventura ve stylu českých adventur konce 90. let: malovaná pozadí, karikaturní postavy, repliky v šedém pruhu psané strojopisem, inventář dole a hádanky, které se řeší rozhovorem, prohlížením a skládáním věcí z kapes. Postavy, příběh, scény i hádanky jsou vlastní.

Vojta chce vzít Kláru do letního kina. Promítač přišel o film i o klíč od kabiny, a tak Vojta během jednoho horkého sobotního odpoledne obejde koupaliště, kemp a rybník, vymění, co se vyměnit dá, a večer sedí ve druhé řadě zleva, na kraji.

### Tón

- **Letní komedie ze situací.** Vtip je v tom, co se stalo a jak to Vojta okomentuje: mokrá desetikoruna, straka, která obchoduje jako na burze, klíč s kusem leknínu.
- **Suchý komentář hrdiny.** Vojta mluví krátce, s nadhledem a trochu sám k sobě. Nikdy se nevysmívá druhým, spíš sám sobě.
- **Laskavost.** Každá postava je v něčem směšná a v něčem užitečná. Ríša frajeří, ale není padouch. Plavčík je přísný, ale nikomu neubližuje.
- **První láska je nevinná.** Pozvání do kina, místo vedle sebe, dva lístky. Víc není potřeba.
- **Rodinný obsah.** Žádný alkohol, cigarety, vulgarita, násilí ani dvojsmysly. Hra je pro děti od 7 let a jejich rodiče.
- **Nostalgie bez data.** Koupaliště s kioskem, letní kino, kemp s karavanem. Žádné letopočty, skutečné značky ani skutečná místa.
- **Původnost.** Nic se nepřebírá z existujících her, filmů, seriálů ani knih, a to ani jako pocta.

### Tři věty, které shrnují hru

1. „Půjdeš se mnou v sobotu do letního kina?“
2. „Lesklé za lesklé?“
3. „Dva? To se šikne.“

---

## 2. Svět: Kapří Lhota

Smyšlené městečko s koupalištěm, kempem v borovém lese, rybníkem a letním kinem. Mapa ve hře se jmenuje **Kapří Lhota** a ukazuje jen odemčená místa. V kapitole 1 je sobota, horké odpoledne, a slunce pomalu zapadá.

| Scéna | Id | Jak se odemkne | Nálada | Kdo tam je |
|---|---|---|---|---|
| Koupaliště U Tří vrb | `koupaliste` | od začátku | Polední vedro, chlór, kiosk, bazén | Paní Vlasta, Klára, Bomba, Ríša, Plavčík, Děda Kruh |
| Letní kino | `kino` | příznak `cil_kino` (Klára) | Podvečer, plátno, lavičky, zamčená kabina | Pan Cvak |
| Kemp Borůvka | `kemp` | příznak `cvak_mluvil` (Cvak) | Borovice, stany, karavan, bříza se strakou | Správce Lojza, Straka |
| Rybník Žabák | `rybnik` | příznak `cvak_mluvil` (Cvak) | Molo, loďky, lekníny, loděnice | Paní Šupinová |

Na koupališti jsou navíc dvě kulisy bez replik: teta na lehátku a tatínek pod slunečníkem. Nejsou klikací a slouží jen k oživení scény.

---

## 3. Hrdina: Vojta

**Kdo to je.** Dospívající brigádník z koupaliště („Jsem tu přece brigádník.“). Věk ve hře nezazní; v art directionu je to hubený kluk kolem šestnácti s kšiltovkou dozadu, pihami a velkým nosem.

**Co chce.** Vzít Kláru v sobotu do letního kina. Jakmile se dozví, že se nebude hrát, slíbí: „Tak to zařídím. Hned.“ Celá kapitola je splácení tohoto slibu.

**Jak mluví.** Krátké věty, suchá pointa na konci, často sebeironie. Komentuje svět místo hráče: všechny popisy míst a předmětů jsou Vojtovy repliky.

- „Desetikoruna! Dno bazénu je nejlepší banka v okrese.“
- „Plavky na plot, šňůra do kapsy. Půjčuju si ji. Na neurčito.“
- „Magnet na šňůře. Inženýr by se smál, ale já mám prázdniny.“
- „Na stromy jsem lezl naposledy ve školce. Skončilo to sádrou.“

**Oblouk.** Na začátku slibuje víc, než umí (Klára čte „román o klukovi, co pořád něco slibuje“). Na konci slib dodrží a dostane dva lístky zdarma. Klára to komentovat nemusí; stačí, že sedí vedle něj.

---

## 4. Postavy

Všechny mluvící postavy jsou v `SPEAKER_NAMES` ve `story.ts`. Jméno v pruhu repliky je žlutě nad textem; u Vojty se jméno nepíše.

### Klára (`klara`)
- **Kdo to je.** Holka s knížkou na koupališti. Pohotovější než Vojta a ví to.
- **Hlas.** Krátce, ironicky, s laskavým podtónem. Ptá se otázkou, která je zároveň vtip. „Ahoj, Vojto. Zase stínuješ?“
- **Funkce.** Zadává cíl kapitoly (volba o kině nastaví `cil_kino` a odemkne Letní kino). Po rozhovoru s Cvakem slouží jako shrnutí úkolu („Už vím, co se v kině stalo.“).
- **Ukázky.** „Hned? Ty? Tak to jsem zvědavá.“ · „To zní jako film samo o sobě.“

### Paní Vlasta (`vlasta`)
- **Kdo to je.** Kioskářka, vládne okénku kiosku na koupališti.
- **Hlas.** Věcně, spěchá, jedna suchá pointa. „Co to bude? Rychle, roztaje mi i pult.“
- **Funkce.** Prodá nanuk za desetikorunu. Napoví, kde hledat lesklou věc (Ríšův alobal). Na žádost o nanuk zadarmo připomene cenu.
- **Ukázky.** „Brigádník dostane zadarmo radu: nanuk je za osm.“ · „Dvě koruny ti dlužím. Do konce prázdnin.“

### Bomba (`bomba`)
- **Kdo to je.** Osmiletý kluk, expert na skoky do vody. Malované snímky stání, křiku a smíchu.
- **Hlas.** Nadšeně, sebevědomě, jako sportovní komentátor sám sobě. „Viděls tu poslední? Ta byla za deset!“
- **Funkce.** Půjčí potápěčské brýle, když Vojta pořádně ohodnotí jeho bombu. Pozdrav sám napovídá správnou známku.
- **Ukázky.** „Sedm?! Sedm dávají babičkám, co skočí po nohách!“ · „Konečně odborník! Na, půjč si brýle. Vrátíš je, až budeš slavnej.“

### Ríša (`risa`)
- **Kdo to je.** Frajer se zrcadlovkami a langošem na dece. Rival, ne padouch.
- **Hlas.** Znuděně nadřazeně, krátké věty. „Čau, brigádníku. Stínuješ mi.“
- **Funkce.** Hlídá alobal od langoše. Když mu Vojta řekne, že plavčík zakázal jíst na dece, odejde do kabinky a alobal nechá na trávě.
- **Ukázky.** „Langoš. Tobě nedám. Tobě nedám ani alobal.“ · „Já vím. Všichni se dívají. Je to únavný.“

### Plavčík (`plavcik`)
- **Kdo to je.** Plavčík s píšťalkou, nemá jméno („Jméno jsem si nechal doma, ať se nenamočí.“). Malované snímky stání, mluvení a píšťalky.
- **Hlas.** Rozkazem, s vykřičníkem, preventivně. „Neběhat!“
- **Funkce.** Komická autorita. Jeho pravidla jsou munice pro Vojtovu lest na Ríšu; když Vojta skáče do bazénu, zavolá „Před koupáním sprcha!“.
- **Ukázky.** „Preventivně.“ · „Na dece smí všechno. Kromě běhání. Nikdo nesmí běhat.“

### Děda Kruh (`deda`)
- **Kdo to je.** Děda v nafukovacím kruhu uprostřed bazénu. Pluje tam od června.
- **Hlas.** Rozvážně, s rodinnou historkou na konci. „Mladej, nevlnit. Mám tu rozdělanou siestu.“
- **Funkce.** Nápověda: na dně bazénu leží desetikoruna a bez brýlí ji Vojta nenajde.
- **Ukázky.** „Od června. Babička myslí, že jsem na rybách.“

### Správce Lojza (`lojza`)
- **Kdo to je.** Správce kempu Borůvka. Rudý vous, ponožky do půl lýtek, karavan jako kancelář, ložnice i kuchyň.
- **Hlas.** Úředně a pak lidsky, přirovnání z kuchyně. „Kemp Borůvka, správce Lojza. Ticho po desáté, oheň jen v ohništi a stany se nekrmí.“
- **Funkce.** Za nanuk dá magnet z lednice. Napoví, že straka krade lesklé věci a že odletěla s filmem.
- **Ukázky.** „Horko? Peču se tu jak buchta na plechu.“ · „Myslel jsem, že je to pizza.“

### Paní Šupinová (`supina`)
- **Kdo to je.** Rybářka u rybníka Žabák. Rybaří tu „od doby, kdy byl rybník ještě louže“.
- **Hlas.** Šeptem a stručně, aby neplašila kapry. „Ššš! Plašíš mi kapry.“
- **Funkce.** Prozradí, že klíč spadl u konce mola (příznak `supina_poradila`), a napoví magnet na provázku.
- **Ukázky.** „Berou. Hlavně nervy a svačinu.“ · „Prut ti nepůjčím ani za zlatý.“

### Pan Cvak (`cvak`)
- **Kdo to je.** Promítač letního kina. Nervózní, dramatický, film je jeho život.
- **Hlas.** Ve třech vykřičnících. „Dneska se nehraje, mladej. Katastrofa! Tragédie! Drama!“
- **Funkce.** Vysvětlí problém (příznak `cvak_mluvil` odemkne kemp a rybník), přijme film i klíč a na konci rozdá dva lístky. Volba „Zatím hledám.“ zopakuje, kde hledat.
- **Ukázky.** „A nervy. Ale ty si seženu sám.“ · „Můj film! Ani škrábnutí! Ta straka má aspoň vkus.“

### Straka (`straka`)
- **Kdo to je.** Straka na hnízdě v koruně břízy v kempu. Zlodějka všeho lesklého.
- **Hlas.** „Krrrák!“
- **Funkce.** Výměna: alobal za cívku s filmem. Desetikorunu Vojta odmítne obětovat.

---

## 5. Kapitola 1: Letní kino v ohrožení

**Premisa.** Sobota odpoledne. Vojta chce pozvat Kláru do letního kina. Pan Cvak ale nemůže promítat: straka mu z okna kabiny ukradla cívku s filmem a při honičce na loďce mu do rybníka spadl klíč od kabiny.

**Cíl hráče.** Vrátit panu Cvakovi film, odemknout kabinu a zeptat se, jestli se dneska hraje.

**Dvě vlákna.** Po rozhovoru s Cvakem běží dvě nezávislá vlákna: *film* (Ríša, alobal, straka) a *klíč* (Bomba, brýle, desetikoruna, nanuk, magnet, šňůra, Šupinová, molo). Hráč je může prokládat libovolně.

### Scéna 1: Koupaliště U Tří vrb

Startovní scéna. Vojta stojí vlevo u kiosku a řekne úvodní repliku.

| Místo | Co tu je | Kdo co ví / nápověda |
|---|---|---|
| Paní Vlasta (kiosk) | Prodej nanuku za desetikorunu | Nanuk je za osm. Lesklý je tu alobal od Ríšova langoše. |
| Ceník | Jen popis | Nanuk osm, limonáda šest, langoš jedenáct. |
| Klára | Zadání cíle | Pan Cvak něco ztratil, nebude se hrát. |
| Bomba | Potápěčské brýle | Pozdrav „Ta byla za deset!“ napovídá správnou známku. |
| Bazén | Desetikoruna na dně | Popis: na dně se něco blýská, bez brýlí to Vojta neuvidí. |
| Děda Kruh | Nápověda k bazénu | Desetikoruna leží na dně od úterka, bez brýlí ji nenajdeš. |
| Ríša | Alobal od langoše | „Tobě nedám ani alobal.“ Na plavčíkův zákaz zareaguje odchodem. |
| Alobal (na trávě) | Objeví se po Ríšově odchodu | Vojta sám řekne: „A alobal nechal na trávě.“ |
| Plavčík | Komická autorita | Pravidla koupaliště. Jeho jméno je Vojtova lest na Ríšu. |
| Převlékací kabinky | Šňůra na prádlo | Popis: mezi kabinkami je natažená šňůra s cizími plavkami. |

### Scéna 2: Letní kino

Odemkne se rozhovorem s Klárou. Pan Cvak stojí u laviček.

| Místo | Co tu je | Kdo co ví / nápověda |
|---|---|---|
| Pan Cvak | Zadání obou vláken, převzetí filmu a klíče, závěr | Straka odletěla ke kempu, klíč je v rybníce. |
| Promítací kabina | Zamčené dveře | Klíč má pan Cvak. „Teda měl.“ |
| Plátno, Lavičky, Pokladna | Jen popisy a vtipy | Lavičky: „Druhá řada zleva, kraj.“ (pointa závěru) |

### Scéna 3: Kemp Borůvka

Odemkne se rozhovorem s Cvakem.

| Místo | Co tu je | Kdo co ví / nápověda |
|---|---|---|
| Správce Lojza | Magnet za nanuk | „Dal bych cokoliv za něco studenýho.“ Straka krade lesklé věci. |
| Straka na hnízdě | Cívka v hnízdě | Popis: v hnízdě se leskne cívka. Je moc vysoko. |
| Cívka s filmem | Objeví se po výměně | Leží v trávě pod břízou. |
| Bříza, Karavan, Stany, Ohniště, Rozcestník | Popisy a vtipy | Bříza: nahoru se nedostanu (vede k výměně místo lezení). |

### Scéna 4: Rybník Žabák

Odemkne se rozhovorem s Cvakem.

| Místo | Co tu je | Kdo co ví / nápověda |
|---|---|---|
| Paní Šupinová | Rada, kde klíč spadl | Klíč spadl z loďky u konce mola. Magnet na provázku. |
| Konec mola | Klíč na dně | Bez rady: rybník je velký. Se samotným magnetem: potřebuju provázek. |
| Rybník | Jen popis | S udicí: moc daleko od místa, kde klíč spadl. |
| Loďky, Loděnice | Popisy a vtipy | Loďka stojí 50 Kč, na to Vojta nemá. |

### Závěr

Když má pan Cvak film a kabina je odemčená, nabídne Vojtovi volbu „Takže se dneska hraje?“. Cvak dá dva lístky zdarma, Vojta zajásá a hra ukáže závěrečný obrázek s textem. Tlačítko „Hrát znovu“ začne novou hru.

---

## 6. Kompletní řešení kapitoly 1

Oficiální řešení je `WALKTHROUGH` v `tests/helpers.ts`. Test ho přehraje logikou i ťukáním. Volba „Tak zatím.“ za každým rozhovorem je v tabulce vynechaná.

| # | Scéna | Akce | Výsledek |
|---|---|---|---|
| 1 | Koupaliště | Mluv s Klárou: „Půjdeš se mnou v sobotu do letního kina?“ | `cil_kino`, odemkne Letní kino |
| 2 | Letní kino | Mapa, Letní kino. Mluv s panem Cvakem: „Co se stalo?“ | `cvak_mluvil`, odemkne Kemp a Rybník |
| 3 | Koupaliště | Mluv s Bombou: „Za deset. Hasiči volali, jestli neprotekla hráz.“ | potápěčské brýle |
| 4 | Koupaliště | Použij brýle na Bazén | desetikoruna |
| 5 | Koupaliště | Použij desetikorunu na paní Vlastu: „Jeden nanuk, prosím.“ | nanuk |
| 6 | Koupaliště | Mluv s Ríšou: „Plavčík říkal, že se na dece nesmí jíst.“ | Ríša odejde, na trávě zůstane alobal |
| 7 | Koupaliště | Seber Alobal | alobal |
| 8 | Koupaliště | Použij Převlékací kabinky | šňůra na prádlo |
| 9 | Kemp | Použij nanuk na správce Lojzu: „Dejte si nanuk.“ | magnet |
| 10 | kdekoli | Zkombinuj magnet se šňůrou | magnet na šňůře |
| 11 | Kemp | Použij alobal na Straku na hnízdě | straka shodí cívku |
| 12 | Kemp | Seber Cívku s filmem | cívka s filmem |
| 13 | Rybník | Mluv s paní Šupinovou: „Neviděla jste, kam panu Cvakovi spadl klíč?“ | `supina_poradila` |
| 14 | Rybník | Použij magnet na šňůře na Konec mola | klíč od kabiny |
| 15 | Letní kino | Použij klíč na Promítací kabinu | `kabina_odemcena` |
| 16 | Letní kino | Použij cívku na pana Cvaka: „Mám vaši cívku s filmem!“ | `film_predan` |
| 17 | Letní kino | „Takže se dneska hraje?“ | `konec`, závěrečný obrázek |

**Alternativy.** Krok 15 jde nahradit volbou „Mám váš klíč!“ v rozhovoru s Cvakem (Cvak odemkne sám). Kroky 3–8 jdou udělat ještě před rozhovorem s Klárou; brána je jen cesta do kina a z kina dál. Vlákna film a klíč jdou prokládat v libovolném pořadí.

### Závislosti hádanek

```
Klára (kino) ── cil_kino ──> Letní kino ── Cvak (Co se stalo?) ── cvak_mluvil ──> Kemp, Rybník

Vlákno FILM:
  Ríša + lest s plavčíkem ──> alobal ──> Straka (lesklé za lesklé) ──> cívka ──> Cvak: film_predan

Vlákno KLÍČ:
  Bomba (za deset) ──> brýle ──> Bazén ──> desetikoruna ──> Vlasta ──> nanuk ──> Lojza ──> magnet
  Kabinky ──> šňůra ─┐
  magnet ────────────┴─> magnet na šňůře ─┐
  Šupinová ──> supina_poradila ───────────┴─> Konec mola ──> klíč ──> Kabina (nebo Cvak): kabina_odemcena

FINÁLE:  film_predan + kabina_odemcena ──> Cvak: „Takže se dneska hraje?“ ──> konec
```

| Předmět / příznak | Kde se získá | Předpoklad | K čemu je | Nápověda | Spotřebuje se |
|---|---|---|---|---|---|
| `cil_kino` | Klára, volba o kině | – | Odemkne Letní kino | Úvodní replika Vojty | – |
| `cvak_mluvil` | Cvak, „Co se stalo?“ | Letní kino | Odemkne Kemp a Rybník | Klára: Cvak něco ztratil | – |
| potápěčské brýle | Bomba, „Za deset…“ | – | Bazén | Bazén, Děda, pozdrav Bomby | ne |
| desetikoruna | Bazén s brýlemi | brýle | Nanuk u Vlasty | Děda, ceník | ano |
| nanuk | Vlasta, „Jeden nanuk“ | desetikoruna | Magnet od Lojzy | Lojza: „něco studenýho“ | ano |
| magnet | Lojza, „Dejte si nanuk.“ | nanuk, Kemp | Kombinace se šňůrou | Šupinová, molo | ano |
| šňůra na prádlo | Převlékací kabinky | – | Kombinace s magnetem | Popis kabinek, molo | ano |
| magnet na šňůře | Kombinace | magnet, šňůra | Konec mola | Šupinová, popis předmětu | ne |
| `risa_odesel` | Ríša, lest s plavčíkem | – | Ukáže alobal | Vlasta, Ríša | – |
| alobal | Tráva po Ríšovi | `risa_odesel` | Výměna se strakou | Lojza, Vlasta | ano |
| cívka s filmem | Pod břízou | výměna se strakou | Cvak | Cvak, Lojza | ano |
| `supina_poradila` | Šupinová | Rybník | Povolí lovení u mola | Molo bez rady | – |
| klíč od kabiny | Konec mola | udice, rada | Kabina nebo Cvak | Cvak, Šupinová | ano |
| `kabina_odemcena` | Kabina s klíčem / Cvak | klíč | Finále | Popis kabiny | – |
| `film_predan` | Cvak, „Mám vaši cívku…“ | cívka | Finále | Cvak „Zatím hledám.“ | – |

Na konci hry zůstanou v inventáři potápěčské brýle a magnet na šňůře. Bomba je půjčil s podmínkou „Vrátíš je, až budeš slavnej.“; v další kapitole je lze využít (návrh).

---

## 7. Formáty herních textů

### Replika v pruhu
- Šedý poloprůhledný pruh (`COLORS.panel`), strojopis Courier Prime Bold 17 px, řádkování 22 px. Nad textem žlutě jméno mluvčího; u Vojty se jméno nepíše.
- Šířka pruhu je `znaky × 9,5 px`, nejméně 220 a nejvýš 520 px a nejvýš šířka obrazovky bez 24 px (`LineBox` v `src/ui/Hud.tsx`). Při plné šířce se na řádek vejde zhruba **48 znaků**. Počet znaků na řádek tedy neurčuje `constants.ts`, ale šířka pruhu a písmo.
- **Limit:** nejvýš 2 řádky, tedy asi **96 znaků**. Nejdelší replika kapitoly 1 má 95 znaků. Delší myšlenku rozdělit do dvou replik.
- **Délka zobrazení** podle `LINE_*` v `src/game/constants.ts`: `max(LINE_MIN, LINE_BASE + znaky × LINE_PER_CHAR)` = `max(1,8; 0,9 + 0,055 × znaky)` sekundy. Příklady: 15 znaků 1,8 s; 40 znaků 3,1 s; 70 znaků 4,75 s; 95 znaků 6,1 s.
- Repliku jde přeskočit ťuknutím, kliknutím, mezerníkem nebo Enterem.
- Pruh se kreslí nad hlavou mluvčího (u postavy v okénku nad okénkem).

### Popisek místa
- Jméno místa (`Hotspot.name`) se ukazuje u kurzoru, po stisku Místa / klávesy H u všech míst najednou (2,5 s).
- S vybraným předmětem: „Použít {název předmětu} na {místo}“, v režimu Oko: „Prohlédnout {místo}“.
- **Limit:** do 20 znaků, 1. pád, velké počáteční písmeno („Převlékací kabinky“, „Konec mola“).

### Název a popis předmětu
- Název (`ItemSpec.name`) malým písmenem, 1. pád, do 18 znaků. Popis (`look`) je Vojtova replika, do 96 znaků, s pointou.

### Volby rozhovoru
- Číslovaný seznam v dolním pruhu místo inventáře, strojopis 16 px, žlutě. Klávesy 1–9 zvolí volbu.
- **Limit:** volba do 50 znaků, nejvýš 5 voleb najednou včetně „Tak zatím.“, kterou engine přidává sám na konec.
- Konvence: první replika volby je Vojtova a opakuje text volby, případně ho rozvede („Jeden nanuk, prosím. Tady je deset.“).
- Volba s `once: true` po vyčerpání zmizí. Volba s podmínkou se ukáže, jen když podmínka platí.

### Výchozí hlášky (fallback v `src/game/logic.ts`)

| Situace | Hláška |
|---|---|
| Prohlédnout místo bez pravidla | „{Místo}. Nic zvláštního.“ |
| Použít předmět na postavu bez pravidla | „Tohle {Postava} chtít nebude.“ |
| Použít předmět na věc bez pravidla | „{Předmět} a {místo malým}? To nepůjde.“ |
| Použít místo bez pravidla a bez rozhovoru | „Tohle nepůjde.“ |
| Kombinace bez receptu | „Tyhle dvě věci k sobě nepatří.“ |
| Rozloučení (každý rozhovor) | „Tak zatím.“ |
| Prázdný inventář (`Hud.tsx`) | „Kapsy prázdné. Zatím.“ |

Fallbacky skládají názvy jen v 1. pádě, proto jsou formulované tak, aby skloňování nepotřebovaly („Tohle Klára chtít nebude.“). Pro vtipnější reakce na omyly piš u důležitých dvojic vlastní pravidla.

---

## 8. Pravidla psaní nových hádanek

1. **Cíl je vždy vyslovený.** Hráč ví, co chce (kino), a postava mu řekne, co brání (film, klíč).
2. **Každá hádanka má aspoň jednu nápovědu v dialogu nebo v popisu**, lépe dvě z různých míst (bazén: popis místa + Děda Kruh).
3. **Řešení je logické v rámci světa** a vtipné: lesklé za lesklé, magnet na šňůře, nanuk pro upečeného správce.
4. **Žádné slepé uličky.** Předmět, který je potřeba později, se nesmí spotřebovat jinde. Jedinečný předmět nesmí jít ztratit. Když jde něco promarnit, musí jít získat znovu.
5. **Špatný pokus jen okomentuje.** Předmět zůstává v inventáři, nic se nezmění. U lákavých omylů (desetikoruna na straku, samotný magnet na molo) napsat vlastní vtipnou hlášku, která zároveň napoví.
6. **Brány jsou příznaky, ne náhoda.** Scény se odemykají příznakem z rozhovoru; místa se objevují a mizí podmínkou `when`.
7. **Nejvýš dvě až tři souběžná vlákna** po úvodní bráně. Kapitola má 12–20 kroků řešení.
8. **Rekapitulace.** Každá kapitola má postavu, která na požádání zopakuje, co zbývá (Cvak: „Zatím hledám.“, Klára: „Už vím, co se v kině stalo.“).
9. **Každý předmět jde získat a každý je k něčemu.** Hlídá to test.
10. **Test BFS musí projít.** `tests/story.test.ts` projde všechny dosažitelné stavy (scéna, inventář, příznaky, otevřený rozhovor) a ověří, že konec je dosažitelný z každého z nich. Nová hádanka se nesmí dostat do hry, dokud `npm test` neprojde.
11. **Oficiální řešení** se po každé změně upraví ve `WALKTHROUGH` v `tests/helpers.ts`.

---

## 9. Kontrolní seznam humoru

Pro každou repliku, popis, volbu a pózu:

1. Vejde se do limitu svého formátu (replika 96, volba 50, místo 20 znaků)?
2. Je vtipná situací, ne tím, kdo jak vypadá?
3. Zasmálo by se jí sedmileté dítě i jeho babička, každý něčemu jinému?
4. Mluví postava svým hlasem (Cvak ve vykřičnících, Šupinová šeptem, Ríša znuděně)?
5. Má pointu na konci věty?
6. Neobsahuje skutečnou značku, obec, osobu ani výrobek?
7. Nepřipomíná konkrétní repliku, postavu nebo scénu z existujícího díla?
8. Neobsahuje alkohol, cigarety, vulgaritu ani dvojsmysl?
9. Je laskavá i k tomu, komu se směje?
10. Když jde o nápovědu, je nápověda srozumitelná i bez pointy?
11. Když jde o špatný pokus, nevyčítá hráči a nenutí ho cítit se hloupě?
12. Opakuje se po třetím prohlédnutí pořád dobře?

---

## 10. Návrh dalších kapitol léta (návrh)

Kapitola 1 je hotová. Další kapitoly jsou **návrh** pro rozšíření; jména, pořadí a milníky jsou shodné s GDD.

| Kapitola | Milník | Premisa | Nové scény | Nová mechanika |
|---|---|---|---|---|
| 1 · Letní kino v ohrožení | M1 hotovo | Film a klíč pana Cvaka | Koupaliště, Letní kino, Kemp, Rybník | Základ enginu |
| 2 · Noc v kempu | M3 | Vojta s Klárou chtějí z vyhlídky vidět padat hvězdy, jenže v kempu platí noční klid a Lojza zamkl závoru. | Kemp v noci, Vyhlídka, Umývárna, Les | Tma: některá místa jsou vidět jen s baterkou (`when: { has: ['baterka'] }`) |
| 3 · Tábor | M4 | Klára vypomáhá na dětském táboře a před nástupem zmizela oddílová vlajka. Bomba je táborník. | Tábořiště, Kuchyně, Potok, Les | Šifra v popisech míst, hádanka s pořadím |
| 4 · Pouť na návsi | M5 | Vojta chce Kláře vystřelit růži, kolotoč stojí a Ríša má vlastní plán. | Náves, Střelnice, Kolotoč, Kašna | Řetěz směn mezi stánky |
| 5 · Rybářské závody | M5 | Paní Šupinová závodí o pohár a někdo jí schoval návnadu. Kdo to byl? | Hráz, Ostrůvek, Loděnice, Molo | Detektivní výslech: volby odemykané předchozími odpověďmi |
| 6 · Poslední prázdninová sobota | M6 | Poslední promítání léta ohrožuje bouřka. Pomůže každý, komu Vojta za léto pomohl. | Letní kino, Náves, Koupaliště v dešti | Finále se skládá z dílčích úkolů všech postav |

Pro každou kapitolu platí: 3–5 scén, 12–20 kroků řešení, nejméně jedna kombinace předmětů, nejméně jedna lest v rozhovoru, nejméně jedna výměna a postava pro rekapitulaci.

---

## 11. Implementační návod: úpravy `story.ts`

Engine je řízený daty. Nová obsahová věc je téměř vždy jen záznam ve `story.ts` a rozšíření typů v `types.ts`.

### Přidat předmět
1. Do `ItemId` v `src/game/types.ts` přidat id (bez diakritiky, malými písmeny).
2. Do `ITEMS` ve `story.ts` přidat `{ id, name, look }`.
3. Ikonu `item_<id>` dodat přes pipeline `tools/assets` (`generate.sh`, pak `sprites.py`, který zapíše `assets/sprites/item_<id>.png` a sám přegeneruje `spriteSources.ts` a `spriteSizes.ts`; ty se ručně neupravují). Test vykreslování hlídá, že každý předmět má obrázek.
4. Předmět musí někde vzniknout příkazem `{ give: '<id>' }` a někde se uplatnit (pravidlo s `item`, kombinace nebo volba s `has`).

### Přidat místo (hotspot)
1. Do pole `hotspots` scény přidat objekt: `id` (jedinečné ve scéně), `name` (popisek), `rect` (klikací obdélník ve světě 1280 × 720, aspoň 21 × 21), `at` (kam Vojta dojde, musí ležet v pochozí ploše `walk`), `facing` (1 doprava, -1 doleva).
2. Volitelně `when` (kdy je místo vidět), `speaker` (postava pro rozhovor), `actor` (obrázek postavy nebo animovaná postava `puppet`, případně překážka `block`, kterou Vojta obchází), `prop` (rekvizita na zemi).
3. `rules`: seznam pravidel `{ verb: 'look' | 'use', item?, when?, then }`. Engine vezme **první** pravidlo, kde sedí sloveso, přesně sedí předmět (pravidlo bez `item` platí jen pro použití bez předmětu) a platí `when`. Proto pravidla s užší podmínkou píšeme dřív.
4. Když místo nemá pravidlo `use` bez předmětu a má `speaker` s rozhovorem, ťuk na něj rozhovor otevře sám.

### Příkazy v `then`
`{ say: mluvčí, text }` replika · `{ give }` / `{ take }` předmět · `{ set }` příznak · `{ dialog }` otevři rozhovor · `{ endDialog: true }` zavři rozhovor · `{ go, at, facing }` přesun do scény · `{ pose, time }` póza Vojty (`pick`, `reach`, `dive`, `cheer`, `give`) · `{ end: true }` konec hry. Příkazy se provádějí ve frontě postupně; replika čeká na dočtení, póza na svůj čas.

### Přidat příznak
Do `FlagId` v `types.ts`. Název popisuje, co se stalo (`risa_odesel`, `klic_nalezen`). Příznaky `hovor:<rozhovor>.<volba>` vytváří engine sám pro volby `once`.

### Přidat rozhovor
1. Do `DialogId` a `SpeakerId` přidat id, do `SPEAKER_NAMES` jméno do pruhu.
2. Do `DIALOGS` přidat `{ id, greeting, options }`. Volba: `{ id, text, when?, once?, then }`. Rozloučení „Tak zatím.“ nepsat, přidá se samo.
3. Místu postavy nastavit `speaker: '<id>'`.

### Přidat scénu
1. Do `SceneId` přidat id, do `SCENES` záznam: `name`, `walk` (pochozí mnohoúhelníky; cesta se hledá A* po mřížce uvnitř nich), `depth` (zmenšení postavy podle y: `y1, s1, y2, s2`), `start`, `unlock` (podmínka zpřístupnění), `decor`, `hotspots`.
2. Přidat id do `SCENE_ORDER` (pořadí na mapě).
3. Pozadí 1280 × 720 do `assets/backgrounds/<id>.jpg` a záznam v `BACKGROUNDS` v `src/render/World.tsx`.

### Ověřit
1. Upravit `WALKTHROUGH` v `tests/helpers.ts`.
2. `npm run check` (typy, lint, testy). Testy ověří: dohratelnost z každého stavu (BFS), průchod řešením logikou i ťukáním, že každý předmět jde získat a použít, že místa jsou dosažitelná a mají jedinečná id, a že každá postava a předmět má obrázek.
3. `npm run docs` přegeneruje GDD a výtah této bible.

---

## 12. Příloha: všechny texty kapitoly 1

Výpis je vygenerovaný ze `src/game/story.ts`. Hranaté závorky jsou příkazy enginu: [+ předmět] Vojta dostane, [- předmět] odevzdá, [`příznak`] nastaví příznak.

### Úvod a závěr

- Úvodní replika: Vojta: „Sobota. Letní kino. Klára. Dneska se to musí povést.“
- Závěrečný text (pod obrázkem `konec`):
  - „V osm se rozsvítilo plátno a pan Cvak promítal jako nikdy předtím.“
  - „Klára seděla ve druhé řadě zleva, na kraji. Vedle Vojty.“
  - „Straka na bříze v kempu si leštila alobal a byla taky spokojená.“

### Předměty (popis při prohlédnutí)

| Id | Název | Popis |
|---|---|---|
| `bryle` | potápěčské brýle | „Bombovy brýle. Voní chlórem a dětskou sebedůvěrou.“ |
| `mince` | desetikoruna | „Deset korun z bazénu. Mokré peníze jsou pořád peníze.“ |
| `nanuk` | nanuk | „Malinový nanuk. Musím si pospíšit, než z něj bude polévka.“ |
| `alobal` | alobal | „Mastný alobal od langoše. Leskne se jak Ríšovo ego.“ |
| `snura` | šňůra na prádlo | „Dva metry šňůry. Pár plavek si teď bude muset schnout na plotě.“ |
| `magnet` | magnet | „Červený podkovový magnet z lednice. Drží jak klíště.“ |
| `udice` | magnet na šňůře | „Rybářský prut pro chudé. Kapra nechytím, ale železo ano.“ |
| `civka` | cívka s filmem | „Cívka s filmem. Doufám, že je to romantika a ne dokument o hlemýždích.“ |
| `klic` | klíč od kabiny | „Starý železný klíč. Je na něm kus leknínu.“ |

### Kombinace

- magnet + šňůra na prádlo: [- magnet] [- šňůra na prádlo] [+ magnet na šňůře] Vojta: „Magnet na šňůře. Inženýr by se smál, ale já mám prázdniny.“

### Místa: Koupaliště U Tří vrb (`koupaliste`)

**Paní Vlasta** (`vlasta`)

- Prohlédnout: Vojta: „Paní Vlasta. Vládne kiosku, nanukům a celé jižní polovině koupaliště.“
- Použít desetikoruna na místo: [rozhovor vlasta]
- Použít (oslovit): otevře rozhovor `vlasta`

**Klára** (`klara`)

- Prohlédnout: Vojta: „Klára. Čte knížku a vypadá, že ví něco, co já ne. Asi všechno.“
- Použít (oslovit): otevře rozhovor `klara`

**Bomba** (`bomba`)

- Prohlédnout: Vojta: „Bomba. Osmiletý expert na skoky do vody a na nervy plavčíka.“
- Použít (oslovit): otevře rozhovor `bomba`

**Ríša** (`risa`) – viditelné, když: bez `risa_odesel`

- Prohlédnout: Vojta: „Ríša. Zrcadlovky, langoš a sebevědomí na tři koupaliště.“
- Použít (oslovit): otevře rozhovor `risa`

**Alobal** (`alobal`) – viditelné, když: příznak `risa_odesel`; bez `alobal_vzat`

- Prohlédnout: Vojta: „Ríša nechal na trávě alobal od langoše. Leskne se.“
- Použít: [póza pick] [+ alobal] [`alobal_vzat`] Vojta: „Pořádek na koupališti. A lesklá věc do kapsy.“

**Plavčík** (`plavcik`)

- Prohlédnout: Vojta: „Plavčík. Píšťalku má i ve spánku. Možná se s ní narodil.“
- Použít (oslovit): otevře rozhovor `plavcik`

**Děda Kruh** (`deda`)

- Prohlédnout: Vojta: „Děda v nafukovacím kruhu. Pluje tu od června, prý kvůli klidu.“
- Použít (oslovit): otevře rozhovor `deda`

**Bazén** (`bazen`)

- Prohlédnout (bez `mince_nalezena`): Vojta: „Voda je průzračná. Na dně se něco blýská, ale bez brýlí to neuvidím.“
- Prohlédnout: Vojta: „Bazén. Teď už jen voda, děda a obyčejné dno.“
- Použít potápěčské brýle na místo (bez `mince_nalezena`): Plavčík: „Před koupáním sprcha!“ Vojta: „Jenom na skok!“ [póza dive] [+ desetikoruna] [`mince_nalezena`] Vojta: „Desetikoruna! Dno bazénu je nejlepší banka v okrese.“
- Použít potápěčské brýle na místo: Vojta: „Dno už jsem vybral. Víc tam není, jen ztracená gumička.“
- Použít: Vojta: „Teď ne. Mám důležitější věci než se koupat. Skoro.“

**Převlékací kabinky** (`kabinky`)

- Prohlédnout (bez `snura_vzata`): Vojta: „Kabinky. Mezi nimi je natažená šňůra na prádlo a na ní schnou cizí plavky.“
- Prohlédnout: Vojta: „Kabinky. Plavky teď schnou na plotě. Nikdo nic neviděl.“
- Použít (bez `snura_vzata`): [póza reach] [+ šňůra na prádlo] [`snura_vzata`] Vojta: „Plavky na plot, šňůra do kapsy. Půjčuju si ji. Na neurčito.“
- Použít: Vojta: „Převlékat se nebudu. Jsem v pracovním.“

**Ceník** (`kiosk`)

- Prohlédnout: Vojta: „Nanuk osm, limonáda šest, langoš jedenáct. Úsměv paní Vlasty nemá cenu. Doslova.“


### Místa: Letní kino (`kino`)

**Pan Cvak** (`cvak`)

- Prohlédnout: Vojta: „Pan Cvak, promítač. Vypadá jako člověk, kterému ukradli film. Protože jo.“
- Použít cívka s filmem na místo: [rozhovor cvak]
- Použít klíč od kabiny na místo: [rozhovor cvak]
- Použít (oslovit): otevře rozhovor `cvak`

**Promítací kabina** (`kabina`)

- Prohlédnout (bez `kabina_odemcena`): Vojta: „Promítací kabina. Zamčená. Uvnitř spí promítačka a čeká na film.“
- Prohlédnout: Vojta: „Kabina je odemčená. Voní tam prach, olej a trochu dobrodružství.“
- Použít klíč od kabiny na místo (bez `kabina_odemcena`): [póza reach] [- klíč od kabiny] [`kabina_odemcena`] Vojta: „Cvak! Odemčeno. Klíč nechám v zámku, ať ho pan Cvak zase někam neutopí.“
- Použít (bez `kabina_odemcena`): Vojta: „Zamčeno. Klíč má pan Cvak. Teda měl.“
- Použít cívka s filmem na místo: Vojta: „Film zakládá promítač. Já bych pustil titulky pozpátku.“
- Použít: Vojta: „Dovnitř nepolezu. Tohle je svatyně pana Cvaka.“

**Plátno** (`platno`)

- Prohlédnout: Vojta: „Plátno. Zatím ukazuje jen západ slunce. Hezký, ale bez děje.“
- Použít: Vojta: „Na plátno se nesahá. To ví každý, kdo někdy dostal od promítače.“

**Lavičky** (`lavicky`)

- Prohlédnout: Vojta: „Lavičky. Druhá řada zleva, kraj. Tam si sedneme s Klárou. Pokud bude film.“
- Použít: Vojta: „Sednout si můžu, až bude co sledovat.“

**Pokladna** (`pokladna`)

- Prohlédnout: Vojta: „Pokladna. Cedulka: Dnes promítáme. Pod ní tužkou: snad.“


### Místa: Kemp Borůvka (`kemp`)

**Správce Lojza** (`lojza`)

- Prohlédnout: Vojta: „Správce Lojza. Rudý vous, ponožky do půl lýtek a kemp pevně v rukou.“
- Použít nanuk na místo: [rozhovor lojza]
- Použít (oslovit): otevře rozhovor `lojza`

**Straka na hnízdě** (`straka`) – viditelné, když: bez `straka_vymenila`

- Prohlédnout: Vojta: „Straka na hnízdě. A v hnízdě se leskne cívka s filmem!“
- Použít alobal na místo: Vojta: „Hej, ty zlodějko! Lesklé za lesklé?“ [póza reach] [- alobal] Straka: „Krrrák!“ [`straka_vymenila`] Vojta: „Vzala si alobal a cívku shodila dolů. Obchod jako na burze.“
- Použít desetikoruna na místo: Vojta: „Desetikorunu jí nedám. Ta mi ještě bude chybět.“
- Použít: Vojta: „Je moc vysoko. A straky klovou. Hlavně do brigádníků.“

**Cívka s filmem** (`civka`) – viditelné, když: příznak `straka_vymenila`; bez `civka_vzata`

- Prohlédnout: Vojta: „Cívka s filmem. Spadla do trávy a nerozmotala se. Zázrak.“
- Použít: [póza pick] [+ cívka s filmem] [`civka_vzata`] Vojta: „Mám film! Pan Cvak bude plakat štěstím.“

**Bříza** (`briza`)

- Prohlédnout: Vojta: „Bříza. Kmen hladký jak klouzačka. Nahoru se nedostanu.“
- Použít: Vojta: „Na stromy jsem lezl naposledy ve školce. Skončilo to sádrou.“

**Karavan** (`karavan`)

- Prohlédnout: Vojta: „Karavan pana správce. Na dveřích visí cedule: Kancelář. Klepat. Neklepat.“
- Použít: Vojta: „Dovnitř nemůžu, je to kancelář. A taky ložnice. A kuchyň.“

**Stany** (`stany`)

- Prohlédnout: Vojta: „Stany. Z oranžového je slyšet chrápání, z modrého kytara. Obojí falešně.“

**Ohniště** (`ohniste`)

- Prohlédnout: Vojta: „Vyhaslé ohniště. Večer se tu budou opékat buřty a zpívat písničky se třemi akordy.“

**Rozcestník** (`rozcestnik`)

- Prohlédnout: Vojta: „Rozcestník: Koupaliště, Rybník, Kino. Šipky ukazují všude a nikam.“


### Místa: Rybník Žabák (`rybnik`)

**Paní Šupinová** (`supina`)

- Prohlédnout: Vojta: „Paní Šupinová. Rybaří tu prý od doby, kdy byl rybník ještě louže.“
- Použít (oslovit): otevře rozhovor `supina`

**Konec mola** (`molo`)

- Prohlédnout: Vojta: „Konec mola. Odsud se nejlíp chytají ryby, slunce a ztracené věci.“
- Použít magnet na šňůře na místo (příznak `supina_poradila`; bez `klic_nalezen`): [póza reach] Vojta: „Magnet dolů... chvilku počkat... cink!“ [+ klíč od kabiny] [`klic_nalezen`] Vojta: „Klíč od kabiny! A k tomu půl leknínu zdarma.“
- Použít magnet na šňůře na místo (bez `supina_poradila`): Vojta: „Rybník je velký a já mám jen dva metry šňůry. Kdybych aspoň věděl, kde hledat.“
- Použít magnet na místo: Vojta: „Hodit tam samotný magnet? Pak bude ležet na dně vedle klíče. Potřebuju k němu provázek.“
- Použít: Vojta: „Molo vrže. Já taky, když se dlouho neprotáhnu.“

**Loďky** (`lodky`)

- Prohlédnout: Vojta: „Půjčovna loděk. Cedule: Hodina 50 Kč. Pod tím: Plavky nutné.“
- Použít: Vojta: „Na loďku nemám. A pan Cvak už dokázal, že veslování je nebezpečný sport.“

**Loděnice** (`kulna`)

- Prohlédnout: Vojta: „Loděnice na druhém břehu. Tam se chodí pro vesla a na schovávanou.“

**Rybník** (`rybnik`)

- Prohlédnout: Vojta: „Rybník Žabák. Kapři, lekníny a někde na dně klíč pana Cvaka.“
- Použít magnet na šňůře na místo: Vojta: „Tady je to moc daleko od místa, kde klíč spadl. Musím blíž.“
- Použít: Vojta: „Koupat se tu nebudu. Tady pijou kachny.“


### Rozhovor: Klára (`klara`)

Pozdrav: Klára: „Ahoj, Vojto. Zase stínuješ?“

| Volba | Podmínka | Průběh |
|---|---|---|
| Půjdeš se mnou v sobotu do letního kina? | bez `cil_kino` | Vojta: „Půjdeš se mnou v sobotu do letního kina?“ Klára: „Ráda. Jenže prý se nebude hrát. Pan Cvak něco ztratil.“ Vojta: „Tak to zařídím. Hned.“ Klára: „Hned? Ty? Tak to jsem zvědavá.“ [`cil_kino`] |
| Co čteš? | jen jednou | Vojta: „Co čteš?“ Klára: „Román o klukovi, co pořád něco slibuje.“ Vojta: „A dodrží to?“ Klára: „Ještě jsem nedočetla.“ |
| Už vím, co se v kině stalo. | příznak `cvak_mluvil`; bez `film_predan` | Vojta: „Straka ukradla film a klíč od kabiny je v rybníce.“ Klára: „To zní jako film samo o sobě.“ |
| Tak zatím. | vždy (přidává engine) | Vojta: „Tak zatím.“ [konec rozhovoru] |

### Rozhovor: Paní Vlasta (`vlasta`)

Pozdrav: Paní Vlasta: „Co to bude? Rychle, roztaje mi i pult.“

| Volba | Podmínka | Průběh |
|---|---|---|
| Jeden nanuk, prosím. | má: desetikoruna | Vojta: „Jeden nanuk, prosím. Tady je deset.“ Paní Vlasta: „Mokrá desetikoruna? Odkud... vlastně to vědět nechci.“ [- desetikoruna] [+ nanuk] [`nanuk_koupen`] Paní Vlasta: „Dvě koruny ti dlužím. Do konce prázdnin.“ |
| Nedala byste mi nanuk zadarmo? | nemá: desetikoruna; bez `nanuk_koupen` | Vojta: „Nedala byste mi nanuk zadarmo? Jsem tu přece brigádník.“ Paní Vlasta: „Brigádník dostane zadarmo radu: nanuk je za osm.“ |
| Neviděla jste tu něco lesklého? | jen jednou | Vojta: „Neviděla jste tu něco lesklého?“ Paní Vlasta: „Lesklý je tu akorát alobal od langoše, co si odnesl Ríša. A jeho čelo.“ |
| Tak zatím. | vždy (přidává engine) | Vojta: „Tak zatím.“ [konec rozhovoru] |

### Rozhovor: Bomba (`bomba`)

Pozdrav: Bomba: „Viděls tu poslední? Ta byla za deset!“

| Volba | Podmínka | Průběh |
|---|---|---|
| Půjčíš mi potápěčské brýle? | bez `bomba_hodnoceni` | Vojta: „Půjčíš mi potápěčské brýle?“ Bomba: „Jen když mi pořádně ohodnotíš bombu. Jako v televizi.“ |
| Tvoje bomba? Tak sedm. | bez `bomba_hodnoceni`; jen jednou | Vojta: „Tvoje bomba? Tak sedm.“ Bomba: „Sedm?! Sedm dávají babičkám, co skočí po nohách!“ |
| Za deset. Hasiči volali, jestli neprotekla hráz. | bez `bomba_hodnoceni` | Vojta: „Za deset. Hasiči volali, jestli neprotekla hráz.“ Bomba: „Konečně odborník! Na, půjč si brýle. Vrátíš je, až budeš slavnej.“ [+ potápěčské brýle] [`bomba_hodnoceni`] |
| Díky za brýle. | příznak `bomba_hodnoceni` | Vojta: „Díky za brýle.“ Bomba: „V pohodě. Teď se dívej, tohle bude za jedenáct!“ |
| Tak zatím. | vždy (přidává engine) | Vojta: „Tak zatím.“ [konec rozhovoru] |

### Rozhovor: Ríša (`risa`)

Pozdrav: Ríša: „Čau, brigádníku. Stínuješ mi.“

| Volba | Podmínka | Průběh |
|---|---|---|
| Co to máš? | jen jednou | Vojta: „Co to máš?“ Ríša: „Langoš. Tobě nedám. Tobě nedám ani alobal.“ |
| Klára se na tebe dívá. | jen jednou | Vojta: „Klára se na tebe dívá.“ Ríša: „Já vím. Všichni se dívají. Je to únavný.“ |
| Plavčík říkal, že se na dece nesmí jíst. | vždy | Vojta: „Plavčík říkal, že se na dece nesmí jíst. Prý už jde i s píšťalkou.“ Ríša: „Cože? Tak to jdu sníst do kabinky. Tam mi nikdo nic nezakáže.“ [`risa_odesel`] [konec rozhovoru] Vojta: „A alobal nechal na trávě. Nepořádník.“ |
| Tak zatím. | vždy (přidává engine) | Vojta: „Tak zatím.“ [konec rozhovoru] |

### Rozhovor: Plavčík (`plavcik`)

Pozdrav: Plavčík: „Neběhat!“

| Volba | Podmínka | Průběh |
|---|---|---|
| Vždyť stojím. | jen jednou | Vojta: „Vždyť stojím.“ Plavčík: „Preventivně.“ |
| Jak se vlastně jmenujete? | jen jednou | Vojta: „Jak se vlastně jmenujete?“ Plavčík: „Plavčík. Jméno jsem si nechal doma, ať se nenamočí.“ |
| Smí se jíst na dece? | jen jednou | Vojta: „Smí se jíst na dece?“ Plavčík: „Na dece smí všechno. Kromě běhání. Nikdo nesmí běhat.“ |
| Tak zatím. | vždy (přidává engine) | Vojta: „Tak zatím.“ [konec rozhovoru] |

### Rozhovor: Děda Kruh (`deda`)

Pozdrav: Děda Kruh: „Mladej, nevlnit. Mám tu rozdělanou siestu.“

| Volba | Podmínka | Průběh |
|---|---|---|
| Neviděl jste na dně něco zajímavého? | jen jednou | Vojta: „Neviděl jste na dně něco zajímavého?“ Děda Kruh: „Desetikorunu. Leží tam od úterka. Bez brýlí ji ale nenajdeš, voda láme světlo i nervy.“ |
| Jak dlouho už tu plujete? | jen jednou | Vojta: „Jak dlouho už tu plujete?“ Děda Kruh: „Od června. Babička myslí, že jsem na rybách.“ |
| Tak zatím. | vždy (přidává engine) | Vojta: „Tak zatím.“ [konec rozhovoru] |

### Rozhovor: Správce Lojza (`lojza`)

Pozdrav: Správce Lojza: „Kemp Borůvka, správce Lojza. Ticho po desáté, oheň jen v ohništi a stany se nekrmí.“

| Volba | Podmínka | Průběh |
|---|---|---|
| Je vám horko? | bez `magnet_dostal` | Vojta: „Je vám horko?“ Správce Lojza: „Horko? Peču se tu jak buchta na plechu. Dal bych cokoliv za něco studenýho.“ |
| Dejte si nanuk. | má: nanuk | Vojta: „Dejte si nanuk. Malinový.“ [- nanuk] Správce Lojza: „Zachránils mi život. Co za to? Na, magnet z lednice. Drží na něm jen účtenky a ty vidět nechci.“ [+ magnet] [`magnet_dostal`] |
| Co je to za straku na bříze? | jen jednou | Vojta: „Co je to za straku na bříze?“ Správce Lojza: „Zlodějka. Krade všechno, co se blýská. Lžičky, klíčky, dokonce i lesklé papírky od svačin.“ |
| Nevíte, kdo ukradl film z kina? | jen jednou | Vojta: „Nevíte, kdo ukradl film z kina?“ Správce Lojza: „Ta straka. Viděl jsem ji letět s něčím kulatým. Myslel jsem, že je to pizza.“ |
| Tak zatím. | vždy (přidává engine) | Vojta: „Tak zatím.“ [konec rozhovoru] |

### Rozhovor: Paní Šupinová (`supina`)

Pozdrav: Paní Šupinová: „Ššš! Plašíš mi kapry.“

| Volba | Podmínka | Průběh |
|---|---|---|
| Neviděla jste, kam panu Cvakovi spadl klíč? | vždy | Vojta: „Neviděla jste, kam panu Cvakovi spadl klíč?“ Paní Šupinová: „Ten popleta? Pustil ho z loďky u konce mola. Cinklo to a kapři se smáli.“ [`supina_poradila`] |
| Berou? | jen jednou | Vojta: „Berou?“ Paní Šupinová: „Berou. Hlavně nervy a svačinu.“ |
| Nepůjčila byste mi prut? | jen jednou | Vojta: „Nepůjčila byste mi prut?“ Paní Šupinová: „Prut ti nepůjčím ani za zlatý. Ale magnet na provázku dělal můj nebožtík taky. Na šroubky.“ |
| Tak zatím. | vždy (přidává engine) | Vojta: „Tak zatím.“ [konec rozhovoru] |

### Rozhovor: Pan Cvak (`cvak`)

Pozdrav: Pan Cvak: „Dneska se nehraje, mladej. Katastrofa! Tragédie! Drama!“

| Volba | Podmínka | Průběh |
|---|---|---|
| Co se stalo? | bez `cvak_mluvil` | Vojta: „Co se stalo?“ Pan Cvak: „Straka mi z okna kabiny ukradla cívku s filmem! Odletěla ke kempu.“ Pan Cvak: „Honil jsem ji přes rybník na loďce a spadl mi do vody klíč od kabiny.“ Vojta: „Takže potřebujete film a klíč.“ Pan Cvak: „A nervy. Ale ty si seženu sám.“ [`cvak_mluvil`] |
| Mám váš klíč! | má: klíč od kabiny | Vojta: „Mám váš klíč!“ [- klíč od kabiny] Pan Cvak: „Ty jsi poklad! Hned odemknu.“ [`kabina_odemcena`] |
| Mám vaši cívku s filmem! | má: cívka s filmem | Vojta: „Mám vaši cívku s filmem!“ [- cívka s filmem] Pan Cvak: „Můj film! Ani škrábnutí! Ta straka má aspoň vkus.“ [`film_predan`] |
| Takže se dneska hraje? | příznak `film_predan` a `kabina_odemcena` | Vojta: „Takže se dneska hraje?“ Pan Cvak: „Hraje! V osm. A ty máš dva lístky zdarma, zachránce.“ Vojta: „Dva? To se šikne.“ [póza cheer] [`konec`] [konec rozhovoru] [závěr hry] |
| Zatím hledám. | nemá: cívka s filmem ani klíč od kabiny; příznak `cvak_mluvil` | Vojta: „Zatím hledám.“ Pan Cvak: „Straka u kempu, klíč v rybníce. Pospěš, slunce zapadá!“ |
| Tak zatím. | vždy (přidává engine) | Vojta: „Tak zatím.“ [konec rozhovoru] |
