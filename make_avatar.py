from PIL import Image, ImageDraw, ImageFont

S = 1024
CREAM = (247, 245, 238)
NAVY = (16, 28, 51)
TEAL = (47, 125, 104)
GRAY = (122, 124, 120)

img = Image.new("RGB", (S, S), CREAM)
d = ImageDraw.Draw(img)

font_path = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf"
word = ImageFont.truetype(font_path, 128)
korean = ImageFont.truetype(font_path, 54)

def draw_tracked(draw, xy, text, font, fill, tracking=0, stroke=0):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill, stroke_width=stroke, stroke_fill=fill)
        w = draw.textlength(ch, font=font)
        x += w + tracking

# logo mark: three squares
sq = 92
gap = 16
total_w = sq * 3 + gap * 2
mx = (S - total_w) // 2
my = 300
colors = [NAVY, TEAL, (176, 173, 160)]
for i, c in enumerate(colors):
    d.rectangle([mx + i * (sq + gap), my, mx + i * (sq + gap) + sq, my + sq], fill=c)

# wordmark
tracking = 14
text = "BIZCRAFT"
w = sum(d.textlength(ch, font=word) for ch in text) + tracking * (len(text) - 1)
draw_tracked(d, ((S - w) / 2, 455), text, word, NAVY, tracking, stroke=2)

# korean name
kt = "비즈크래프트"
kw = d.textlength(kt, font=korean)
d.text(((S - kw) / 2, 625), kt, font=korean, fill=GRAY)

img.save("work/bizcraft-site/avatar-bizcraft.png")
print("saved", img.size)
