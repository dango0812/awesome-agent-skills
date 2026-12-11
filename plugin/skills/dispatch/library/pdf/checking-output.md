# Check a PDF before you deliver it

How to prove a PDF is right from the file itself: structure, text, fields, fonts and numbers read back by code, then every changed page rendered and looked at, with a quality bar and a report format.

Keywords: verify pdf, check pdf output, render pdf to png, pdf to image, get_pixmap, pypdfium2 render, pdftoppm, visual check, fonts embedded, pdffonts, page count, page size, leftover placeholders, compare renders, image diff, quality bar, PDF 검수, PDF 확인, 이미지로 렌더링, 글꼴 포함 확인, 쪽수 확인, 미리보기, 시각 검사

## Principle

Do not report a result the file does not show. A filled field, a redaction, a text layer, an embedded font or a page count counts only after you read it back from the output. Layout counts only after you looked at a render. If you could not render, say the visual check was skipped.

## 1. Structure and text, by code (verified)

```python
import re, sys
import pymupdf
from pypdf import PdfReader

path = sys.argv[1]
r = PdfReader(path)
root = r.trailer["/Root"]
print("pages:", len(r.pages))
for i, p in enumerate(r.pages, 1):
    print(f"  p{i}: {float(p.mediabox.width):.0f}x{float(p.mediabox.height):.0f}pt rot={p.rotation}")
print("metadata:", dict(r.metadata or {}))
print("tagged:", "/StructTreeRoot" in root, "lang:", root.get("/Lang"), "outline:", len(r.outline))

doc = pymupdf.open(path)
not_embedded = set()
for page in doc:
    for xref, ext, ftype, base, name, enc in page.get_fonts():
        if ext == "n/a" and ftype != "Type3":     # Type3 glyphs live inside the file
            not_embedded.add(base)
print("fonts not embedded:", sorted(not_embedded) or "none")

text = "\n".join(page.get_text() for page in doc)
print("leftovers:", re.findall(r"TODO|TBD|lorem ipsum|xxxx|\{\{[^}]*\}\}|\[\[[^\]]*\]\]|#REF!|#VALUE!|NaN|undefined", text, flags=re.I)[:20])
print("empty pages:", [i for i, page in enumerate(doc, 1) if not page.get_text().strip() and not page.get_images()])
print("links on page 1:", [l.get("uri") or l.get("page") for l in doc[0].get_links()])
```

Then check against the plan.

- Page count and order as planned. For a merge, the sum of the pages taken from each input.
- Each page's size and orientation (A4 595 by 842, Letter 612 by 792, landscape swapped).
- Every string that must appear is found; every placeholder, template token, tool marker or "lorem" is absent. Citations read as human text, never as tool tokens.
- For redaction, every redacted item gives zero hits in the text and in the raw bytes ([security-and-redaction.md](security-and-redaction.md)).
- For a form, `get_fields()` values match the value list; count filled against all fields ([forms-fillable.md](forms-fillable.md)).
- Fonts. Base 14 fonts such as Helvetica show as not embedded; that is acceptable for Latin text in everyday files but not for PDF/A or print shops. Every other font must be embedded. With poppler, `pdffonts out.pdf` lists the same with an "emb" column.
- Numbers. Recompute key totals, counts and percentages from the source data by a second method, and compare with what the PDF prints. Match table row counts against the source.
- File size within what you expected. A 40 MB memo has unshrunk images; a 5 KB report is missing content.

## 2. Render and look

Render every changed page; for long files, every page at low resolution plus the important ones larger.

```python
import pymupdf
doc = pymupdf.open("out.pdf")
for i, page in enumerate(doc, 1):
    page.get_pixmap(dpi=110).save(f"check_{i:03d}.png")          # 100 to 150 dpi to read; 50 for a quick overview
    # zoom into a region: page.get_pixmap(dpi=200, clip=pymupdf.Rect(x0, y0, x1, y1))
```

Other renderers (pypdfium2 verified, pdftoppm not checked when this was written):

```python
import pypdfium2 as pdfium
pdf = pdfium.PdfDocument("out.pdf")
for i, page in enumerate(pdf, 1):
    page.render(scale=150 / 72).to_pil().save(f"check_{i:03d}.png")
```

```bash
pdftoppm -png -r 110 out.pdf check            # poppler; -f and -l limit pages
```

If no renderer is installed and you cannot add a Python package, say so; do not install a desktop app to check.

Look at each image for these defects:

- Text clipped at a margin or cell edge, overlapping text, text running outside its box.
- Black or empty boxes in place of characters (missing glyphs: non Latin text, emoji, Unicode subscripts, special dashes).
- Wrong page order, a blank page, a page in the wrong orientation.
- A table that breaks without its header row, a row split across pages, a wide table cut at the right edge.
- A heading alone at the bottom of a page, a single line of a paragraph alone at the top.
- Images cut off, blurry or stretched; charts without labels; diagrams that failed to render.
- Headers, footers and page numbers wrong on the first page, after a landscape page or on the last page.
- Filled values outside their boxes, checkboxes without marks, stamps covering content.
- Inconsistent typography: sizes, spacing, margins and heading levels that do not follow one system.

Fix, render again, and look again. Do not deliver until the latest render shows no defects.

## 3. Compare before and after

When you edited an existing file, compare renders of the same page. Verified with Pillow:

```python
import pymupdf
from PIL import Image, ImageChops

def render(path, i, dpi=72):
    pix = pymupdf.open(path)[i].get_pixmap(dpi=dpi)
    return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)

a, b = render("before.pdf", 0), render("after.pdf", 0)
diff = ImageChops.difference(a, b).convert("L")
box = diff.getbbox()                                                    # None means identical
changed = diff.point(lambda p: 255 if p > 30 else 0).histogram()[255] / (a.width * a.height)
```

Changes should appear only where you meant them (the stamp, the filled fields, the redacted boxes). A change elsewhere means the edit touched more than intended. Light marks such as a 25 percent gray watermark fall under a threshold of 30, so lower it when you check faint changes.

## 4. Test cases worth keeping

When you build a PDF pipeline, keep small input files that exercise the hard parts, and check each output by extraction and render:

- Every paragraph of the source extracts cleanly, including bold, italic and inline code, curly quotes, dashes, an ellipsis, a list and a block quote.
- A second top level heading starts a new page and its text is still found.
- A table taller than a page breaks between rows, keeps its header, and every row marker is present.
- Emoji and non Latin text render as glyphs, not boxes.
- A wide diagram lands on a landscape page; a screenshot does not; a per image override wins.
- A deliberately broken diagram shows a visible error, not raw code.
- Images of several shapes (wide, tall, square) fit the content box without cropping.
- A relative image path resolves, and a missing one shows a placeholder (or fails in strict mode).
- Every kind of block placed right after a subheading (paragraph, bulleted and numbered list, quote, code, table, image, an inline image in a sentence, a diagram) renders and extracts. Layouts that put subheadings in a side column break here first, as do two subheadings in a row and a long subheading that wraps over several lines.
- Long paragraphs wrap at a comfortable measure, and a heading never sits alone at the bottom of a page.

## 5. Report

Say:

- The output path, page count, page size and file size.
- The route used (for example "HTML printed with headless Edge", "pypdf merge", "PyMuPDF redaction").
- What was checked by code and passed, and what was checked by looking.
- What could not be checked and why (no renderer, no validator, no password).
- Assumptions made in a headless run (paper size, defaults, empty fields left for the owner).

Use `verify-work` for the evidence format.

## Related

- [triage-and-tools.md](triage-and-tools.md) shares the diagnose script and renderers.
- [making-from-html.md](making-from-html.md) shares the browser route this check most often follows.
- [forms-fillable.md](forms-fillable.md) shares reading field values back.
- [security-and-redaction.md](security-and-redaction.md) shares proving a redaction.
- [accessibility-and-pdfa.md](accessibility-and-pdfa.md) shares tags, language and PDF/A checks.
- [../verify-work.md](../verify-work.md) is the card for final evidence and reporting.
