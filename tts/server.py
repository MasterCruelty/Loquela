"""Local text-to-speech server for Loquela: one Piper voice per language.

A tiny HTTP server around Piper (https://github.com/OHF-Voice/piper1-gpl). It listens on the
internal Docker network only; nginx forwards /api/tts to it.

    GET  /health                 -> 200 {"status": "ok", "voices": {"de": "...", ...}}
    GET  /health?lang=es         -> 200 when a Spanish voice is installed, else 404
    POST /tts  {"text": "...", "rate": 1.0, "lang": "de"}  -> audio/wav

Voices come from PIPER_VOICES, "lang=path" pairs separated by commas or spaces
(de=/voices/de_DE-thorsten-medium.onnx,es=/voices/es_ES-davefx-medium.onnx), or bare voice names
found in /voices (de=de_DE-thorsten-medium es=es_ES-davefx-medium). Each is loaded the
first time it is needed, so starting is quick and unused languages cost no memory.

Only standard-library HTTP: no web framework to install or keep updated.
"""

from __future__ import annotations

import io
import json
import logging
import os
import re
import threading
import wave
from collections import OrderedDict
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

from piper import PiperVoice, SynthesisConfig

PORT = int(os.environ.get("PORT", "5002"))
MAX_TEXT = int(os.environ.get("MAX_TEXT", "400"))
CACHE_SIZE = int(os.environ.get("CACHE_SIZE", "800"))
DEFAULT_LANG = os.environ.get("DEFAULT_LANG", "de")

logging.basicConfig(level=logging.INFO, format="%(asctime)s tts %(levelname)s %(message)s")
log = logging.getLogger("tts")


def parse_voices(spec: str) -> dict[str, str]:
    """Parse "de=/a.onnx, es=/b.onnx" into {"de": "/a.onnx", "es": "/b.onnx"}."""
    out: dict[str, str] = {}
    for item in re.split(r"[,\s]+", spec.strip()):
        if "=" in item:
            lang, path = item.split("=", 1)
            if lang and path:
                path = path.strip()
                # A bare voice name (de_DE-thorsten-medium) lives in /voices.
                out[lang.strip()] = path if path.endswith(".onnx") else f"/voices/{path}.onnx"
    return out


# PIPER_VOICE (one German voice) is still read, for an image built before the app was multilingual.
VOICE_PATHS = parse_voices(os.environ.get("PIPER_VOICES", "")) or {DEFAULT_LANG: os.environ.get("PIPER_VOICE", "/voices/de_DE-thorsten-medium.onnx")}
VOICE_PATHS = {lang: path for lang, path in VOICE_PATHS.items() if os.path.exists(path)}
log.info("voices: %s", ", ".join(f"{k}={os.path.basename(v)}" for k, v in VOICE_PATHS.items()) or "none")

VOICES: dict[str, PiperVoice] = {}
# Piper models are not safe to run from several threads at once: one synthesis at a time per voice.
LOCKS = {lang: threading.Lock() for lang in VOICE_PATHS}
LOAD_LOCK = threading.Lock()
CACHE: "OrderedDict[tuple[str, str, float], bytes]" = OrderedDict()
CACHE_LOCK = threading.Lock()


def voice(lang: str) -> PiperVoice:
    """Return the voice of `lang`, loading it the first time."""
    with LOAD_LOCK:
        if lang not in VOICES:
            log.info("loading voice %s", VOICE_PATHS[lang])
            VOICES[lang] = PiperVoice.load(VOICE_PATHS[lang])
            log.info("voice %s ready", lang)
        return VOICES[lang]


def synthesize(text: str, rate: float, lang: str) -> bytes:
    """Return a WAV clip of `text` in `lang`, spoken `rate` times the normal speed (cached)."""
    key = (lang, text, round(rate, 2))
    with CACHE_LOCK:
        if key in CACHE:
            CACHE.move_to_end(key)
            return CACHE[key]
    v = voice(lang)
    with LOCKS[lang]:
        buffer = io.BytesIO()
        with wave.open(buffer, "wb") as wav:
            # length_scale > 1 is slower: the inverse of the rate.
            v.synthesize_wav(text, wav, syn_config=SynthesisConfig(length_scale=1.0 / rate))
        data = buffer.getvalue()
    with CACHE_LOCK:
        CACHE[key] = data
        while len(CACHE) > CACHE_SIZE:
            CACHE.popitem(last=False)
    return data


class Handler(BaseHTTPRequestHandler):
    server_version = "loquela-tts"

    def _send(self, status: int, body: bytes, content_type: str) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _json(self, status: int, payload: dict) -> None:
        self._send(status, json.dumps(payload).encode(), "application/json")

    def do_GET(self) -> None:  # noqa: N802 (http.server naming)
        url = urlparse(self.path)
        if url.path.rstrip("/") not in ("/health", "/tts/health"):
            self._json(404, {"error": "not found"})
            return
        lang = parse_qs(url.query).get("lang", [None])[0]
        if lang and lang not in VOICE_PATHS:
            self._json(404, {"status": "no voice", "lang": lang})
            return
        self._json(200, {"status": "ok", "voices": {k: os.path.basename(v) for k, v in VOICE_PATHS.items()}})

    def do_POST(self) -> None:  # noqa: N802
        if urlparse(self.path).path.rstrip("/") != "/tts":
            self._json(404, {"error": "not found"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > 8192:
                raise ValueError("bad length")
            payload = json.loads(self.rfile.read(length))
            text = str(payload.get("text", "")).strip()
            rate = float(payload.get("rate", 1.0))
            lang = str(payload.get("lang", DEFAULT_LANG))
        except (ValueError, json.JSONDecodeError):
            self._json(400, {"error": "invalid request"})
            return
        if not text or len(text) > MAX_TEXT:
            self._json(400, {"error": f"text must be 1-{MAX_TEXT} characters"})
            return
        if lang not in VOICE_PATHS:
            self._json(404, {"error": f"no voice for {lang}"})
            return
        rate = min(1.5, max(0.5, rate))
        try:
            audio = synthesize(text, rate, lang)
        except Exception:  # noqa: BLE001 - report any engine failure as 500
            log.exception("synthesis failed")
            self._json(500, {"error": "synthesis failed"})
            return
        self._send(200, audio, "audio/wav")

    def log_message(self, fmt: str, *args) -> None:  # quieter access log
        log.debug(fmt, *args)


if __name__ == "__main__":
    # Load the default voice now, so the first German word plays at once.
    if DEFAULT_LANG in VOICE_PATHS:
        voice(DEFAULT_LANG)
    server = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    log.info("listening on :%d", PORT)
    server.serve_forever()
