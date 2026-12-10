# Convert Word, Excel and PowerPoint files to PDF

Which route turns an Office file into the most faithful PDF, what to set before exporting, and what to check in the PDF afterwards. The automation code itself lives in the Office cards and is linked here.

Keywords: docx to pdf, word to pdf, excel to pdf, xlsx to pdf, pptx to pdf, powerpoint to pdf, ExportAsFixedFormat, SaveAs 32, UseISO19005_1, pdf/a from word, libreoffice convert-to pdf, soffice headless, pywin32, com automation, print area, handouts pdf, 워드 PDF 변환, 엑셀 PDF 변환, 파워포인트 PDF 변환, 문서를 PDF로, 리브레오피스 변환, PDF/A 저장

## Route order

1. The Office app itself, when installed. It lays out pages exactly as the author saw them, updates fields and page numbers, and writes bookmarks and tags.
2. LibreOffice headless, when already installed: `soffice --headless --convert-to pdf --outdir out file.docx`. Fonts and layout are approximate; compare page counts with the original.
3. Rebuild as HTML and print it ([making-from-html.md](making-from-html.md)) when neither is present. Say in the report that the layout is a rebuild, not the original.

Never install LibreOffice or Office to do this without the owner asking.

## The recipes

- Word: [../document/automation.md](../document/automation.md) has the verified PowerShell and pywin32 recipes, including `ExportAsFixedFormat` with bookmarks from headings, structure tags, and a redline PDF with markup shown.
- Excel: [../spreadsheet/automation-windows-com.md](../spreadsheet/automation-windows-com.md) has the verified sheet and workbook export. Set the print area, print titles, orientation and fit to width first ([../spreadsheet/formatting.md](../spreadsheet/formatting.md)).
- PowerPoint: [../slides/automation.md](../slides/automation.md) has `SaveAs` with format 32, and [../slides/delivery.md](../slides/delivery.md) covers slides, handouts and notes pages as PDF.

Rules shared by all three.

- Work on a copy of the source. Run the app without a window, close documents without saving changes you did not mean, and quit in a `finally` block.
- In Windows PowerShell 5.1, direct calls to `ExportAsFixedFormat`, `SaveAs2` and `Documents.Open` can hang with no dialog on screen. A plain PowerShell export script hung twice in this lab. Use the `InvokeMember` helper from the Word card, or Python with pywin32 (`win32com.client.DispatchEx`), which ran the same export in seconds. Always run with a time limit.
- Another agent or the user may be driving the same app. Start your own instance (`DispatchEx`), and only stop a process you started.

## Export settings that matter for the PDF

Verified with Word for Microsoft 365 through pywin32, then read back with pypdf and pikepdf.

```python
doc.ExportAsFixedFormat(OutputFileName=pdf_path, ExportFormat=17,   # 17 = PDF
                        CreateBookmarks=1,          # 1 = from headings
                        DocStructureTags=True,      # tagged PDF for screen readers
                        UseISO19005_1=True)         # PDF/A
```

- With `DocStructureTags=True` the PDF had `/StructTreeRoot` and the document language.
- `CreateBookmarks=1` turned headings into the outline.
- `UseISO19005_1=True` wrote XMP that declared PDF/A part 3, conformance A, and added an output intent. The parameter name says ISO 19005-1, but this Word build claimed part 3. Read the claim from the output instead of assuming the part, and validate it if the receiver requires a specific part (see [accessibility-and-pdfa.md](accessibility-and-pdfa.md)).
- Set the document title in the file properties before export, so the PDF title bar shows it.
- Fonts. The PDF embeds what the document uses. A font missing on this machine is substituted at export, so check the font list in the PDF against the source.

LibreOffice can write PDF/A and tagged PDF through export filter options, for example `soffice --headless --convert-to 'pdf:writer_pdf_Export:{"SelectPdfVersion":{"type":"long","value":"2"},"UseTaggedPDF":{"type":"boolean","value":"true"}}' file.docx` on version 7.4 or newer (value 2 asks for PDF/A-2b). Not run here.

## Forms do not survive the export

Verified: a Word file with a plain text content control, a checkbox content control and a legacy checkbox form field exported to a PDF with no `/AcroForm` and no fields. Word draws them as flat content. If the goal is a fillable PDF:

- Draft the form in Word for wording and layout, export, then add real fields to the PDF ([form-design.md](form-design.md)).
- Or build the form directly as a PDF with fields.
- Do not promise the receiver a fillable PDF made by Word export.

A rendering quirk to know: LibreOffice's PDF export may draw a Word legacy checkbox as two boxes, while Word and WPS draw one. It is a renderer issue, not a defect in the document; check in the receiver's viewer before "fixing" the form.

## Papers and venue PDFs

Journals and conferences often check the PDF, not the Word file. Before submitting a paper exported from Word or LaTeX:

- Every font embedded (many submission checkers reject a file with a missing font).
- Page size and margins as the venue states (often Letter for US venues, A4 elsewhere; one inch margins unless stated).
- Figure captions below figures and table captions above tables, as APA, Chicago, IEEE and MLA all expect.
- A visual pass page by page: pages in logical order (title, abstract, keywords, body, references), the abstract appearing once, figure and table numbers distinct and ascending, every "see Figure N" pointing at a real figure, equations rendered as math rather than plain text like `lambda_1`, heading styles that match the venue (APA level one centered bold and unnumbered, IEEE section titles in capitals with Roman numerals).
- Bookmarks and hyperlinks present if the venue wants them, metadata title and author filled in.

## Check

Run [checking-output.md](checking-output.md), and in addition:

- Page count equal to the app's own count (Word `ComputeStatistics(2)`, the sheet's page breaks, the slide count or handout pages).
- First page, a landscape page and the last page rendered and compared with the source: headers, footers, page numbers, the table of contents numbers.
- Hidden slides and hidden sheets included or excluded as intended.
- For Excel, no sheet split across pages in a way that cuts columns, and no stray empty pages.

## Related

- [../document/automation.md](../document/automation.md) shares export pdf from Word, with the verified code.
- [../spreadsheet/automation-windows-com.md](../spreadsheet/automation-windows-com.md) shares export pdf from Excel.
- [../slides/automation.md](../slides/automation.md) shares export pdf from PowerPoint.
- [../document/review-and-forms.md](../document/review-and-forms.md) shares content controls and forms in Word.
- [accessibility-and-pdfa.md](accessibility-and-pdfa.md) shares PDF/A and tagged pdf checks.
- [form-design.md](form-design.md) shares making a fillable pdf after a Word draft.
