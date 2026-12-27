"""Download the Piper voices named in VOICES ("de=de_DE-thorsten-medium es=…") into /voices.

The URL of a voice follows the layout of the rhasspy/piper-voices repository:
<base>/<family>/<locale>/<speaker>/<quality>/<voice>.onnx (es/es_ES/davefx/medium/es_ES-davefx-medium.onnx).
Run at image build time; fails the build if a voice cannot be downloaded or loaded.
"""

import os
import re
import sys
import urllib.request

from piper import PiperVoice

base = os.environ.get("VOICE_BASE_URL", "https://huggingface.co/rhasspy/piper-voices/resolve/main").rstrip("/")
spec = os.environ.get("VOICES", "")
os.makedirs("/voices", exist_ok=True)

for item in re.split(r"[,\s]+", spec.strip()):
    if "=" not in item:
        continue
    lang, name = item.split("=", 1)
    locale, speaker, quality = name.split("-", 2)
    family = locale.split("_")[0]
    for suffix in (".onnx", ".onnx.json"):
        url = f"{base}/{family}/{locale}/{speaker}/{quality}/{name}{suffix}?download=true"
        target = f"/voices/{name}{suffix}"
        print(f"{lang}: {url}", flush=True)
        try:
            urllib.request.urlretrieve(url, target)
        except Exception as error:  # noqa: BLE001
            sys.exit(f"cannot download {url}: {error}")
    PiperVoice.load(f"/voices/{name}.onnx")
    print(f"{lang}: {name} ok", flush=True)
