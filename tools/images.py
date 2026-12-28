from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "img"
CROPS = {
    "barber-portrait": ("barber-portrait-entrance", (0, 0, 1, 1)),
    "barber-styling": ("barber-styling-spray", (0, 0, 1, 1)),
    "classic-taper": ("cut-classic-taper", (0, 0.02, 1, 1)),
    "french-crop": ("cut-french-crop-mid-fade", (0.051, 0.036, 0.906, 0.963)),
    "messy-fringe": ("cut-messy-fringe-taper", (0, 0.02, 1, 0.98)),
    "mullet-beard": ("cut-mullet-beard-taper", (0, 0.02, 1, 0.98)),
    "textured-crop": ("cut-textured-crop-low-fade", (0.03, 0.03, 0.96, 0.96)),
}


def cropped(name, box):
    image = Image.open(ROOT / "original" / name).convert("RGB")
    width, height = image.size
    left, top, right, bottom = box
    return image.crop((int(left * width), int(top * height), int(right * width), int(bottom * height)))


def portrait(image):
    width, height = image.size
    target = width * 4 // 3
    if target <= height:
        return image.crop((0, 0, width, target))
    narrow = height * 3 // 4
    left = (width - narrow) // 2
    return image.crop((left, 0, left + narrow, height))


def save(image, name, widths, quality):
    for width in widths:
        height = round(width * image.height / image.width)
        image.resize((width, height), Image.LANCZOS).save(ROOT / f"{name}-{width}.avif", quality=quality, speed=3)


for name, (source, box) in CROPS.items():
    save(portrait(cropped(f"{source}.jpeg", box)), name, (240, 360, 480, 800), 60)
save(cropped("barber-slickback-pole.jpeg", (0, 0.04, 1, 0.89)), "hero", (440, 720, 960), 60)
save(cropped("map.jpg", (0, 0, 1, 1)), "map", (800, 1200), 50)
