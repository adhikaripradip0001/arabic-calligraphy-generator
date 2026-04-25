from io import BytesIO

from PIL import Image, ImageDraw, ImageFont
import arabic_reshaper
from bidi.algorithm import get_display


def render_arabic_preview(
    text: str,
    width: int = 1080,
    height: int = 1080,
    background_color: str = "#000000",
    text_color: str = "#E7C06B",
    font_path: str | None = None,
    font_size: int = 140,
):
    image = Image.new("RGBA", (width, height), background_color)
    draw = ImageDraw.Draw(image)

    shaped = arabic_reshaper.reshape(text)
    bidi_text = get_display(shaped)

    try:
        font = ImageFont.truetype(font_path, font_size) if font_path else ImageFont.load_default()
    except OSError:
        font = ImageFont.load_default()

    bbox = draw.textbbox((0, 0), bidi_text, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]
    x = (width - text_w) // 2
    y = (height - text_h) // 2

    draw.text((x, y), bidi_text, fill=text_color, font=font, direction="rtl")

    buf = BytesIO()
    image.save(buf, format="PNG")
    buf.seek(0)
    return buf
