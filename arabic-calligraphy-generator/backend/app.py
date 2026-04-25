import os

from flask import Flask, jsonify, request
from flask_cors import CORS

from services.transliteration import transliterate_text


app = Flask(__name__)


def _get_cors_origins() -> list[str] | str:
    raw = (os.getenv("CORS_ORIGINS") or "*").strip()
    if raw == "*":
        return "*"
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


CORS(app, resources={r"/api/*": {"origins": _get_cors_origins()}})


@app.get("/health")
def health_check():
    return jsonify({"status": "ok", "message": "Arabic Calligraphy API running"})


@app.post("/api/transliterate")
def transliterate():
    payload = request.get_json(silent=True) or {}
    text = str(payload.get("text", "")).strip()

    arabic = transliterate_text(text)
    return jsonify({"input": text, "arabic": arabic})


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    debug = os.getenv("FLASK_DEBUG", "0") == "1"
    app.run(host="0.0.0.0", port=port, debug=debug)
