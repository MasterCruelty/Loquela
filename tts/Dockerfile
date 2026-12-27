# Local voices: Piper with one voice per language, served by tts/server.py.
# Built for amd64 and arm64 (Apple Silicon): piper-tts and onnxruntime ship wheels for both.

FROM python:3.12-slim

# Voices to download at build time, "language=voice". Cimbrian has no synthetic voice.
# Other voices: https://huggingface.co/rhasspy/piper-voices (e.g. de_DE-thorsten-high, es_MX-ald-medium,
# fr_FR-upmc-medium, ru_RU-dmitri-medium).
ARG VOICES=de=de_DE-thorsten-medium,es=es_ES-davefx-medium,fr=fr_FR-siwis-medium,ru=ru_RU-irina-medium
ARG VOICE_BASE_URL=https://huggingface.co/rhasspy/piper-voices/resolve/main

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    PIPER_VOICES=${VOICES} \
    PORT=5002

RUN pip install "piper-tts==1.8.0"

# Download every voice and check that it loads (the slim image has no curl: Python does it).
COPY fetch_voices.py /app/fetch_voices.py
RUN VOICES="${VOICES}" VOICE_BASE_URL="${VOICE_BASE_URL}" python /app/fetch_voices.py && ls -l /voices

COPY server.py /app/server.py

RUN useradd --system --uid 10001 --no-create-home tts
USER tts

EXPOSE 5002
HEALTHCHECK --interval=15s --timeout=3s --start-period=20s --retries=5 \
  CMD python -c "import urllib.request,sys; sys.exit(0 if urllib.request.urlopen('http://127.0.0.1:5002/health', timeout=2).status == 200 else 1)"

CMD ["python", "/app/server.py"]
