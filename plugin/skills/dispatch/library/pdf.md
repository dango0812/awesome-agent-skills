# pdf

Reads, makes, fills and merges PDF files and checks the result by eye.

## Core

- Find out which kind of PDF it is first. Real text, a scan, or a form. Each needs a different tool.
- To make a PDF, write the content as HTML, Markdown or a document and convert it. Draw one by hand in code only when nothing else fits.
- Never trust extracted text for layout. Render the pages to images and look.
- Work on a copy and keep the original.

## Read

- Try text extraction first. Empty or garbled output means a scan, so run OCR.
- Tables come out better with a layout aware extractor than with plain text. Check the row and column counts against the page.
- For a long file, read the outline or the first pages, then only the pages you need.
- Give the page number with what you found.

## Make

- Pick the page size and margins before the content.
- Embed fonts. Check that non Latin text, such as Korean, renders and is not replaced by boxes.
- Headings, lists and tables should be real structure so the text can be selected and searched.
- Add page numbers, and a title and an author in the file properties.

## Change

- Merge, split, rotate and reorder with a PDF library instead of printing to a new file.
- Fill a form through its fields when it has them. A flat form needs text placed by position, then a visual check of every field.
- A watermark or a stamp goes on a copy.
- Redaction means removing the content, not drawing a box over it.

## Check

- Render every changed page to an image and look for clipped text, overlaps, missing characters and a wrong page order.
- Compare the page count and the file size with what you expect.
- Open it once in a common viewer.
