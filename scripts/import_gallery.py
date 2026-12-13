"""Import remaining Mercy Pneumatics photography into public/assets/gallery.

- Skips source files already imported by copy_assets.py (exact path match).
- Skips near-duplicates of imported or already-kept photos (perceptual dHash).
- Writes public/assets/gallery/<prefix>-NN.jpg and src/data/gallery.ts.

Run: python scripts/import_gallery.py
"""
import hashlib
import os
from PIL import Image

from copy_assets import MAP, SRC, MAX_DIM, QUALITY

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DST = os.path.join(ROOT, "public", "assets", "gallery")
TS_OUT = os.path.join(ROOT, "src", "data", "gallery.ts")

FOLDER_PREFIX = {
    "valve": "valve",
    "DRIVE": "drive",
    "hydro pnumetic": "hydro-pneumatic",
    "Pnumetic": "pneumatic",
    "Compact C frame & C frame manufacturing": "press",
    "Digital control panel": "control-panel",
    "eight TON seal kit (OUPU)": "seal-kit",
    "Hydrolic": "hydraulic",
    "all pics": "misc",
}
PREFIX_ORDER = [
    "pneumatic", "valve", "press", "hydro-pneumatic",
    "control-panel", "drive", "seal-kit", "hydraulic", "misc",
]
ALT = {
    "pneumatic": "Pneumatic components at the Mercy Pneumatics works",
    "valve": "Pneumatic valve photographed at Mercy Pneumatics",
    "press": "C-frame press manufacturing at Mercy Pneumatics",
    "hydro-pneumatic": "Hydro-pneumatic equipment at Mercy Pneumatics",
    "control-panel": "Control panel assembly at Mercy Pneumatics",
    "drive": "Drive integration panel at Mercy Pneumatics",
    "seal-kit": "Seal kit components at Mercy Pneumatics",
    "hydraulic": "Hydraulic equipment at Mercy Pneumatics",
    "misc": "Product photograph from the Mercy Pneumatics works",
}
IMAGE_EXT = (".jpeg", ".jpg", ".png")
SAME_THRESHOLD = 6

# Existing project images that are not displayed anywhere yet.
EXISTING = [
    ("/assets/products/hydro-pneumatic-pump-alt.jpg", "hydro-pneumatic"),
    ("/assets/general/seal-kit-components.jpg", "seal-kit"),
]


def dhash(path, size=8):
    with Image.open(path) as im:
        g = im.convert("L").resize((size + 1, size), Image.LANCZOS)
        px = list(g.getdata())
    bits = 0
    for row in range(size):
        off = row * (size + 1)
        for col in range(size):
            bits = (bits << 1) | (1 if px[off + col] < px[off + col + 1] else 0)
    return bits


def hamming(a, b):
    return bin(a ^ b).count("1")


def collect_source():
    by_md5 = {}
    for dirpath, _dirs, files in os.walk(SRC):
        for name in files:
            if not name.lower().endswith(IMAGE_EXT):
                continue
            path = os.path.join(dirpath, name)
            with open(path, "rb") as fh:
                md5 = hashlib.md5(fh.read()).hexdigest()
            by_md5.setdefault(md5, []).append(path)

    imported_paths = {os.path.join(SRC, rel) for rel, _dst in MAP}
    candidates = []
    for paths in by_md5.values():
        if any(p in imported_paths for p in paths):
            continue
        # Prefer a copy filed under a named folder (not 'all pics').
        pick = next(
            (p for p in paths if os.path.basename(os.path.dirname(p)) != "all pics"),
            paths[0],
        )
        candidates.append(pick)
    return candidates


def main():
    known_hashes = [dhash(os.path.join(SRC, rel)) for rel, _dst in MAP]
    kept = []  # (prefix, path, hash)
    for path in sorted(collect_source()):
        rel = os.path.relpath(path, SRC)
        folder = os.path.basename(os.path.dirname(path))
        prefix = FOLDER_PREFIX.get(folder, "misc")
        h = dhash(path)
        if any(hamming(h, k) <= SAME_THRESHOLD for k in known_hashes):
            print("skip (already imported):", rel)
            continue
        if any(hamming(h, k[2]) <= SAME_THRESHOLD for k in kept):
            print("skip (duplicate):", rel)
            continue
        kept.append((prefix, path, h))

    kept.sort(key=lambda k: (PREFIX_ORDER.index(k[0]), os.path.basename(k[1])))

    os.makedirs(DST, exist_ok=True)
    counters = {}
    entries = []  # (prefix, src, alt)
    for prefix, path, _h in kept:
        counters[prefix] = counters.get(prefix, 0) + 1
        out_rel = f"gallery/{prefix}-{counters[prefix]:02d}.jpg"
        im = Image.open(path).convert("RGB")
        w, h = im.size
        if max(w, h) > MAX_DIM:
            scale = MAX_DIM / max(w, h)
            im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
        im.save(os.path.join(ROOT, "public", "assets", out_rel),
                "JPEG", quality=QUALITY, optimize=True, progressive=True)
        entries.append((prefix, f"/assets/{out_rel}", ALT[prefix]))

    # Existing, not-yet-displayed project photos.
    for src, prefix in EXISTING:
        entries.append((prefix, src, ALT[prefix]))

    entries.sort(key=lambda e: (PREFIX_ORDER.index(e[0]), e[1]))

    lines = [
        "export type GalleryPhoto = {",
        "  src: string;",
        "  alt: string;",
        "};",
        "",
        "/**",
        " * Photographs shown in the Products page gallery. Imported from the",
        " * workshop photo library by scripts/import_gallery.py.",
        " */",
        "export const galleryPhotos: GalleryPhoto[] = [",
    ]
    for _prefix, src, alt in entries:
        lines.append(f"  {{ src: '{src}', alt: '{alt}' }},")
    lines.append("];")
    lines.append("")
    with open(TS_OUT, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))

    print(f"imported {len(kept)} new + {len(EXISTING)} existing -> gallery ({len(entries)} total)")
    print("wrote", TS_OUT)


if __name__ == "__main__":
    main()
