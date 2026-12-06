"""Draw the PWA icons: an amber ring on ink, with an F."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "icons"
OUT.mkdir(parents=True, exist_ok=True)


def font(size: int) -> ImageFont.ImageFont:
  for path in (
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",
  ):
    if Path(path).exists():
      return ImageFont.truetype(path, size)
  return ImageFont.load_default()


def draw(size: int, pad: float) -> Image.Image:
  image = Image.new("RGBA", (size, size), (14, 17, 20, 255))
  pen = ImageDraw.Draw(image)
  inset = int(size * pad)
  box = (inset, inset, size - inset, size - inset)
  pen.rounded_rectangle(box, radius=int(size * 0.18), fill=(23, 28, 34, 255))
  center = size / 2
  radius = size * (0.28 if pad < 0.08 else 0.22)
  width = max(4, int(size * 0.045))
  pen.ellipse(
    (center - radius, center - radius, center + radius, center + radius),
    outline=(240, 163, 94, 255),
    width=width,
  )
  glyph = font(int(size * 0.34))
  pen.text((center, center + size * 0.02), "F", font=glyph, fill=(244, 241, 234, 255), anchor="mm")
  return image


draw(192, 0.0).save(OUT / "icon-192.png")
draw(512, 0.0).save(OUT / "icon-512.png")
draw(512, 0.12).save(OUT / "icon-maskable-512.png")
print("wrote", OUT)
