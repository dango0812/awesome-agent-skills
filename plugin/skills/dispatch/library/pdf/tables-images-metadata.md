# Extract tables, images, metadata and other parts

How to pull tables into data frames, embedded images, metadata, bookmarks, links, annotations, attachments and page labels out of a PDF, and how to check each against the page.

Keywords: pdf table extraction, extract_tables, table settings, find_tables, pdf to excel, pdf to csv, extract images, pdfimages, metadata, xmp, document properties, bookmarks, outline, toc, links, annotations, attachments, embedded files, page labels, PDF 표 추출, 표를 엑셀로, 이미지 추출, 메타데이터, 문서 속성, 책갈피, 첨부 파일

## Tables

PDFs store a table as lines and positioned words. Every extractor rebuilds the grid by guessing, so check every table against the rendered page.

1. Render the page and look at the table first: ruled lines, borderless, merged header cells, cells wrapping onto two lines.
2. Pick the strategy.

| Table looks like | pdfplumber settings |
|---|---|
| Full grid of ruled lines | `{"vertical_strategy": "lines", "horizontal_strategy": "lines"}` (the default) |
| No lines, aligned columns | `{"vertical_strategy": "text", "horizontal_strategy": "text"}` |
| Lines between rows only | `{"vertical_strategy": "text", "horizontal_strategy": "lines"}` |
| Lines almost meeting | raise `snap_tolerance` (3 is the default) and `intersection_tolerance` (try 15) |

3. Extract with the page number kept.

```python
import pdfplumber, pandas as pd
frames = []
with pdfplumber.open("in.pdf") as pdf:
    for pno, page in enumerate(pdf.pages, 1):
        for t in page.extract_tables():          # or extract_tables(settings)
            if t and len(t) > 1:
                df = pd.DataFrame(t[1:], columns=t[0])
                df["page"] = pno
                frames.append(df)
combined = pd.concat(frames, ignore_index=True)
combined.to_excel("tables.xlsx", index=False)    # needs openpyxl
```

In the lab this pulled a 60 row table that spans two pages into 60 rows, because the header row repeats on each page and becomes the columns each time. When the header does not repeat, the first row on the next page is data; detect that (no header text in it) and append it as a row.

4. Debug what pdfplumber saw.

```python
im = page.to_image(resolution=150)
im.debug_tablefinder()        # draws the detected cells
im.save("debug_table.png")
```

5. PyMuPDF has its own finder, often better on borderless tables. `tabs = page.find_tables(); t = tabs.tables[0]; t.header.names; t.to_pandas()`. Run in the lab, it found the header names and the rows.
6. Fix by hand what no extractor gets right: merged header cells, a cell whose text wraps into two rows, totals rows, footnote markers glued to numbers.
7. Check. Compare the row and column count of each table with the render. Recompute totals from the extracted cells and compare with the printed totals. Turn number strings into numbers (strip thousands separators, currency signs, parentheses for negatives) and count failures.

For instrument or lab reports that exist only as PDF, extract the tables this way first, then parse the frames as you would a CSV.

## Images

- Pull the embedded image bytes rather than rendering whole pages. It keeps the original resolution and format.

```python
import pymupdf
doc = pymupdf.open("in.pdf")
for pno, page in enumerate(doc, 1):
    for img in page.get_images(full=True):
        xref = img[0]
        info = doc.extract_image(xref)            # image bytes, ext, width, height
        open(f"p{pno}_x{xref}.{info['ext']}", "wb").write(info["image"])
```

```python
from pypdf import PdfReader
for img in PdfReader("in.pdf").pages[0].images:   # name and data
    open(img.name, "wb").write(img.data)
```

Both were run in the lab and wrote the image back out.

- With poppler installed: `pdfimages -list in.pdf` lists images with size and resolution, `pdfimages -all in.pdf out/img` keeps original formats, `-j` writes JPEG where possible, `-p` adds the page number to names. Not run here (poppler was not installed).
- An image may be split into strips or tiles, carry a separate soft mask for transparency, or be a vector drawing that has no image at all. To capture a figure as it looks, render the region instead: `page.get_pixmap(dpi=200, clip=rect)`.
- Finding figures on a page without knowing their position needs layout analysis (render, then find non white regions). Start from the image and drawing rectangles PyMuPDF gives (`page.get_image_info()`, `page.get_drawings()`), which is far simpler.

## Metadata

```python
from pypdf import PdfReader
meta = PdfReader("in.pdf").metadata       # title, author, subject, creator, producer, dates
```

```python
import pymupdf
pymupdf.open("in.pdf").metadata           # format (PDF version), title, author, encryption and more
```

```python
import pikepdf
with pikepdf.open("in.pdf") as pdf:
    xmp = pdf.open_metadata()             # XMP packet, for example xmp.get("dc:title"), xmp.get("pdfaid:part")
```

The document information dictionary and the XMP packet can disagree. Viewers prefer XMP when present. When you set a title, set both (pikepdf `with pdf.open_metadata() as m: m["dc:title"] = ...` was verified to round trip). Creator and producer reveal the tool that made the file, which helps when you diagnose odd behavior.

## Bookmarks, links, annotations, attachments, page labels

| Part | pypdf | PyMuPDF |
|---|---|---|
| Outline (bookmarks) | `reader.outline` (nested lists for children) | `doc.get_toc()` gives `[level, title, page]` rows |
| Links | the `/Annots` entries with `/Subtype /Link` | `page.get_links()` gives `uri` or target `page` |
| Annotations | `page["/Annots"]`, each with `/Subtype` and `/Contents` | `page.annots()`, with `a.type` and `a.info["content"]` |
| Attachments | `reader.attachments` maps names to lists of bytes | `doc.embfile_names()`, `doc.embfile_get(name)` |
| Page labels | `reader.page_labels` (for example `i`, `1`, `2`) | `page.get_label()` |

All five were read back in the lab from files written with those libraries. Page labels matter when a user says "page 5": they may mean the printed label, not the fifth sheet. State which one you used.

Comments and highlights left by reviewers are annotations. When asked what reviewers said, list each with page, type, author (`/T`), date and text.

Attachments can carry anything, including other PDFs or executables. Do not open them blindly; list them and report.

For a browser or Node project, pdf.js reads the same parts: `page.getTextContent()` gives items with a `transform` whose last two numbers are x and y, and `page.getAnnotations()` gives subtype, contents and rectangle. Not run here.

## Related

- [reading-text-and-layout.md](reading-text-and-layout.md) shares extraction tools and coordinate systems.
- [editing-pages.md](editing-pages.md) shares bookmarks, metadata and attachments. Open it to write these parts.
- [annotate-review-sign.md](annotate-review-sign.md) shares annotations. Open it to add comments and highlights.
- [../data-analysis/data-quality-audit-and-cleaning.md](../data-analysis/data-quality-audit-and-cleaning.md) shares cleaning extracted tables before analysis.
- [../spreadsheet/power-query-and-macros.md](../spreadsheet/power-query-and-macros.md) shares repeatable import and cleaning. Open it when extracted tables land in a workbook every month.
