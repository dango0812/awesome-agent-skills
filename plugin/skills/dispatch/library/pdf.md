# pdf

Reads, makes, changes and fills PDF files, and proves the result from the file itself.

## Core

- Find out which kind of PDF it is first. Real text, a scan, a fillable form or a flat form, since each needs a different tool.
- To make a PDF, write the content as HTML, Markdown or a document and convert it. Draw pages by hand in code only when nothing else fits.
- Never trust extracted text for layout. Render the pages to images and look, when a renderer is already installed.
- Work on a copy, keep the original, and change pages with a PDF library instead of printing to a new file.
- Check the result from disk. Page count, page size, the text you can extract, the fields you filled and the fonts embedded.

## When to use

- Reading or extracting text, tables or images from a PDF, including scans.
- Making a PDF from content, or converting a document, page or Markdown file to PDF.
- Merging, splitting, rotating, reordering, cropping, stamping, numbering, encrypting or decrypting pages.
- Filling a form, with or without form fields. Redacting.
- Not for writing the content itself, which is `document`, `work-writing` or `plain-writing`, and not for the analysis of extracted data, which is `data-analysis`.

## Procedure

1. Frame the job. Read, make, change, fill or redact, and what done looks like (a value list, a file of N pages, every field filled). Note the paper size the reader uses, A4 in most countries and Letter in the US and Canada. In a one shot run, infer what is missing from the request and the files, note the guesses, and report them.
2. Check what is installed and pick the route (see Pick the tool). Use what is present. Install a library with pip or npm (project or user scope) only when none can do the job. Never install a desktop app such as LibreOffice or Acrobat.
3. Diagnose the file on a copy. Page count, encryption, page sizes and rotation of every page, characters of text per page, form fields, images, outline (bookmarks), metadata, and whether it is digitally signed.
4. Classify it. Text per page near zero while the page clearly shows content means a scan. Text that comes out as `(cid:12)` or garbage means a font without a text map, so treat it like a scan. Fields present means a fillable form. A form layout with no fields means a flat form. Rich XFA forms are their own case (see Cases).
5. Plan the tests before the work. Expected page count and order, the strings that must appear, the field values to read back, the numbers to recompute.
6. Do the work with the branch below that fits. Write it as a script file so it can be rerun.
7. Run the Check. Fix and rerun. Report the path, what was done, the route used, the assumptions, and anything unverified.

## Pick the tool

What each tool can really do.

- pypdf merges, splits, rotates, crops, reads and fills form fields, sets metadata, encrypts and decrypts. Its text extraction is plain and it cannot render or OCR.
- pdfplumber gives words with positions, lines, boxes and tables. Best for tables and for finding where labels sit on a flat form.
- PyMuPDF (fitz) renders pages, extracts text and images, searches, inserts text, and is the usual tool for true redaction. Check that its AGPL license suits the project.
- pypdfium2 and pdftoppm render pages to images. pdftotext extracts fast, and its layout mode keeps columns. pdffonts lists fonts and whether each is embedded.
- qpdf repairs, merges, splits, encrypts and linearizes from the command line.
- tesseract reads scanned pages. ocrmypdf adds a searchable text layer and keeps the page images.
- reportlab and pdf-lib create pages from code. A headless Chrome or Edge, Playwright or WeasyPrint turns HTML into the best looking text PDFs.
- Word, Excel and PowerPoint, when installed, export their own files to PDF most faithfully through automation (`ExportAsFixedFormat` in Word and Excel, `SaveAs` with format 32 in PowerPoint). Work on a copy, run them without a window, and quit in a `finally` block.
- XFA forms and certified signatures need Adobe Acrobat. No library here fills XFA properly. Say so rather than faking it.

Pick the strongest route that is present. For a docx, xlsx or pptx source, the Office app first, then LibreOffice if installed, then a rebuild as HTML. For content you write, the browser route first, reportlab second. For reading, pdfplumber or PyMuPDF, with OCR for scans.

Never claim a result the file does not show. A filled field, a redaction, a searchable text layer or an embedded font counts only after you read it back from the output (see Check).

## Reading and extracting

1. Extract text page by page and keep the page number with every finding.
2. For a long file, read the outline and the first pages, then only the pages you need.
3. For tables, use pdfplumber. Ruled tables work with the lines strategy, borderless ones with the text strategy. Check the row and column count of each table against the rendered page, and fix merged header cells by hand.
4. Expect noise. Running headers and footers repeat on every page, words break at hyphens, ligatures such as fi turn into odd characters, and two column pages read across the columns. Clean these before using the text.
5. For a scan, run OCR on page images at about 300 dpi with the right languages (for example `kor+eng` in tesseract). ocrmypdf, when installed, adds a text layer and keeps the page images. Mark OCR text as such, and check names and numbers against the image.
6. For images, extract the embedded images directly rather than rendering whole pages.

## Making a new PDF

1. Choose the route.
   - Content that is mostly text, headings, lists and tables. Write HTML or Markdown and print it with a headless browser or WeasyPrint. Text stays selectable and links stay live.
   - A Word or slide file. Export it with the app or with LibreOffice if already installed.
   - A data driven report with exact control. reportlab's platypus flow (`SimpleDocTemplate`, `Paragraph`, `Table`).
   - Fixed positions only, such as a label sheet or a certificate. reportlab canvas or pdf-lib.
2. Fix the page size and margins before the content. A4 is 595 by 842 points, Letter 612 by 792. Margins 20 to 25 mm or 0.75 to 1 inch.
3. For HTML, set print rules.

```css
@page { size: A4; margin: 20mm; }
thead { display: table-header-group; }      /* header row repeats on each page */
tr, img, figure, pre { break-inside: avoid; }
h1, h2, h3 { break-after: avoid; }
img { max-width: 100%; }
```

4. Print from the command line with an installed browser, for example `msedge --headless --print-to-pdf=out.pdf --no-pdf-header-footer page.html` on Windows or the same flags with Chrome. Playwright's `page.pdf(format="A4", print_background=True, display_header_footer=True, footer_template=...)` adds page numbers with `pageNumber` and `totalPages` spans.
5. Fonts. Embed every font. The built in PDF fonts hold Latin only, so Korean, Japanese, Chinese or Arabic text needs a font that has those glyphs, registered and used. Emoji need a color emoji font or they render as boxes. In reportlab, write sub and superscripts with `<sub>` and `<super>` tags, not Unicode small digits, which turn into black boxes. Avoid the non breaking hyphen character.

```python
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
pdfmetrics.registerFont(TTFont("Malgun", "C:/Windows/Fonts/malgun.ttf"))
# Table(data, repeatRows=1) repeats the header row; SimpleDocTemplate(path, pagesize=A4, title=..., author=...)
```

6. Give tables a repeating header row, keep each row whole, and send a wide table or diagram to its own landscape page instead of shrinking it.
7. Add page numbers on anything over one page, a title and author in the file properties, and bookmarks from the headings for long files.

## Changing an existing PDF

- Merge with pypdf `PdfWriter().append(path)`, which keeps bookmarks. qpdf does the same on the command line. Watch for form fields with the same name in two inputs, which collide.
- Split, reorder or drop pages by writing the pages you want to a new writer. Rotate with `page.rotate(90)`, in steps of 90.
- Stamp a watermark or page numbers by building a one page overlay of the same size and merging it onto each page. Keep the stamp on a copy.
- Set metadata with `writer.add_metadata({"/Title": ..., "/Author": ...})`.
- Encrypt with `writer.encrypt(user_password, owner_password, algorithm="AES-256")`. Decrypt only with a password the user gave.
- Repair a damaged file with `qpdf --check` and a qpdf rewrite. Shrink a large file by compressing streams and removing duplicate objects, then compare the render.
- Any change to a digitally signed PDF breaks the signature. Tell the user before changing one.

## Filling a form

1. Read the fields. With pypdf, `reader.get_fields()` gives each field's name, type, current value, and for checkboxes and radio buttons the allowed states.
2. Render the pages when a renderer is present, and map each field to its label on the page. Field names are often meaningless, such as Text12.
3. Build a value list, one entry per field, with the field name, page, meaning and value. A checkbox takes its own on state, which may be `/Yes`, `/On` or another name. Read it from the field, do not guess. A choice field takes one of its listed options.
4. Fill on a writer cloned from the original, on every page that has fields, and make sure viewers draw the values.

```python
from pypdf import PdfReader, PdfWriter
writer = PdfWriter(clone_from="form.pdf")
for page in writer.pages:
    writer.update_page_form_field_values(page, values, auto_regenerate=False)
writer.set_need_appearances_writer(True)
writer.write("filled.pdf")
```

5. Flatten only when the user asks, since it locks the values.
6. A flat form with no fields gets text placed on top. Find each label's position from the page structure (pdfplumber words, lines and small square boxes). The entry area starts just right of the label and ends at the next label or rule line. For a scanned form, estimate on the page image, then zoom into a crop to refine. Convert pixels to points with points equal pixels times 72 over the dpi. PDF y counts up from the bottom, while pdfplumber and images count down from the top.
7. Before writing, check that no two entry boxes overlap and that each font size fits its box, about 80 percent of the box height at most. Draw the text on a same size overlay and merge it onto the page.
8. Render the filled pages and check every field by eye when a renderer is present.

## Redacting

- Redaction removes the content. A black box drawn on top leaves the text underneath, ready to copy.
- With PyMuPDF, mark each area with `page.add_redact_annot(rect)` and then `page.apply_redactions()`, which deletes the text and image parts under it. Then clean metadata and save with garbage collection.
- Also clear the same data from bookmarks, annotations, form values, attachments, metadata and any OCR text layer.
- Prove it. Extract the text of the result and search for every redacted string.

## Cases to cover

- A scanned PDF, or a file with some text pages and some scanned pages.
- Text that extracts as `(cid:N)` or garbage, right to left text, or a two column layout read in the wrong order.
- Encrypted files. Some open with an empty password and only block editing. Others need the user's password.
- A form with no fields, a form whose fields carry meaningless names, checkboxes whose on state is not `/Yes`, fields with the same name on several pages.
- XFA forms, which pypdf cannot fill and many viewers show as blank. Say so and suggest the user's Acrobat.
- Filled values that do not show in some viewers until appearances are set.
- Pages with a rotation flag, or a crop box offset from the media box, so coordinates land in the wrong place.
- A4 and Letter pages mixed in one merge, or landscape pages among portrait ones.
- Missing fonts that turn non Latin text or emoji into boxes, or a font that is not embedded and changes on another machine.
- A table that breaks across pages without its header, a heading alone at a page bottom, a wide table cut at the margin.
- Bookmarks, links or form fields lost after a merge or split.
- A digitally signed file, a PDF/A requirement, a very large file that needs page by page work.
- Remote images in HTML that block or fail when printing offline.

## Red flags

- I will read the text and judge the layout from it. Render the pages and look, or say the layout is unverified.
- The text came out empty, so the PDF is empty. It is likely a scan. Run OCR.
- I will print it to a new PDF to merge or rotate. Use a PDF library so text, links and bookmarks survive.
- I will draw a black box over the secret. That is not redaction. Remove the content and prove it by extraction.
- The checkbox value is surely Yes. Read the field's states.
- I will guess the field coordinates once and fill. Check boxes for overlap and size, then render and look.
- I will draw the whole report with canvas calls. Write HTML or a document and convert it, unless positions must be exact.
- I need to ask about the paper size, and nobody is there. Infer it from the user's locale or the source file, state it, go on.
- I will install a renderer to check. Only if a small one is already there. Otherwise say the visual check was skipped.

## Check

1. Reopen the output with pypdf. Print the page count, each page's size in points and its rotation, and the metadata. Compare with the plan, page by page.
2. Extract the text of every page and search for the strings that must be there and for leftovers such as TODO, xxxx, lorem or an unreplaced brace token. For a redaction, search for every redacted string and expect zero hits.
3. For a filled form, read `get_fields()` back from the output and compare every value with the value list. Count the fields filled against the fields that exist.
4. Check the fonts. `pdffonts` when installed, or PyMuPDF's `page.get_fonts()`, should show every font embedded.
5. Recompute key numbers in the PDF by a second method, such as from the source data, and match table row counts against the source.
6. If pdftoppm, pypdfium2 or PyMuPDF is already installed, render every changed page at about 100 to 150 dpi and look. Clipped or overlapping text, boxes in place of characters, a wrong page order, a broken table, filled values outside their boxes.
7. Compare the file size with what you expect, and for a merge, the page count with the sum of the inputs.
8. Report what passed, what you could not check, and the assumptions. Use `verify-work` for the final evidence.
