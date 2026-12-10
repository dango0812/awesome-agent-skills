# Make a PDF from HTML or Markdown

How to turn content into a finished PDF by writing HTML (or Markdown converted to HTML) and printing it with a headless browser, with print CSS, page numbers, a cover, a table of contents, watermarks, images, diagrams and fonts that hold up.

Keywords: html to pdf, markdown to pdf, md to pdf, print to pdf, headless chrome, headless edge, msedge, print-to-pdf, playwright page.pdf, puppeteer, weasyprint, print css, @page, page break, page numbers, running header, cover page, table of contents, watermark, landscape page, mermaid, emoji font, HTML을 PDF로, 마크다운 PDF 변환, PDF 만들기, 인쇄 CSS, 쪽 번호, 표지, 목차, 워터마크

## Why this route first

For anything that is mostly text, headings, lists, tables and images, HTML printed by a browser gives the best looking PDF with the least code. Text stays selectable, links stay live, and current Chromium browsers write a tagged PDF with the document language and title. Draw pages by hand in code only when positions must be exact (see [making-with-reportlab.md](making-with-reportlab.md)).

## Print with headless Edge or Chrome (verified)

```bash
msedge --headless --no-pdf-header-footer --generate-pdf-document-outline \
  --print-to-pdf="C:/work/out.pdf" "file:///C:/work/page.html"
```

Chrome takes the same flags. On Windows the programs live at `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` and `C:\Program Files\Google\Chrome\Application\chrome.exe`. What a run with Edge 158 produced in the lab:

- A tagged PDF (`/StructTreeRoot`, `/MarkInfo` marked true), `/Lang` taken from `<html lang="ko">`, the title from `<title>`, and the viewer set to show that title.
- Bookmarks from the headings, because of `--generate-pdf-document-outline`.
- A live link annotation for each `<a href>`.
- Every font embedded as a subset, and color emoji drawn as a Type3 font (which PyMuPDF lists with extension `n/a`; Type3 glyphs live inside the file, so that is not a missing font).
- `--no-pdf-header-footer` removes the browser's own date, title and URL lines. Older builds used `--print-to-pdf-no-header`.
- Stderr noise such as "Every renderer should have at least one task" is harmless. Check the "bytes written" line and the file.

Use `file:///` URLs with forward slashes. Remote images and fonts are fetched at print time; for an offline or private job, inline them or keep them local (see Images).

## Print CSS

Set the page before the content.

```css
@page {
  size: A4;                 /* or Letter, or A4 landscape */
  margin: 20mm 20mm 22mm;
  @top-left     { content: "Quarterly report"; font: 9pt sans-serif; color: #666; }
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 9pt sans-serif; }
}
@page wide { size: A4 landscape; }
.landscape { page: wide; }               /* this block prints on landscape pages */

body { font: 11pt/1.5 "Segoe UI", Arial, sans-serif; }
h1 { break-before: page; }               /* each chapter on a new page */
h1:first-of-type { break-before: auto; }
h1, h2, h3 { break-after: avoid; }        /* no heading alone at a page bottom */
thead { display: table-header-group; }    /* header row repeats on every page */
tr, img, figure, pre, blockquote { break-inside: avoid; }
li { break-inside: avoid; }
img, svg { max-width: 100%; }
pre { white-space: pre-wrap; }            /* long code lines wrap instead of clipping */
a { color: inherit; }
```

Verified in Edge 158: page margin boxes with `counter(page)` and `counter(pages)` printed "Page 1 of 2", a named landscape page printed at 842 by 595 points next to portrait pages, the table header repeated on page two, and an element with `position: fixed` printed on every page (useful for a watermark). Page margin boxes need Chromium 131 or newer; on older browsers use Playwright footer templates instead.

Paper size. A4 is 210 by 297 mm (595 by 842 points), Letter 8.5 by 11 inches (612 by 792 points). Use Letter for the US and Canada and A4 elsewhere unless the owner or the source says otherwise. Margins of 20 to 25 mm or 0.75 to 1 inch suit most documents.

## Markdown to PDF

Convert Markdown to HTML, wrap it in a page with the print CSS, then print it. Verified with Python-Markdown 3 and Edge.

```python
import html, markdown
body = markdown.markdown(open("doc.md", encoding="utf-8").read(),
                         extensions=["tables", "fenced_code", "toc"])
title = "Memo title"
page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>{html.escape(title)}</title><style>{PRINT_CSS}</style></head>
<body>{body}</body></html>"""
open("doc.html", "w", encoding="utf-8").write(page)
```

pandoc, when installed, does the same with `pandoc doc.md -s -o doc.html --metadata title="..."`. A Markdown file that the owner already renders somewhere (a docs site, a README viewer) should keep that look.

## Playwright and Puppeteer (not run here)

When a browser automation library is already in the project, it gives more control than the command line.

```python
page.goto("file:///C:/work/page.html", wait_until="networkidle")
page.pdf(path="out.pdf", format="A4", print_background=True, prefer_css_page_size=True,
         display_header_footer=True, header_template="<span></span>",
         footer_template='<div style="font-size:9px;width:100%;text-align:center">'
                         '<span class="pageNumber"></span> / <span class="totalPages"></span></div>',
         margin={"top": "20mm", "bottom": "20mm", "left": "20mm", "right": "20mm"},
         outline=True, tagged=True)
```

Templates need an explicit font size and enough page margin to show. The special classes are `date`, `title`, `url`, `pageNumber` and `totalPages`. Wait for web fonts and diagrams to finish before printing.

WeasyPrint is a Python HTML to PDF engine with strong paged media support (margin boxes, cross references with `target-counter`). It needs extra native libraries on Windows. Not run here.

## Layout defaults that read well

Two proven looks.

- Plain. One inch margins, 12 point body, left aligned, one serif or sans family throughout, a quiet title. Good for essays, letters and memos.
- Bold report. Section headings in white on black bars, a colored title, small colored subheadings in a narrow left field beside the text, a black cover block, Helvetica or Arial throughout, and a text column of about 70 characters a line.

Either way.

- Keep the measure near 60 to 75 characters a line (`max-width: 70ch` on the text column).
- Left align. Justified text in a narrow column makes rivers.
- Curly quotes and real dashes in prose come from the content; do not leave straight quotes in a typeset document if the house style uses curly ones. In code, keep straight characters.
- For wide tables, either a quieter look without a left field, or a landscape page for that table.

## Publication features

- Cover page. Title, subtitle, author, date, a hairline rule. Make it its own page with `break-after: page`.
- Chapter breaks. Each top level heading starts a page. Turn this off for a memo that happens to have several top level headings.
- Table of contents with page numbers. The browser cannot know page numbers before printing, so do two passes: print, find the page of each heading in the PDF (`page.search_for(heading)` in PyMuPDF), write the numbers into the TOC, print again, and check that the numbers did not move. If they still change after a few passes (a long TOC pushing pages), shorten long TOC entries or drop page numbers and keep the clickable outline. Never ship a TOC whose numbers you did not check against the final PDF.
- Draft watermark. A fixed element repeats on every page: `.wm { position: fixed; top: 40%; left: 0; right: 0; text-align: center; font: bold 96pt sans-serif; color: rgba(0,0,0,0.10); transform: rotate(-45deg); }`. About 10 percent opacity stays readable. Remove it and print again for the final copy.
- Running header and footer. The document title on the left, page numbers on the right, and a confidentiality line only when the owner wants one.
- Bookmarks from headings and the document title in the file properties for anything longer than a few pages.
- Alternatives from the same source. A single self contained HTML file (images as data URIs, diagrams as inline SVG, no network references) reads well on screens; a Word file gives content fidelity but Word controls the layout.

## Images

- Cap every image at the content box with `max-width: 100%` and, for tall images, `max-height` near the page height, so nothing is cut at the margin.
- Downscale huge photos to print resolution (about 300 dpi at their printed size) before embedding. The file shrinks with no visible loss.
- Resolve relative paths against the source file's folder. Refuse images that resolve outside that folder (including through links), non image files, special files and very large files; show a visible placeholder and a warning instead of failing silently or hanging.
- Remote images. Block them by default for offline or private work and show a visible "[remote image blocked]" placeholder; fetch only when the owner allows network access, since a remote image can track when the document was printed.
- Strict mode for pipelines. Turn every missing, blocked or oversized image into a failure.
- Wide figures. Send a wide, small text diagram to its own landscape page, centered vertically, instead of shrinking it until the text is unreadable. A cautious rule: aspect ratio of 1.8 or more, natural width over about 2.5 times the content box, and alt text that says it is a diagram, chart, graph, flowchart or architecture. Let the author force or veto it per image.

## Diagrams

- Render Mermaid or similar diagram code to SVG before printing, with a local copy of the library so printing works offline. Wait until rendering finishes.
- A diagram that fails to parse should print a visible error box with the parse message, never raw code that looks like content.
- Let the author keep a block as code, add a caption (which also becomes the accessible label), or force a landscape page.
- Only top level fenced blocks become diagrams; an indented block inside a list stays code.

## Fonts and characters

- Embed every font. Browsers do this by default; check with the font list in [checking-output.md](checking-output.md).
- Name fonts that exist on the machine that prints. On Windows, Malgun Gothic covers Korean, Yu Gothic or Meiryo Japanese, Microsoft YaHei simplified Chinese, Segoe UI Emoji color emoji. On Linux, install Liberation Sans as the metric compatible stand in for Helvetica and Arial, and Noto Color Emoji, or emoji print as empty boxes. macOS ships Apple Color Emoji.
- List fallbacks in `font-family` so each script finds a font: `"Segoe UI", "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`.
- Large `letter-spacing` breaks copy and paste. In the lab a heading with `letter-spacing: 0.3em` extracted as "S A I L I N G H O M E". Keep spacing small on text people will copy, or accept it only for decorative headings.
- Avoid the non breaking hyphen (U+2011) and unusual Unicode dashes; many fonts lack them. Use a plain hyphen.
- Fenced code with heavy styling can split words on copy and paste; check extraction of a code heavy page.

## Check

Run [checking-output.md](checking-output.md). For this route in particular: every paragraph of the source extracts cleanly from the PDF, the page count and sizes match the plan, chapter openings start new pages, the table header repeats, no image is cut at the margin, emoji and non Latin text render (no boxes), the TOC numbers match real pages, and links work.

## Related

- [making-with-reportlab.md](making-with-reportlab.md) shares creating pdf from code. Open it when positions must be exact.
- [office-to-pdf.md](office-to-pdf.md) shares converting documents. Open it when the source is a Word, Excel or PowerPoint file.
- [accessibility-and-pdfa.md](accessibility-and-pdfa.md) shares tagged pdf, language and title.
- [checking-output.md](checking-output.md) shares render and look, fonts and text checks.
- [../document/structure.md](../document/structure.md) shares page setup, headers, footers and page numbers in Word.
- [../data-analysis/charts-and-visualization.md](../data-analysis/charts-and-visualization.md) shares charts. Open it before putting charts in a printed report.
