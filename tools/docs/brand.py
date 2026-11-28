import math
import re
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, NextPageTemplate, ListFlowable, ListItem, Flowable, KeepTogether,
)

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
FONT_DIR = ROOT / "node_modules" / "@expo-google-fonts"


def font_file(family, weight):
    return str(FONT_DIR / family / weight / f"{family.replace('-', '').capitalize()}_{weight}.ttf")


FONT_FILES = {
    "Display": ("baloo-2", "800ExtraBold"),
    "DisplaySemi": ("baloo-2", "700Bold"),
    "Body": ("nunito", "400Regular"),
    "Body-Bold": ("nunito", "800ExtraBold"),
    "Body-Italic": ("nunito", "400Regular_Italic"),
    "Body-BoldItalic": ("nunito", "800ExtraBold_Italic"),
    "Sans": ("nunito", "600SemiBold"),
    "Sans-Bold": ("nunito", "800ExtraBold"),
}

for name, (family, weight) in FONT_FILES.items():
    path = font_file(family, weight)
    if not Path(path).exists():
        raise SystemExit(f"Chybí font {path}. Spusť npm install.")
    pdfmetrics.registerFont(TTFont(name, path))
pdfmetrics.registerFontFamily("Body", normal="Body", bold="Body-Bold", italic="Body-Italic", boldItalic="Body-BoldItalic")
pdfmetrics.registerFontFamily("Sans", normal="Sans", bold="Sans-Bold", italic="Sans", boldItalic="Sans-Bold")

PALETTE = {
    "hlubina": ("Hlubina", "#16324A", "Panely, pozadí UI, hlavní tmavá plocha"),
    "hlubinaTmava": ("Hlubina tmavá", "#0E2233", "Stín panelů, ztmavení dialogů"),
    "more": ("Moře", "#1F6FA8", "Sekundární panely, podnadpisy, tlačítko pauzy"),
    "kontura": ("Kontura", "#1B2A3A", "Obrysy postav a předmětů, text na světlém"),
    "slunce": ("Slunce", "#FFC533", "Hlavní akcent, spropitné, nadpisy, odměny"),
    "slunceSvetle": ("Slunce světlé", "#FFE08A", "Odlesky, zvýraznění, hrany tlačítek"),
    "pisek": ("Písek", "#FFF4D6", "Text na tmavém, světlé plochy"),
    "rucnik": ("Ručník", "#F6E6BE", "Papír: účtenka, pohlednice, vzkaz"),
    "opar": ("Opar", "#9DB4C4", "Tlumený text, tetelení vzduchu, neaktivní prvky"),
    "trava": ("Tráva", "#5DB040", "Potvrzení, trpělivost, pozitivní akce"),
    "travaTmava": ("Tráva tmavá", "#3F8A2E", "Stíny trávníku, hrana zelených tlačítek"),
    "voda": ("Voda", "#35B6E6", "Bazén, chlazení, akcent koupaliště"),
    "vodaSvetla": ("Voda světlá", "#8EDDF5", "Odlesky hladiny, čerstvost, pásmo Svěží"),
    "meloun": ("Meloun", "#F0564A", "Nebezpečí, úpal, stížnosti"),
    "malina": ("Malina", "#F2789F", "Srdíčka, Klára, nanuk"),
    "dlazba": ("Dlažba", "#F1DDB6", "Dlaždice kolem bazénu, linky tabulek"),
    "drevo": ("Dřevo", "#B9783F", "Kiosk, molo, lavičky, tác"),
    "panel": ("Panel", "rgba(64, 64, 64, 0.8)", "Šedý pruh replik, HUD a panelů"),
    "panelLight": ("Panel světlý", "rgba(31, 111, 168, 0.95)", "Výplň zvýrazněných panelů"),
    "overlay": ("Překryv", "rgba(8, 24, 38, 0.6)", "Ztmavení scény pod pauzou a výsledky"),
}

METERS = {
    "horko": ("Horko", "#F28B30", "Hlavní ukazatel rizika"),
    "spropitne": ("Spropitné", "#FFC533", "Kasička, Kč"),
    "srdce": ("Srdce", "#F2789F", "Srdíčka od Kláry"),
    "cerstvost": ("Čerstvost", "#8EDDF5", "Stav kusu na tácu"),
    "trpelivost": ("Trpělivost", "#5DB040", "Kroužek kolem objednávky"),
}

HEAT_COLORS = {
    "svezi": ("Svěží", "#8EDDF5", "0–34"),
    "rozehraty": ("Rozehřátý", "#FFC533", "35–64"),
    "rozpaleny": ("Rozpálený", "#F28B30", "65–89"),
    "upal": ("Úpal!", "#F0564A", "90–100"),
}

ITEM_COLORS = {
    "nanuk": ("Nanuk", "#F2789F", "Rychlá příprava, rychle taje"),
    "limo": ("Limonáda", "#FFE08A", "Střední příprava, vydrží déle"),
    "langos": ("Langoš", "#E0A050", "Dlouhá příprava, netaje"),
}

LOCATION_ACCENTS = {
    "koupaliste": ("Koupaliště U Tří vrb", "#35B6E6", "#FFC533", "Bazén, slunečníky, dlaždice"),
    "kemp": ("Kemp Borůvka", "#5DB040", "#F28B30", "Borovice, stany, ohniště"),
    "tabor": ("Tábor Stříbrná šipka", "#3F8A2E", "#F0564A", "Les, vlajka, šátky oddílů"),
    "rybnik": ("Rybník Žabák", "#2E8F8A", "#C9E58A", "Zelená hladina, rákosí, lekníny"),
    "letniKino": ("Letní kino", "#5A4FCF", "#FFE08A", "Soumrak, kužel projektoru, žárovky"),
    "pout": ("Pouť na návsi", "#F2789F", "#35B6E6", "Cukrová vata, kolotoč, praporky"),
}

CHAPTER_ORDER = ["koupaliste", "kemp", "tabor", "rybnik", "pout", "letniKino"]


def parse_color(value):
    m = re.match(r"rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)", value)
    if m:
        r, g, b, a = m.groups()
        return colors.Color(int(r) / 255, int(g) / 255, int(b) / 255, alpha=float(a))
    return colors.HexColor(value)


def C(key):
    for table in (PALETTE, METERS, HEAT_COLORS, ITEM_COLORS):
        if key in table:
            return parse_color(table[key][1])
    return parse_color(key)


def accent(key, which=0):
    return colors.HexColor(LOCATION_ACCENTS[key][1 + which])


DEEP = C("hlubina")
DEEP_DARK = C("hlubinaTmava")
SEA = C("more")
INK = C("kontura")
SUN = C("slunce")
SUN_LIGHT = C("slunceSvetle")
SAND = C("pisek")
TOWEL = C("rucnik")
HAZE = C("opar")
GRASS = C("trava")
GRASS_DARK = C("travaTmava")
WATER = C("voda")
WATER_LIGHT = C("vodaSvetla")
MELON = C("meloun")
BERRY = C("malina")
TILE = C("dlazba")
WOOD = C("drevo")
HEAT = C("horko")
ROW = SAND
RULE = TILE

PAGE_W, PAGE_H = A4
MARGIN = 20 * mm
CONTENT_W = PAGE_W - 2 * MARGIN

h1 = ParagraphStyle("h1", fontName="Display", fontSize=25, leading=30, textColor=DEEP, spaceBefore=12, spaceAfter=8, keepWithNext=1)
h2 = ParagraphStyle("h2", fontName="Display", fontSize=15.5, leading=19, textColor=SEA, spaceBefore=10, spaceAfter=5, keepWithNext=1)
body = ParagraphStyle("body", fontName="Body", fontSize=10, leading=14.6, textColor=INK, spaceAfter=6)
small = ParagraphStyle("small", parent=body, fontSize=8.6, leading=11.6)
cell = ParagraphStyle("cell", fontName="Body", fontSize=8.6, leading=11.2, textColor=INK)
cellh = ParagraphStyle("cellh", fontName="Sans-Bold", fontSize=8.8, leading=11.2, textColor=SAND)
quote = ParagraphStyle("quote", parent=body, fontName="Body-Italic", fontSize=11, leading=16, textColor=SEA,
                       leftIndent=14, borderPadding=(6, 8, 6, 8), backColor=ROW, spaceBefore=4, spaceAfter=10)
bullet = ParagraphStyle("bullet", parent=body, spaceAfter=3)
toc_style = ParagraphStyle("toc", parent=body, fontSize=11.5, leading=19)
code = ParagraphStyle("code", fontName="Sans", fontSize=8.4, leading=11.4, textColor=SAND, backColor=DEEP,
                      borderPadding=(7, 8, 7, 8), spaceBefore=6, spaceAfter=12)


def is_light(color):
    return 0.299 * color.red + 0.587 * color.green + 0.114 * color.blue > 0.62


class Drawing(Flowable):
    def __init__(self, height, draw, width=None):
        super().__init__()
        self.width = width or CONTENT_W
        self.height = height
        self.draw_fn = draw

    def wrap(self, aw, ah):
        return self.width, self.height

    def draw(self):
        self.draw_fn(self.canv, self.width, self.height)


def missing_glyphs(flowables):
    cmap = pdfmetrics.getFont("Body").face.charToGlyph
    found = set()
    for f in flowables:
        texts = []
        if isinstance(f, Paragraph):
            texts.append(f.text)
        elif isinstance(f, Table):
            texts += [c.text for row in f._cellvalues for c in row if isinstance(c, Paragraph)]
        elif isinstance(f, ListFlowable):
            texts += [i._flowables[0].text for i in f._flowables if hasattr(i, "_flowables")]
        elif isinstance(f, KeepTogether):
            found |= missing_glyphs(f._content)
        for t in texts:
            found |= {ch for ch in t if ord(ch) > 32 and ord(ch) not in cmap}
    return found


def missing_in_sources():
    import sys
    sources = [Path(sys.argv[0]).resolve(), Path(__file__).resolve()]
    chars = {ch for src in sources for ch in src.read_text(encoding="utf-8") if ord(ch) > 127}
    found = set()
    for name in ("Display", "DisplaySemi", "Body", "Sans"):
        cmap = pdfmetrics.getFont(name).face.charToGlyph
        found |= {ch for ch in chars if ord(ch) not in cmap}
    return found


class Doc:
    def __init__(self):
        self.story = []

    def add(self, flowable):
        self.story.append(flowable)

    def H1(self, text):
        self.story.append(Paragraph(text, h1))

    def H2(self, text):
        self.story.append(Paragraph(text, h2))

    def P(self, text):
        self.story.append(Paragraph(text, body))

    def S(self, text):
        self.story.append(Paragraph(text, small))

    def Q(self, text):
        self.story.append(Paragraph(text, quote))

    def CODE(self, text):
        self.story.append(Paragraph(text, code))

    def UL(self, items):
        self.story.append(ListFlowable(
            [ListItem(Paragraph(i, bullet), leftIndent=12, value="•") for i in items],
            bulletType="bullet", start="•", bulletColor=HEAT, bulletFontName="Sans-Bold", leftIndent=14, spaceAfter=6,
        ))

    def T(self, header, rows, widths):
        data = [[Paragraph(h, cellh) for h in header]] + [[Paragraph(str(c), cell) for c in r] for r in rows]
        t = Table(data, colWidths=[w * CONTENT_W for w in widths], repeatRows=1)
        style = [
            ("BACKGROUND", (0, 0), (-1, 0), DEEP),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LINEBELOW", (0, 0), (-1, -1), 0.4, RULE),
            ("TOPPADDING", (0, 0), (-1, -1), 4),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ("LEFTPADDING", (0, 0), (-1, -1), 5),
            ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ]
        for i in range(2, len(data), 2):
            style.append(("BACKGROUND", (0, i), (-1, i), ROW))
        t.setStyle(TableStyle(style))
        self.story.append(t)
        self.story.append(Spacer(1, 8))

    def DRAW(self, height, fn):
        self.story.append(Drawing(height, fn))
        self.story.append(Spacer(1, 6))

    def KEEP(self, *flowables):
        self.story.append(KeepTogether(list(flowables)))

    def SPACE(self, h=8):
        self.story.append(Spacer(1, h))

    def BREAK(self):
        self.story.append(PageBreak())

    def TOC(self, items):
        self.H1("Obsah")
        for item in items:
            self.story.append(Paragraph(item, toc_style))
        self.BREAK()

    def build(self, output, title, subtitle, cover, version):
        def page(c, doc):
            c.saveState()
            c.setFillColor(SUN)
            c.rect(0, PAGE_H - 14 * mm, PAGE_W, 14 * mm, stroke=0, fill=1)
            c.setFillColor(WATER)
            c.rect(0, PAGE_H - 14 * mm, PAGE_W, 2.2 * mm, stroke=0, fill=1)
            c.setFillColor(DEEP)
            c.setFont("Display", 12)
            c.drawString(MARGIN, PAGE_H - 9.6 * mm, "HORKÉ LÉTO")
            c.setFont("Sans", 8.5)
            c.drawRightString(PAGE_W - MARGIN, PAGE_H - 9.4 * mm, f"{subtitle} · {version}")
            c.setStrokeColor(RULE)
            c.line(MARGIN, 14 * mm, PAGE_W - MARGIN, 14 * mm)
            c.setFillColor(SEA)
            c.setFont("Sans", 8.5)
            c.drawRightString(PAGE_W - MARGIN, 9 * mm, str(doc.page))
            c.drawString(MARGIN, 9 * mm, "Interní dokument · rodinná letní komedie")
            c.restoreState()

        missing = sorted(missing_glyphs(self.story) | missing_in_sources())
        if missing:
            raise SystemExit(f"Font nemá znaky: {' '.join(missing)}")
        Path(output).parent.mkdir(parents=True, exist_ok=True)
        doc = BaseDocTemplate(str(output), pagesize=A4, leftMargin=MARGIN, rightMargin=MARGIN, topMargin=22 * mm,
                              bottomMargin=20 * mm, title=f"Horké léto – {title}", author="Horké léto",
                              subject=f"{title} {version}")
        frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="f")
        doc.addPageTemplates([
            PageTemplate(id="cover", frames=[frame], onPage=cover),
            PageTemplate(id="page", frames=[frame], onPage=page),
        ])
        doc.build([NextPageTemplate("page"), PageBreak()] + self.story)


def wave_band(c, w, y, amp, length, fill, phase=0.0):
    c.setFillColor(fill)
    p = c.beginPath()
    p.moveTo(0, 0)
    p.lineTo(0, y)
    steps = 120
    for i in range(steps + 1):
        x = w * i / steps
        p.lineTo(x, y + amp * math.sin(2 * math.pi * x / length + phase))
    p.lineTo(w, 0)
    p.close()
    c.drawPath(p, stroke=0, fill=1)


def wave_line(c, x1, x2, y, amp, length, color, width=2.2):
    c.setStrokeColor(color)
    c.setLineWidth(width)
    c.setLineCap(1)
    p = c.beginPath()
    steps = 40
    for i in range(steps + 1):
        x = x1 + (x2 - x1) * i / steps
        yy = y + amp * math.sin(2 * math.pi * (x - x1) / length)
        if i == 0:
            p.moveTo(x, yy)
        else:
            p.lineTo(x, yy)
    c.drawPath(p, stroke=1, fill=0)


def sun(c, x, y, r, rays=16):
    c.setFillColor(SUN_LIGHT)
    for i in range(rays):
        a = 2 * math.pi * i / rays
        half = math.pi / rays * 0.55
        inner = r * 1.18
        outer = r * (1.75 if i % 2 == 0 else 1.5)
        p = c.beginPath()
        p.moveTo(x + inner * math.cos(a - half), y + inner * math.sin(a - half))
        p.lineTo(x + outer * math.cos(a), y + outer * math.sin(a))
        p.lineTo(x + inner * math.cos(a + half), y + inner * math.sin(a + half))
        p.close()
        c.drawPath(p, stroke=0, fill=1)
    c.setFillColor(SUN)
    c.setStrokeColor(INK)
    c.setLineWidth(3)
    c.circle(x, y, r, stroke=1, fill=1)
    c.setFillColor(SUN_LIGHT)
    c.circle(x - r * 0.3, y + r * 0.32, r * 0.22, stroke=0, fill=1)


def swim_ring(c, x, y, r):
    c.setStrokeColor(INK)
    c.setLineWidth(2.4)
    c.setFillColor(MELON)
    c.circle(x, y, r, stroke=1, fill=1)
    c.setFillColor(SAND)
    for i in range(4):
        a = math.pi / 4 + i * math.pi / 2
        c.wedge(x - r, y - r, x + r, y + r, math.degrees(a) - 16, 32, stroke=0, fill=1)
    c.setFillColor(WATER)
    c.circle(x, y, r * 0.48, stroke=1, fill=1)
    c.setFillColor(colors.Color(0, 0, 0, alpha=0))
    c.circle(x, y, r, stroke=1, fill=0)


def parasol(c, x, y, size):
    c.setStrokeColor(INK)
    c.setLineWidth(3)
    c.line(x, y, x, y + size * 1.25)
    c.setLineWidth(2.4)
    stripes = [MELON, SAND, MELON, SAND, MELON]
    start = 0
    for fill in stripes:
        c.setFillColor(fill)
        c.wedge(x - size, y + size * 0.55, x + size, y + size * 1.95, start, 36, stroke=1, fill=1)
        start += 36
    c.setFillColor(INK)
    c.circle(x, y + size * 1.97, 3.2, stroke=0, fill=1)


def popsicle(c, x, y, size):
    c.setStrokeColor(INK)
    c.setLineWidth(2.4)
    c.setFillColor(WOOD)
    c.roundRect(x - size * 0.09, y, size * 0.18, size * 0.6, size * 0.08, stroke=1, fill=1)
    c.setFillColor(BERRY)
    c.roundRect(x - size * 0.3, y + size * 0.42, size * 0.6, size * 0.95, size * 0.28, stroke=1, fill=1)
    c.setFillColor(SAND)
    c.roundRect(x - size * 0.17, y + size * 0.75, size * 0.1, size * 0.45, size * 0.05, stroke=0, fill=1)


def badge(c, x, y, r, text, label):
    c.setFillColor(GRASS)
    c.setStrokeColor(INK)
    c.setLineWidth(2.6)
    c.circle(x, y, r, stroke=1, fill=1)
    c.setFillColor(SAND)
    c.setFont("Display", r * 0.82)
    c.drawCentredString(x, y - r * 0.14, text)
    c.setFont("Sans-Bold", r * 0.2)
    c.drawCentredString(x, y - r * 0.5, label)


def summer_cover(c, title, subtitle, tagline, version_line):
    w, h = A4
    c.setFillColor(WATER_LIGHT)
    c.rect(0, 0, w, h, stroke=0, fill=1)
    c.setFillColor(SAND)
    for x, y, r in [(70, 720, 26), (104, 728, 34), (142, 718, 24), (430, 640, 20), (458, 648, 28), (492, 640, 20)]:
        c.circle(x, y, r, stroke=0, fill=1)
    c.rect(60, 696, 96, 26, stroke=0, fill=1)
    c.rect(424, 622, 76, 22, stroke=0, fill=1)
    sun(c, w / 2, h * 0.795, 62)
    c.setFillColor(DEEP)
    c.setFont("Display", 70)
    c.drawCentredString(w / 2, h * 0.565, "HORKÉ LÉTO")
    c.setFont("Display", 21)
    c.drawCentredString(w / 2, h * 0.515, title)
    c.setFont("Body-Italic", 12)
    c.drawCentredString(w / 2, h * 0.485, subtitle)
    wave_band(c, w, h * 0.40, 7, 92, WATER)
    wave_band(c, w, h * 0.33, 6, 120, SEA, 1.4)
    for x1, x2, y in [(50, 150, 0.375), (250, 330, 0.365), (420, 540, 0.378), (120, 220, 0.30), (330, 450, 0.295), (470, 560, 0.27)]:
        wave_line(c, x1, x2, h * y, 3, 34, WATER_LIGHT)
    swim_ring(c, w * 0.70, h * 0.335, 34)
    wave_band(c, w, h * 0.215, 9, 210, GRASS, 0.6)
    wave_band(c, w, h * 0.125, 6, 160, GRASS_DARK, 2.2)
    c.setFillColor(TOWEL)
    c.setStrokeColor(INK)
    c.setLineWidth(2.4)
    c.saveState()
    c.translate(w * 0.24, h * 0.155)
    c.rotate(-7)
    c.roundRect(-70, -22, 140, 44, 6, stroke=1, fill=1)
    c.setFillColor(BERRY)
    for i in range(5):
        c.rect(-58 + i * 26, -22, 10, 44, stroke=0, fill=1)
    c.setFillColor(colors.Color(0, 0, 0, alpha=0))
    c.roundRect(-70, -22, 140, 44, 6, stroke=1, fill=0)
    c.restoreState()
    parasol(c, w * 0.84, h * 0.15, 58)
    popsicle(c, w * 0.11, h * 0.215, 52)
    badge(c, w - 78, h - 82, 38, "7+", "RODINNÁ HRA")
    c.setFillColor(SAND)
    c.setFont("Sans", 10)
    c.drawString(40, 60, version_line)
    c.drawString(40, 44, "Platformy: iOS, Android, web · Expo / React Native / TypeScript")
    c.drawRightString(w - 40, 60, tagline)


def arrow(c, x1, y1, x2, y2, color=None, width=1.6):
    c.setStrokeColor(color or SEA)
    c.setFillColor(color or SEA)
    c.setLineWidth(width)
    c.line(x1, y1, x2, y2)
    a = math.atan2(y2 - y1, x2 - x1)
    s = 6
    p = c.beginPath()
    p.moveTo(x2, y2)
    p.lineTo(x2 - s * math.cos(a - 0.45), y2 - s * math.sin(a - 0.45))
    p.lineTo(x2 - s * math.cos(a + 0.45), y2 - s * math.sin(a + 0.45))
    p.close()
    c.drawPath(p, stroke=0, fill=1)


def label_box(c, x, y, w, h, title, sub=None, fill=None, text=None, radius=8):
    fill = fill or DEEP
    c.setFillColor(fill)
    c.setStrokeColor(INK)
    c.setLineWidth(1.4)
    c.roundRect(x, y, w, h, radius, stroke=1, fill=1)
    c.setFillColor(text or (INK if is_light(fill) else SAND))
    if sub:
        c.setFont("Display", 10.5)
        c.drawCentredString(x + w / 2, y + h / 2 + 2, title)
        c.setFont("Sans", 7.2)
        for i, line in enumerate(sub.split("\n")):
            c.drawCentredString(x + w / 2, y + h / 2 - 9 - i * 8.5, line)
    else:
        c.setFont("Display", 10.5)
        c.drawCentredString(x + w / 2, y + h / 2 - 4, title)


def flow(steps, loop_label=None, fills=None):
    def draw(c, w, h):
        n = len(steps)
        gap = 16
        bw = (w - gap * (n - 1)) / n
        bh = 46
        y = h - bh - 4
        for i, (title, sub) in enumerate(steps):
            x = i * (bw + gap)
            fill = fills[i] if fills else (DEEP if i % 2 == 0 else SEA)
            label_box(c, x, y, bw, bh, title, sub, fill)
            if i < n - 1:
                arrow(c, x + bw + 2, y + bh / 2, x + bw + gap - 2, y + bh / 2)
        if loop_label:
            c.setStrokeColor(HEAT)
            c.setLineWidth(1.6)
            c.line(w - bw / 2, y, w - bw / 2, 16)
            c.line(w - bw / 2, 16, bw / 2, 16)
            arrow(c, bw / 2, 16, bw / 2, y - 2, HEAT)
            c.setFillColor(SEA)
            c.setFont("Body-Italic", 8)
            c.drawCentredString(w / 2, 3, loop_label)
    return draw
