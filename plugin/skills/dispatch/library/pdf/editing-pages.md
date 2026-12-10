# Edit pages: merge, split, reorder, stamp, number, compress, repair

How to change an existing PDF with a library so text, links, bookmarks and fields survive: merging, splitting, reordering, rotating, cropping, resizing, watermarks, stamps, page numbers, bookmarks, metadata, attachments, shrinking and repairing.

Keywords: merge pdf, combine pdf, split pdf, extract pages, reorder pages, delete pages, rotate pages, crop pdf, cropbox, resize pages, n-up, watermark, stamp, page numbers, bates numbering, add bookmarks, metadata, compress pdf, repair pdf, pikepdf, PDF 합치기, PDF 나누기, 페이지 순서 변경, 회전, 자르기, 워터마크, 쪽 번호 넣기, 용량 줄이기, PDF 복구

## Ground rules

- Work on a copy. Write to a new file name and keep the original.
- Use a PDF library, never "print to PDF" again. Printing again turns text into a new layout, drops links, bookmarks, fields and tags, and can rasterize.
- If the file is digitally signed, any rewrite breaks the signature. Tell the owner first; see [annotate-review-sign.md](annotate-review-sign.md) for incremental updates.
- After every edit, run the checks at the end of this file.

Everything marked verified ran with pypdf 7.3.1, PyMuPDF 2.2 or pikepdf 10.18.4 in the lab.

## Merge

```python
from pypdf import PdfWriter
w = PdfWriter()
w.append("a.pdf")                                     # whole file, keeps its bookmarks
w.append("b.pdf", pages=[0])                          # chosen pages, zero based list
w.append("c.pdf", pages=(1, 3), import_outline=False) # pages 2 and 3, no bookmarks
w.write("merged.pdf")
```

Verified: 6 pages, the first file's bookmarks kept, and the form fields of the one page taken from a form file came along. `append` also accepts `outline_item="Part B"` to add a bookmark for each input and `excluded_fields=` to drop parts.

Watch for these.

- Two inputs with form fields of the same name become one field; filling one fills both. Rename fields first or flatten the inputs.
- A4 and Letter pages, or portrait and landscape, mixed in one file. That is legal, but say so, or scale pages to one size (below).
- The merged file's metadata comes from the writer; set a title.
- Order matters. Sort the inputs on purpose (by name, date or a list the owner gave) and print the order you used.

With qpdf installed (not run here): `qpdf --empty --pages a.pdf b.pdf 1-3 -- merged.pdf`. With pdftk: `pdftk a.pdf b.pdf cat output merged.pdf`.

## Split, extract, reorder, delete

```python
from pypdf import PdfReader, PdfWriter
r = PdfReader("in.pdf")
for i, page in enumerate(r.pages, 1):                  # one file per page
    w = PdfWriter(); w.add_page(page); w.write(f"page_{i:03d}.pdf")

w = PdfWriter()                                        # new order, any subset
for i in [2, 0, 1]:
    w.add_page(r.pages[i])
w.write("reordered.pdf")

w = PdfWriter(clone_from="in.pdf")                     # delete page 2, keep everything else
del w.pages[1]
w.write("deleted.pdf")
```

PyMuPDF does the same in place (verified): `doc.select([2, 0])` keeps and orders pages, `doc.move_page(2, 0)` moves page 3 to the front, `doc.delete_page(1)` removes one.

`add_page` copies a page without the document's outline. Use `clone_from` or `append` when bookmarks and fields must survive, and rebuild bookmarks for the new order if needed.

qpdf ranges (not run here): `qpdf in.pdf --pages . 1,3-5,8,10-z -- out.pdf` (`z` is the last page), `qpdf --split-pages=3 in.pdf part_%d.pdf` for groups of three pages.

## Rotate, crop, resize, add blank pages

```python
w = PdfWriter(clone_from="in.pdf")
w.pages[0].rotate(90)                                  # clockwise, multiples of 90 only
w.pages[1].cropbox.lower_left = (50, 50)               # what viewers show and print
w.pages[1].cropbox.upper_right = (545, 792)
w.insert_blank_page(width=595, height=842, index=1)
for p in w.pages:
    p.scale_to(612, 792)                               # every page to Letter
w.write("edited.pdf")
```

Verified: rotation read back as 90, the crop box changed while the media box stayed, a blank page was inserted, and scaled pages measured 612 by 792.

- Rotation sets a flag; the content itself is unchanged. Coordinates you compute for stamps must account for it.
- Cropping hides content but does not remove it; the hidden part is still in the file and extractable. To really remove content, redact ([security-and-redaction.md](security-and-redaction.md)).
- Changing the media box instead of the crop box is the older way and also works; keep the two consistent.

Two pages per sheet (n-up), verified with PyMuPDF:

```python
import pymupdf
src = pymupdf.open("in.pdf"); out = pymupdf.open()
sheet = out.new_page(width=842, height=595)            # A4 landscape
sheet.show_pdf_page(pymupdf.Rect(0, 0, 421, 595), src, 0)
sheet.show_pdf_page(pymupdf.Rect(421, 0, 842, 595), src, 1)
out.save("2up.pdf")
```

## Watermarks, stamps and page numbers

Build a one page overlay the same size as each target page, then merge it over or under the content. Verified: a gray diagonal word under the content and "N / M" page numbers over it on every page.

```python
import io
from pypdf import PdfReader, PdfWriter
from reportlab.pdfgen import canvas
from reportlab.lib.colors import Color

def overlay(width, height, draw):
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=(width, height)); draw(c, width, height); c.save(); buf.seek(0)
    return PdfReader(buf).pages[0]

w = PdfWriter(clone_from="in.pdf")
n = len(w.pages)
for i, page in enumerate(w.pages, 1):
    W, H = float(page.mediabox.width), float(page.mediabox.height)
    def mark(c, W, H):
        c.saveState(); c.setFillColor(Color(0.6, 0.6, 0.6, alpha=0.25)); c.setFont("Helvetica-Bold", 72)
        c.translate(W / 2, H / 2); c.rotate(45); c.drawCentredString(0, 0, "DRAFT"); c.restoreState()
    page.merge_page(overlay(W, H, mark), over=False)           # under the content
    def number(c, W, H):
        c.setFont("Helvetica", 9); c.drawCentredString(W / 2, 20, f"{i} / {n}")
    page.merge_page(overlay(W, H, number))                     # over the content
w.write("stamped.pdf")
```

- Make the overlay per page size, or a stamp lands off page on mixed sizes. Account for rotation and a crop box that does not start at zero.
- A watermark under the content can be hidden by pages with an opaque white background (scans). Put it over the content with transparency instead.
- Stamp text is real text: it will show up in extraction and search. That is fine for page numbers; for a confidentiality mark, say so.
- Page numbers. Skip the cover if the owner wants, keep them clear of existing footers, and use the same position on every page. Legal Bates numbering is a prefix plus a zero padded running number across a set of files (for example `ABC000123`); keep a log of which file got which range.
- PyMuPDF alternative for a single line of text (verified): `page.insert_text((x, y), text, fontsize=9)`, with y measured from the top. For Korean text register a font with `page.insert_font`.

## Bookmarks, metadata, page labels, attachments

```python
w = PdfWriter(clone_from="in.pdf")
part = w.add_outline_item("Appendix", 2)              # title, zero based page index
w.add_outline_item("Data tables", 2, parent=part)
w.page_mode = "/UseOutlines"                          # open with the bookmark panel showing
w.add_metadata({"/Title": "Annual report 2026", "/Author": "Finance team", "/Subject": "FY2026"})
w.write("out.pdf")
```

Verified, including the nested child. With PyMuPDF (verified): `doc.set_toc([[1, "Start", 1], [2, "Table", 1], [1, "End", 3]])` with one based pages, `doc.set_page_labels([{"startpage": 0, "prefix": "", "style": "r", "firstpagenum": 1}, {"startpage": 1, "style": "D", "firstpagenum": 1}])` for roman numerals on the front matter, and `doc.embfile_add("data.csv", data_bytes, filename="data.csv")` to attach a file.

Also set the XMP title when the file has XMP metadata (see [tables-images-metadata.md](tables-images-metadata.md)).

## Make it smaller

Measure first: which part is big? Usually images, sometimes embedded fonts or duplicated objects after merges.

```python
w = PdfWriter(clone_from="in.pdf")
for p in w.pages:
    p.compress_content_streams()
w.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)
w.write("smaller.pdf")
```

pypdf 7 renamed these arguments; the old `remove_identicals` and `remove_orphans` now raise an error. On a small text report this saved about 2 percent.

Images are where size goes. Verified with PyMuPDF on a 6.5 MB scanned page: `doc.rewrite_images(dpi_threshold=100, dpi_target=72, quality=60)` then `doc.save(out, garbage=4, deflate=True)` gave 59 KB. That target is for screen previews; for print keep about 150 to 300 dpi and quality 75 or more. Compare renders before and after, and never shrink a file the owner needs for print or archive without saying so.

pikepdf can recompress streams and pack objects (verified): `pdf.save(out, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)`.

## Repair and linearize

```python
import pikepdf
with pikepdf.open("damaged.pdf") as pdf:              # qpdf repairs on open
    pdf.save("repaired.pdf")
with pikepdf.open("in.pdf") as pdf:
    pdf.save("web.pdf", linearize=True)               # fast first page over the web
```

Verified: a file with its cross reference table cut off failed in pypdf ("startxref not found") but opened in pikepdf with all 3 pages, and the saved copy opened everywhere. The linearized file reported `is_linearized` true. Command line equivalents (not run here): `qpdf --check in.pdf`, `qpdf damaged.pdf repaired.pdf`, `qpdf --linearize in.pdf web.pdf`.

If repair fails, try opening the file with PyMuPDF (which also repairs on open) and saving with `garbage=4`. Report what was lost.

## Large files and batches

- Process page by page or in chunks of pages, writing each chunk out, rather than holding many big writers in memory.
- In a batch, wrap each file in its own try block, log failures with the file name and the error, keep going, and list the failures at the end. Never let one bad file stop the batch silently.
- For hundreds of files, prefer command line tools or PyMuPDF for speed, and check a sample of outputs by rendering.

## Check after editing

1. Page count equals the plan (for a merge, the sum of the pages taken from each input).
2. Each page's size and rotation, page by page.
3. Text of a few pages extracts the same as before (nothing rasterized).
4. Bookmarks, links and fields still present where expected.
5. Render the first, a middle and the last page, and any stamped page, and look.
6. File size within what you expected.

## Related

- [security-and-redaction.md](security-and-redaction.md) shares encrypt, decrypt and true removal of content.
- [annotate-review-sign.md](annotate-review-sign.md) shares stamps, signed files and incremental saves.
- [tables-images-metadata.md](tables-images-metadata.md) shares reading bookmarks, metadata and attachments.
- [making-with-reportlab.md](making-with-reportlab.md) shares the canvas used for overlays.
- [checking-output.md](checking-output.md) shares page count, size and render checks.
