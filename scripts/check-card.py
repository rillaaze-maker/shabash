"""Renders the card to PNG and decodes the QR back out, to verify the print."""

from pathlib import Path

import pypdfium2 as pdfium
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "zeinab-parsa-qr-card.pdf"
PREVIEW = ROOT / "scripts" / "card-preview.png"

doc = pdfium.PdfDocument(str(PDF))
page = doc[0]
image = page.render(scale=3).to_pil()
image.save(PREVIEW)

print(f"pages: {len(doc)}")
print(f"preview: {PREVIEW.name}  {image.width}x{image.height}px")

# Decode the QR straight off the rendered page.
try:
    from pyzbar.pyzbar import decode

    found = decode(image)
    for code in found:
        print(f"QR decoded: {code.data.decode()}")
    if not found:
        print("QR decoded: NOTHING FOUND")
except ImportError:
    import cv2
    import numpy as np

    array = np.array(image.convert("RGB"))[:, :, ::-1]
    data, points, _ = cv2.QRCodeDetector().detectAndDecode(array)
    print(f"QR decoded: {data or 'NOTHING FOUND'}")
