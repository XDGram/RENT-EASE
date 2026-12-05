#!/usr/bin/env python3
"""Sample colours from a frame.

Usage:
  sample_colors.py <image> x,y [x,y ...]     average 20x20 patch at each point -> hex
  sample_colors.py <image> --top 8            most common colours (quantised) in the frame
"""
import sys
from collections import Counter
from PIL import Image

img = Image.open(sys.argv[1]).convert("RGB")
w, h = img.size
hexify = lambda c: "#%02X%02X%02X" % c

if sys.argv[2] == "--top":
    k = int(sys.argv[3]) if len(sys.argv) > 3 else 8
    small = img.resize((min(w, 320), int(h * min(w, 320) / w)))
    q = Counter((r // 8 * 8, g // 8 * 8, b // 8 * 8) for r, g, b in (small.get_flattened_data() if hasattr(small, "get_flattened_data") else small.getdata()))
    total = sum(q.values())
    for c, n in q.most_common(k):
        print(f"{hexify(c)}  {100 * n / total:5.1f}%")
else:
    for pt in sys.argv[2:]:
        x, y = map(int, pt.split(","))
        box = img.crop((max(0, x - 10), max(0, y - 10), min(w, x + 10), min(h, y + 10)))
        px = list(box.get_flattened_data() if hasattr(box, "get_flattened_data") else box.getdata())
        avg = tuple(sum(p[i] for p in px) // len(px) for i in range(3))
        print(f"({x},{y}) {hexify(avg)} rgb{avg}")
