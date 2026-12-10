# Make a PDF from code with reportlab or pdf-lib

How to build PDFs in code when positions must be exact or the report is data driven: reportlab canvas and platypus, fonts for any language, page X of Y, bookmarks, mixed orientation, and pdf-lib for JavaScript projects.

Keywords: reportlab, platypus, SimpleDocTemplate, BaseDocTemplate, canvas, drawString, Paragraph, Table, TableStyle, repeatRows, KeepTogether, page x of y, registerFont, TTFont, UnicodeCIDFont, subscript, superscript, pdf-lib, label sheet, certificate, invoice pdf, 리포트랩, 파이썬 PDF 생성, 한글 폰트, 쪽 번호, 표 머리글 반복, 인보이스

## When to choose this route

- A data driven report where you control every table and number (invoices, statements, generated summaries): platypus flow layout.
- Fixed positions on a page (label sheets, certificates, tickets, a stamp to merge onto another PDF): canvas.
- A JavaScript or browser project: pdf-lib.
- Mostly prose with headings and images: prefer HTML printed by a browser ([making-from-html.md](making-from-html.md)). Drawing a whole report with canvas calls is slow to write and hard to fix.

Everything below was run with reportlab 5.1.3 in the lab unless marked otherwise.

## Canvas basics

```python
from reportlab.lib.pagesizes import A4, letter
from reportlab.pdfgen import canvas

c = canvas.Canvas("hello.pdf", pagesize=A4)
width, height = A4                      # points, origin bottom left
c.setTitle("Hello"); c.setAuthor("Team")
c.setFont("Helvetica", 12)
c.drawString(72, height - 72, "Hello")  # x, y of the baseline
c.drawRightString(width - 72, 40, "right aligned")
c.line(72, height - 90, width - 72, height - 90)
c.rect(72, 500, 100, 50, stroke=1, fill=0)
c.drawImage("logo.png", 72, 600, width=120, preserveAspectRatio=True, mask="auto")
c.showPage()                            # end the page
c.save()
```

y counts up from the bottom. A4 is 595 by 842 points, Letter 612 by 792, and 1 mm is about 2.835 points (`from reportlab.lib.units import mm`).

## Platypus flow layout

```python
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether

styles = getSampleStyleSheet()
doc = SimpleDocTemplate("report.pdf", pagesize=A4,
                        leftMargin=20*mm, rightMargin=20*mm, topMargin=20*mm, bottomMargin=20*mm,
                        title="Quarterly report", author="Team", subject="Q3", lang="en-US")
data = [["Product", "Q1", "Q2"]] + [[f"Item {i}", str(100 + i), str(110 + i)] for i in range(60)]
table = Table(data, repeatRows=1, colWidths=[60*mm, 30*mm, 30*mm])
table.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, 0), colors.grey),
    ("TEXTCOLOR", (0, 0), (-1, 0), colors.whitesmoke),
    ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
    ("ALIGN", (1, 1), (-1, -1), "RIGHT"),          # numbers right aligned
    ("GRID", (0, 0), (-1, -1), 0.5, colors.black),
    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f2f2f2")]),
]))
story = [Paragraph("Quarterly report", styles["Title"]), Spacer(1, 6*mm), table,
         PageBreak(), KeepTogether([Paragraph("Notes", styles["Heading2"]), Paragraph("Text kept with its heading.", styles["Normal"])])]
doc.build(story)
```

- `repeatRows=1` repeats the header row on every page the table spans (verified on a 60 row table over two pages).
- `title`, `author`, `subject` and `lang` land in the file properties and the catalog `/Lang` (verified).
- `KeepTogether` keeps a heading with the text after it; `PageBreak` forces a new page.
- `Paragraph` takes a small markup language: `<b>`, `<i>`, `<u>`, `<font color="red">`, `<a href="...">`, `<br/>`, `<sub>`, `<super>`. Escape `&`, `<` and `>` in data with `xml.sax.saxutils.escape` before you put it in a Paragraph.
- Table cells that hold long text should be Paragraphs, or the text runs past the cell instead of wrapping.

## Subscripts and superscripts

Write them with markup, never with Unicode subscript or superscript characters.

```python
Paragraph("H<sub>2</sub>O and x<super>2</super>", styles["Normal"])
```

In the lab, `drawString` with the Unicode subscript two (U+2082) in Helvetica printed a black box, because the built in fonts lack that glyph. The superscript two (U+00B2) happened to work since it is in the Latin 1 set, which is exactly why this bug hides until a different digit appears. On the canvas, draw a smaller font at a raised or lowered baseline instead.

## Fonts for every language

The 14 built in fonts (Helvetica, Times, Courier and their styles, Symbol, ZapfDingbats) cover Western European letters only and are not embedded. For anything else, register a TrueType font; it is embedded as a subset.

```python
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.fonts import addMapping
pdfmetrics.registerFont(TTFont("Malgun", "C:/Windows/Fonts/malgun.ttf"))
pdfmetrics.registerFont(TTFont("Malgun-Bold", "C:/Windows/Fonts/malgunbd.ttf"))
addMapping("Malgun", 0, 0, "Malgun")          # normal
addMapping("Malgun", 1, 0, "Malgun-Bold")     # bold, so <b> works inside Paragraphs
body = ParagraphStyle("body", parent=styles["Normal"], fontName="Malgun", fontSize=10.5, leading=15)
```

Verified: Korean text extracted correctly and the font showed as an embedded TrueType subset. reportlab also offers built in Asian CID fonts (`UnicodeCIDFont("HYSMyeongJo-Medium")`), but the lab check showed they are not embedded, so a reader without the matching font sees substitutes. Use a real font file for anything you send out. Check the font's license allows embedding.

Typical font files. Windows: `malgun.ttf` (Korean), `YuGothR.ttc` or `meiryo.ttc` (Japanese), `msyh.ttc` (simplified Chinese), `seguiemj.ttf` (emoji, monochrome in reportlab). For `.ttc` collections pass `subfontIndex`. Emoji in color need the browser route.

## Page X of Y

The total is unknown until the end, so draw page numbers after all pages exist (verified, printed "Page 2 of 3").

```python
from reportlab.pdfgen import canvas
class NumberedCanvas(canvas.Canvas):
    def __init__(self, *a, **k):
        super().__init__(*a, **k); self._saved = []
    def showPage(self):
        self._saved.append(dict(self.__dict__)); self._startPage()
    def save(self):
        total = len(self._saved)
        for state in self._saved:
            self.__dict__.update(state)
            self.setFont("Helvetica", 9)
            w, h = self._pagesize
            self.drawRightString(w - 20*mm, 12*mm, f"Page {self._pageNumber} of {total}")
            super().showPage()
        super().save()
doc.build(story, canvasmaker=NumberedCanvas)
```

For a simple "Page N" without the total, pass `onFirstPage=` and `onLaterPages=` functions that draw `doc.page`.

## Bookmarks from headings

```python
class Doc(SimpleDocTemplate):
    def afterFlowable(self, f):
        if isinstance(f, Paragraph) and f.style.name.startswith("Heading1"):
            key = f"h{id(f)}"
            self.canv.bookmarkPage(key)
            self.canv.addOutlineEntry(f.getPlainText(), key, level=0)
```

Verified: the outline listed both chapter titles. Use `level=1` for second level headings, and never skip a level. `TableOfContents` from `reportlab.platypus.tableofcontents` builds a printed TOC when you call `doc.multiBuild(story)`.

## Mixed orientation

```python
from reportlab.lib.pagesizes import A4, landscape
from reportlab.platypus import BaseDocTemplate, PageTemplate, Frame, NextPageTemplate
def frame(size):
    w, h = size
    return Frame(20*mm, 20*mm, w - 40*mm, h - 40*mm)
doc = BaseDocTemplate("mixed.pdf", pagesize=A4)
doc.addPageTemplates([PageTemplate(id="portrait", frames=[frame(A4)], pagesize=A4),
                      PageTemplate(id="landscape", frames=[frame(landscape(A4))], pagesize=landscape(A4))])
story = [..., NextPageTemplate("landscape"), PageBreak(), wide_table, NextPageTemplate("portrait"), PageBreak(), ...]
```

Verified: pages came out 595 by 842, 842 by 595, 595 by 842. Send a wide table to a landscape page instead of shrinking the font below about 8 points.

## Fixed position documents

- Label sheets. Compute the grid from the sheet's spec (label width, height, pitch, top and left margins) and draw each label in its cell. Print one test sheet on plain paper and hold it against a label sheet before a full run.
- Certificates and tickets. Draw the background image first, then text centered with `drawCentredString`. Measure text with `pdfmetrics.stringWidth(text, font, size)` and shrink the size until it fits the box.
- Overlays to merge onto existing pages (stamps, page numbers, filled flat forms) are made the same way at the target page's size. See [editing-pages.md](editing-pages.md) and [forms-flat.md](forms-flat.md).

## pdf-lib for JavaScript

Verified with pdf-lib from npm on Node 24: it listed the fields of a reportlab form, filled a text field, checkbox, radio group and dropdown (pypdf read back every value), drew text, and copied pages into a new document.

```js
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import fs from 'node:fs';

const pdf = await PDFDocument.load(fs.readFileSync('form.pdf'));
const form = pdf.getForm();
form.getTextField('Text1').setText('Kim');
form.getCheckBox('Check1').check();
form.getRadioGroup('Plan').select('Pro');
form.getDropdown('Country').select('USA');
const font = await pdf.embedFont(StandardFonts.Helvetica);
pdf.getPage(0).drawText('Added by pdf-lib', { x: 72, y: 760, size: 12, font, color: rgb(0.2, 0.2, 0.8) });
fs.writeFileSync('filled.pdf', await pdf.save());

const merged = await PDFDocument.create();
const src = await PDFDocument.load(fs.readFileSync('report.pdf'));
(await merged.copyPages(src, [0, 2])).forEach((p) => merged.addPage(p));   // zero based indices
fs.writeFileSync('merged.pdf', await merged.save());
```

Standard fonts in pdf-lib are Latin only too. For other scripts, register fontkit (`pdf.registerFontkit(fontkit)` from the `@pdf-lib/fontkit` package) and embed a font file (not run here). `form.flatten()` flattens fields.

## Check

Open the result and run [checking-output.md](checking-output.md): page count and sizes, every font embedded, the text extracts, no black boxes in the render, the header row repeats, page numbers are right on the first and last page, totals recomputed from the source data match the printed totals.

## Related

- [making-from-html.md](making-from-html.md) shares creating pdf. Open it for text heavy documents.
- [form-design.md](form-design.md) shares reportlab acroform fields. Open it to make a fillable form.
- [editing-pages.md](editing-pages.md) shares overlays and stamps made with the canvas.
- [checking-output.md](checking-output.md) shares fonts embedded and render checks.
- [../data-analysis/charts-and-visualization.md](../data-analysis/charts-and-visualization.md) shares charts for generated reports.
- [../work-writing/proposals-and-quotes.md](../work-writing/proposals-and-quotes.md) shares invoices and quotes. Open it for what the document should say.
