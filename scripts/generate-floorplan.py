from PIL import Image, ImageDraw, ImageFont
import math

SCALE = 4.8
OX = 760
OY = 120
WALL_H = 24
THICKNESS = 2.5

COLORS = {
    "wood": "#C49A6A",
    "tile": "#E0D8D4",
    "balcony": "#A89888",
    "wall_top": "#FAF8F5",
    "wall_side_back": "#C8C0B8",
    "wall_side_front": "#EDE8E0",
    "wall_side_left": "#EDE8E0",
    "wall_side_right": "#D8D0C8",
    "shadow": (0, 0, 0, 30),
}

rooms = [
    {"id": "bedroomC", "x": 0, "y": 0, "w": 24, "h": 20, "mat": "wood", "label": "卧室C", "area": "10.9m²"},
    {"id": "kitchen", "x": 24, "y": 0, "w": 24, "h": 18, "mat": "tile", "label": "厨房", "area": "6.1m²"},
    {"id": "bathB", "x": 72, "y": 0, "w": 14, "h": 18, "mat": "tile", "label": "卫生间B", "area": "5.3m²"},
    {"id": "bedroomD", "x": 86, "y": 0, "w": 14, "h": 20, "mat": "wood", "label": "卧室D", "area": "7.1m²"},
    {"id": "bathA", "x": 0, "y": 20, "w": 24, "h": 22, "mat": "tile", "label": "卫生间A", "area": "7.6m²"},
    {"id": "living", "x": 24, "y": 18, "w": 50, "h": 46, "mat": "wood", "label": "客厅", "area": "33.8m²"},
    {"id": "hallway", "x": 74, "y": 18, "w": 12, "h": 44, "mat": "tile", "label": "过道", "area": "5.2m²"},
    {"id": "storage", "x": 0, "y": 42, "w": 10, "h": 12, "mat": "tile", "label": "储", "area": "1.0m²"},
    {"id": "bedroomB", "x": 10, "y": 42, "w": 28, "h": 32, "mat": "wood", "label": "卧室B", "area": "14.8m²"},
    {"id": "bedroomA", "x": 74, "y": 62, "w": 26, "h": 26, "mat": "wood", "label": "卧室A", "area": "11.6m²"},
    {"id": "balconyB", "x": 34, "y": 64, "w": 28, "h": 12, "mat": "balcony", "label": "阳台B", "area": "3.1m²"},
    {"id": "balconyA", "x": 86, "y": 62, "w": 14, "h": 26, "mat": "balcony", "label": "阳台A", "area": "6.5m²"},
    {"id": "balconyC", "poly": [(0, 54), (10, 54), (10, 74), (20, 88), (0, 88)], "mat": "balcony", "label": "阳台C", "area": "5.8m²"},
]

furniture = [
    # Living room
    {"type": "sofa_main", "x": 56, "y": 36, "w": 4, "h": 14, "rot": 90, "color": "#E8E0D8"},
    {"type": "sofa_chaise", "x": 46, "y": 46, "w": 10, "h": 4, "rot": 0, "color": "#E8E0D8"},
    {"type": "coffee", "x": 48, "y": 36, "w": 6, "h": 8, "color": "#C49A6A"},
    {"type": "tv", "x": 26, "y": 36, "w": 3, "h": 14, "rot": 90, "color": "#3A3A3A"},
    {"type": "rug", "x": 42, "y": 34, "w": 20, "h": 16, "color": "#D8C8B8"},
    {"type": "dining", "x": 36, "y": 22, "w": 10, "h": 16, "color": "#C49A6A"},
    # Bedrooms
    {"type": "bed", "x": 78, "y": 68, "w": 12, "h": 14, "color": "#FAF8F5"},
    {"type": "wardrobe", "x": 94, "y": 68, "w": 4, "h": 14, "rot": 90, "color": "#FFFFFF"},
    {"type": "bed", "x": 14, "y": 48, "w": 12, "h": 14, "color": "#FAF8F5"},
    {"type": "wardrobe", "x": 10, "y": 48, "w": 3, "h": 12, "rot": 90, "color": "#FFFFFF"},
    {"type": "desk", "x": 30, "y": 56, "w": 4, "h": 2.5, "color": "#C49A6A"},
    {"type": "bed", "x": 4, "y": 4, "w": 12, "h": 10, "color": "#FAF8F5"},
    {"type": "wardrobe", "x": 0, "y": 4, "w": 3, "h": 10, "rot": 90, "color": "#FFFFFF"},
    {"type": "bed", "x": 88, "y": 4, "w": 10, "h": 10, "color": "#FAF8F5"},
    {"type": "wardrobe", "x": 97, "y": 4, "w": 3, "h": 10, "rot": 90, "color": "#FFFFFF"},
    # Baths
    {"type": "bathtub", "x": 2, "y": 22, "w": 8, "h": 4, "color": "#FFFFFF"},
    {"type": "toilet", "x": 18, "y": 24, "w": 3, "h": 3, "color": "#FFFFFF"},
    {"type": "toilet", "x": 74, "y": 4, "w": 3, "h": 3, "color": "#FFFFFF"},
    # Kitchen
    {"type": "counter", "x": 26, "y": 2, "w": 20, "h": 3, "color": "#FFFFFF"},
    {"type": "fridge", "x": 44, "y": 2, "w": 3, "h": 3, "color": "#F0F0F0"},
    # Balconies
    {"type": "washer", "x": 88, "y": 70, "w": 3.5, "h": 3.5, "color": "#E0E0E0"},
    {"type": "plant", "x": 4, "y": 70, "w": 2.6, "h": 2.6, "color": "#6B8A5A"},
    {"type": "plant", "x": 42, "y": 72, "w": 2.6, "h": 2.6, "color": "#6B8A5A"},
]


def iso(x, y):
    return (OX + (x - y) * SCALE, OY + (x + y) * SCALE * 0.5)


def poly_iso(points):
    return [iso(x, y) for x, y in points]


def edge_key(a, b):
    if a[0] < b[0] or (a[0] == b[0] and a[1] < b[1]):
        return (a, b)
    return (b, a)


# Build edge map
edge_map = {}
for r in rooms:
    pts = r.get("poly")
    if pts:
        for i in range(len(pts)):
            a = pts[i]
            b = pts[(i + 1) % len(pts)]
            k = edge_key(a, b)
            edge_map.setdefault(k, []).append(r["id"])
    else:
        pts = [(r["x"], r["y"]), (r["x"] + r["w"], r["y"]),
               (r["x"] + r["w"], r["y"] + r["h"]), (r["x"], r["y"] + r["h"])]
        for i in range(4):
            k = edge_key(pts[i], pts[(i + 1) % 4])
            edge_map.setdefault(k, []).append(r["id"])

outer_edges = [(k, v) for k, v in edge_map.items() if len(v) == 1]


def draw_wall_faces(draw):
    # Sort edges back-to-front
    def depth(item):
        (a, b), ids = item
        return a[0] + a[1]
    sorted_edges = sorted(outer_edges, key=depth)

    for (a, b), ids in sorted_edges:
        ax, ay = iso(a[0], a[1])
        bx, by = iso(b[0], b[1])
        # determine orientation
        dx = b[0] - a[0]
        dy = b[1] - a[1]
        # top face
        draw.polygon([(ax, ay - WALL_H), (bx, by - WALL_H), (bx, by), (ax, ay)], fill=COLORS["wall_top"])
        # side face (slight overhang based on orientation)
        if abs(dy) < 0.1:  # horizontal edge
            if dy == 0 and b[1] > a[1]:  # should not happen for pure horizontal
                pass
            # back edge (facing back/up) vs front edge
            if a[1] < 50:  # rough heuristic: upper part of house -> back wall (darker)
                side_col = COLORS["wall_side_back"]
            else:
                side_col = COLORS["wall_side_front"]
            draw.polygon([(ax, ay), (bx, by), (bx, by - WALL_H), (ax, ay - WALL_H)], fill=side_col)
        else:  # vertical edge
            if dx > 0:  # right-facing wall
                side_col = COLORS["wall_side_right"]
            else:  # left-facing wall
                side_col = COLORS["wall_side_left"]
            draw.polygon([(ax, ay), (bx, by), (bx, by - WALL_H), (ax, ay - WALL_H)], fill=side_col)


def draw_iso_box(draw, cx, cy, w, h, height_px, color_top, color_side1, color_side2, rot=0):
    if rot == 90:
        w, h = h, w
    half_w = w / 2
    half_h = h / 2
    corners = [
        (cx - half_w, cy - half_h),
        (cx + half_w, cy - half_h),
        (cx + half_w, cy + half_h),
        (cx - half_w, cy + half_h),
    ]
    if rot == 90:
        # rotate back visually not needed because w/h swapped
        pass
    pts = poly_iso(corners)
    # top
    top_pts = [(x, y - height_px) for x, y in pts]
    draw.polygon(top_pts, fill=color_top)
    # front side (between idx 2 and 3 -> y+ direction in iso is toward idx 2->3 visually?)
    # In our iso: (x+y) increases go down-right. idx 2 (x+, y+) is front-right, idx 3 (x-, y+) is front-left.
    # Side facing "front" (viewer) is between idx 2 and 3.
    if color_side1:
        draw.polygon([pts[2], pts[3], top_pts[3], top_pts[2]], fill=color_side1)
    # right side (between idx 1 and 2)
    if color_side2:
        draw.polygon([pts[1], pts[2], top_pts[2], top_pts[1]], fill=color_side2)


def draw_furniture(draw):
    # Sort by depth
    items = sorted(furniture, key=lambda it: it["x"] + it["y"])
    for it in items:
        t = it["type"]
        cx = it["x"] + it["w"] / 2
        cy = it["y"] + it["h"] / 2
        if t.startswith("sofa"):
            h = 8
            draw_iso_box(draw, cx, cy, it["w"], it["h"], h, it["color"], "#DDD5CD", "#C8C0B8", it.get("rot", 0))
        elif t == "bed":
            h = 6
            draw_iso_box(draw, cx, cy, it["w"], it["h"], h, it["color"], "#E8E0D8", "#D0C8C0", 0)
            # pillows
            ix, iy = iso(cx - it["w"] * 0.22, cy - it["h"] * 0.25)
            draw.ellipse([ix - 3, iy - 3 - h, ix + 3, iy + 3 - h], fill="#E6D7C7")
            ix2, iy2 = iso(cx + it["w"] * 0.22, cy - it["h"] * 0.25)
            draw.ellipse([ix2 - 3, iy2 - 3 - h, ix2 + 3, iy2 + 3 - h], fill="#E6D7C7")
            # duvet strip
            dx, dy = iso(cx, cy + it["h"] * 0.1)
            dw = it["w"] * SCALE * 0.6
            dh = it["h"] * SCALE * 0.3
            draw.rectangle([dx - dw / 2, dy - dh / 2 - h, dx + dw / 2, dy + dh / 2 - h], fill="#D4C4B0")
        elif t == "wardrobe":
            h = 18
            draw_iso_box(draw, cx, cy, it["w"], it["h"], h, it["color"], "#E8E8E8", "#D0D0D0", it.get("rot", 0))
        elif t == "tv":
            h = 5
            draw_iso_box(draw, cx, cy, it["w"], it["h"], h, it["color"], "#2A2A2A", "#1A1A1A", it.get("rot", 0))
        elif t in ("dining", "coffee", "desk", "counter"):
            h = 4 if t == "counter" else 5
            side1 = "#B89070" if t in ("dining", "coffee") else "#D0D0D0"
            draw_iso_box(draw, cx, cy, it["w"], it["h"], h, it["color"], side1, "#A08060", it.get("rot", 0))
        elif t == "rug":
            h = 1
            draw_iso_box(draw, cx, cy, it["w"], it["h"], h, it["color"], None, None, 0)
        elif t == "bathtub":
            h = 4
            draw_iso_box(draw, cx, cy, it["w"], it["h"], h, it["color"], "#E0E0E0", "#C8C8C8", 0)
        elif t == "toilet":
            h = 5
            draw_iso_box(draw, cx, cy, it["w"], it["h"], h, it["color"], "#E0E0E0", "#C8C8C8", 0)
        elif t == "fridge":
            h = 14
            draw_iso_box(draw, cx, cy, it["w"], it["h"], h, it["color"], "#D8D8D8", "#B8B8B8", 0)
        elif t == "plant":
            ix, iy = iso(cx, cy)
            r = max(3, min(it["w"], it["h"]) * SCALE * 0.4)
            draw.ellipse([ix - r, iy - r - 4, ix + r, iy + r - 4], fill=it["color"])
        elif t == "washer":
            h = 8
            draw_iso_box(draw, cx, cy, it["w"], it["h"], h, it["color"], "#C8C8C8", "#B0B0B0", 0)


def main():
    img = Image.new("RGBA", (1800, 1400), (250, 248, 245, 255))
    draw = ImageDraw.Draw(img)

    # Font
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/msyh.ttc", 13)
        font_small = ImageFont.truetype("C:/Windows/Fonts/msyh.ttc", 11)
    except Exception:
        font = ImageFont.load_default()
        font_small = font

    # 1. Room floors (back to front)
    sorted_rooms = sorted(rooms, key=lambda r: r.get("x", 0) + r.get("y", 0))
    for r in sorted_rooms:
        if "poly" in r:
            pts = poly_iso(r["poly"])
        else:
            pts = poly_iso([(r["x"], r["y"]), (r["x"] + r["w"], r["y"]),
                           (r["x"] + r["w"], r["y"] + r["h"]), (r["x"], r["y"] + r["h"])])
        draw.polygon(pts, fill=COLORS[r["mat"]])

    # 2. Wall faces
    draw_wall_faces(draw)

    # 3. Furniture
    draw_furniture(draw)

    # 4. Labels
    for r in rooms:
        if "poly" in r:
            cx = sum(p[0] for p in r["poly"]) / len(r["poly"])
            cy = sum(p[1] for p in r["poly"]) / len(r["poly"])
        else:
            cx = r["x"] + r["w"] / 2
            cy = r["y"] + r["h"] / 2
        ix, iy = iso(cx, cy)
        text = r["label"]
        area = r.get("area", "")
        bbox = draw.textbbox((0, 0), text, font=font)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
        ah = th
        if area:
            ab = draw.textbbox((0, 0), area, font=font_small)
            aw = ab[2] - ab[0]
            tw = max(tw, aw)
            ah = th + ab[3] - ab[1] + 2
        pad = 4
        draw.rounded_rectangle([ix - tw / 2 - pad, iy - ah / 2 - pad - WALL_H,
                                 ix + tw / 2 + pad, iy + ah / 2 + pad - WALL_H],
                                radius=4, fill=(0, 0, 0, 120))
        draw.text((ix - tw / 2, iy - ah / 2 - WALL_H), text, font=font, fill=(255, 255, 255, 230))
        if area:
            aw = ab[2] - ab[0]
            draw.text((ix - aw / 2, iy - ah / 2 + th - WALL_H + 1), area, font=font_small, fill=(255, 255, 255, 200))

    img.save("public/assets/floorplan-3d.png")
    print("Saved public/assets/floorplan-3d.png")


if __name__ == "__main__":
    main()
