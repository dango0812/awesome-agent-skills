# Triage a PDF and pick the tool

How to find out what kind of PDF you hold, what each library and command really does, and which route to take before touching the file.

Keywords: pdf triage, diagnose pdf, scanned or text pdf, fillable form, xfa, encrypted pdf, signed pdf, pypdf, pdfplumber, pymupdf, fitz, pypdfium2, pikepdf, qpdf, pdftotext, poppler, xpdf, reportlab, pdf-lib, pdf.js, agpl license, PDF 분석, PDF 종류, 스캔 PDF, PDF 라이브러리, 도구 선택, 암호 걸린 PDF

## Why triage comes first

A PDF is a set of positioned glyphs, pictures and objects. It has no paragraphs, no reading order and no tables unless somebody added a structure tree. The same file can hold real text on one page and a scanned photo on the next. Each kind needs a different tool, so one minute of diagnosis saves an hour of wrong output.

## The kinds of PDF

| Kind | How it shows up | Route |
|---|---|---|
| Text PDF | Characters per page in the hundreds or more, text reads cleanly | Extract text directly, see [reading-text-and-layout.md](reading-text-and-layout.md) |
| Scan | Near zero characters, one image covering the whole page | OCR, see [ocr-scans.md](ocr-scans.md) |
| Mixed | Some pages text, some scans, or a scan with an old OCR layer of poor quality | Decide page by page |
| Broken text map | Text comes out as `(cid:12)`, boxes or random letters while the page looks fine | Treat like a scan and OCR it |
| Fillable form (AcroForm) | `/AcroForm` in the catalog, widget annotations, `get_fields()` returns names | [forms-fillable.md](forms-fillable.md) |
| Flat form | A form layout with labels and lines but no fields | [forms-flat.md](forms-flat.md) |
| XFA form | `/XFA` inside `/AcroForm`; many viewers show a blank page or a "please wait" message | Say so, see the XFA section in [forms-fillable.md](forms-fillable.md) |
| Encrypted | `is_encrypted` true; may open with an empty password and only block editing | [security-and-redaction.md](security-and-redaction.md) |
| Signed | A field of type `/Sig`, or `/ByteRange` in the file | Any rewrite breaks it, see [annotate-review-sign.md](annotate-review-sign.md) |
| PDF/A or tagged | `pdfaid:part` in the XMP metadata, `/StructTreeRoot` in the catalog | Keep the conformance, see [accessibility-and-pdfa.md](accessibility-and-pdfa.md) |

## Diagnose script

Run this on a copy before any work. It was run with pypdf 7.3.1 on test files made in the lab (a report, a fillable form, a flat form) and printed the expected values for each.

```python
import sys
from pypdf import PdfReader

r = PdfReader(sys.argv[1])
print("encrypted:", r.is_encrypted)
if r.is_encrypted:
    print("empty password opens:", r.decrypt(""))   # 0 failed, 1 user password, 2 owner password
print("pages:", len(r.pages))
print("metadata:", dict(r.metadata or {}))
root = r.trailer["/Root"]
print("acroform:", "/AcroForm" in root, "xfa:", "/AcroForm" in root and "/XFA" in root["/AcroForm"])
print("tagged:", "/StructTreeRoot" in root, "lang:", root.get("/Lang"))
print("outline items:", len(r.outline))
fields = r.get_fields() or {}
print("fields:", len(fields), "signatures:", [n for n, f in fields.items() if f.get("/FT") == "/Sig"])
for i, p in enumerate(r.pages, 1):
    text = (p.extract_text() or "").strip()
    mb, cb = p.mediabox, p.cropbox
    print(f"p{i}: {float(mb.width):.0f}x{float(mb.height):.0f}pt rot={p.rotation} "
          f"crop={'same' if list(mb) == list(cb) else list(cb)} chars={len(text)} "
          f"images={len(p.images)} annots={len(p.get('/Annots') or [])}")
```

Read the output this way.

- Characters per page near zero while the page shows content means a scan. Confirm by rendering the page (see [checking-output.md](checking-output.md)).
- `rot` other than 0, or a crop box that differs from the media box, means coordinates you compute will land in the wrong place unless you account for them.
- Mixed page sizes (A4 595 by 842 points, Letter 612 by 792) matter for merges and stamps.
- A file that will not open at all may be damaged. pypdf stops with "startxref not found" on a truncated file, while pikepdf (built on qpdf) opened the same file in the lab, repaired it and saved a clean copy. See [editing-pages.md](editing-pages.md).

For a scan, also measure how much of the page images cover. In the lab a rendered page reinserted as an image gave 0 characters and a coverage of 1.0.

```python
import pymupdf
page = pymupdf.open(path)[0]
cover = sum(pymupdf.Rect(i["bbox"]).get_area() for i in page.get_image_info()) / page.rect.get_area()
```

## What each tool really does

| Tool | Good at | Cannot or should not |
|---|---|---|
| pypdf (BSD) | Merge, split, rotate, crop, reorder, metadata, outline, encrypt and decrypt, read and fill form fields, flatten fields, stamp overlays, incremental saves | Render pages, OCR. Its plain text extraction is fair, its layout mode is rough |
| pdfplumber (MIT, on pdfminer.six) | Words and characters with positions, lines and rectangles, tables with tunable settings, crop to a box, a debug image of what it found | Render with fidelity, edit |
| PyMuPDF, imported as `pymupdf` (AGPL or a paid license) | Fast text in many modes, search with rectangles, render to PNG, extract images, true redaction, annotations, fill and flatten widgets, insert text and images, n-up, table finder, OCR through tesseract | Check that the AGPL fits the project before you ship code that imports it |
| pypdfium2 (Apache or BSD) | Fast rendering with the PDFium engine used by Chromium, plain text | Fine grained editing |
| pikepdf (MPL, on qpdf) | Opens damaged files, repairs, linearizes, encrypts with fine permissions, edits XMP metadata, low level object work | Text extraction, rendering |
| qpdf command line (Apache) | Merge, split, page ranges, rotate, decrypt, encrypt, linearize, check, repair | Not checked when this was written, pikepdf covers it from Python |
| pdftotext | Fast text, layout mode keeps columns | Two different programs share the name, see below |
| reportlab (BSD) | New PDFs from code, platypus flow layout, tables, charts, AcroForm fields | Edit existing pages |
| pdf-lib (MIT, JavaScript) | Create and modify PDFs in Node or the browser, fill fields, copy pages | Render, extract text |
| pdf.js, package pdfjs-dist (Apache) | Render in a browser, text with coordinates, read annotations | Edit |
| pyHanko (MIT) | Real digital signatures, timestamps, signature validation | Visual layout |
| Headless Edge or Chrome | HTML to PDF with selectable text, live links, tags, outline | Edit an existing PDF |
| Word, Excel, PowerPoint | Their own files to PDF, most faithfully | Fill AcroForm fields |

Two notes measured when this was written.

- Git for Windows ships `pdftotext` from xpdf 4.06, not the poppler one. It has `-layout`, `-table`, `-raw` and `-enc`, but no `-bbox-layout`, and without `-enc UTF-8` it dropped every Korean character. Poppler builds add `-bbox-layout`, `pdftoppm`, `pdfimages` and `pdffonts`. Run `pdftotext -v` to see which one you have.
- Versions in the lab were pypdf 7.3.1, pdfplumber 0.11.11, PyMuPDF 2.2, pypdfium2 5.15.2, pikepdf 10.18.4, reportlab 5.1.3, pyHanko 0.38.2. APIs move. pypdf 7 removed the old `remove_identicals` and `remove_orphans` arguments, for example. When a call fails, print `inspect.signature(...)` and adapt instead of guessing.

## Pick the route

1. Use what is installed. Check with `pip show`, `command -v`, or by importing.
2. If nothing installed can do the job, install a Python package into a project virtual environment or user scope. Never install a desktop app such as LibreOffice or Acrobat without the owner asking.
3. Pick the strongest route that is present.
   - Reading: pdfplumber or PyMuPDF; OCR for scans.
   - Making from content you write: HTML printed by a headless browser first, reportlab second. See [making-from-html.md](making-from-html.md) and [making-with-reportlab.md](making-with-reportlab.md).
   - Converting a Word, Excel or PowerPoint file: the Office app, then LibreOffice if installed, then a rebuild as HTML. See [office-to-pdf.md](office-to-pdf.md).
   - Page edits: pypdf, or pikepdf for damaged files.
   - Redaction: PyMuPDF.
   - Signatures that must be cryptographic: pyHanko or the owner's signing service.
4. Write the work as a script file, not a chain of one liners, so it can be rerun after a fix.

## Working conventions

- Work on a copy. Keep the original untouched and name outputs clearly (`contract-filled.pdf`, `report-v2.pdf`).
- Keep scratch files in a temporary folder such as `tmp/pdfs/` and delete them at the end. Put deliverables where the owner expects them.
- Keep file names stable and descriptive across reruns.
- Never claim a result the file does not show. A filled field, a redaction, a text layer or an embedded font counts only after you read it back from the output.
- Headless runs. If nobody can answer, infer missing choices (paper size from the locale or the source file, A4 outside the US and Canada) and state each guess in the report.

## Related

- [reading-text-and-layout.md](reading-text-and-layout.md) shares text extraction. Open it once triage says the file has real text.
- [ocr-scans.md](ocr-scans.md) shares scanned pdf. Open it when characters per page are near zero.
- [checking-output.md](checking-output.md) shares render and verify. Every route ends there.
- [../document/automation.md](../document/automation.md) shares route choice between the Office app, a library and LibreOffice for Word files.
- [../spreadsheet/automation.md](../spreadsheet/automation.md) shares the same route choice for Excel files.
