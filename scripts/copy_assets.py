"""Copy and optimise Mercy Pneumatics assets into the project public folder.

Source (development machine): C:\\Users\\selvi\\OneDrive\\Desktop\\assets
Target: <project>/public/assets/...

Re-run this script whenever new product photography is added.
"""
import os
import shutil
from PIL import Image

SRC = r"C:\Users\selvi\OneDrive\Desktop\assets"
DST = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "assets")

MAX_DIM = 1400
QUALITY = 82

# (source relative path, output relative path)
MAP = [
    # Hero / general photography
    (r"Pnumetic\WhatsApp Image 2026-10-02 at 1.49.12M.jpeg", "hero/hero-pneumatic-workshop.jpg"),
    (r"Digital control panel\WhatsApp Image 2026-10-04 at 12.00.15 PM.jpeg", "general/about-control-panel.jpg"),
    (r"Pnumetic\WhatsApp Image 202-10-02 at 1.49.13 PM.jpeg", "general/about-production-bench.jpg"),
    (r"eight TON seal kit (OUPU)\WhatsApp Image 2026-10-06 at 3.43.32 PM (2).jpeg", "general/seal-kit-components.jpg"),
    # Pneumatic cylinders
    (r"Pnumetic\WhatsApp Image 2026-10-06 at 3.43.40 PM.jpeg", "products/cylinder-iso-15552.jpg"),
    (r"Pnumetic\WhatsApp Image 2026-10-06 at 3.43.41 PM (2).jpeg", "products/cylinder-compact.jpg"),
    (r"Pnumetic\WhatsApp Image 2026-10-02 at 1.49.15 PM.jpeg", "products/cylinder-guided.jpg"),
    # Valves
    (r"valve\WhatsApp Image 2026-10-06 at 3.43.31 PM.jpeg", "products/valve-solenoid-52.jpg"),
    # Hydro-pneumatic presses
    (r"Compact C frame & C frame manufacturing\c.jpeg", "products/press-c-frame.jpg"),
    (r"Compact C frame & C frame manufacturing\WhatsApp Image 2026-10-04 at 12.00.15 PM.jpeg", "products/press-compact-c-frame.jpg"),
    # Hydro-pneumatic pumps / intensifiers
    (r"hydro pnumetic\WhatsApp Image 2026-10-02 at 1.49.16 PM.jpeg", "products/hydro-pneumatic-pump.jpg"),
    (r"hydro pnumetic\WhatsApp Image 2026-10-02 at 1.49.17 PM.jpeg", "products/hydro-pneumatic-pump-alt.jpg"),
    # Custom / control panels
    (r"Digital control panel\WhatsApp Image 2026-10-06 at 3.43.37 PM (2).jpeg", "products/oem-control-panel.jpg"),
    (r"DRIVE\WhatsApp Image 2026-10-06 at 3.43.33 PM (3).jpeg", "products/drive-panel.jpg"),
]


def process(src_rel: str, dst_rel: str) -> bool:
    src = os.path.join(SRC, src_rel)
    if not os.path.exists(src):
        print("MISSING:", src_rel)
        return False
    dst = os.path.join(DST, dst_rel)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im = Image.open(src)
    im = im.convert("RGB")
    w, h = im.size
    if max(w, h) > MAX_DIM:
        scale = MAX_DIM / max(w, h)
        im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    im.save(dst, "JPEG", quality=QUALITY, optimize=True, progressive=True)
    print(f"{dst_rel}: {w}x{h} -> {im.width}x{im.height} ({os.path.getsize(dst)//1024} KB)")
    return True


if __name__ == "__main__":
    for s, d in MAP:
        process(s, d)
    print("done ->", DST)
