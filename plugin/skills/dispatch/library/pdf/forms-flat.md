# Fill a PDF form that has no fields

How to fill a flat or scanned form by finding where each answer belongs, checking the boxes before writing, placing the text as annotations or as page content, and proving the placement by rendering.

Keywords: fill flat pdf form, non fillable pdf, no form fields, scanned form, write text on pdf, freetext annotation, overlay text, merge_page, bounding box, label position, checkbox position, zoom crop, image to pdf coordinates, pdfplumber words lines rects, 양식 없는 PDF 채우기, 스캔 양식 작성, PDF에 글자 넣기, 좌표 변환, 체크 표시

## Pick the approach

1. Run the structure extraction below. If it finds the labels as text (Last, Name, Date of birth), use approach A: coordinates from the page structure. They are exact.
2. If the page is a scan, or the labels come out as `(cid:N)` or not at all, use approach B: estimate on the page image, then refine on zoomed crops.
3. If structure finds most fields but misses some (round checkboxes, faint boxes, decorative controls), use A for those it found and B for the rest, then convert everything to one coordinate system.

## Approach A: from the page structure

Extract labels, horizontal rules and small square boxes with pdfplumber. Verified on a reportlab flat form: it found every label word, both entry lines and both checkboxes.

```python
import pdfplumber
pages = []
with pdfplumber.open("flat.pdf") as pdf:
    for pno, p in enumerate(pdf.pages, 1):
        labels = [{"text": w["text"], "x0": w["x0"], "top": w["top"], "x1": w["x1"], "bottom": w["bottom"]}
                  for w in p.extract_words()]
        lines = [{"x0": l["x0"], "x1": l["x1"], "y": l["top"]}
                 for l in p.lines if abs(l["top"] - l["bottom"]) < 1]            # horizontal rules
        boxes = [{"x0": r["x0"], "top": r["top"], "x1": r["x1"], "bottom": r["bottom"]}
                 for r in p.rects if 5 <= r["width"] <= 15 and abs(r["width"] - r["height"]) < 2]   # small squares
        pages.append({"page": pno, "width": p.width, "height": p.height,
                      "labels": labels, "lines": lines, "checkboxes": boxes})
```

These coordinates are in points with the origin at the top left and y growing down.

Read the structure.

- Label groups. Adjacent words on the same row with a small gap form one label ("Last" plus "Name").
- Rows. Labels with nearly the same `top` share a row. Horizontal rules mark row bottoms.
- Entry area for a text answer. Left edge about 5 points right of the label's right edge. Right edge at the next label's left edge on that row, or the end of the rule line. Top at the label's top. Bottom at the rule below, or the label bottom plus the row height.
- Checkboxes. Use the detected square directly; the label usually sits just right of it.
- What it misses. Round checkboxes (only squares are detected), boxes drawn as four separate lines, very light colored elements, and boxes inside images. Find those with approach B.

## Approach B: from the page image

1. Render each page at a known dpi, for example 150 (`page.get_pixmap(dpi=150).save("page_1.png")` in PyMuPDF).
2. Look at the image and note rough pixel positions of each label, entry area and checkbox.
3. Refine each one on a zoomed crop. Crop a region around the estimate with about 50 pixels of padding, find the exact pixel where the entry area starts and ends and where its line or box sits, then add the crop offset back.

```python
from PIL import Image
img = Image.open("page_1.png")
x, y, w, h = 50, 120, 300, 80                 # crop origin and size in pixels
img.crop((x, y, x + w, y + h)).save("crop_name.png")
# a point found at (52, 18) inside the crop is at (52 + x, 18 + y) on the page image
```

With ImageMagick installed: `magick page_1.png -crop 300x80+50+120 +repage crop_name.png` (older installs use `convert`).

4. Group nearby fields into one crop to save steps, and repeat until every field has a refined box.

## Write the field list

Use one coordinate system per page and say which. Page points from approach A:

```json
{
  "pages": [{"page_number": 1, "pdf_width": 612, "pdf_height": 792}],
  "form_fields": [
    {"page_number": 1, "description": "Last name", "field_label": "Last Name",
     "label_bounding_box": [43, 65, 91, 75], "entry_bounding_box": [96, 63, 258, 79],
     "entry_text": {"text": "Smith", "font_size": 10}},
    {"page_number": 1, "description": "US citizen yes box", "field_label": "Yes",
     "label_bounding_box": [122, 102, 139, 112], "entry_bounding_box": [110, 103, 119, 112],
     "entry_text": {"text": "X", "font_size": 9}}
  ]
}
```

Image pixels from approach B use `image_width` and `image_height` instead, so the fill step knows to convert. Boxes are `[left, top, right, bottom]` with y from the top.

Conversions.

- Image pixels to points: `pdf_x = image_x * pdf_width / image_width`, the same for y with heights. With a known dpi this is `pixels * 72 / dpi`.
- Top down to PDF space (y up from the bottom): `pdf_y = page_height - top`. A box `[x0, top, x1, bottom]` becomes `[x0, H - bottom, x1, H - top]`.
- Account for a crop box offset and page rotation from the triage step, or the text lands in the wrong place.

## Check the boxes before writing

Two errors cause most bad fills: boxes that overlap (text printed over other text) and boxes too small for the font. This check ran clean on the lab form and is cheap to run every time.

```python
def check(fields):
    errs = []
    for i, a in enumerate(fields):
        x0, t, x1, b = a["entry"]
        if (b - t) < a["font_size"]:
            errs.append(f"{a['label']}: box height {b - t:.1f} is smaller than font {a['font_size']}")
        for c in fields[i + 1:]:
            if a["page"] == c["page"]:
                X0, T, X1, B = c["entry"]
                if x0 < X1 and X0 < x1 and t < B and T < b:
                    errs.append(f"{a['label']} overlaps {c['label']}")
    return errs
```

Keep the font size at or below about 80 percent of the box height, and check the text width too: `pdfmetrics.stringWidth(text, "Helvetica", size)` from reportlab must fit inside the box width, or shrink the size, or wrap if the box is tall enough.

## Place the text

Two verified routes. Both rendered correctly in the lab.

As annotations (FreeText). Easy to move or delete later; they do not show in text extraction, and some print paths or viewers hide annotations.

```python
from pypdf import PdfReader, PdfWriter
from pypdf.annotations import FreeText
r = PdfReader("flat.pdf"); w = PdfWriter(clone_from="flat.pdf")
for f in fields:
    H = float(r.pages[f["page"] - 1].mediabox.height)
    x0, t, x1, b = f["entry"]
    ann = FreeText(text=f["text"], rect=(x0, H - b, x1, H - t), font="Helvetica",
                   font_size=f"{f['font_size']}pt", font_color="000000",
                   border_color=None, background_color=None)
    w.add_annotation(page_number=f["page"] - 1, annotation=ann)
w.write("filled.pdf")
```

The annotation text sits at the top of its box, so make entry boxes tight around the writing line.

As page content (overlay). Prints everywhere and extracts as text; not editable afterwards.

```python
import io
from reportlab.pdfgen import canvas
from pypdf import PdfReader, PdfWriter
r = PdfReader("flat.pdf"); w = PdfWriter(clone_from="flat.pdf")
for pno, page in enumerate(w.pages, 1):
    W, H = float(page.mediabox.width), float(page.mediabox.height)
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=(W, H))
    for f in (f for f in fields if f["page"] == pno):
        x0, t, x1, b = f["entry"]
        c.setFont("Helvetica", f["font_size"])
        c.drawString(x0 + 2, H - b + (b - t - f["font_size"]) / 2 + 1, f["text"])   # vertically centered
    c.save(); buf.seek(0)
    page.merge_page(PdfReader(buf).pages[0])
w.write("filled.pdf")
```

For Korean or other non Latin answers, register a TrueType font in reportlab first ([making-with-reportlab.md](making-with-reportlab.md)); the built in Helvetica prints boxes.

For checkboxes, write `X` or a check mark (ZapfDingbats character `4`) centered in the box, sized to about 80 percent of the box.

## Verify

1. Render every filled page at about 100 to 150 dpi and look at each field, zooming into crops where text is small.
2. Fix by mode when something is off. Approach A: confirm you used page points with `pdf_width` and `pdf_height`. Approach B: confirm the image size matches the one you measured on and the dpi conversion. Mixed: confirm each visually estimated box was converted to points.
3. For the overlay route, extract the text and confirm every answer is there. For the annotation route, list the annotations per page and count them against the field list.
4. Report any field you left empty and why.

## Related

- [forms-fillable.md](forms-fillable.md) shares form filling. Open it when the form has real fields.
- [ocr-scans.md](ocr-scans.md) shares scanned pages and pixel to point conversion.
- [editing-pages.md](editing-pages.md) shares overlays merged onto pages.
- [annotate-review-sign.md](annotate-review-sign.md) shares annotations and signature images.
- [checking-output.md](checking-output.md) shares rendering pages to check placement.
