"""Inline the two fonts into ad 1 and write the single-file ad.

Usage: python3 tools/build.py <lilita.woff2> <nunito-800.woff2>
Fonts: npm packages @fontsource/lilita-one and @fontsource/nunito (SIL Open Font Licence).
"""
import base64
import pathlib
import sys

root = pathlib.Path(__file__).resolve().parent.parent / "ad1-starve-the-monster"
html = (root / "src/index.src.html").read_text()
for token, path in zip(("__LILITA__", "__NUNITO__"), sys.argv[1:3]):
    html = html.replace(token, base64.b64encode(pathlib.Path(path).read_bytes()).decode())
assert "__LILITA__" not in html and "__NUNITO__" not in html, "pass both font files"
(root / "index.html").write_text(html)
print(f"index.html {len(html) / 1024:.0f} KB (ad network limit 5 MB)")
