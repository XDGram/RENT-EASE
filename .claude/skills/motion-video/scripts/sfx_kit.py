#!/usr/bin/env python3
"""Synthesize an original, royalty-free motion-design SFX kit (48 kHz stereo WAV).

Usage: sfx_kit.py <out_dir>

Sounds (modelled on the SFX map of the Motionstash reference; all generated from scratch):
  tick         short bright click (letter flicker, card swap, typing)
  pop          soft rounded pop (tile/card pop-in)
  type         tiny keyboard tick (typewriter, per character)
  hit          punchy low impact with short tail (hard cut on a stressed word)
  drop_hit     big broadband impact + 1.3 s tail (the "beat drop" cut)
  pulse_riser  2.6 s accelerating, rising bass pulse (build-up before a reveal)
  sub_drop     2 s descending sub boom 110 -> 38 Hz (transition into a new world)
  whoosh       0.45 s filtered-noise swoosh (whip pan / push-through)
  shimmer      airy high sparkle with 0.9 s decay (soft reveal, "feeling")
  blink        cartoon blink "bloop"
  zip_up       rising chirp sweep 0.35 s (action lines / logo morph)
"""
import os, sys, wave
import numpy as np

SR = 48000
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(SR * d)) / SR

def env(n, a=0.002, d=0.1):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(d, 1e-4))
    return e

def lp(x, cutoff):
    # one-pole low-pass (cutoff may be an array)
    c = np.broadcast_to(np.asarray(cutoff, dtype=float), x.shape)
    a = 1 - np.exp(-2 * np.pi * c / SR)
    y = np.zeros_like(x); s = 0.0
    for i in range(len(x)):
        s += a[i] * (x[i] - s); y[i] = s
    return y

def hp(x, cutoff):
    return x - lp(x, cutoff)

def sweep(f0, f1, d, curve=1.0):
    t = t_(d); f = f0 + (f1 - f0) * (t / d) ** curve
    return np.sin(2 * np.pi * np.cumsum(f) / SR)

def norm(x, peak=0.89):
    m = np.max(np.abs(x)) or 1
    return x / m * peak

def save(name, x, out, width=0.0):
    x = norm(x)
    if width:
        d = int(SR * 0.0007)
        l, r = x, np.concatenate([np.zeros(d), x[:-d]])
        st = np.stack([l * (1 - width / 2) + r * width / 2, r * (1 - width / 2) + l * width / 2], 1)
    else:
        st = np.stack([x, x], 1)
    fade = min(len(st), int(SR * 0.004))
    st[-fade:] *= np.linspace(1, 0, fade)[:, None]
    with wave.open(os.path.join(out, name + ".wav"), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())

def main(out):
    os.makedirs(out, exist_ok=True)
    noise = lambda d: rng.standard_normal(int(SR * d))

    # tick: bright filtered click with a little body
    d = 0.06; n = noise(d)
    tick = hp(n, 2500) * env(len(n), 0.0005, 0.006) + 0.4 * np.sin(2 * np.pi * 1900 * t_(d)) * env(len(n), 0.0005, 0.012)
    save("tick", tick, out)

    # type: tiny keyboard tick
    d = 0.05; n = noise(d)
    save("type", hp(n, 3500) * env(len(n), 0.0003, 0.004) + 0.25 * np.sin(2 * np.pi * 2600 * t_(d)) * env(len(n), 0.0003, 0.006), out)

    # pop: pitched-down sine bubble + click
    d = 0.14
    pop = sweep(900, 320, d, 0.5) * env(int(SR * d), 0.001, 0.035) + 0.15 * hp(noise(d), 3000) * env(int(SR * d), 0.0005, 0.004)
    save("pop", pop, out)

    # blink: cartoon bloop (up then down)
    d = 0.18; t = t_(d)
    f = 500 + 500 * np.sin(np.pi * t / d)
    save("blink", np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.004, 0.06), out)

    # hit: low thump + noise transient
    d = 0.6
    body = sweep(140, 48, d, 0.35) * env(int(SR * d), 0.001, 0.12)
    crack = lp(hp(noise(d), 800), 6000) * env(int(SR * d), 0.0005, 0.02)
    save("hit", body + 0.45 * crack, out, width=0.3)

    # drop_hit: big impact, broadband, long tail
    d = 1.6
    body = sweep(120, 40, d, 0.3) * env(int(SR * d), 0.001, 0.35)
    tail = lp(noise(d), np.linspace(9000, 600, int(SR * d))) * env(int(SR * d), 0.001, 0.4)
    save("drop_hit", body + 0.55 * tail, out, width=0.6)

    # pulse_riser: accelerating bass pulses rising in pitch and level
    d = 2.6; t = t_(d)
    rate = 5 + 7 * (t / d) ** 1.5            # 5 -> 12 pulses/s
    phase = np.cumsum(rate) / SR
    gate = (np.sin(2 * np.pi * phase) > 0.2).astype(float)
    gate = lp(gate, 60)
    tone = np.sin(2 * np.pi * np.cumsum(55 + 55 * (t / d) ** 2) / SR)
    air = lp(hp(noise(d), 2000), 8000) * (t / d) ** 3 * 0.25
    save("pulse_riser", (tone * gate + air) * (0.3 + 0.7 * (t / d)), out, width=0.4)

    # sub_drop: descending sub boom
    d = 2.0
    save("sub_drop", sweep(110, 38, d, 0.6) * env(int(SR * d), 0.003, 0.7) + 0.2 * lp(noise(d), 200) * env(int(SR * d), 0.002, 0.15), out)

    # whoosh: noise through a sweeping low-pass, swelling then fading
    d = 0.45; t = t_(d)
    shape = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2
    save("whoosh", lp(hp(noise(d), 300), 400 + 7000 * shape) * shape, out, width=0.8)

    # shimmer: airy sparkle
    d = 1.0
    sh = hp(noise(d), 6000) * env(int(SR * d), 0.02, 0.25)
    bells = sum(np.sin(2 * np.pi * f * t_(d)) * env(int(SR * d), 0.002, 0.3 + 0.1 * k)
                for k, f in enumerate([2093, 2637, 3136, 4186]))
    save("shimmer", 0.6 * sh + 0.15 * bells, out, width=0.8)

    # zip_up: rising chirps
    d = 0.35
    z = sweep(700, 3200, d, 1.4) * env(int(SR * d), 0.005, 0.2)
    save("zip_up", z + 0.2 * hp(noise(d), 5000) * env(int(SR * d), 0.005, 0.08), out, width=0.5)
    print("wrote", sorted(os.listdir(out)))

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "sfx")
