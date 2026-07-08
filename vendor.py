#!/usr/bin/env python3
"""OPTIONAL offline vendoring: downloads the pinned CDN engines into ./vendor/ .
Run once with network, then change the PIN constants in app.js to './vendor/...'
(paths printed below). Needed only for fully offline venues; GitHub Pages doesn't need it."""
import urllib.request, re, os
pins = re.findall(r'"(https://cdn\.jsdelivr\.net[^"]+)"', open("app.js").read())
pins += re.findall(r'href="(https://cdn\.jsdelivr\.net[^"]+)"', open("index.html").read())
os.makedirs("vendor", exist_ok=True)
for url in pins:
    name = url.split("/npm/")[1].replace("/", "_").replace("@", "").replace("+esm", "esm.js")
    dst = os.path.join("vendor", name)
    print(f"{url}\n  -> ./{dst}")
    urllib.request.urlretrieve(url, dst)
print("\nNOTE: ESM bundles may import further chunks; for full offline fidelity prefer\n"
      "`npm pack` of the four packages or a mirror on the uni server. This script covers\n"
      "the entry points and documents the pinned set.")
