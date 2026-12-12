# Word reference index

Which Word reference file to open for a task, so an agent loads only the part it needs.

Keywords: word, microsoft word, docx, dotx, word document, report, memo, letter, contract, manual, proposal, word features, word automation, 워드, 한글 문서, 보고서, 기획서, 제안서, 계약서, 공문, 문서 작성, 워드 기능, 워드 자동화

## Files

| File | Covers | Open it when | Keywords |
| --- | --- | --- | --- |
| [structure.md](structure.md) | Styles of every type, headings and outline levels, navigation pane, multilevel numbered headings, bullets and numbering, tables, sections, page setup, columns, headers, footers, page numbers, dot leaders and positional tabs | Starting any Word document, fixing layout, numbering, tables or page numbers | styles, heading 1, outline level, multilevel list, numbering, table, header row, dot leader, tab stop, section break, landscape, margins, header, footer, page number, 스타일, 다단계 목록, 표, 구역 나누기, 머리글, 쪽 번호 |
| [references.md](references.md) | Table of contents, captions, cross references, footnotes and endnotes, citations and bibliography, bookmarks, hyperlinks, fields and updating them, index, table of figures | The document needs a TOC, numbered figures or tables, notes, sources or links, or fields show stale values | table of contents, toc, caption, cross reference, footnote, citation, bookmark, hyperlink, field, update fields, index, 목차, 캡션, 상호 참조, 각주, 참고 문헌, 필드 |
| [review-and-forms.md](review-and-forms.md) | Track changes, comments, compare and combine, protection, content controls and forms, mail merge, templates and building blocks, document properties, accessibility checker, and the exact XML for tracked changes and comments | Reviewing or redlining, building a form or template, merging letters, preparing a file to send out | track changes, w:ins w:del markup, comments, compare, restrict editing, content controls, form, mail merge, template, dotx, properties, accessibility, alt text, 변경 내용 추적, 메모, 문서 비교, 양식, 편지 병합, 서식 파일, 접근성 |
| [automation.md](automation.md) | How an agent does all of the above in code: Word through COM (PowerShell, pywin32) and AppleScript, python-docx and docx (npm), LibreOffice headless, read back and verification | Before writing any script that creates or edits a .docx, or exports PDF | word com, powershell, pywin32, applescript, python-docx, docx npm, libreoffice, export pdf, update toc, 워드 자동화, 파이썬, 파워셸, PDF 변환 |
| [xml-editing.md](xml-editing.md) | Editing a .docx in its XML: safe unpack with zipfile, joining split runs, the markup rules Word enforces or silently gets wrong (xml:space, delText, paragraph property order, duplicate style ids), repacking without folder entries, and a checker script plus a Word open gate | Changing text, review markup or properties inside an existing .docx by hand, or a file Word calls corrupt | docx xml, document.xml, ooxml, split runs, xml:space, element order, schema validation, corrupt file, zipfile, 워드 XML, 문서 손상, 스키마 검증 |

## How to use these files

- Plan the document from structure.md first, then add references.md items, then review-and-forms.md for delivery checks.
- Pick the route in automation.md before writing code. If Word is installed, driving it gives the most faithful result and is the only route that updates a TOC, fields and page numbers by itself.
- Whatever the route, read the saved file back and only report features the file holds.
- Editing an existing file's XML by hand? Open xml-editing.md first, and review-and-forms.md for tracked change and comment markup.

## Related

- [../slides/index.md](../slides/index.md) shares office document and automation keywords. Open it for PowerPoint work.
- [../spreadsheet/index.md](../spreadsheet/index.md) shares office automation keywords. Open it for Excel work.
- [../document.md](../document.md) is the card that points here and holds the core rules for document work.
