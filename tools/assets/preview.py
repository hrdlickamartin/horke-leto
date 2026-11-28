import sys
from PIL import Image
out = sys.argv[1]
ims = [Image.open(p).convert('RGBA') for p in sys.argv[2:]]
cols = 3
cw, ch = 512, 342
sheet = Image.new('RGB', (cw * cols, ch * ((len(ims) + cols - 1) // cols)), (255, 0, 255))
for i, im in enumerate(ims):
    im.thumbnail((cw, ch))
    bg = Image.new('RGBA', (cw, ch), (255, 0, 255, 255))
    bg.alpha_composite(im, ((cw - im.width) // 2, (ch - im.height) // 2))
    sheet.paste(bg.convert('RGB'), ((i % cols) * cw, (i // cols) * ch))
sheet.save(out, quality=85)
