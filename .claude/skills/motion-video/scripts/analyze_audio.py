#!/usr/bin/env python3
"""Measure a video's audio track: loudness curve, transient onsets, brightness, and
(optionally) a word-timed transcript of any voiceover.

Usage:
  analyze_audio.py <video> [--transcribe] [--model small.en]

Needs ffmpeg + numpy. --transcribe needs faster-whisper; install it in a venv:
  python3 -m venv /tmp/fw && /tmp/fw/bin/pip install faster-whisper numpy
  /tmp/fw/bin/python analyze_audio.py ref.mp4 --transcribe
(The model downloads from Hugging Face on first use.)

What it can NOT tell you: what the music sounds like, instrument/genre, voice character,
or which transients are music vs. sound effects. Report those as undetermined.
"""
import subprocess, sys
import numpy as np

src = sys.argv[1]
transcribe = "--transcribe" in sys.argv
model = sys.argv[sys.argv.index("--model") + 1] if "--model" in sys.argv else "small.en"

def decode(sr):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", str(sr), "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768

sr = 22050
a = decode(sr)
if len(a) == 0:
    sys.exit("No audio track.")

# Loudness, 0.1 s windows
hop = int(sr * 0.1)
rms = [20 * np.log10(np.sqrt(np.mean(a[i:i + hop] ** 2)) + 1e-9) for i in range(0, len(a) - hop, hop)]
print("RMS dBFS per 0.1 s (row = 1 s):")
for i in range(0, len(rms), 10):
    print(f"{i / 10:5.1f}s " + " ".join(f"{v:5.0f}" for v in rms[i:i + 10]))

# Onsets via spectral flux
n, h = 1024, 256
win = np.hanning(n)
S = np.array([np.abs(np.fft.rfft(a[i:i + n] * win)) for i in range(0, len(a) - n, h)])
flux = np.maximum(0, np.diff(S, axis=0)).sum(1)
thr = np.median(flux) + 2.5 * np.std(flux)
onsets, last = [], -1.0
for i, v in enumerate(flux):
    t = (i + 1) * h / sr
    if v > thr and flux[max(0, i - 3):i + 4].max() == v and t - last > 0.12:
        onsets.append(round(t, 2)); last = t
print("\nTransient onsets (s):", onsets)

# Brightness / low-end per second
freqs = np.fft.rfftfreq(n, 1 / sr)
print("\nPer second: spectral centroid (brightness) and share of energy < 150 Hz (bass/risers):")
for s in range(int(len(a) / sr) + 1):
    seg = S[int(s * sr / h):int((s + 1) * sr / h)]
    if len(seg) == 0:
        break
    m = seg.mean(0)
    print(f"{s:3d}s  centroid {(m * freqs).sum() / m.sum():6.0f} Hz   low {m[freqs < 150].sum() / m.sum():.2f}")

# Rough periodicity (unreliable when SFX/VO dominate — say so in the report)
f = flux - flux.mean()
ac = np.correlate(f, f, "full")[len(f) - 1:]
lags = np.arange(len(ac)) / (sr / h)
rng = (lags > 0.3) & (lags < 1.5)
L = lags[rng][np.argmax(ac[rng])]
print(f"\nStrongest periodicity {L:.3f} s (~{60 / L:.0f} BPM or a multiple) — treat as a hint only.")

if transcribe:
    from faster_whisper import WhisperModel
    audio16 = decode(16000)
    segs, _ = WhisperModel(model, device="cpu", compute_type="int8").transcribe(audio16, word_timestamps=True)
    print("\nVoiceover transcript (word timings ±~0.1 s):")
    for s in segs:
        print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text.strip()}  (no_speech={s.no_speech_prob:.2f})")
        print("    " + " ".join(f"{w.word.strip()}@{w.start:.2f}" for w in s.words))
