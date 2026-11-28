import os
from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
RAW = os.path.join(ROOT, 'tools', 'assets', 'raw')
W, H = 1536, 1024
K = W / 1280
TOP = H - round(720 * K)


def p(x, y):
    return (round(x * K), TOP + round(y * K))


def rect(d, x1, y1, x2, y2, fill, outline=None):
    d.rectangle([p(x1, y1), p(x2, y2)], fill=fill, outline=outline, width=3)


def main():
    im = Image.new('RGB', (W, H), '#7EC8F0')
    d = ImageDraw.Draw(im)
    for i, x in enumerate(range(-40, 1320, 120)):
        d.ellipse([p(x, 70 + (i % 3) * 12), p(x + 170, 230)], fill='#3E8A30' if i % 2 else '#4E9E38')
    rect(d, 0, 196, 1280, 262, '#A0693A')
    for x in range(0, 1280, 40):
        rect(d, x, 196, x + 3, 262, '#7A4E28')
    rect(d, 0, 262, 1280, 720, '#5BAE3E')
    rect(d, 52, 100, 296, 262, '#F3E7C8', '#333333')
    rect(d, 88, 126, 254, 238, '#2A3E52', '#333333')
    rect(d, 70, 232, 278, 262, '#D9C9A2', '#333333')
    for i in range(8):
        rect(d, 40 + i * 33.5, 74, 40 + (i + 1) * 33.5, 116, '#E8503F' if i % 2 == 0 else '#F7EFD8')
    for i, x in enumerate((1010, 1066, 1122, 1178)):
        rect(d, x, 150, x + 50, 262, '#4FA6D8' if i % 2 == 0 else '#F3E7C8', '#333333')
        rect(d, x + 10, 184, x + 40, 262, '#8C7A62')
    rect(d, 354, 356, 1006, 634, '#E9DCC0', '#B8A27A')
    for x in range(354, 1006, 46):
        d.line([p(x, 356), p(x, 634)], fill='#C8B48C', width=2)
    for y in range(356, 634, 46):
        d.line([p(354, y), p(1006, y)], fill='#C8B48C', width=2)
    rect(d, 400, 402, 960, 588, '#3AAEE0', '#FFFFFF')
    rect(d, 400, 402, 960, 420, '#2A86B8')
    rect(d, 900, 376, 906, 420, '#D0D8DE')
    rect(d, 924, 376, 930, 420, '#D0D8DE')
    os.makedirs(RAW, exist_ok=True)
    im.save(os.path.join(RAW, 'guide_koupaliste.png'))
    print('guide', W, H, 'world top', TOP)


if __name__ == '__main__':
    main()
