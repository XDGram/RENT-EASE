#!/usr/bin/env bash
# Text-to-speech via the ai33.pro v3 API (ElevenLabs voices).
# Usage: bash tts.sh "Your text" out.mp3
# Key: env AI33_KEY, else ~/.config/ai33/key. Never hard-code or commit the key.
# Env: VOICE (default Bella elevenlabs_hpp4J3VqNfWAUOO0d1Us), SPEED (default 1)
set -euo pipefail
KEY="${AI33_KEY:-$(cat ~/.config/ai33/key 2>/dev/null || true)}"
[ -z "$KEY" ] && { echo "No ai33 key: set AI33_KEY or write it to ~/.config/ai33/key (chmod 600)" >&2; exit 2; }
VOICE="${VOICE:-elevenlabs_hpp4J3VqNfWAUOO0d1Us}"
TEXT="$1"; OUT="${2:-out.mp3}"
json() { python3 -c "import sys,json;d=json.load(sys.stdin);print($1)" 2>/dev/null || true; }
for try in 1 2 3; do
  TID=$(curl -s -X POST https://api.ai33.pro/v3/text-to-speech -H "xi-api-key: $KEY" \
    --form-string "text=$TEXT" --form-string "voice_id=$VOICE" --form-string "speed=${SPEED:-1}" \
    | json "d.get('task_id','')")
  [ -z "$TID" ] && { sleep 3; continue; }
  R=""
  for i in $(seq 90); do
    sleep 2
    R=$(curl -s "https://api.ai33.pro/v1/task/$TID" -H "xi-api-key: $KEY")
    ST=$(echo "$R" | json "d.get('status')")
    { [ "$ST" = done ] || [ "$ST" = failed ]; } && break
  done
  URL=$(echo "$R" | json "(d.get('metadata') or {}).get('audio_url','')")
  [ -n "$URL" ] && curl -s -o "$OUT" "$URL" && echo "saved $OUT" && exit 0
  sleep 3
done
echo "failed" >&2; exit 1
