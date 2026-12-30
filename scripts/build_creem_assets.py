"""
Build dark-theme English conversion assets for Creem.io Storefront & $24.90 Bundle:
- creem_bundle_en_1280x800.png (1280x800)
- creem_storefront_banner_1600x400.png (1600x400)
Zero upfront cost, pure PIL vector/typography rendering.
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = Path(__file__).resolve().parent.parent / "store_assets"

FONT_BOLD_CANDIDATES = [
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\msyhbd.ttc",
]
FONT_REG_CANDIDATES = [
    r"C:\Windows\Fonts\segoeui.ttf",
    r"C:\Windows\Fonts\arial.ttf",
    r"C:\Windows\Fonts\msyh.ttc",
]


def load_font(candidates, size: int) -> ImageFont.FreeTypeFont:
    for p in candidates:
        if Path(p).exists():
            return ImageFont.truetype(p, size=size)
    return ImageFont.load_default()


def draw_gradient_bg(w: int, h: int, c_tl, c_br, glow_pos=None, glow_col=None, glow_r=420):
    img = Image.new("RGB", (w, h), c_tl)
    px = img.load()
    for y in range(h):
        ty = y / max(h - 1, 1)
        for x in range(w):
            tx = x / max(w - 1, 1)
            t = 0.55 * tx + 0.45 * ty
            r = c_tl[0] + (c_br[0] - c_tl[0]) * t
            g = c_tl[1] + (c_br[1] - c_tl[1]) * t
            b = c_tl[2] + (c_br[2] - c_tl[2]) * t
            if glow_pos and glow_col:
                dx = x - glow_pos[0]
                dy = y - glow_pos[1]
                d2 = dx * dx + dy * dy
                gfac = max(0.0, 1.0 - d2 / (glow_r * glow_r)) ** 2 * 0.45
                r = r + (glow_col[0] - r) * gfac
                g = g + (glow_col[1] - g) * gfac
                b = b + (glow_col[2] - b) * gfac
            px[x, y] = (int(max(0, min(255, r))), int(max(0, min(255, g))), int(max(0, min(255, b))))
    return img


def draw_centered_text(draw: ImageDraw.ImageDraw, cx: int, y: int, text: str, font, fill):
    bb = draw.textbbox((0, 0), text, font=font)
    tw = bb[2] - bb[0]
    draw.text((cx - tw // 2, y), text, fill=fill, font=font)


def build_bundle_cover():
    W, H = 1280, 800
    img = draw_gradient_bg(W, H, (9, 17, 34), (7, 30, 34), glow_pos=(1040, 140), glow_col=(18, 185, 145), glow_r=520)
    d = ImageDraw.Draw(img)

    # Subtle grid accents
    for gx in range(0, W, 64):
        d.line([(gx, 0), (gx, H)], fill=(20, 36, 62), width=1)
    for gy in range(0, H, 64):
        d.line([(0, gy), (W, gy)], fill=(20, 36, 62), width=1)

    # Outer accent border
    d.rounded_rectangle([18, 18, W - 18, H - 18], radius=22, outline=(46, 108, 128), width=2)

    f_badge = load_font(FONT_BOLD_CANDIDATES, 19)
    f_title = load_font(FONT_BOLD_CANDIDATES, 58)
    f_sub = load_font(FONT_REG_CANDIDATES, 26)
    f_card_t = load_font(FONT_BOLD_CANDIDATES, 27)
    f_card_ext = load_font(FONT_BOLD_CANDIDATES, 17)
    f_card_d = load_font(FONT_REG_CANDIDATES, 18)
    f_bar = load_font(FONT_BOLD_CANDIDATES, 20)
    f_cta = load_font(FONT_BOLD_CANDIDATES, 26)
    f_note = load_font(FONT_REG_CANDIDATES, 18)

    # Top badge pill
    badge_text = "ALL-ACCESS LIFETIME BUNDLE  ·  SAVE 34%"
    bb = d.textbbox((0, 0), badge_text, font=f_badge)
    bw = bb[2] - bb[0] + 44
    d.rounded_rectangle([W // 2 - bw // 2, 46, W // 2 + bw // 2, 84], radius=19, fill=(14, 62, 58), outline=(52, 211, 153), width=2)
    draw_centered_text(d, W // 2, 53, badge_text, f_badge, (110, 245, 198))

    # Title + subtitle
    draw_centered_text(d, W // 2, 106, "AgentPulse All-Access Pro", f_title, (244, 249, 255))
    draw_centered_text(d, W // 2, 184, "6 Local-First Office & Schema Exporters  ·  One Lifetime Key", f_sub, (182, 206, 232))

    # 6 Tool Tiles (3x2 grid)
    tools = [
        ("SlideSnap", ".pptx", "AI Chat & Markdown to editable\n16:9 PowerPoint + speaker notes", (59, 130, 246), (22, 46, 92)),
        ("TableSnap", ".xlsx", "Web tables, CSV & JSONL to\nsafe Excel (keeps 004819 SKUs)", (16, 185, 129), (14, 58, 48)),
        ("Chat2Office", ".docx", "LaTeX math to native editable\nWord OMML equations locally", (245, 158, 11), (68, 44, 16)),
        ("SpecSnap", "API Docs", "OpenAPI 3, Swagger & Postman\nto Word specs & 4-sheet Excel", (139, 92, 246), (48, 32, 86)),
        ("SchemaSnap", "DB Dict", "MySQL, Postgres, Prisma & DBML\nto Word, Excel & Mermaid ER", (6, 182, 212), (14, 56, 68)),
        ("TypeSnap", "TS / Zod", "JSON Schema, TypeScript & Zod\nto Word specs & Excel matrix", (236, 72, 153), (72, 26, 52)),
    ]

    cw, ch = 368, 166
    gx, gy = 26, 24
    x0 = (W - (cw * 3 + gx * 2)) // 2
    y0 = 246

    for idx, (name, ext, desc, accent, pill_bg) in enumerate(tools):
        r, c = divmod(idx, 3)
        tx = x0 + c * (cw + gx)
        ty = y0 + r * (ch + gy)
        d.rounded_rectangle([tx, ty, tx + cw, ty + ch], radius=16, fill=(15, 27, 48), outline=(42, 68, 102), width=2)
        # Left vertical accent bar
        d.rounded_rectangle([tx + 12, ty + 20, tx + 19, ty + ch - 20], radius=4, fill=accent)
        d.text((tx + 34, ty + 24), name, fill=(242, 247, 255), font=f_card_t)
        # Ext pill at top-right
        eb = d.textbbox((0, 0), ext, font=f_card_ext)
        ew = eb[2] - eb[0] + 24
        d.rounded_rectangle([tx + cw - ew - 18, ty + 26, tx + cw - 18, ty + 56], radius=12, fill=pill_bg, outline=accent, width=1)
        d.text((tx + cw - ew - 6, ty + 31), ext, fill=accent, font=f_card_ext)
        # Description lines
        lines = desc.split("\n")
        d.text((tx + 34, ty + 80), lines[0], fill=(188, 208, 232), font=f_card_d)
        d.text((tx + 34, ty + 108), lines[1], fill=(188, 208, 232), font=f_card_d)

    # Platform bar
    d.rounded_rectangle([x0, 622, x0 + cw * 3 + gx * 2, 668], radius=12, fill=(12, 23, 40), outline=(36, 72, 92), width=1)
    draw_centered_text(d, W // 2, 632, "7 Web Apps  ·  Offline Suite v1.2.0 + CLI  ·  7-Tool MCP  ·  VS Code  ·  Edge  ·  Firefox", f_bar, (166, 224, 214))

    # Primary CTA pill
    cta_text = "$24.90 One-Time  ·  Save 34%  ·  Zero Uploads"
    cb = d.textbbox((0, 0), cta_text, font=f_cta)
    ctaw = cb[2] - cb[0] + 64
    d.rounded_rectangle([W // 2 - ctaw // 2, 692, W // 2 + ctaw // 2, 746], radius=27, fill=(16, 185, 129))
    draw_centered_text(d, W // 2, 703, cta_text, f_cta, (6, 24, 22))
    draw_centered_text(d, W // 2, 756, "Instant License Key Delivery  ·  No Subscriptions  ·  100% Local Processing", f_note, (132, 162, 192))

    out_p = OUT_DIR / "creem_bundle_en_1280x800.png"
    img.save(out_p, format="PNG", optimize=True)
    print(f"Saved {out_p} ({out_p.stat().st_size} B)")


def build_storefront_banner():
    W, H = 1600, 400
    img = draw_gradient_bg(W, H, (8, 16, 32), (8, 36, 42), glow_pos=(1260, 200), glow_col=(16, 185, 129), glow_r=480)
    d = ImageDraw.Draw(img)

    for gx in range(0, W, 80):
        d.line([(gx, 0), (gx, H)], fill=(18, 34, 56), width=1)
    for gy in range(0, H, 80):
        d.line([(0, gy), (W, gy)], fill=(18, 34, 56), width=1)

    # Subtle glowing horizontal accent bar at bottom
    d.rectangle([0, H - 6, W, H], fill=(16, 185, 129))

    f_eyebrow = load_font(FONT_BOLD_CANDIDATES, 22)
    f_title = load_font(FONT_BOLD_CANDIDATES, 76)
    f_sub = load_font(FONT_REG_CANDIDATES, 32)
    f_pill = load_font(FONT_BOLD_CANDIDATES, 22)

    draw_centered_text(d, W // 2, 34, "LOCAL-FIRST  ·  ZERO UPLOADS  ·  ONE-TIME LIFETIME KEYS", f_eyebrow, (94, 234, 212))
    draw_centered_text(d, W // 2, 74, "AgentPulse Studio", f_title, (245, 250, 255))
    draw_centered_text(d, W // 2, 168, "Local-First Office & Schema Exporters  ·  100% Offline  ·  Lifetime Keys", f_sub, (186, 210, 234))

    pills = [".pptx Decks", ".xlsx Excel", ".docx OMML", "OpenAPI Specs", "SQL / Prisma Dict", "TS / Zod Matrix"]
    gap = 18
    widths = [d.textbbox((0, 0), t, font=f_pill)[2] - d.textbbox((0, 0), t, font=f_pill)[0] + 36 for t in pills]
    total_w = sum(widths) + gap * (len(pills) - 1)
    px = (W - total_w) // 2
    for t, pw in zip(pills, widths):
        d.rounded_rectangle([px, 224, px + pw, 268], radius=22, fill=(14, 42, 54), outline=(56, 189, 178), width=2)
        bb = d.textbbox((0, 0), t, font=f_pill)
        d.text((px + (pw - (bb[2] - bb[0])) // 2, 232), t, fill=(214, 248, 242), font=f_pill)
        px += pw + gap

    out_p = OUT_DIR / "creem_storefront_banner_1600x400.png"
    img.save(out_p, format="PNG", optimize=True)
    print(f"Saved {out_p} ({out_p.stat().st_size} B)")


if __name__ == "__main__":
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    build_bundle_cover()
    build_storefront_banner()
