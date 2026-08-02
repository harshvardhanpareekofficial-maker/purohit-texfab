from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
BRAND = ROOT / "public" / "brand"
TRANSPARENT_LOGO = BRAND / "purohit-group-logo.png"
TIGHT_LOGO = BRAND / "purohit-group-logo-tight.png"
SYMBOL = BRAND / "purohit-group-symbol.png"
OG_IMAGE = ROOT / "public" / "og.png"


def crop_with_padding(image: Image.Image, padding: int) -> Image.Image:
    bbox = image.getbbox()
    if bbox is None:
        raise ValueError("Logo contains no visible pixels")
    left, top, right, bottom = bbox
    left = max(0, left - padding)
    top = max(0, top - padding)
    right = min(image.width, right + padding)
    bottom = min(image.height, bottom + padding)
    return image.crop((left, top, right, bottom))


logo = Image.open(TRANSPARENT_LOGO).convert("RGBA")
crop_with_padding(logo, 18).save(TIGHT_LOGO, optimize=True)

# The upper portion of the supplied artwork contains the standalone interlocking
# Purohit Group symbol. Keep its original pixels and remove only empty space.
symbol_region = logo.crop((160, 20, 530, 375))
symbol = crop_with_padding(symbol_region, 12)

symbol_canvas = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
symbol.thumbnail((440, 440), Image.Resampling.LANCZOS)
symbol_canvas.alpha_composite(
    symbol,
    ((symbol_canvas.width - symbol.width) // 2, (symbol_canvas.height - symbol.height) // 2),
)
symbol_canvas.save(SYMBOL, optimize=True)

# Add the same mark to the social preview without disturbing its existing art.
og = Image.open(OG_IMAGE).convert("RGBA")
plate_size = 150
plate_left = 34
plate_top = 30
draw = ImageDraw.Draw(og)
draw.rounded_rectangle(
    (plate_left, plate_top, plate_left + plate_size, plate_top + plate_size),
    radius=18,
    fill=(255, 255, 255, 245),
    outline=(255, 255, 255, 255),
    width=2,
)
og_symbol = symbol_canvas.copy()
og_symbol.thumbnail((124, 124), Image.Resampling.LANCZOS)
og.alpha_composite(
    og_symbol,
    (
        plate_left + (plate_size - og_symbol.width) // 2,
        plate_top + (plate_size - og_symbol.height) // 2,
    ),
)
og.convert("RGB").save(OG_IMAGE, quality=92, optimize=True)

print(TIGHT_LOGO)
print(SYMBOL)
print(OG_IMAGE)
