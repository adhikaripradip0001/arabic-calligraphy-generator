STYLE_PRESETS = {
    "naskh": {
        "name": "Naskh",
        "font_family": "Amiri, Scheherazade New, Noto Naskh Arabic, Arial, serif",
        "text_color": "#E7C06B",
        "background_color": "#070707",
    },
    "thuluth": {
        "name": "Thuluth",
        "font_family": "Scheherazade New, Amiri, Noto Naskh Arabic, Arial, serif",
        "text_color": "#F2D482",
        "background_color": "#0C0C0C",
    },
    "diwani": {
        "name": "Diwani",
        "font_family": "Amiri, Noto Naskh Arabic, Arial, serif",
        "text_color": "#E8BF60",
        "background_color": "#0A0704",
    },
}


def get_style(name: str):
    return STYLE_PRESETS.get((name or "").lower(), STYLE_PRESETS["naskh"])
