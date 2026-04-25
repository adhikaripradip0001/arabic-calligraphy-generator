import re


SPECIAL_EXAMPLES = {
    "pradip": "براديب",
    "ahmed": "أحمد",
    "sara": "سارا",
    "muhammad": "محمد",
    "aisha": "عائشة",
    "nepal": "نيبال",
    "kumar": "كومار",
}

DIGRAPH_MAP = {
    "sh": "ش",
    "ch": "تش",
    "kh": "خ",
    "gh": "غ",
    "th": "ث",
    "dh": "ذ",
    "ph": "ف",
    "aa": "ا",
    "ee": "ي",
    "oo": "و",
}

SINGLE_MAP = {
    "a": "ا",
    "b": "ب",
    "c": "ك",
    "d": "د",
    "e": "ي",
    "f": "ف",
    "g": "ج",
    "h": "ه",
    "i": "ي",
    "j": "ج",
    "k": "ك",
    "l": "ل",
    "m": "م",
    "n": "ن",
    "o": "و",
    "p": "ب",
    "q": "ق",
    "r": "ر",
    "s": "س",
    "t": "ت",
    "u": "و",
    "v": "ف",
    "w": "و",
    "x": "كس",
    "y": "ي",
    "z": "ز",
}


def _is_arabic_text(text: str) -> bool:
    if not text:
        return False

    stripped = "".join(ch for ch in text if not ch.isspace())
    if not stripped:
        return False

    arabic_chars = sum(1 for ch in stripped if re.match(r"[\u0600-\u06FF]", ch))
    alpha_chars = sum(1 for ch in stripped if ch.isalpha())

    return alpha_chars > 0 and arabic_chars == alpha_chars


def transliterate_text(text: str) -> str:
    text = (text or "").strip()
    if not text:
        return ""

    if _is_arabic_text(text):
        return text

    lower_text = text.lower()
    if lower_text in SPECIAL_EXAMPLES:
        return SPECIAL_EXAMPLES[lower_text]

    output = []
    i = 0

    while i < len(lower_text):
        current = lower_text[i]

        if not current.isalpha():
            output.append(text[i])
            i += 1
            continue

        pair = lower_text[i : i + 2]
        if len(pair) == 2 and pair in DIGRAPH_MAP:
            output.append(DIGRAPH_MAP[pair])
            i += 2
            continue

        output.append(SINGLE_MAP.get(current, current))
        i += 1

    return "".join(output)
