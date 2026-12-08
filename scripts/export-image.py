"""Export a screenshot or cover image for the site.

Writes WebP copies at 480, 960 and 1400 pixels wide (never wider than the
original) into public/images/, then prints the line to paste into
src/content/images.ts.

    pip install pillow
    python3 scripts/export-image.py path/to/screenshot.png projects/my-project
    python3 scripts/export-image.py path/to/cover.jpg blog/my-article

The second argument is the image's key: a folder (projects or blog) and a
short name in lowercase with hyphens.
"""
import sys
from pathlib import Path

from PIL import Image

WIDTHS = (480, 960, 1400)
ROOT = Path(__file__).resolve().parent.parent


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    source, key = Path(sys.argv[1]), sys.argv[2].strip('/')
    image = Image.open(source)
    image = image.convert('RGBA' if image.mode in ('RGBA', 'LA', 'P') else 'RGB')
    width, height = image.size

    widths = sorted({w for w in WIDTHS if w < width} | {min(width, WIDTHS[-1])})
    out_dir = (ROOT / 'public/images' / key).parent
    out_dir.mkdir(parents=True, exist_ok=True)
    name = Path(key).name
    for w in widths:
        h = round(height * w / width)
        copy = image if w == width else image.resize((w, h), Image.LANCZOS)
        target = out_dir / f'{name}-{w}.webp'
        copy.save(target, 'WEBP', quality=82, method=6)
        print('wrote', target.relative_to(ROOT), f'{target.stat().st_size // 1024} kB')

    shown_w = widths[-1]
    shown_h = round(height * shown_w / width)
    print('\nAdd this line to the images list in src/content/images.ts:')
    print(f"  '{key}': {{ width: {shown_w}, height: {shown_h}, widths: [{', '.join(map(str, widths))}] }},")


if __name__ == '__main__':
    main()
