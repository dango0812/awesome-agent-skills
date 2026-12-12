# document

Word documents and reports with real structure, written for their reader, that hold up when opened.

## Core

- Settle who reads it, what they should do after, and whether a template or house style exists. A template wins over everything here.
- Put the conclusion or the ask in the first paragraph, and order the sections the way the reader will use them.
- Build structure with real heading styles, real lists, real tables and live page fields, never bold text, typed numbers and spaces.
- Editing an existing file? Work on a copy, keep its styles and numbering, change only what was asked, and track changes when someone will review.
- Read the saved file back and list its headings, lists and tables, then test it on a reader with no context.

## Topics

The full Word reference is in the folder, verified on Word 365 where marked. The list with keywords is in [document/index.md](document/index.md).

- [structure.md](document/structure.md). Styles, outline levels, numbered headings, real lists, tables, sections, page setup, headers, footers, page numbers, and dot leaders to the right margin.
- [references.md](document/references.md). Table of contents, captions, cross references, notes, citations, bookmarks, links, indexes and the fields behind them.
- [review-and-forms.md](document/review-and-forms.md). Track changes, comments, compare, protection, content controls, forms, mail merge, templates, properties, the accessibility checker, and the exact markup for tracked changes and comments.
- [automation.md](document/automation.md). Driving Word on Windows, python-docx, docx for Node and LibreOffice, with the recipes that ran and the traps they hit.
- [xml-editing.md](document/xml-editing.md). Editing a .docx in its XML, from a safe unpack, split runs and the markup rules Word enforces to a repack and a checker script that proves the file is sound.

## When to use

- A report, proposal, memo, letter, manual, spec, policy or contract delivered as a docx or dotx file.
- Editing, redlining, commenting on or filling a Word file or template.
- Pulling content out of a Word file to reuse elsewhere.
- Not for a short email or update, which is `work-writing`. Not when the deliverable is a PDF only, which is `pdf`, though a docx is often the route to one. Not for meeting minutes alone, which is `meeting-notes`.

## Procedure

1. Frame the job. Document type, reader, the action you want from them, the template or house style, page size, length, language, and the delivery format. In an interactive session ask in one batch, and let the user answer in shorthand. In a one shot or scripted run, infer all of it from the request and files, write the guesses down, and report them.
2. Gather the content. Read every source the user gave. List each fact you will use with where it came from. Mark gaps and anything assumed. When you are working with someone live, ask five to ten numbered questions about the gaps, and stop gathering when your questions are about edge cases and tradeoffs rather than basics.
3. Outline. Pick the shape for the document type (see Shapes). Write each heading as the point of its section. A document over three pages gets a summary at the top that works alone. Confirm the outline when someone is there, otherwise go on.
4. Draft section by section, the one with the most unknowns first, the summary last. For each section, list the points it could hold, keep the ones the reader needs, draft, then cut. Follow `plain-writing` for the sentences.
5. Plan the tests. The heading list in order, the tables and figures you expect, the names, dates and amounts to check against sources, and five to ten questions a reader should be able to answer from the document.
6. Pick the route by what is installed and what the request needs (see Pick the tool). A contents page with real page numbers, updated fields, tracked changes made by Word, or a faithful PDF need the real app. Write the build as a script file.
7. Set up before content. Page size and margins, the Normal style, heading styles, list numbering, then header and footer with a page number field. Then the content in order, then tables and figures, then the table of contents, then document properties (title, author).
8. Save, then run the Check. Fix in the script and rebuild. After three rounds that keep finding new problems, stop and report.
9. Report the file path, page size, what the document holds, what you changed if it was an edit, the route you used, the assumptions, and anything unverified, such as fields that update only when Word opens the file.

## Pick the tool

What each route can really do.

- python-docx creates and edits paragraphs, runs, styles, lists, tables, sections, headers and footers, images and document properties. Recent versions add comments. It has no layout engine, so it cannot count pages, update a table of contents or recompute any field, and tracked changes need raw XML.
- The docx npm package creates new files only. It writes styles, numbering, tables, images, footnotes, comments, a table of contents field and tracked insertions and deletions. Fields still fill in only when Word opens the file with update fields on.
- pandoc reads a docx into Markdown well and builds a docx from Markdown with a reference document for the styles. It does not edit a file in place.
- The real Word app does everything a person can. Real styles from the template, a contents page and fields that update, page counts, tracked changes and comments made by Word, document compare, and export to PDF.

The routes from strongest to weakest. Check what is there first, and never install a desktop app.

1. Word driven by automation. On Windows, check `[type]::GetTypeFromProgID("Word.Application")` in PowerShell, then use `New-Object -ComObject Word.Application`, or Python with pywin32 (`DispatchEx`). On a Mac with Word, AppleScript or a script bridge. Useful calls are `Documents.Open`, `TablesOfContents(1).Update()`, `Fields.Update()`, `TrackRevisions = $true` before edits, `ComputeStatistics(2)` for the page count, `CompareDocuments` for a redline between two versions, and `ExportAsFixedFormat(path, 17)` for PDF.
2. LibreOffice headless, when it is already installed. Converts to PDF for a visual check and can refresh indexes through a UNO script. Its pagination and fonts can differ from Word.
3. File libraries only. Build everything they support, insert the contents page and page numbers as fields, set the document to update fields on open, and say in the report that page numbers in the contents appear when the file is opened in Word.

Rules for the app route.

- Work on a copy and never touch a document the user has open. Run Word invisible with alerts off, and close the document and quit in a `finally` block so no Word process is left behind.
- Word records tracked changes under its user name. If you change `Application.UserName` for the author, put the old value back afterwards, since it is saved for the user.

Never claim a feature the file does not hold. After saving, read it back and confirm that the contents field, page field, tracked changes or comments are really there (see Check).

## Shapes

- Decision document. The ask, the reason, the options with cost and risk, the recommendation, the next step with an owner and a date.
- Report. Summary, findings, evidence, method. Method last unless the reader will doubt the findings.
- Proposal. The problem, what you will do, what it costs, when, why you, then terms.
- Guide or manual. The steps in the order the reader acts, one action per step, with what they should see after.
- Spec or design document. Context, goals and non goals, the approach, alternatives considered, risks, open questions.
- Letter or memo. The point in the first sentence, then support, then what happens next.
- Detail that only some readers need goes to an appendix.

## Layout and styles

- Page size for the reader's country. A4 (21 by 29.7 cm) in most countries, Letter (8.5 by 11 inches) in the US and Canada. python-docx's default template is Letter. The docx npm package defaults to A4.
- Margins about 2.54 cm (1 inch), never under 1.27 cm (0.5 inch).
- One body font and one accent color. Body 10.5 to 12 point with 1.15 to 1.5 line spacing and 6 to 12 point after each paragraph. Heading 1 about 16 to 20, Heading 2 about 13 to 14, Heading 3 about 11 to 12, all bold, each with space before and keep with next.
- Never skip a heading level. Heading 1, then Heading 2, then Heading 3.
- Spacing comes from paragraph settings, never from empty paragraphs. Indents come from indent settings, never typed spaces or tabs.
- Page numbers on anything over one page, as a live field, never typed. A table of contents for three or more headings, built from heading styles.
- Tables get a header row that repeats on each page, column widths that add up to the text width, numbers aligned right, and a light border. A total row is bold.
- Images keep their aspect ratio (set the width only), fit inside the margins, and have alt text and a caption.
- Use one page break method per boundary, page break before on the heading or an explicit break, never both. Two in a row make a blank page.
- A wide table gets its own landscape section rather than shrinking to unreadable type.
- Curly quotes and a real en dash for ranges in new text. A horizontal rule is a paragraph border, not a one row table.

## Library notes

python-docx, the calls that are easy to get wrong:

```python
from docx import Document
from docx.shared import Pt, Cm
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21), Cm(29.7)        # A4
for side in ("left_margin", "right_margin", "top_margin", "bottom_margin"):
    setattr(sec, side, Cm(2.54))
h1 = doc.styles["Heading 1"]; h1.font.size = Pt(18); h1.paragraph_format.keep_with_next = True
doc.add_heading("Findings", level=1)                       # a real heading style
doc.add_paragraph("First step", style="List Number")       # a real numbered list
run = doc.add_paragraph().add_run("한국어 본문")
run.font.name = "Malgun Gothic"
run._element.get_or_add_rPr().get_or_add_rFonts().set(qn("w:eastAsia"), "Malgun Gothic")

def add_field(paragraph, code):                            # PAGE, NUMPAGES, or TOC \o "1-3" \h \z \u
    r = paragraph.add_run()
    for tag, attr in (("w:fldChar", "begin"), ("w:instrText", code), ("w:fldChar", "separate"), ("w:fldChar", "end")):
        el = OxmlElement(tag)
        if tag == "w:instrText":
            el.set(qn("xml:space"), "preserve"); el.text = f" {attr} "
        else:
            el.set(qn("w:fldCharType"), attr)
        r._r.append(el)

add_field(sec.footer.paragraphs[0], "PAGE")
```

- The List Number style keeps counting across the whole document. For a second list that restarts at 1, add a new numbering instance with a start override in the numbering part, or build with the docx npm package.
- Setting `paragraph.text` wipes run formatting. Edit `run.text` to keep the style.
- Table widths need `table.autofit = False` and a width on every cell in a column, not only the column.
- Built in style names are English in the API even in a localized Word, and a template may lack List Number or Heading 3. Check `doc.styles` first.
- Repeat a table header row by setting `w:tblHeader` on that row's properties.
- A section's header is linked to the previous one by default. Set `is_linked_to_previous = False` before giving a section its own header. Use `different_first_page_header_footer` for a clean cover.

docx npm package, the usual footguns:

- Set the page size for Letter explicitly, `width: 12240, height: 15840` in twentieths of a point. For landscape pass portrait sizes plus the landscape orientation.
- Tables need `columnWidths` on the table and a `width` on every cell, both in DXA, summing to the table width. Percent widths break in Google Docs.
- Cell shading uses `ShadingType.CLEAR`. `SOLID` renders black.
- Lists use a `numbering` config with a bullet or decimal level format. A new `instance` restarts the count. Never type a bullet character.
- Style every heading level you use with its own font, size, spacing before and after, and keep next. The built in ones set none.
- A table of contents needs built in heading levels and `features: { updateFields: true }` so Word fills it on open.
- No `\n` in text. One `Paragraph` per paragraph, and a `PageBreak` sits inside a paragraph. `ImageRun` needs its `type`.

## Editing an existing file

- Work on a copy. Inventory it first. Styles in use, numbering, sections and their page setup, headers and footers, tables, images, fields, comments, tracked changes, content controls and bookmarks.
- Apply the styles that are already there. Do not add direct formatting where a style exists.
- Word splits visible text across many runs. A phrase you can see may not exist as one string. Merge adjacent runs with the same formatting, or search the paragraph text and rebuild the runs, before find and replace.
- When someone will review the edits, make them as tracked changes under a named author. An insertion is wrapped in `w:ins`, a deletion in `w:del` with `w:delText`. To delete a whole paragraph also mark its paragraph mark deleted, or an empty line stays behind.
- Keep comments and tracked changes you did not write. Never accept or reject another person's changes unless asked.
- Fill a template or a form in place. Replace each token with the value or a real merge field. Remove internal template notes before delivery and search that nothing like `{{` or a notes heading survived.
- Convert a legacy doc to docx first, with LibreOffice only if it is already installed. Keep a dotx a dotx.
- List what you changed, section by section, in the report.

## Cases to cover

- A heading that is only bold Normal text, so it is missing from the outline and the table of contents.
- A table of contents or page field that shows stale or empty values until Word updates fields. Set update on open and say so.
- A numbered list that continues from an earlier list, or bullets typed as characters.
- Placeholder text left behind, such as lorem, TBD, xxxx, a token in braces, or sample names from the template.
- A4 versus Letter, mixed page sizes across sections, or a landscape section whose header no longer fits.
- A table wider than the text area, a table split badly across pages, a header row that does not repeat.
- A heading alone at the bottom of a page, a single line left at the top of the next, a blank page from a double break.
- A stretched or oversized image, an image without alt text.
- Korean or other non Latin text in a font without those glyphs, so it falls back to another font.
- Headers and footers linked across sections, a cover page that shows a page number.
- Find and replace that misses text split across runs, or breaks formatting.
- Tracked changes or comments from others that must survive, a protected or signed document.
- A file open in Word, which locks it on Windows.

## Red flags

- I will make the headings bold and bigger. Apply the heading style so the outline and contents work.
- I will type 1, 2, 3 in front of the steps. Use a real numbered list.
- I will add empty lines for space. Set spacing on the paragraph.
- I will retype their document in a fresh file. Edit their file on a copy and keep its styles.
- I will type Page 1 in the footer. Insert a page field.
- The contents page looks empty, so I will write the page numbers by hand. Keep the field and set it to update on open.
- I will ask about the template, and nobody is there to answer. Infer from the files, state the guess, go on.
- It reads well to me. I wrote it. Run the reader test with someone, or an agent, who has no context.
- I will install LibreOffice to look at it. Do not. Use the read back, and say the render was skipped.
- The contents page is done. If no app updated it, it is a field waiting for Word. Say so, or update it through Word.

## Check

1. Reopen the saved file with the library and list, in order, every heading with its level, every list with its style and item count, every table with its rows, columns and header row, every image with its size and alt text, and the section page sizes and margins.
2. Compare against the plan. Headings in the right order with no skipped level, the expected tables and figures, page size and orientation as intended, a page field in the footer (look for the field code, not the digit).
3. Search all text, headers, footers and table cells for leftovers such as lorem, TODO, TBD, xxxx, `{{`, a template notes heading, and stray literal `\n` or `\t`.
4. Check every name, date, amount and total against its source, and recompute totals in tables by a second method.
5. For an edit, compare with the original. Same styles and numbering, only the asked changes, other people's comments and tracked changes still there.
6. Confirm every promised feature is in the file. The contents field (a `TOC` field code in the body XML), page fields, `w:ins` and `w:del` counts for tracked changes, a comments part for comments. Through Word, read `TablesOfContents.Count`, `Revisions.Count` and the page count. If a feature is missing, fix it or say so. Never report it as done.
7. If LibreOffice or Word is already installed, convert to PDF and render the pages to images at about 100 dpi. Look for a heading alone at a page bottom, blank pages, tables split badly, images over the margin, and a stale contents page.
8. Reader test. Give the document alone to a fresh subagent, or a person, with the five to ten reader questions, and ask what is unclear, what it assumes, and what contradicts itself. Fix the gaps and test again until the answers are right.
9. Report what passed, what you could not check, and the assumptions. Use `verify-work` for the final evidence.
