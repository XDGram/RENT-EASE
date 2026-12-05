#!/usr/bin/env python3
"""Build public/audio/mix.wav (+ stems) from audio_timeline.json. Run from video/."""
import json, subprocess, wave
import numpy as np
SR = 48000
tl = json.load(open("audio_timeline.json")); L = int(tl["length"] * SR)
db = lambda d: 10 ** (d / 20)
def ld(f):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "2", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, dtype=np.int16).reshape(-1, 2).astype(float) / 32768
def place(tr, x, t, g=1.0):
    i = int(round(t * SR)); n = min(len(x), L - i)
    if n > 0: tr[i:i + n] += x[:n] * g

# voice: one natural take, silence inserted only inside existing pauses
v = tl["vo"]; x = ld(v["file"]); x = x / np.abs(x).max() * db(-2)
parts, last = [], 0
for at, gap in v["gaps"]:
    i = int(at * SR); parts += [x[last:i], np.zeros((int(gap * SR), 2))]; last = i
parts.append(x[last:]); x = np.concatenate(parts)
vo = np.zeros((L, 2)); place(vo, x, v["start"])
act = np.sqrt(np.convolve((vo ** 2).mean(1), np.ones(2400) / 2400, "same")) > 0.01
k = int(0.35 * SR); duck = np.clip(np.convolve(act.astype(float), np.ones(k) / k, "same") * 1.6, 0, 1)

# music: beat-aligned segments with 15 ms crossfades
m = tl["music"]; song = ld(m["file"]); mus = np.zeros((L, 2)); xf = int(0.015 * SR)
for s in m["segments"]:
    a, b = s["film"]; i0 = int((s["song_start"] - m["file_start"]) * SR)
    n = int((b - a) * SR) + xf; seg = song[i0:i0 + n].copy()
    seg[:xf] *= np.linspace(0, 1, xf)[:, None]; seg[-xf:] *= np.linspace(1, 0, xf)[:, None]
    place(mus, seg, a)
tt = np.arange(L) / SR
if "full_song" in m:
    fs = m["full_song"]; fx = ld(fs["file"])[int(fs["song_start"] * SR):]; xfn = int(fs["xfade"] * SR)
    fx = fx.copy(); fx[:xfn] *= np.linspace(0, 1, xfn)[:, None]
    i5 = int(fs["film_start"] * SR); mus[i5:i5 + xfn] *= np.linspace(1, 0, xfn)[:, None]; mus[i5 + xfn:] = 0
    place(mus, fx, fs["film_start"])
if "intro_boost" in m:
    tb, gdb = m["intro_boost"]; mus *= np.where(tt < tb, db(gdb), 1.0)[:, None]
if "vocal_layer" in m:
    vl = m["vocal_layer"]; vx = ld(vl["file"]); a, b = vl["enter"]
    vtr = np.zeros((L, 2)); place(vtr, vx, vl["film_offset"])
    vtr *= np.clip((tt - a) / (b - a), 0, 1)[:, None]; mus += vtr
a, b = m["fade_in"]; g = np.clip((tt - a) / max(b - a, 1e-3), 0, 1)
a, b = m["fade_out"]; g *= np.clip((b - tt) / (b - a), 0, 1) ** 1.3
mus *= (g * db(m["bed_db"]) * db(m["duck_db"] * duck))[:, None]

sfx = np.zeros((L, 2))
for t, n, d, *_ in tl["sfx"]: place(sfx, ld(f"public/sfx/{n}.wav"), t, db(d))

mix = vo + mus + sfx; s = 0.89 / np.abs(mix).max()
def w(name, y):
    with wave.open("public/audio/" + name, "wb") as f:
        f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR)
        f.writeframes((np.clip(y * s, -1, 1) * 32767).astype(np.int16).tobytes())
for name, y in [("vo_track.wav", vo), ("music_track.wav", mus), ("sfx_track.wav", sfx), ("mix_raw.wav", mix)]: w(name, y)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "public/audio/mix_raw.wav", "-af", "loudnorm=I=-14:TP=-1:LRA=11", "-ar", "48000", "public/audio/mix.wav"], check=True)
print("mix.wav built,", tl["length"], "s")
