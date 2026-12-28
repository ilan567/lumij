"""Prépare une photo pour LumiJ : python3 tools/photos.py <source.jpg> <id> [x0 y0 x1 y1 en %]
Écrit images/<id>.webp (1600 px) et images/<id>-p.webp (800 px). Ajouter ensuite la ligne dans js/photos.js et sw.js."""
import io, sys
from PIL import Image, ImageCms, ImageOps
src, nom, *c = sys.argv[1:]
im = ImageOps.exif_transpose(Image.open(src))
if im.info.get('icc_profile'):
    try: im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(im.info['icc_profile'])), ImageCms.createProfile('sRGB'), outputMode='RGB')
    except ImageCms.PyCMSError: pass
im = im.convert('RGB')
if c: im = im.crop([round(float(v) / 100 * (im.width, im.height)[i % 2]) for i, v in enumerate(c)])
for suffixe, cote in (('', 1600), ('-p', 800)):
    x = im.copy(); x.thumbnail((cote, cote * 1.25), Image.LANCZOS); x.save(f'images/{nom}{suffixe}.webp', quality=78, method=5); print(nom + suffixe, x.size)
