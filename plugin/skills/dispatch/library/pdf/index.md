# PDF reference index

Which PDF topic file to open for a task, so an agent loads only the part it needs.

Keywords: pdf, pdf file, read pdf, make pdf, edit pdf, fill pdf form, sign pdf, redact pdf, ocr, pdf/a, PDF, PDF 파일, PDF 읽기, PDF 만들기, PDF 편집, PDF 양식, PDF 서명, PDF 변환

## Files

| File | Covers | Open it when | Keywords |
| --- | --- | --- | --- |
| [triage-and-tools.md](triage-and-tools.md) | Kinds of PDF, a diagnose script, what each library and command can do, versions and licenses, route choice, working conventions | First, for any PDF job, before picking a tool | pdf triage, scanned or text, fillable form, xfa, encrypted, signed, pypdf, pdfplumber, pymupdf, pikepdf, pdftotext, agpl, PDF 분석, PDF 종류, 도구 선택 |
| [reading-text-and-layout.md](reading-text-and-layout.md) | Text extraction with each library, positions and coordinate systems, cleaning headers, hyphens and ligatures, invisible Unicode, long files, failure modes, other document formats | Reading, searching, quoting or summarizing a text PDF | extract text, reading order, two column, coordinates, pdftotext layout, invisible unicode, PDF 텍스트 추출, 읽기 순서, 숨은 문자 |
| [tables-images-metadata.md](tables-images-metadata.md) | Tables to data frames and Excel, embedded images, metadata and XMP, bookmarks, links, annotations, attachments, page labels | Pulling tables, figures or document parts out of a PDF | extract_tables, find_tables, pdf to excel, extract images, metadata, xmp, bookmarks, attachments, page labels, PDF 표 추출, 이미지 추출, 메타데이터 |
| [ocr-scans.md](ocr-scans.md) | Spotting scans, rendering for OCR, tesseract, ocrmypdf, Windows built in OCR, adding an invisible text layer, improving and checking OCR | Text extraction returns nothing or garbage | ocr, scanned pdf, searchable pdf, tesseract, ocrmypdf, windows ocr, text layer, 스캔 PDF, 문자 인식, 검색 가능한 PDF |
| [making-from-html.md](making-from-html.md) | HTML and Markdown printed by headless Edge or Chrome, print CSS, page numbers, cover, TOC, watermark, images, diagrams, fonts and emoji, Playwright and WeasyPrint | Making a new PDF from content you write | html to pdf, markdown to pdf, headless edge, print css, page numbers, table of contents, watermark, emoji font, HTML을 PDF로, 마크다운 PDF 변환, 인쇄 CSS |
| [making-with-reportlab.md](making-with-reportlab.md) | reportlab canvas and platypus, tables, fonts for any language, sub and superscripts, page X of Y, bookmarks, mixed orientation, fixed position documents, pdf-lib | Exact positions or data driven reports, or a JavaScript project | reportlab, platypus, registerFont, repeatRows, page x of y, pdf-lib, invoice pdf, 리포트랩, 한글 폰트, 쪽 번호 |
| [office-to-pdf.md](office-to-pdf.md) | Route order for Word, Excel and PowerPoint files, export settings, PDF/A from Word, forms lost on export, paper submission checks | The source is an Office file | word to pdf, excel to pdf, powerpoint to pdf, ExportAsFixedFormat, libreoffice, pdf/a from word, 워드 PDF 변환, 엑셀 PDF 변환 |
| [forms-fillable.md](forms-fillable.md) | Field inventory, mapping names to labels, value lists and validation, filling with pypdf, PyMuPDF and pdf-lib, flattening, XFA | The PDF has form fields to fill | fill pdf form, acroform, checkbox on state, radio, dropdown, flatten, xfa, PDF 양식 채우기, 체크박스, 평면화 |
| [forms-flat.md](forms-flat.md) | Finding answer positions from structure or images, the field list format, box checks, FreeText annotations or overlays, verification | The form has no fields, or is a scan | flat form, non fillable pdf, freetext annotation, overlay text, bounding box, coordinates, 양식 없는 PDF 채우기, 좌표 변환 |
| [form-design.md](form-design.md) | Real fields versus underscores, field types, layout and wording, names and tooltips, building fields with reportlab and PyMuPDF, testing a form | Making a fillable PDF form | create fillable pdf, acroform fields, required field, tooltip, signature field, intake form, PDF 양식 만들기, 입력란, 서명란 |
| [editing-pages.md](editing-pages.md) | Merge, split, reorder, delete, rotate, crop, resize, n-up, watermarks, stamps, page numbers, bookmarks, metadata, compressing, repairing, batches | Changing pages of an existing PDF | merge pdf, split pdf, rotate, crop, watermark, page numbers, bates, compress, repair, PDF 합치기, PDF 나누기, 워터마크, 용량 줄이기 |
| [annotate-review-sign.md](annotate-review-sign.md) | Highlights, notes, shapes and stamps, a batch by batch review with a person, visual signatures, digital signatures with pyHanko, what breaks a signature | Marking up, reviewing or signing a PDF | annotate pdf, highlight, sticky note, stamp, signature image, digital signature, pyhanko, incremental update, PDF 주석, 형광펜, 전자 서명 |
| [security-and-redaction.md](security-and-redaction.md) | Passwords and permissions, encrypting and decrypting, true redaction, cleaning metadata, attachments and annotations, proving the result | Protecting a file or removing sensitive content | encrypt pdf, decrypt pdf, permissions, aes-256, redact pdf, sanitize, scrub metadata, PDF 암호 설정, 개인정보 가리기, 메타데이터 삭제 |
| [accessibility-and-pdfa.md](accessibility-and-pdfa.md) | Tags, language, title, alt text, PDF/UA, routes that tag, checks from code, PDF/A parts and levels, checking a PDF/A claim | The PDF must be accessible or archived | tagged pdf, pdf/ua, screen reader, alt text, pdf/a, pdf/a-2b, xmp, verapdf, 접근성 PDF, 태그 PDF, 장기 보존 |
| [checking-output.md](checking-output.md) | Code checks for structure, text, fields, fonts and numbers, rendering pages, the defect list, before and after diffs, test cases, the report | Before delivering any PDF | verify pdf, render to png, fonts embedded, page count, image diff, visual check, PDF 검수, 이미지로 렌더링, 글꼴 포함 확인 |

## How to use these files

- Start with triage-and-tools.md, then open the one file for the job, then finish with checking-output.md.
- Code marked verified was run on Windows 11 with Python 3.12 (pypdf 7.3.1, pdfplumber 0.11.11, PyMuPDF 2.2, pypdfium2 5.15.2, pikepdf 10.18.4, reportlab 5.1.3, pyHanko 0.38.2), Node 24 with pdf-lib, Edge 158 and Word for Microsoft 365. Items marked not run were not tested here.
- Whatever the route, read the output back and only report what the file holds.

## Related

- [../pdf.md](../pdf.md) is the card that points here and holds the core rules for PDF work.
- [../document/index.md](../document/index.md) shares Word documents and export to PDF.
- [../slides/index.md](../slides/index.md) shares PowerPoint decks and export to PDF.
- [../spreadsheet/index.md](../spreadsheet/index.md) shares Excel workbooks and export to PDF.
