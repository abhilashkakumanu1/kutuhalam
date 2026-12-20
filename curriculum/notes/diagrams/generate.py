#!/usr/bin/env python3
"""Generates every SVG diagram used in curriculum/notes/*.md.

Run from anywhere:  python3 curriculum/notes/diagrams/generate.py
All numbers in charts are computed here, not typed in, so they always match the text.
"""
import math
import os

OUT = os.path.dirname(os.path.abspath(__file__))
INK, MUT, GRID = "#1f1a2e", "#5b5468", "#e8e1d4"
TUR, CHI, LEAF, PEA, IND, SKY, PAPER = "#f6b40e", "#e2552d", "#2f8f4e", "#0e7c86", "#4b3fa8", "#cfe8f3", "#fff6e6"
F = 'font-family="Nunito, Helvetica, Arial, sans-serif"'


def svg(name, w, h, label, body):
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{label}">',
         f'<rect width="{w}" height="{h}" fill="#fff"/>'] + body + ["</svg>"]
    with open(os.path.join(OUT, name), "w") as f:
        f.write("\n".join(s))
    print("wrote", name)


def text(x, y, t, size=13, anchor="start", weight=400, fill=INK, extra=""):
    return f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" font-size="{size}" font-weight="{weight}" fill="{fill}" {F} {extra}>{t}</text>'


def line(x1, y1, x2, y2, stroke=INK, w=2, extra=""):
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{stroke}" stroke-width="{w}" stroke-linecap="round" {extra}/>'


def legend(x, y, color, label):
    return f'<rect x="{x}" y="{y}" width="14" height="14" fill="{color}" stroke="{INK}"/>' + text(x + 20, y + 12, label)


# ---------------------------------------------------------------- F4 charts
def f4_simple_vs_compound():
    W, H, L, R, T, B = 640, 360, 64, 20, 40, 56
    pw, ph, ymax = W - L - R, H - T - B, 2800
    y = lambda v: T + ph - v / ymax * ph
    b = []
    for v in range(0, 2801, 500):
        b += [line(L, y(v), W - R, y(v), GRID, 1), text(L - 8, y(v) + 4, f"₹{v:,}", 12, "end", fill=MUT)]
    gw = pw / 11
    bw = gw * 0.36
    for yr in range(11):
        simple, comp = 1000 + 100 * yr, 1000 * 1.1 ** yr
        x0 = L + yr * gw + gw * 0.12
        b.append(f'<rect x="{x0:.1f}" y="{y(simple):.1f}" width="{bw:.1f}" height="{y(0)-y(simple):.1f}" fill="{TUR}" stroke="{INK}"/>')
        b.append(f'<rect x="{x0+bw:.1f}" y="{y(comp):.1f}" width="{bw:.1f}" height="{y(0)-y(comp):.1f}" fill="{CHI}" stroke="{INK}"/>')
        b.append(text(x0 + bw, H - B + 18, yr, 12, "middle"))
    final = round(1000 * 1.1 ** 10)
    b.append(text(L + pw / 2, H - 12, "Years", 13, "middle", fill=MUT))
    b.append(f'<rect x="{L+8}" y="12" width="14" height="14" fill="{TUR}" stroke="{INK}"/>')
    b.append(text(L + 28, 24, 'Simple: +₹100 a year → <tspan font-weight="700">₹2,000</tspan>'))
    b.append(f'<rect x="{L+270}" y="12" width="14" height="14" fill="{CHI}" stroke="{INK}"/>')
    b.append(text(L + 290, 24, f'Compound: +10% of what you have → <tspan font-weight="700" fill="{CHI}">₹{final:,}</tspan>'))
    svg("f4-simple-vs-compound.svg", W, H, f"Bar chart: 1000 rupees at 10 percent for 10 years. Simple interest reaches 2000; compound reaches {final}.", b)


def f4_emi_split():
    P, r, n = 100000, 0.01, 12
    emi = P * r * (1 + r) ** n / ((1 + r) ** n - 1)
    bal, rows = P, []
    for m in range(1, n + 1):
        i = bal * r
        pr = emi - i
        bal -= pr
        rows.append((m, i, pr))
    W, H, L, R, T, B = 640, 330, 64, 20, 44, 52
    pw, ph, ymax = W - L - R, H - T - B, 9000
    y = lambda v: T + ph - v / ymax * ph
    b = []
    for v in range(0, 9001, 2000):
        b += [line(L, y(v), W - R, y(v), GRID, 1), text(L - 8, y(v) + 4, f"₹{v:,}", 12, "end", fill=MUT)]
    gw = pw / 12
    bw = gw * 0.62
    for m, i, pr in rows:
        x0 = L + (m - 1) * gw + (gw - bw) / 2
        b.append(f'<rect x="{x0:.1f}" y="{y(pr):.1f}" width="{bw:.1f}" height="{y(0)-y(pr):.1f}" fill="{LEAF}" stroke="{INK}"/>')
        b.append(f'<rect x="{x0:.1f}" y="{y(pr+i):.1f}" width="{bw:.1f}" height="{y(pr)-y(pr+i):.1f}" fill="{CHI}" stroke="{INK}"/>')
        b.append(text(x0 + bw / 2, H - B + 18, m, 12, "middle"))
    b.append(text(L + pw / 2, H - 10, "Month", 13, "middle", fill=MUT))
    b.append(text(L + (gw - bw) / 2, y(emi) - 6, f"₹{rows[0][1]:,.0f} interest", 11, weight=700, fill=CHI))
    b.append(text(L + 12 * gw - (gw - bw) / 2, y(emi) - 6, f"₹{rows[-1][1]:,.0f} interest", 11, "end", 700, CHI))
    b += [legend(L + 8, 12, CHI, "Interest part"), legend(L + 150, 12, LEAF, "Repays the loan itself (principal)")]
    svg("f4-emi-split.svg", W, H, f"Stacked bars: each monthly EMI of {emi:,.0f} rupees. Interest part falls from {rows[0][1]:,.0f} in month 1 to {rows[-1][1]:,.0f} in month 12; principal part rises.", b)


# ---------------------------------------------------------------- F5
def f5_risk_return():
    W, H, L, B, T, R = 640, 380, 70, 60, 30, 30
    x0, y0, x1, y1 = L, H - B, W - R, T
    b = [line(x0, y0, x1, y0, INK, 2.5), line(x0, y0, x0, y1, INK, 2.5),
         f'<path d="M{x1},{y0} l-10,-6 v12 z" fill="{INK}"/>', f'<path d="M{x0},{y1} l-6,10 h12 z" fill="{INK}"/>',
         text((x0 + x1) / 2, H - 20, "Risk: how uncertain the result is →", 14, "middle", 700),
         text(24, (y0 + y1) / 2, "Possible return →", 14, "middle", 700, extra=f'transform="rotate(-90 24 {(y0+y1)/2})"')]
    b.append(f'<path d="M{x0+40},{y0-30} Q{(x0+x1)/2},{(y0+y1)/2+40} {x1-50},{y1+30}" fill="none" stroke="{GRID}" stroke-width="18" stroke-linecap="round"/>')
    pts = [("Fixed deposit", 0.12, 0.14, LEAF, "Very low risk, steady"), ("Gold", 0.40, 0.38, TUR, "Moves with world events"),
           ("Mutual fund (index)", 0.62, 0.60, PEA, "Spread over many companies"), ("One company's shares", 0.86, 0.86, CHI, "Can rise or fall a lot")]
    for name, rx, ry, c, note in pts:
        cx, cy = x0 + rx * (x1 - x0), y0 - ry * (y0 - y1)
        b.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="11" fill="{c}" stroke="{INK}" stroke-width="2"/>')
        anchor = "end" if rx > 0.8 else "start"
        dx = -18 if anchor == "end" else 18
        b.append(text(cx + dx, cy - 2, name, 14, anchor, 800))
        b.append(text(cx + dx, cy + 15, note, 12, anchor, fill=MUT))
    b.append(text(x1, y0 - 8, "General pattern, not exact positions", 11, "end", fill=MUT))
    svg("f5-risk-return.svg", W, H, "Risk-return chart. Fixed deposit at low risk and low return; gold in the middle; an index mutual fund higher; one company's shares at the top right.", b)


# ---------------------------------------------------------------- circuit symbols
def resistor_h(x, y, length=70, label=""):
    """Horizontal zigzag resistor from (x,y) to (x+length,y)."""
    lead = (length - 40) / 2
    pts = [(x, y), (x + lead, y)]
    for k in range(6):
        pts.append((x + lead + 40 * (k + 0.5) / 6, y + (-8 if k % 2 == 0 else 8)))
    pts += [(x + lead + 40, y), (x + length, y)]
    d = "M" + " L".join(f"{a:.1f},{b:.1f}" for a, b in pts)
    out = [f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linejoin="round"/>']
    if label:
        out.append(text(x + length / 2, y - 14, label, 13, "middle", 700))
    return out


def resistor_v(x, y, length=70, label="", label_side="right"):
    lead = (length - 40) / 2
    pts = [(x, y), (x, y + lead)]
    for k in range(6):
        pts.append((x + (-8 if k % 2 == 0 else 8), y + lead + 40 * (k + 0.5) / 6))
    pts += [(x, y + lead + 40), (x, y + length)]
    d = "M" + " L".join(f"{a:.1f},{b:.1f}" for a, b in pts)
    out = [f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linejoin="round"/>']
    if label:
        out.append(text(x + (16 if label_side == "right" else -16), y + length / 2 + 5, label, 13, "start" if label_side == "right" else "end", 700))
    return out


def led(x, y, direction="right", size=22, label="LED"):
    """LED from (x,y) along direction; returns parts and end point."""
    s = size
    out = []
    if direction == "right":
        out.append(line(x, y, x + 10, y, INK, 2.2))
        out.append(f'<path d="M{x+10},{y-s/2} L{x+10+s},{y} L{x+10},{y+s/2} Z" fill="{CHI}" stroke="{INK}" stroke-width="2"/>')
        out.append(line(x + 10 + s, y - s / 2, x + 10 + s, y + s / 2, INK, 2.5))
        out.append(line(x + 10 + s, y, x + 20 + s, y, INK, 2.2))
        ax, ay = x + 14 + s / 2, y - s / 2 - 2
        for k in (0, 9):
            out.append(f'<path d="M{ax+k},{ay} l7,-9" stroke="{CHI}" stroke-width="1.8" fill="none"/><path d="M{ax+k+7},{ay-9} l-5,1 l3,3 z" fill="{CHI}"/>')
        if label:
            out.append(text(x + 10 + s / 2, y + s / 2 + 18, label, 13, "middle", 700))
        return out, (x + 20 + s, y)
    else:  # down
        out.append(line(x, y, x, y + 10, INK, 2.2))
        out.append(f'<path d="M{x-s/2},{y+10} L{x},{y+10+s} L{x+s/2},{y+10} Z" fill="{CHI}" stroke="{INK}" stroke-width="2"/>')
        out.append(line(x - s / 2, y + 10 + s, x + s / 2, y + 10 + s, INK, 2.5))
        out.append(line(x, y + 10 + s, x, y + 20 + s, INK, 2.2))
        ax, ay = x + s / 2 + 2, y + 14 + s / 2
        for k in (0, 9):
            out.append(f'<path d="M{ax},{ay+k} l9,-7" stroke="{CHI}" stroke-width="1.8" fill="none"/><path d="M{ax+9},{ay+k-7} l-1,5 l-3,-3 z" fill="{CHI}"/>')
        if label:
            out.append(text(x + s / 2 + 18, y + 10 + s / 2 + 18, label, 13, "start", 700))
        return out, (x, y + 20 + s)


def battery_v(x, y_top, y_bot, label="5 V"):
    mid = (y_top + y_bot) / 2
    return [line(x, y_top, x, mid - 6, INK, 2.2), line(x - 16, mid - 6, x + 16, mid - 6, INK, 3),
            line(x - 8, mid + 6, x + 8, mid + 6, INK, 3), line(x, mid + 6, x, y_bot, INK, 2.2),
            text(x - 24, mid - 2, "+", 15, "middle", 800), text(x - 24, mid + 18, "−", 15, "middle", 800),
            text(x - 40, mid + 6, label, 14, "end", 800)]


def dot(x, y):
    return f'<circle cx="{x}" cy="{y}" r="4" fill="{INK}"/>'


def m1_led_circuit():
    W, H = 520, 260
    top, bot, left, right = 50, 210, 110, 450
    b = battery_v(left, top, bot)
    b.append(line(left, top, 170, top, INK, 2.2))
    b += resistor_h(170, top, 80, "220 Ω")
    b.append(line(250, top, 300, top, INK, 2.2))
    parts, (ex, ey) = led(300, top, "right", label="")
    b += parts
    b.append(text(321, top + 30, "LED", 13, "middle", 700))
    b.append(text(311, top - 26, "long leg (+) → short leg (−)", 11, "middle", fill=MUT))
    b.append(line(ex, ey, right, top, INK, 2.2))
    b += [line(right, top, right, bot, INK, 2.2), line(right, bot, left, bot, INK, 2.2)]
    b.append(text((left + right) / 2, bot + 24, "back to 0 V (ground): the loop is complete", 13, "middle", fill=MUT))
    b.append(f'<path d="M{right+14},{(top+bot)/2-14} v28 l-6,-8 m6,8 l6,-8" stroke="{PEA}" stroke-width="2" fill="none"/>')
    b.append(text(right + 24, (top + bot) / 2 + 4, "current", 12, fill=PEA))
    svg("m1-led-circuit.svg", W, H, "LED circuit: 5 volts, through a 220 ohm resistor, through an LED, back to ground.", b)


def m1_series_parallel():
    W, H = 780, 300
    b = []
    # Series panel
    ox, top, bot = 70, 70, 230
    b.append(text(ox + 140, 30, "Series: one chain", 16, "middle", 800))
    b += battery_v(ox, top, bot)
    b.append(line(ox, top, ox + 30, top, INK, 2.2))
    b += resistor_h(ox + 30, top, 60, "220 Ω")
    p1, (x1, _) = led(ox + 90, top, label="")
    p2, (x2, _) = led(x1 + 10, top, label="")
    b += p1 + [line(x1, top, x1 + 10, top, INK, 2.2)] + p2
    b += [line(x2, top, ox + 290, top, INK, 2.2), line(ox + 290, top, ox + 290, bot, INK, 2.2), line(ox + 290, bot, ox, bot, INK, 2.2)]
    b.append(text(ox + 140, bot + 26, "Both dim. Remove one: both go off.", 13, "middle", fill=MUT))
    # Parallel panel
    ox2 = 480
    b.append(text(ox2 + 140, 30, "Parallel: separate branches", 16, "middle", 800))
    b += battery_v(ox2, top, bot)
    b += [line(ox2, top, ox2 + 270, top, INK, 2.2), line(ox2, bot, ox2 + 270, bot, INK, 2.2)]
    for bx in (ox2 + 130, ox2 + 230):
        b.append(dot(bx, top))
        b.append(dot(bx, bot))
        b += resistor_v(bx, top, 60, "220 Ω", "left" if bx == ox2 + 130 else "right")
        parts, (_, ey) = led(bx, top + 60, "down", label="")
        b += parts
        b.append(line(bx, ey, bx, bot, INK, 2.2))
    b.append(line(ox2 + 270, top, ox2 + 270, top, INK, 2.2))
    b.append(text(ox2 + 140, bot + 26, "Both bright. Remove one: the other stays on.", 13, "middle", fill=MUT))
    svg("m1-series-parallel.svg", W, H, "Series: two LEDs in one chain with one resistor. Parallel: each LED on its own branch with its own resistor.", b)


def m3_night_light():
    W, H = 720, 360
    top, bot = 50, 310
    b = [line(60, top, 460, top, INK, 2.2), line(60, bot, 460, bot, INK, 2.2),
         text(60, top - 14, "5 V", 14, weight=800), text(60, bot + 26, "0 V (ground)", 14, weight=800)]
    # divider
    xd = 140
    b.append(dot(xd, top))
    b += resistor_v(xd, top, 90, "", "left")
    b.append(f'<path d="M{xd-26},{top+70} L{xd+22},{top+28}" stroke="{PEA}" stroke-width="2"/><path d="M{xd+22},{top+28} l-9,2 l5,6 z" fill="{PEA}"/>')
    b.append(text(xd - 20, top + 50, "10 kΩ pot", 13, "end", 700))
    nodeB = top + 115
    b.append(line(xd, top + 90, xd, nodeB, INK, 2.2))
    b.append(dot(xd, nodeB))
    b.append(text(xd - 12, nodeB + 5, "node B", 13, "end", 800, IND))
    b += resistor_v(xd, nodeB, 90, "", "left")
    b.append(f'<circle cx="{xd}" cy="{nodeB+45}" r="26" fill="none" stroke="{INK}" stroke-width="1.5"/>')
    for k in (0, 12):
        b.append(f'<path d="M{xd-50},{nodeB+22+k} l18,10" stroke="{TUR}" stroke-width="2"/><path d="M{xd-32},{nodeB+32+k} l-7,0 l3,-6 z" fill="{TUR}"/>')
    b.append(text(xd - 34, nodeB + 80, "LDR", 13, "end", 700))
    b += [line(xd, nodeB + 90, xd, bot, INK, 2.2), dot(xd, bot)]
    # base resistor
    b.append(line(xd, nodeB, 200, nodeB, INK, 2.2))
    b += resistor_h(200, nodeB, 80, "1 kΩ")
    tx, ty = 330, nodeB
    b.append(line(280, nodeB, tx - 14, nodeB, INK, 2.2))
    # transistor
    b.append(f'<circle cx="{tx+6}" cy="{ty}" r="30" fill="none" stroke="{INK}" stroke-width="1.8"/>')
    b.append(line(tx - 14, ty, tx - 2, ty, INK, 2.2))
    b.append(line(tx - 2, ty - 18, tx - 2, ty + 18, INK, 3.5))
    b.append(line(tx - 2, ty - 8, tx + 22, ty - 26, INK, 2.2))
    b.append(line(tx - 2, ty + 8, tx + 22, ty + 26, INK, 2.2))
    b.append(f'<path d="M{tx+22},{ty+26} l-10,-2 l5,-7 z" fill="{INK}"/>')
    b.append(text(tx - 8, ty - 26, "B", 12, "end", 700, MUT))
    b.append(text(tx + 30, ty + 38, "E", 12, weight=700, fill=MUT))
    b.append(text(tx + 50, ty + 5, "BC547", 13, weight=700))
    # LED branch
    lx = tx + 22
    b.append(dot(lx, top))
    b += resistor_v(lx, top, 44, "220 Ω", "right")
    parts, (_, ey) = led(lx, top + 44, "down", label="")
    b += parts
    b.append(text(lx + 34, top + 80, "LED", 13, weight=700))
    b.append(line(lx, ey, lx, ty - 26, INK, 2.2))
    b += [line(lx, ty + 26, lx, bot, INK, 2.2), dot(lx, bot)]
    b.append(text(490, 150, "Dark → LDR resistance rises", 13, weight=700, fill=IND))
    b.append(text(490, 170, "→ node B voltage rises", 13, weight=700, fill=IND))
    b.append(text(490, 190, "→ transistor switches on", 13, weight=700, fill=IND))
    b.append(text(490, 210, "→ LED lights", 13, weight=700, fill=IND))
    svg("m3-night-light.svg", W, H, "Night-light circuit: a voltage divider of a pot and an LDR feeds a transistor base through 1 kilo-ohm; the transistor switches an LED with a 220 ohm resistor.", b)


# ---------------------------------------------------------------- M4 gears
def gear(cx, cy, r, teeth, color, rot=0):
    pts = []
    depth = 9
    for k in range(teeth * 4):
        a = rot + 2 * math.pi * k / (teeth * 4)
        rr = r + depth / 2 if (k % 4) in (1, 2) else r - depth / 2
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z"
    return [f'<path d="{d}" fill="{color}" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/>',
            f'<circle cx="{cx}" cy="{cy}" r="{max(6, r*0.15):.1f}" fill="#fff" stroke="{INK}" stroke-width="2"/>']


def m4_gears():
    W, H = 640, 380
    rs, rb = 34, 136
    cxs, cy = 150, 200
    cxb = cxs + rs + rb + 2
    b = gear(cxs, cy, rs, 10, TUR, 0.2) + gear(cxb, cy, rb, 40, SKY, 0.05)
    b.append(text(cxs - 40, cy + rs + 34, "Driving gear", 14, "middle", 800))
    b.append(text(cxs - 40, cy + rs + 52, "10 teeth (on the motor)", 12, "middle", fill=MUT))
    b.append(text(cxs - 40, cy + rs + 70, "turns 4 times: fast, weak", 12, "middle", fill=MUT))
    b.append(text(cxb, 36, "Driven gear: 40 teeth (on the wheel)", 14, "middle", 800))
    b.append(text(cxb, cy + 60, "turns once:", 13, "middle", 700))
    b.append(text(cxb, cy + 78, "slow, about 4× the torque", 13, "middle", 700))
    b.append(text(cxs, 60, "Gear ratio = 40 ÷ 10 = 4", 15, "middle", 800, CHI))
    b.append(f'<path d="M{cxs-50},{cy-40} A 60 60 0 0 1 {cxs+10},{cy-62}" fill="none" stroke="{CHI}" stroke-width="2.5"/><path d="M{cxs+10},{cy-62} l-10,-4 l2,10 z" fill="{CHI}"/>')
    svg("m4-gears.svg", W, H, "A small 10-tooth driving gear meshing with a large 40-tooth driven gear. Ratio 4 to 1: the big gear turns four times slower with about four times the torque.", b)


# ---------------------------------------------------------------- S2 periscope
def s2_periscope():
    W, H = 600, 420
    x0, x1, y0, y1 = 250, 330, 40, 380
    b = [f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" fill="{PAPER}" stroke="{INK}" stroke-width="3"/>']
    # windows
    b.append(line(x0, y0 + 20, x0, y0 + 90, "#fff", 6))
    b.append(line(x1, y1 - 90, x1, y1 - 20, "#fff", 6))
    # mirrors "\" orientation
    my_top, my_bot = y0 + 55, y1 - 55
    mx = (x0 + x1) / 2
    b.append(line(x0 + 8, my_top - 32, x1 - 8, my_top + 32, PEA, 6))
    b.append(line(x0 + 8, my_bot - 32, x1 - 8, my_bot + 32, PEA, 6))
    b.append(text(x1 + 12, my_top + 4, "mirror at 45°", 13, weight=700, fill=PEA))
    b.append(text(x0 - 12, my_bot + 4, "mirror at 45°", 13, "end", 700, PEA))
    # ray
    ray = f'stroke="{CHI}" stroke-width="3" fill="none" stroke-dasharray="0"'
    b.append(f'<path d="M60,{my_top} L{mx},{my_top} L{mx},{my_bot} L{W-80},{my_bot}" {ray}/>')
    for (ax, ay, dx, dy) in [(160, my_top, 1, 0), (mx, (my_top + my_bot) / 2, 0, 1), (470, my_bot, 1, 0)]:
        if dx:
            b.append(f'<path d="M{ax},{ay} l-12,-7 v14 z" fill="{CHI}"/>')
        else:
            b.append(f'<path d="M{ax},{ay} l-7,-12 h14 z" fill="{CHI}"/>')
    b.append(text(60, my_top - 14, "light from the object", 13, weight=700, fill=CHI))
    # object (tree)
    b.append(f'<rect x="28" y="{my_top-10}" width="8" height="40" fill="#8a5a2b"/><circle cx="32" cy="{my_top-20}" r="20" fill="{LEAF}"/>')
    # eye
    ex = W - 60
    b.append(f'<ellipse cx="{ex}" cy="{my_bot}" rx="24" ry="14" fill="#fff" stroke="{INK}" stroke-width="2"/><circle cx="{ex-8}" cy="{my_bot}" r="7" fill="{INK}"/>')
    b.append(text(ex, my_bot + 34, "your eye", 13, "middle", 700))
    # wall
    b.append(f'<rect x="120" y="{my_top+60}" width="24" height="{y1-my_top-60}" fill="#d9cdb8" stroke="{INK}"/>')
    b.append(text(132, y1 + 24, "a wall", 13, "middle", fill=MUT))
    b.append(text(mx, y1 + 24, "tube", 13, "middle", fill=MUT))
    svg("s2-periscope.svg", W, H + 10, "Periscope ray diagram: light enters a window at the top, hits a mirror at 45 degrees, travels down the tube, hits a second parallel mirror at 45 degrees, and exits into the eye.", b)


# ---------------------------------------------------------------- S3 pH scale
def s3_ph_scale():
    W, H = 720, 290
    cols = ["#c81d25", "#d7263d", "#e0457b", "#ec6fa0", "#c77dce", "#a066c9", "#8a5bb8",
            "#6f52b5", "#4a67d6", "#2f86c8", "#2a9d8f", "#4caf50", "#8bc34a", "#cddc39", "#e9c46a"]
    L, w, y = 30, 44, 60
    b = []
    for k in range(15):
        b.append(f'<rect x="{L+k*w}" y="{y}" width="{w}" height="46" fill="{cols[k]}" stroke="{INK}" stroke-width="1.2"/>')
        b.append(text(L + k * w + w / 2, y + 29, k, 15, "middle", 800, "#fff" if k not in (13, 14) else INK))
    b.append(text(L, y - 16, "← stronger acid", 13, weight=800, fill=CHI))
    b.append(text(L + 7 * w + w / 2, y - 16, "neutral", 13, "middle", 800))
    b.append(text(L + 15 * w, y - 16, "stronger base →", 13, "end", 800, PEA))
    items = [("lemon", 2), ("vinegar", 2.6), ("fizzy drink", 3.2), ("water", 7), ("baking soda", 8.5), ("soap", 9.5), ("washing powder", 10.6)]
    for idx, (name, ph) in enumerate(items):
        x = L + ph * w + w / 2
        row = [0, 1, 2, 0, 1, 0, 2][idx]
        ty = y + 46 + 24 + row * 34
        b.append(line(x, y + 46, x, ty - 12, INK, 1.4))
        b.append(text(x, ty + 2, name, 13, "middle", 700))
    b.append(text(W / 2, H - 14, "Colours show roughly how red-cabbage indicator looks at each pH. Values are approximate.", 12, "middle", fill=MUT))
    svg("s3-ph-scale.svg", W, H, "pH scale from 0 to 14 with red-cabbage indicator colours: red for strong acids, pink, purple at 7, blue, green, and yellow for strong bases. Lemon, vinegar, fizzy drink, water, baking soda, soap and washing powder marked.", b)


# ---------------------------------------------------------------- Ma1
def sector_path(ax, ay, r, half, up):
    """Sector with apex at (ax, ay); arc below (up=True) or above."""
    dy = r * math.cos(half)
    dx = r * math.sin(half)
    sgn = 1 if up else -1
    p1 = (ax - dx, ay + sgn * dy)
    p2 = (ax + dx, ay + sgn * dy)
    sweep = 0 if up else 1
    return f"M{ax:.1f},{ay:.1f} L{p1[0]:.1f},{p1[1]:.1f} A{r},{r} 0 0 {sweep} {p2[0]:.1f},{p2[1]:.1f} Z"


def ma1_circle_slices():
    W, H = 720, 300
    n, r = 16, 70
    cx, cy = 110, 150
    b = []
    for k in range(n):
        a0 = 2 * math.pi * k / n
        a1 = 2 * math.pi * (k + 1) / n
        p0 = (cx + r * math.cos(a0), cy + r * math.sin(a0))
        p1 = (cx + r * math.cos(a1), cy + r * math.sin(a1))
        c = TUR if k % 2 == 0 else CHI
        b.append(f'<path d="M{cx},{cy} L{p0[0]:.1f},{p0[1]:.1f} A{r},{r} 0 0 1 {p1[0]:.1f},{p1[1]:.1f} Z" fill="{c}" stroke="{INK}" stroke-width="1.2"/>')
    b.append(line(cx, cy, cx + r, cy, INK, 2.5))
    b.append(text(cx + r / 2, cy - 6, "r", 16, "middle", 800, extra='stroke="#fff" stroke-width="4" paint-order="stroke"'))
    b.append(text(cx, cy + r + 30, "16 equal slices", 13, "middle", 700))
    b.append(f'<path d="M{cx+r+14},{cy} h30" stroke="{INK}" stroke-width="2.5"/><path d="M{cx+r+50},{cy} l-12,-7 v14 z" fill="{INK}"/>')
    half = math.pi / n
    chord = 2 * r * math.sin(half)
    x = 290
    top = cy - r * math.cos(half) / 2
    for k in range(n):
        up = k % 2 == 0
        ax = x + k * chord / 2
        ay = top if up else top + r * math.cos(half)
        c = TUR if up else CHI
        b.append(f'<path d="{sector_path(ax, ay, r, half, up)}" fill="{c}" stroke="{INK}" stroke-width="1.2"/>')
    x_end = x + (n - 1) * chord / 2
    bottom = top + r * math.cos(half)
    b.append(line(x - chord / 2 - 16, top, x - chord / 2 - 16, bottom, IND, 2))
    b.append(text(x - chord / 2 - 24, (top + bottom) / 2 + 5, "r", 15, "end", 800, IND))
    b.append(line(x - chord / 2, bottom + 22, x_end + chord / 2, bottom + 22, IND, 2))
    b.append(text((x + x_end) / 2, bottom + 44, "πr  (half the circumference)", 14, "middle", 800, IND))
    b.append(text((x + x_end) / 2, top - 20, "area ≈ πr × r = πr²", 16, "middle", 800))
    svg("ma1-circle-slices.svg", W, H, "A circle cut into 16 slices, rearranged alternately point-up and point-down into a shape like a bumpy rectangle with height r and length pi r.", b)


def ma1_pythagoras():
    W, H = 640, 320
    u = 15
    a, bb = 6, 8
    S = (a + bb) * u
    b = []

    def square_at(ox, oy, kind):
        out = [f'<rect x="{ox}" y="{oy}" width="{S}" height="{S}" fill="#fff" stroke="{INK}" stroke-width="2.5"/>']
        A, B = a * u, bb * u
        if kind == "c":
            tris = [[(0, 0), (A, 0), (0, B)], [(A, 0), (S, 0), (S, A)], [(S, A), (S, S), (B, S)], [(B, S), (0, S), (0, B)]]
            out.append(f'<path d="M{ox+A},{oy} L{ox+S},{oy+A} L{ox+B},{oy+S} L{ox},{oy+B} Z" fill="{SKY}" stroke="{INK}" stroke-width="2"/>')
            out.append(text(ox + S / 2, oy + S / 2 + 8, "c²", 24, "middle", 800, IND))
        else:
            tris = [[(A, 0), (S, 0), (S, A)], [(A, 0), (A, A), (S, A)], [(0, A), (A, A), (0, S)], [(A, A), (A, S), (0, S)]]
            out.append(f'<rect x="{ox}" y="{oy}" width="{A}" height="{A}" fill="{SKY}" stroke="{INK}" stroke-width="2"/>')
            out.append(f'<rect x="{ox+A}" y="{oy+A}" width="{B}" height="{B}" fill="{SKY}" stroke="{INK}" stroke-width="2"/>')
            out.append(text(ox + A / 2, oy + A / 2 + 8, "a²", 22, "middle", 800, IND))
            out.append(text(ox + A + B / 2, oy + A + B / 2 + 8, "b²", 24, "middle", 800, IND))
        for t in tris:
            d = "M" + " L".join(f"{ox+x:.1f},{oy+y:.1f}" for x, y in t) + " Z"
            out.append(f'<path d="{d}" fill="{TUR}" stroke="{INK}" stroke-width="2"/>')
        out.append(text(ox + A / 2, oy - 8, "a", 13, "middle", 700, MUT))
        out.append(text(ox + A + B / 2, oy - 8, "b", 13, "middle", 700, MUT))
        return out

    b += square_at(60, 50, "c") + square_at(380, 50, "ab")
    b.append(text(60 + S / 2, 50 + S + 30, "Square A: four triangles + c²", 14, "middle", 800))
    b.append(text(380 + S / 2, 50 + S + 30, "Square B: four triangles + a² + b²", 14, "middle", 800))
    b.append(text(W / 2, 50 + S / 2 + 6, "=", 30, "middle", 800))
    svg("ma1-pythagoras.svg", W, H, "Two equal squares of side a plus b. Left: four triangles in the corners leave a tilted square of area c squared. Right: the same four triangles as two rectangles leave squares of area a squared and b squared.", b)


# ---------------------------------------------------------------- Geo1
def geo1_greenland_africa():
    W, H = 680, 300
    africa, greenland = 30.37, 2.166  # million km^2
    ratio = africa / greenland
    b = [text(170, 34, "On a Mercator map", 16, "middle", 800), text(510, 34, "True size (areas to scale)", 16, "middle", 800)]
    r_m = 70
    b.append(f'<circle cx="110" cy="160" r="{r_m}" fill="{SKY}" stroke="{INK}" stroke-width="2"/>')
    b.append(text(110, 165, "Greenland", 14, "middle", 800))
    b.append(f'<circle cx="250" cy="160" r="{r_m*1.05:.1f}" fill="{TUR}" stroke="{INK}" stroke-width="2"/>')
    b.append(text(250, 165, "Africa", 14, "middle", 800))
    b.append(text(180, 270, "They look about the same size", 13, "middle", fill=MUT))
    r_a = 100
    r_g = r_a / math.sqrt(ratio)
    b.append(f'<circle cx="540" cy="160" r="{r_a}" fill="{TUR}" stroke="{INK}" stroke-width="2"/>')
    b.append(text(540, 165, "Africa", 15, "middle", 800))
    b.append(f'<circle cx="410" cy="{160+r_a-r_g:.1f}" r="{r_g:.1f}" fill="{SKY}" stroke="{INK}" stroke-width="2"/>')
    b.append(text(410, 160 + r_a - 2 * r_g - 8, "Greenland", 13, "middle", 800))
    b.append(text(500, 288, f"Africa is about {ratio:.0f}× bigger (shapes simplified)", 13, "middle", fill=MUT))
    b.append(line(340, 50, 340, 280, GRID, 2))
    svg("geo1-greenland-africa.svg", W, H, f"Comparison of Greenland and Africa: similar on a Mercator map; in reality Africa is about {ratio:.0f} times larger.", b)


# ---------------------------------------------------------------- G1 S-curve
def g1_s_curve():
    W, H, L, R, T, B = 640, 340, 64, 30, 30, 56
    pw, ph = W - L - R, H - T - B
    K, rate, mid = 30, 0.9, 6
    f = lambda t: K / (1 + math.exp(-rate * (t - mid)))
    X = lambda t: L + t / 12 * pw
    Y = lambda v: T + ph - v / 32 * ph
    b = []
    for v in range(0, 31, 10):
        b += [line(L, Y(v), W - R, Y(v), GRID, 1), text(L - 8, Y(v) + 4, f"{v} cm", 12, "end", fill=MUT)]
    for t in range(0, 13, 2):
        b.append(text(X(t), H - B + 18, t, 12, "middle"))
    pts = " L".join(f"{X(t/10):.1f},{Y(f(t/10)):.1f}" for t in range(0, 121))
    b.append(f'<path d="M{pts}" fill="none" stroke="{LEAF}" stroke-width="4" stroke-linecap="round"/>')
    for t in range(1, 13):
        b.append(f'<circle cx="{X(t):.1f}" cy="{Y(f(t)):.1f}" r="4" fill="#fff" stroke="{LEAF}" stroke-width="2"/>')
    b.append(text(X(1.2), Y(6), "1. Slow start", 14, weight=800))
    b.append(text(X(1.2), Y(6) + 17, "roots, first leaves", 12, fill=MUT))
    b.append(text(X(6.4), Y(14), "2. Fast growth", 14, weight=800))
    b.append(text(X(6.4), Y(14) + 17, "more leaves → more food", 12, fill=MUT))
    b.append(text(X(8.7), Y(22), "3. Levelling off", 14, weight=800))
    b.append(text(X(8.7), Y(22) + 17, "limits of pot, light, nutrients", 12, fill=MUT))
    b.append(text(L + pw / 2, H - 12, "Week", 13, "middle", fill=MUT))
    b.append(text(W - R, T + 4, "Example shape, not real data", 11, "end", fill=MUT))
    svg("g1-s-curve.svg", W, H, "An S-shaped growth curve: slow at first, then fast, then levelling off.", b)


if __name__ == "__main__":
    for fn in [f4_simple_vs_compound, f4_emi_split, f5_risk_return, m1_led_circuit, m1_series_parallel, m3_night_light,
               m4_gears, s2_periscope, s3_ph_scale, ma1_circle_slices, ma1_pythagoras, geo1_greenland_africa, g1_s_curve]:
        fn()
