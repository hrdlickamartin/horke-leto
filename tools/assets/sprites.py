import json
import os
from collections import deque

from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
RAW = os.path.join(ROOT, 'tools', 'assets', 'raw')
SPRITES = os.path.join(ROOT, 'assets', 'sprites')
BACKGROUNDS = os.path.join(ROOT, 'assets', 'backgrounds')
GRID = 4
ALPHA = 40
MIN_SHARE = 0.04
MAX_SIDE = 420

FRAME_HEIGHT = 300
FRAMES = {
    'vojta_walk': [f'vojta_walk{i}' for i in range(1, 7)],
    'vojta_poses': ['vojta_stand', 'vojta_talk', 'vojta_pick', 'vojta_reach', 'vojta_cheer', 'vojta_dive'],
    'plavcik_poses': ['plavcik_stand', 'plavcik_talk', 'plavcik_whistle'],
    'kluk_poses': ['kluk_stand', 'kluk_yell', 'kluk_laugh'],
}
SINGLES = ['klara', 'teta', 'tata', 'risa', 'deda', 'vlasta', 'lojza', 'supina', 'cvak', 'straka']
SHEETS = {
    'props': ['umbrella', None, None],
    'items': ['item_nanuk', None, None, None],
    'items_a': ['item_bryle', 'item_mince', 'item_alobal', 'item_snura'],
    'items_b': ['item_magnet', 'item_udice', 'item_civka', 'item_klic'],
}
BACKGROUND_CROPS = {
    'koupaliste': ('bg_koupaliste', None, 88),
    'kemp': ('bg_kemp', 80, 85),
    'rybnik': ('bg_rybnik', 80, 85),
    'kino': ('bg_kino', 100, 85),
    'konec': ('end_kino', 80, 85),
}


def components(im):
    w, h = im.size
    gw, gh = w // GRID, h // GRID
    alpha = im.getchannel('A').resize((gw, gh), Image.BILINEAR)
    px = alpha.load()
    seen = [[False] * gw for _ in range(gh)]
    found = []
    for y in range(gh):
        for x in range(gw):
            if seen[y][x] or px[x, y] < ALPHA:
                continue
            queue = deque([(x, y)])
            seen[y][x] = True
            box = [x, y, x, y]
            size = 0
            while queue:
                cx, cy = queue.popleft()
                size += 1
                box[0], box[1] = min(box[0], cx), min(box[1], cy)
                box[2], box[3] = max(box[2], cx), max(box[3], cy)
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1), (cx + 1, cy + 1), (cx - 1, cy - 1), (cx + 1, cy - 1), (cx - 1, cy + 1)):
                    if 0 <= nx < gw and 0 <= ny < gh and not seen[ny][nx] and px[nx, ny] >= ALPHA:
                        seen[ny][nx] = True
                        queue.append((nx, ny))
            found.append((size, [box[0] * GRID, box[1] * GRID, (box[2] + 1) * GRID, (box[3] + 1) * GRID]))
    return found


def overlap_x(a, b):
    return min(a[2], b[2]) - max(a[0], b[0])


def merge(target, box):
    target[0], target[1] = min(target[0], box[0]), min(target[1], box[1])
    target[2], target[3] = max(target[2], box[2]), max(target[3], box[3])


def trimmed(im):
    clean = im.copy()
    alpha = clean.getchannel('A').point(lambda a: 0 if a < 24 else a)
    clean.putalpha(alpha)
    return clean.crop(clean.getbbox())


SIZES = {}


def save(part, name, max_side=MAX_SIDE):
    scale = min(1, max_side / max(part.size))
    if scale < 1:
        part = part.resize((round(part.width * scale), round(part.height * scale)), Image.LANCZOS)
    os.makedirs(SPRITES, exist_ok=True)
    part.save(os.path.join(SPRITES, f'{name}.png'), optimize=True)
    SIZES[name] = list(part.size)
    print(f'{name}: {part.size}')


def split(path, names, crop_bottom=0, trim=True):
    im = Image.open(path).convert('RGBA')
    found = [(size, box) for size, box in components(im) if trim or box[0] > 0]
    biggest = max(size for size, _ in found)
    main = [box for size, box in found if size >= biggest * MIN_SHARE]
    small = [box for size, box in found if size < biggest * MIN_SHARE]
    for box in small:
        target = max(main, key=lambda m: overlap_x(m, box))
        if overlap_x(target, box) > 0:
            merge(target, box)
    while len(main) > len(names):
        area = lambda b: (b[2] - b[0]) * (b[3] - b[1])
        extra = min(main, key=area)
        main.remove(extra)
        merge(max(main, key=lambda m: overlap_x(m, extra)), extra)
    main.sort(key=lambda b: b[0])
    if len(main) != len(names):
        raise SystemExit(f'{os.path.basename(path)}: nalezeno {len(main)} dílů, čekáno {len(names)}')
    parts = []
    for box in main:
        part = im.crop(box)
        if trim:
            part = trimmed(part)
        if crop_bottom:
            part = trimmed(part.crop((0, 0, part.width, int(part.height * crop_bottom))))
        parts.append(part)
    return parts


def body_center(part):
    alpha = part.getchannel('A')
    band = alpha.crop((0, int(part.height * 0.25), part.width, int(part.height * 0.6))).load()
    w, h = part.width, int(part.height * 0.6) - int(part.height * 0.25)
    total = weighted = 0
    for x in range(w):
        column = sum(1 for y in range(h) if band[x, y] > 128)
        total += column
        weighted += column * x
    return weighted / total if total else w / 2


ANCHORS = {}


def isolated(part):
    found = components(part)
    biggest = max(size for size, _ in found)
    clean = part.copy()
    for size, box in found:
        if size < biggest * 0.3 and (box[0] <= GRID or box[2] >= part.width - GRID):
            clean.paste((0, 0, 0, 0), tuple(box))
    return clean


def frames():
    for sheet, names in FRAMES.items():
        parts = [trimmed(isolated(p)) for p in split(os.path.join(RAW, f'{sheet}.png'), names, trim=False)]
        heights = sorted(p.height for p in parts)
        unit = heights[len(heights) // 2] if sheet.endswith('_walk') else parts[0].height
        scale = FRAME_HEIGHT / unit
        for name, part in zip(names, parts):
            center = body_center(part)
            part = part.resize((round(part.width * scale), round(part.height * scale)), Image.LANCZOS)
            save(part, name, 10 ** 6)
            ANCHORS[name] = [round(center * scale, 1), part.height]


def singles():
    for kind in SINGLES:
        save(trimmed(Image.open(os.path.join(RAW, f'{kind}.png')).convert('RGBA')), kind, 560)
    for sheet, names in SHEETS.items():
        for name, part in zip(names, split(os.path.join(RAW, f'{sheet}.png'), names)):
            if name:
                save(part, name, 520 if name == 'umbrella' else 160)


def background():
    os.makedirs(BACKGROUNDS, exist_ok=True)
    for name, (raw, offset, quality) in BACKGROUND_CROPS.items():
        im = Image.open(os.path.join(RAW, f'{raw}.png')).convert('RGB')
        height = round(720 * im.width / 1280)
        top = im.height - height if offset is None else offset
        world = im.crop((0, top, im.width, top + height)).resize((1280, 720), Image.LANCZOS)
        world.save(os.path.join(BACKGROUNDS, f'{name}.jpg'), quality=quality)
        print(f'{name}.jpg', world.size)


def write_sizes():
    path = os.path.join(ROOT, 'src', 'render', 'spriteSizes.ts')
    with open(path, 'w') as f:
        f.write('export const SPRITE_SIZES = ' + json.dumps(dict(sorted(SIZES.items()))) + ';\n')
    lines = ["import type { ImageSourcePropType } from 'react-native';", "import type { SpriteName } from './frames';", '', 'export const SPRITES: Record<SpriteName, ImageSourcePropType> = {']
    lines += [f"  {name}: require('../../assets/sprites/{name}.png')," for name in sorted(SIZES)]
    lines += ['};', '']
    with open(os.path.join(ROOT, 'src', 'render', 'spriteSources.ts'), 'w') as f:
        f.write('\n'.join(lines))
    with open(os.path.join(ROOT, 'src', 'render', 'frameAnchors.ts'), 'w') as f:
        f.write(f'export const FRAME_HEIGHT = {FRAME_HEIGHT};\n\nexport const FRAME_ANCHORS: Record<string, [number, number]> = ' + json.dumps(dict(sorted(ANCHORS.items()))) + ';\n')


if __name__ == '__main__':
    frames()
    singles()
    background()
    write_sizes()
