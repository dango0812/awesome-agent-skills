# Read scanned PDFs with OCR

How to recognize a scan, turn its page images into text or a searchable PDF, and check the result, with the tools you are likely to find installed.

Keywords: ocr, scanned pdf, image pdf, searchable pdf, text layer, tesseract, pytesseract, ocrmypdf, windows ocr, Windows.Media.Ocr, get_textpage_ocr, deskew, dpi, kor+eng, language pack, cid garbage, 스캔 PDF, 문자 인식, 광학 문자 인식, 검색 가능한 PDF, 텍스트 레이어, 테서랙트

## Recognize a scan

- Characters per page near zero while the rendered page shows text (see the diagnose script in [triage-and-tools.md](triage-and-tools.md)).
- One image covering the whole page. In the lab a page rendered to an image and reinserted gave 0 characters and an image coverage of 1.0.
- Text that extracts as `(cid:N)` or random letters while the page looks fine. The font has no Unicode map, so OCR is the only way to get text.
- A scan that already has an old OCR layer. Extraction returns text, but with odd errors. Compare a few lines with the image; if it is poor, redo the OCR.
- Mixed files: decide page by page, and OCR only the pages that need it.

## Pick the OCR route

| Route | When | Status here |
|---|---|---|
| ocrmypdf | Installed, and you need a searchable PDF that keeps the page images | Not installed, unverified |
| tesseract with pytesseract | Installed, and you need text or a per page PDF | Not installed, unverified |
| PyMuPDF `page.get_textpage_ocr()` | PyMuPDF and tesseract both installed | Verified only that it fails cleanly with "Tesseract is not installed" when tesseract is missing |
| Windows built in OCR (`Windows.Media.Ocr`) | Windows 10 or 11, nothing else installed | Verified below |
| A vision model reading the page image | No OCR engine, small number of pages | Works for reading; mark every value as model read and check it |

Do not install tesseract or other desktop software without the owner's go ahead. Python packages in a virtual environment are fine.

## Render the pages first

OCR works on images. Render at about 300 dpi for body text, 400 for small print. Lower resolutions lose thin strokes; much higher ones only slow things down.

```python
import pymupdf
doc = pymupdf.open("scan.pdf")
for i, page in enumerate(doc, 1):
    page.get_pixmap(dpi=300).save(f"page_{i:03d}.png")
```

This avoids pdf2image, which needs poppler installed. With poppler: `pdftoppm -png -r 300 scan.pdf page`.

## Tesseract (unverified here)

```bash
tesseract --list-langs                       # check the language packs first
tesseract page_001.png out -l kor+eng --psm 3          # out.txt
tesseract page_001.png out -l kor+eng pdf               # out.pdf with a text layer
```

```python
import pytesseract
from PIL import Image
text = pytesseract.image_to_string(Image.open("page_001.png"), lang="kor+eng")
data = pytesseract.image_to_data(Image.open("page_001.png"), lang="kor+eng", output_type=pytesseract.Output.DICT)
# data has text, conf, left, top, width, height per word; low conf words need a human look
```

- Always pass the languages. Korean needs `kor`, Japanese `jpn`, simplified Chinese `chi_sim`. Mixed documents use `kor+eng`.
- Page segmentation. `--psm 3` is automatic, `--psm 6` treats the image as one block (good for a cropped table or form), `--psm 4` for a single column of variable sizes.

## ocrmypdf (unverified here)

```bash
ocrmypdf -l kor+eng --skip-text in.pdf out.pdf       # OCR only pages without text
ocrmypdf -l kor+eng --redo-ocr in.pdf out.pdf        # replace an old, poor OCR layer
ocrmypdf -l eng --force-ocr in.pdf out.pdf           # rasterize and OCR everything (loses vector text)
ocrmypdf --deskew --rotate-pages -l eng in.pdf out.pdf
ocrmypdf --output-type pdfa -l eng in.pdf out.pdf    # PDF/A output
```

It keeps the page images and adds an invisible text layer, so the file looks the same and becomes searchable.

## Windows built in OCR (verified)

Windows 10 and 11 include an OCR engine for the languages installed in the user profile. This PowerShell 5.1 script read a 200 dpi page image in the lab and returned the Korean and English text.

```powershell
param([string]$Image)   # full path to a PNG
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
  $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and
  $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Await($op, [Type]$t) { $task = $asTask.MakeGenericMethod($t).Invoke($null, @($op)); $task.Wait(-1) | Out-Null; $task.Result }
$file    = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($Image)) ([Windows.Storage.StorageFile])
$stream  = Await ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
$decoder = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
$bitmap  = Await ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
$engine  = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
$result  = Await ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
$result.Text | Out-File -Encoding utf8 ($Image + '.txt')
```

What the lab run showed, and what to expect from any OCR.

- `Quarterly` came back as `QuarterIy` and `Item` as `ltem`. Capital I, small l and the digit 1 are the classic confusions, along with O and 0, and rn and m.
- The subscript in H2O was dropped.
- The table was read column by column, not row by row. `$result.Lines` and each word's `BoundingRect` give positions; rebuild rows by grouping words with similar y.
- The engine uses the first profile language it supports (it reported `ko`). Use `[Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage(...)` with a `Windows.Globalization.Language` to force one, and check `OcrEngine.AvailableRecognizerLanguages` (both not run here).
- Very large images fail. Keep the longer side under `OcrEngine.MaxImageDimension` (read it at run time; not run here).
- It gives text and word boxes, not a PDF. Add the text layer yourself (next section).

## Make a searchable PDF without ocrmypdf

With words and positions from any engine, write invisible text over the image with PyMuPDF. Render mode 3 draws nothing but stays searchable and selectable. Verified in the lab: the inserted words came back from `get_text()` and `search_for()`.

```python
page.insert_text((x_pt, baseline_y_pt), word, fontsize=size_pt, render_mode=3)
```

Convert pixel boxes with `points = pixels * 72 / dpi`, and remember PyMuPDF measures y from the top. For non Latin text, register a font that has the glyphs (`page.insert_font(fontname="malgun", fontfile="C:/Windows/Fonts/malgun.ttf")`) and pass `fontname`.

## Improve hard scans

- Deskew and rotate first. A page rotated by 90 degrees reads as nonsense.
- Crop to the region you need and OCR the crop, which also lets you use a single block mode.
- Grayscale and raise contrast; remove colored backgrounds and stamps if they overlap text.
- Increase dpi for small print, footnotes and tables.
- Handwriting is beyond these engines. Say so and transcribe only what you can read with confidence, marked as such.

## Check OCR output

1. Mark OCR text as OCR in the output and the report.
2. Check every name, number, date, amount and identifier against the page image. Zoom into a crop of each.
3. Recompute totals from OCR numbers; a mismatch points at a misread digit.
4. Spot check a sample of ordinary lines on each page and report the error rate you saw.
5. For a searchable PDF, search for a few known words and confirm the hits land on the right spot.

## Related

- [triage-and-tools.md](triage-and-tools.md) shares scan detection and the diagnose script.
- [reading-text-and-layout.md](reading-text-and-layout.md) shares coordinates and text cleanup after OCR.
- [forms-flat.md](forms-flat.md) shares scanned forms. Open it to fill a form that is only an image.
- [accessibility-and-pdfa.md](accessibility-and-pdfa.md) shares searchable text and PDF/A for archived scans.
- [../research/deep-reading.md](../research/deep-reading.md) shares reading what you extracted.
