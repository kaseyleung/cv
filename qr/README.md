# CV QR codes

Scan target: **https://kaseyleung.github.io/cv/**

| File | Use | Spec |
|---|---|---|
| `kasey-leung-cv-qr.png` | Clean QR — recommended for placing directly on a resume | 1640 × 1640 px, dark #0a0a0b on white, 4-module quiet zone |
| `kasey-leung-cv-qr.svg` | Vector version of the same QR | Suitable for print / resizing |
| `kasey-leung-cv-qr-card.png` | Interactive CV card — **SCAN & PLAY.**; calls out the camera shutter, microphone, 3D studio and 15-second film | 2400 × 3000 px, 4:5 |
| `card-source.html` | Editable source for the card (Chrome screenshot at 1200×1500 CSS px, 2× DPR) | Uses Anton / Inter / Noto Sans SC / Space Mono |

QR settings: **version 4, byte mode, error correction H**, 4-module quiet zone. No logo is placed over the QR.

The interactive card carries the Chinese line 「可以点开的简历。」, the headline **SCAN & PLAY.** and the four interaction labels:

1. PRESS THE SHUTTER — click the blue camera
2. TAP THE MIC — hear my voice
3. DRAG TO SPIN · 3D — the original CV, in 3D
4. PLAY THE 15″ FILM — watch the quick intro

## Using it on a resume

- For a resume, the plain PNG is the most flexible; the branded card is the interactive-theme version to put in a portfolio, footer or email signature.
- Use `kasey-leung-cv-qr.png` (or the SVG) as the main QR; keep the white quiet zone intact.
- Do not crop the white margin, invert the colours or put text / a logo over the modules.
- Print at least **2.5 × 2.5 cm**; larger is safer. Test the printed copy with a phone before sending.
- The QR opens the Simplified Chinese home page; the language button on the site switches to 繁體中文 / English.
- The same URL powers every CV page; no login required.

Decoded after export with macOS Vision: the clean PNG decodes to `https://kaseyleung.github.io/cv/`, and the card remains decodable at a 4× smaller preview size.
