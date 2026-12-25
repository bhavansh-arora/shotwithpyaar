"""Fill the photo slots.   python3 tools/photos.py <folder of photos>   then   node src/build.mjs

Photos are used in filename order: the first becomes p1 (the hero), the next p2, and so on up to p24.
A file named like a slot (p16.jpg) goes to that slot. Slots marked wide get landscape photos first.
Categories, alt text and crop points can be edited in assets/photos/photos.json; re-runs keep them."""
import json, pathlib, sys
from PIL import Image, ImageOps

src = pathlib.Path(sys.argv[1])
out = pathlib.Path(__file__).resolve().parent.parent / "assets/photos"
out.mkdir(parents=True, exist_ok=True)
index = out / "photos.json"
old = json.loads(index.read_text()) if index.exists() else {}
files = sorted(p for p in src.iterdir() if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"})
slots = [f"p{i}" for i in range(1, 25)]
wide = ["p2", "p11"]
fixed = {p.stem: p for p in files if p.stem in slots}
rest = [p for p in files if p not in fixed.values()]


def landscape(p):
    with Image.open(p) as im:
        w, h = ImageOps.exif_transpose(im).size
    return w > h


for s in wide:
    if s not in fixed:
        pick = next((p for p in rest if landscape(p)), None)
        if pick:
            fixed[s] = pick
            rest.remove(pick)
for s in slots:
    if s not in fixed and rest:
        fixed[s] = rest.pop(0)

meta = {}
for s in slots:
    if s not in fixed:
        continue
    im = ImageOps.exif_transpose(Image.open(fixed[s])).convert("RGB")
    sizes = []
    for w in (480, 960, 1600):
        c = im.copy()
        c.thumbnail((w, w * 3))
        c.save(out / f"{s}-{w}.webp", quality=82, method=6)
        sizes.append(c.width)
    # srcset names use the nominal width; never claim more pixels than exist
    keep = {k: old.get(s, {}).get(k) for k in ("cat", "alt", "pos") if old.get(s, {}).get(k)}
    meta[s] = {"w": im.width, "h": im.height, "sizes": [w for w, a in zip((480, 960, 1600), sizes) if a == w or w == 960], "from": fixed[s].name, **keep}
index.write_text(json.dumps(meta, indent=1))
print(f"{len(meta)} photos placed, {len(rest)} left over")
