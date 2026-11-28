import json
import math
import os
import sys

from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SPRITES = os.path.join(ROOT, 'assets', 'sprites')
RIGS = json.loads(open(os.path.join(ROOT, 'src', 'render', 'rigs.ts')).read().split('=', 1)[1].strip().rstrip(';'))
POSES = {
    'stand': dict(lean=0, head=0, arm_lead=0.1, arm_rear=-0.1, leg_lead=0, leg_rear=0),
    'walk': dict(lean=0.1, head=0, arm_lead=-0.5, arm_rear=0.5, leg_lead=0.5, leg_rear=-0.5),
    'carry': dict(lean=0.05, head=0.1, arm_lead=1.5, arm_rear=0.3, leg_lead=0.2, leg_rear=-0.2),
}


def load(name):
    return Image.open(os.path.join(SPRITES, f'{name}.png')).convert('RGBA')


def paste(canvas, im, pivot, at, angle, dots):
    w, h = im.size
    px, py = pivot[0] * w, pivot[1] * h
    big = Image.new('RGBA', (w * 3, h * 3), (0, 0, 0, 0))
    big.alpha_composite(im, (round(w * 1.5 - px), round(h * 1.5 - py)))
    rot = big.rotate(-math.degrees(angle), resample=Image.BICUBIC, center=(w * 1.5, h * 1.5))
    canvas.alpha_composite(rot, (round(at[0] - w * 1.5), round(at[1] - h * 1.5)))
    dots.append(at)


def rotate(v, a):
    return (v[0] * math.cos(a) - v[1] * math.sin(a), v[0] * math.sin(a) + v[1] * math.cos(a))


def compose(kind, pose, head='head_neutral'):
    rig = RIGS[kind]
    torso, arm, leg, hd = load(f'{kind}_torso'), load(f'{kind}_arm'), load(f'{kind}_leg'), load(f'{kind}_{head}')
    canvas = Image.new('RGBA', (900, 1300), (120, 190, 90, 255))
    dots = []
    foot = (450, 1250)
    leg_len = (rig['leg']['sole'] - rig['leg']['pivot'][1]) * leg.height
    hip = (foot[0], foot[1] - leg_len)
    tw, th = torso.size
    tor = rig['torso']
    rel = lambda name: ((tor[name][0] - tor['hip'][0]) * tw, (tor[name][1] - tor['hip'][1]) * th)
    neck = tuple(hip[i] + rotate(rel('neck'), pose['lean'])[i] for i in range(2))
    shoulder = tuple(hip[i] + rotate(rel('shoulder'), pose['lean'])[i] for i in range(2))
    paste(canvas, arm, rig['arm']['pivot'], shoulder, -pose['arm_rear'], dots)
    paste(canvas, leg, rig['leg']['pivot'], hip, -pose['leg_rear'], dots)
    paste(canvas, leg, rig['leg']['pivot'], hip, -pose['leg_lead'], dots)
    paste(canvas, torso, tor['hip'], hip, pose['lean'], dots)
    paste(canvas, hd, rig['head']['neck'], neck, pose['lean'] + pose['head'], dots)
    paste(canvas, arm, rig['arm']['pivot'], shoulder, -pose['arm_lead'], dots)
    d = ImageDraw.Draw(canvas)
    for x, y in dots:
        d.ellipse([x - 6, y - 6, x + 6, y + 6], fill=(255, 0, 0, 255))
    return canvas


def main():
    out = sys.argv[1]
    kinds = sys.argv[2:] or list(RIGS)
    tiles = [compose(k, POSES[p]) for k in kinds for p in POSES]
    sheet = Image.new('RGB', (300 * len(POSES), 433 * len(kinds)))
    for i, t in enumerate(tiles):
        t.thumbnail((300, 433))
        sheet.paste(t.convert('RGB'), ((i % len(POSES)) * 300, (i // len(POSES)) * 433))
    sheet.save(out, quality=85)


if __name__ == '__main__':
    main()
