"""Slim the Source Serif 4 variable font for this site.

The stock Latin files carry every weight from 200 to 900 and optical sizes
from 8 to 60 (about 120 kB each). Headings here only use weights 400 to 600
at display sizes, so this keeps wght 400-600 and opsz 20-60, which roughly
halves the download. Run it again after upgrading @fontsource-variable:

    pip install fonttools brotli
    python3 scripts/slim-serif.py
"""
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'node_modules/@fontsource-variable/source-serif-4/files'
OUT = ROOT / 'src/assets/fonts'
OUT.mkdir(parents=True, exist_ok=True)

for style in ('normal', 'italic'):
    font = TTFont(SRC / f'source-serif-4-latin-opsz-{style}.woff2')
    slim = instancer.instantiateVariableFont(font, {'wght': (400, 600), 'opsz': (20, 60)})
    slim.flavor = 'woff2'
    target = OUT / f'source-serif-4-latin-{style}.woff2'
    slim.save(target)
    print(target.relative_to(ROOT), target.stat().st_size, 'bytes')
