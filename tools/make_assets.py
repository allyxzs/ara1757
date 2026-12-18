#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, deterministic): piste map slopes."""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACCENT = "#f87171"; TITLE = 'Ski and Snowboard Planner'
SUB = 'Snow, wind and lifts turned into a day of runs.'; N = "1757"
def rgb(h): return tuple(int(h[i:i+2], 16) for i in (1, 3, 5))
A = rgb(ACCENT); BG = rgb("#150a0a"); CARD = rgb("#301414"); TXT = rgb("#fff5f5"); MUT = rgb("#e0b3ab")
def font(s, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, s) if os.path.exists(p) else ImageFont.load_default()
VALS = [560, 700, 520, 460, 560, 700, 520, 460]
CARDS = [('Runs', '14'), ('Vertical', '6380 m'), ('Distance', '44.1 km')]
def frame(t=1.0):
    W, H = 1200, 750; im = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(im, "RGBA")
    for i in range(28):
        d.ellipse([-220+i*6, -260+i*4, 300-i*2, 250-i*2], fill=A+(7,))
    d.rounded_rectangle([48, 44, W-48, H-44], 32, fill=CARD+(238,), outline=A+(120,), width=2)
    d.text((88, 78), f"ARA {N}", font=font(26, True), fill=A)
    d.text((88, 116), TITLE, font=font(50, True), fill=TXT)
    d.text((88, 184), SUB, font=font(24), fill=MUT)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        x = W-330+i*78; d.rounded_rectangle([x, 78, x+62, 118], 20, fill=A+(255,) if i == 0 else (40, 40, 48, 255))
        d.text((x+16, 87), lab, font=font(20, True), fill=rgb("#450a0a") if i == 0 else TXT)
    d.polygon([(96,300),(360,238),(620,306),(880,232),(W-96,300),(W-96,562),(96,562)], fill=(255,255,255,10))
    shown = max(2, int(round(len(VALS)*t)))
    for i in range(shown):
        x = 150+i*(W-300)/(len(VALS)-1); drop = 70+190*VALS[i]/max(VALS)
        d.line([(x,282),(x+34,282+drop*0.55),(x+10,282+drop)], fill=A+(220,), width=7, joint="curve")
        d.ellipse([x-8,274,x+8,290], fill=(255,245,245))
        d.text((x-24,296+drop), f"{VALS[i]}m", font=font(19, True), fill=MUT)

    for i, (lab, val) in enumerate(CARDS):
        x = 88+i*348; d.rounded_rectangle([x, 612, x+316, 690], 20, fill=BG, outline=A+(110,))
        d.text((x+22, 626), lab, font=font(19), fill=MUT); d.text((x+22, 650), val, font=font(32, True), fill=TXT)
    return im
if __name__ == "__main__":
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(1.0).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(0.15+0.85*i/11) for i in range(12)] + [frame(1.0)]*4
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True, append_images=frames[1:], duration=140, loop=0)
    print("assets ok")
