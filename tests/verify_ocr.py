"""Exercise image and scanned-PDF OCR through the local HTTP API."""
import base64
import io
import json
import os
import subprocess
import sys
import time
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ocr_packages"))
from PIL import Image, ImageDraw, ImageFont

URL = "http://127.0.0.1:18767"


def post(path, data):
    request = Request(URL + path, data=json.dumps(data).encode(),
                      headers={"Content-Type": "application/json"})
    with urlopen(request, timeout=120) as response:
        return json.load(response)


def upload(name, data):
    return post("/api/extract", {"name": name, "data": base64.b64encode(data).decode()})["text"]


def main():
    image = Image.new("RGB", (1100, 260), "white")
    draw = ImageDraw.Draw(image)
    font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 38)
    draw.text((30, 35), "Payment is due within thirty days.", fill="black", font=font)
    draw.text((30, 105), "Liability is unlimited.", fill="black", font=font)
    png = io.BytesIO()
    image.save(png, format="PNG")
    proc = subprocess.Popen([sys.executable, str(ROOT / "server.py")],
                            env=dict(os.environ, HOST="127.0.0.1", PORT="18767"),
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(100):
            try:
                urlopen(URL + "/api/config", timeout=1).close()
                break
            except OSError:
                time.sleep(.1)
        else:
            raise RuntimeError("Test server did not start")
        text = upload("contract.png", png.getvalue())
        assert "thirty days" in text.lower(), text
        review = post("/api/analyze", {"text": text})
        assert any(c["title"] == "Liability" and c["level"] == "High"
                   for c in review["clauses"]), review
        print("PASS: PNG upload, OCR and risk analysis")
        print("Extracted:", repr(text))
        import fitz
        with fitz.open() as pdf:
            page = pdf.new_page(width=550, height=130)
            page.insert_image(page.rect, stream=png.getvalue())
            scanned = pdf.tobytes()
        text = upload("scanned-contract.pdf", scanned)
        assert "thirty days" in text.lower(), text
        print("PASS: scanned PDF upload and OCR")
    finally:
        proc.terminate()
        proc.wait(timeout=10)


if __name__ == "__main__":
    main()
