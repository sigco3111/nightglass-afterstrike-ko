"""Build the offline viewer font from Noto Sans KR. Requires fonttools and brotli."""
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

texts = (
    Path(path).read_text(encoding='utf-8')
    for path in ('source/index.html', 'source/index.mjs', 'source/template.html',
                 'source/iii/template.html', 'source/viewer.mjs', 'source/iii/viewer.mjs',
                 'source/ko.mjs', 'tools/build.mjs')
)
chars = sorted({ord(c) for text in texts for c in text if '\uac00' <= c <= '\ud7a3'})
font = TTFont(sys.argv[1])
missing = set(chars) - font.getBestCmap().keys()
if missing:
    raise SystemExit('Missing Hangul: ' + ''.join(map(chr, sorted(missing))))
opt = subset.Options()
opt.name_IDs = ['*']
subsetter = subset.Subsetter(options=opt)
subsetter.populate(unicodes=chars)
subsetter.subset(font)
name = font['name']
for record in name.names:
    # Keep credits and OFL notices, but identify the modified font separately.
    if record.nameID in {1, 3, 4, 6, 16, 18, 21, 25} or record.nameID >= 256:
        old = record.toUnicode()
        new = old.replace('NotoSansKR', 'AfterstrikeKorean').replace('Noto Sans KR', 'Afterstrike Korean')
        if old != new:
            record.string = new.encode(record.getEncoding())
font.flavor = 'woff2'
font.save('source/fonts/afterstrike-ko.woff2')
print(f'Embedded {len(chars)} Korean glyph mappings.')
