from pathlib import Path
from hashlib import sha256
from PIL import Image, ImageOps
import concurrent.futures
import json
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / ".asset-review"
OUTPUT = ROOT / "public" / "images"
MANIFEST = ROOT / "lib" / "generated-assets.json"

ASSETS = {
    "hero": ("hero-b.jpg", "wide"),
    "resort-main": ("resort-a.jpg", "large"),
    "resort-aerial": ("resort-b.jpg", "large"),
    "royal-pool": ("royal-a.jpg", "large"),
    "pool-villa": ("pool-c.jpg", "large"),
    "deluxe-villa": ("deluxe.jpg", "large"),
    "superior-chalet": ("chalet.jpg", "large"),
    "superior-villa": ("superior.jpg", "large"),
    "balinese-sejati": ("newstart.jpg", "card"),
    "rejuvenation": ("rejuvenation.jpg", "card"),
    "yoga-ayurveda": ("yoga-package.jpg", "card"),
    "spiritual-healing": ("healing.jpg", "card"),
    "detox": ("detox.jpg", "card"),
    "couple-wellness": ("couple.jpg", "card"),
    "yoga-class": ("yoga.jpg", "card"),
    "spa-ritual": ("spa.jpg", "card"),
    "cooking-class": ("activity-a.jpg", "card"),
    "organic-farm": ("farm2.jpg", "large"),
    "farm-greens": ("farm1.jpg", "card"),
    "surya-restaurant": ("restaurant.jpg", "large"),
    "garden-dining": ("dining.jpg", "card"),
    "floating-brunch": ("brunch.jpg", "card"),
    "wedding": ("wedding.jpg", "large"),
    "garden-event": ("event.jpg", "card"),
    "logo": ("logo.png", "logo"),
}

SOURCES = {
    "hero-b.jpg": "https://bagusjati.com/storage/2024/08/bjslide.jpg",
    "resort-a.jpg": "https://bagusjati.com/storage/2024/08/Balinese-Compound-2-scaled.jpg",
    "resort-b.jpg": "https://bagusjati.com/storage/2024/08/1-10.jpg",
    "royal-a.jpg": "https://bagusjati.com/storage/2024/06/3-9.jpg",
    "royal-d.jpg": "https://bagusjati.com/storage/2024/06/7-7.jpg",
    "pool-c.jpg": "https://bagusjati.com/storage/2019/10/pool-villa-03.jpg",
    "deluxe.jpg": "https://bagusjati.com/storage/2024/06/6-6.jpg",
    "chalet.jpg": "https://bagusjati.com/storage/2024/06/5-5.jpg",
    "superior.jpg": "https://bagusjati.com/storage/2024/06/4-6.jpg",
    "newstart.jpg": "https://bagusjati.com/storage/2024/08/newstart1.jpg",
    "rejuvenation.jpg": "https://bagusjati.com/storage/2024/08/7rejuvination.jpg",
    "yoga-package.jpg": "https://bagusjati.com/storage/2024/08/bagus-jati-yoga-3-12.jpg",
    "healing.jpg": "https://bagusjati.com/storage/2024/08/healing3.jpg",
    "detox.jpg": "https://bagusjati.com/storage/2024/08/detox1.jpg",
    "couple.jpg": "https://bagusjati.com/storage/2024/08/wellness3.jpg",
    "yoga.jpg": "https://bagusjati.com/storage/2024/08/8yogaclass.jpg",
    "spa.jpg": "https://bagusjati.com/storage/2024/08/70-1.jpg",
    "activity-a.jpg": "https://bagusjati.com/storage/2024/08/4optionalactivities.jpg",
    "activity-b.jpg": "https://bagusjati.com/storage/2024/08/1optionalactivities.jpg",
    "farm1.jpg": "https://bagusjati.com/storage/2026/10/farm1.jpg",
    "farm2.jpg": "https://bagusjati.com/storage/2026/10/farm2.jpg",
    "restaurant.jpg": "https://bagusjati.com/storage/2024/08/Surya-Restaurant-Interior-8-scaled.jpg",
    "dining.jpg": "https://bagusjati.com/storage/2024/08/dining.jpg",
    "brunch.jpg": "https://bagusjati.com/storage/2024/08/87-1300x650.jpg",
    "wedding.jpg": "https://bagusjati.com/storage/2024/08/wedding-04.jpg",
    "event.jpg": "https://bagusjati.com/storage/2024/08/Event-Setup-Decoration-Open-Garden-1.jpg",
    "logo.png": "https://bagusjati.com/storage/2024/06/logobjnew.png",
}

WIDTHS = {
    "wide": [768, 1280, 1600],
    "large": [480, 800, 1280],
    "card": [480, 800],
    "logo": [242],
}


def ensure_source(filename):
    path = SOURCE / filename
    if path.exists() or filename not in SOURCES:
        return
    request = urllib.request.Request(SOURCES[filename], headers={"User-Agent": "Mozilla/5.0"})
    path.write_bytes(urllib.request.urlopen(request, timeout=45).read())


def save_variant(task):
    source, stem, width, image_format = task
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original)
        has_alpha = image.mode in ("RGBA", "LA") or "transparency" in image.info
        image = image.convert("RGBA" if has_alpha else "RGB")
        if image.width > width:
            height = round(image.height * width / image.width)
            image = image.resize((width, height), Image.Resampling.LANCZOS)
        destination = OUTPUT / f"{stem}-{width}.{image_format.lower()}"
        if image_format == "AVIF":
            image.save(destination, "AVIF", quality=52, speed=6)
        else:
            image.save(destination, "WEBP", quality=78, method=6)
        return destination


def main():
    SOURCE.mkdir(parents=True, exist_ok=True)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    (ROOT / "app").mkdir(exist_ok=True)
    manifest = {}
    tasks = []

    for name, (filename, kind) in ASSETS.items():
        ensure_source(filename)
        source = SOURCE / filename
        raw = source.read_bytes()
        digest = sha256(raw).hexdigest()[:8]
        stem = f"{name}-{digest}"
        with Image.open(source) as image:
            width, height = image.size
        widths = [value for value in WIDTHS[kind] if value <= width]
        manifest[name] = {
            "base": f"/images/{stem}",
            "width": width,
            "height": height,
            "widths": widths,
            "formats": ["webp"] if kind == "logo" else ["avif", "webp"],
            "source": SOURCES[filename],
        }
        for variant_width in widths:
            if kind == "logo":
                tasks.append((source, stem, variant_width, "WEBP"))
            else:
                tasks.append((source, stem, variant_width, "AVIF"))
                tasks.append((source, stem, variant_width, "WEBP"))

    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as executor:
        files = list(executor.map(save_variant, tasks))

    with Image.open(SOURCE / "logo.png") as logo:
        mark = logo.crop((0, 0, 123, 123)).resize((64, 64), Image.Resampling.LANCZOS)
        mark.save(ROOT / "app" / "icon.png", "PNG", optimize=True)

    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    total = sum(path.stat().st_size for path in files)
    print(f"Generated {len(files)} responsive variants, {total / 1024 / 1024:.2f} MiB total")
    print(MANIFEST)


if __name__ == "__main__":
    main()
