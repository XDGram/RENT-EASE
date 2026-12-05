#!/usr/bin/env bash
# Extract everything needed to analyse a reference video frame by frame.
# Usage: analyze_video.sh <video> <out_dir> [sheet_cols=5] [sheet_rows=6] [scene_threshold=0.25]
# Produces:
#   out/probe.txt          container/stream facts (fps, size, duration, audio)
#   out/frames/f%04d.png   every frame at 480px wide (for close inspection)
#   out/sheets/sNN.png     numbered contact sheets (frame number + timestamp burned in)
#   out/cuts.txt           hard-cut timestamps from ffmpeg scene detection
#   out/full/              (empty) – grab full-res key frames with keyframe.sh
set -euo pipefail
IN="$1"; OUT="$2"; COLS="${3:-5}"; ROWS="${4:-6}"; THR="${5:-0.25}"
mkdir -p "$OUT/frames" "$OUT/sheets" "$OUT/full"

ffprobe -v error -show_format -show_streams "$IN" \
  | grep -E "codec_name|^width|^height|r_frame_rate|avg_frame_rate|^duration=|nb_frames|sample_rate|channels|bit_rate|handler_name" \
  > "$OUT/probe.txt"
cat "$OUT/probe.txt"

ffmpeg -v error -y -i "$IN" -vf "scale=480:-2" "$OUT/frames/f%04d.png"
N=$(ls "$OUT/frames" | wc -l)
PER=$((COLS*ROWS)); SHEETS=$(( (N+PER-1)/PER ))
ffmpeg -v error -y -i "$IN" -vf "scale=480:-2,drawtext=text='%{n}  %{pts\:hms}':x=6:y=6:fontsize=18:fontcolor=red:box=1:boxcolor=white@0.8,tile=${COLS}x${ROWS}" \
  -frames:v "$SHEETS" "$OUT/sheets/s%02d.png"

ffmpeg -v info -i "$IN" -an -vf "select='gt(scene,$THR)',showinfo" -f null - 2>&1 \
  | grep showinfo | grep -oE "pts_time:[0-9.]+" | cut -d: -f2 > "$OUT/cuts.txt" || true

echo "frames: $N   contact sheets: $SHEETS ($PER frames each)   cuts (> $THR): $(tr '\n' ' ' < "$OUT/cuts.txt")"
echo "Next: Read every sheet in $OUT/sheets in order; then keyframe.sh for full-res detail."
