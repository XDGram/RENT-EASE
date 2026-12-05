#!/usr/bin/env bash
# Grab full-resolution frames by frame number and tile them 2x2 for inspection.
# Usage: keyframe.sh <video> <out_dir> <frame> [frame ...]
set -euo pipefail
IN="$1"; OUT="$2"; shift 2
mkdir -p "$OUT/full"
for n in "$@"; do
  ffmpeg -v error -y -i "$IN" -vf "select=eq(n\,$n)" -frames:v 1 "$OUT/full/k$n.png"
  echo "$OUT/full/k$n.png"
done
