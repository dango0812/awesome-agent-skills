# Word document structure

How to build the skeleton of a Word document the way an experienced office user does it, with styles, real lists, proper tables, sections, page setup, headers, footers and page numbers.

Keywords: styles, heading styles, outline level, navigation pane, multilevel list, dot leader, bullets and numbering, restart numbering, table, repeat header row, merged cells, section break, landscape, margins, paper size, tab stop, header, footer, page number, different first page, 스타일, 개요 수준, 다단계 목록, 번호 매기기, 표, 머리글 행 반복, 구역 나누기, 가로 방향, 머리글, 쪽 번호

## Why structure comes first

A Word file that looks right but is built from manual formatting breaks as soon as someone edits it. The table of contents stays empty, numbering drifts, the navigation pane shows nothing, screen readers cannot find the headings, and a style change has to be made paragraph by paragraph. Build every document on styles and native features, even a two page memo. Direct formatting (bold here, 14 pt there) is for the rare exception inside a paragraph, never for structure.

Defaults when nobody says otherwise:

- Paper size follows the reader's country. A4 (210 by 297 mm) for Korea, Europe, most of Asia. US Letter (8.5 by 11 in) for the United States and Canada. If the request is in Korean, use A4.
- Margins 2.54 cm (1 in) on all sides for reports. Korean public and business forms often use top 20 mm, bottom 15 mm, left and right 20 mm, header and footer 15 mm. Match a template when one exists.
- Body text 10.5 to 12 pt, line spacing 1.15 to 1.5, 6 to 8 pt after each paragraph, no blank paragraphs for spacing.
- Fonts already on the reader's machine. Calibri, Arial, Times New Roman, Cambria in English. Malgun Gothic (맑은 고딕) for Korean UI text, Batang (바탕) or the template's font for formal Korean print.

## Styles

Word has five style types. Use the right one for the job.

| Type | Applies to | Use it for |
| --- | --- | --- |
| Paragraph | Whole paragraph, including indents, spacing, alignment, borders, keep options, outline level and the default font | Headings, body text, quotes, captions, list paragraphs |
| Character | A run of text inside a paragraph | Emphasis, code, a term, a legal defined word. Never for structure |
| Linked | Acts as paragraph style on a whole paragraph, as character style on a selection | Built-in headings are linked styles. Avoid creating new linked styles, they confuse users |
| Table | Borders, shading, banding, first row and first column formats of a table | Every table. Set the look once and reuse |
| List (numbering) | A numbering definition with up to nine levels | Multilevel lists that several paragraph styles share |

Rules that save rework:

- Modify a built-in style rather than inventing a new one. Change Normal for the body font and spacing, change Heading 1 to 3 for headings. Everything inherits.
- Base styles on each other on purpose. Body text styles based on Normal, Heading 2 based on Heading 1 only if they share the font. Changing the base style ripples down.
- Set "Style for following paragraph" so pressing Enter after a heading gives Normal.
- Set Keep with next on every heading style so a heading never sits alone at the bottom of a page. Set Keep lines together on headings too. Built-in headings already have both.
- Widow and orphan control on for body text (it is on in Normal by default).
- For a style the author keeps reapplying, add it to the Styles gallery (quick style) and give it a clear name. Do not create "Heading 1 Bold" style variants.
- The style name a user sees is localized. Korean Word shows "제목 1" for Heading 1 and "표준" for Normal, but the XML still stores the English built-in name ("heading 1") with a style id that differs by language ("Heading1" in English Word, "1" in Korean Word). Code must look styles up by built-in identity, see automation.md.
- To clean manual formatting, select and press Ctrl+Space (character) and Ctrl+Q (paragraph), then apply the style. Style Inspector (Styles pane, second button) shows what is style and what is direct formatting.
- Update a style from an example paragraph with right click on the style, "Update to match selection". Use Modify for exact values.

## Built-in headings and outline levels

- Heading 1 to Heading 9 carry outline levels 1 to 9. The outline level is what the table of contents, the navigation pane, PDF bookmarks, cross references to headings and collapsible headings read.
- Use the levels in order. Do not skip from Heading 1 to Heading 3. Screen readers and the accessibility checker flag skipped levels.
- Title style is for the document title on the cover. It has no outline level, so it does not appear in the TOC. Do not use Heading 1 for the title unless the title must be in the TOC.
- A custom heading style needs an outline level set (Paragraph dialog, Outline level) or it is invisible to the TOC and navigation pane. Prefer the built-in headings, restyled.
- Body Text outline level means not a heading. A normal paragraph given an outline level of 1 becomes a phantom heading in the TOC. Never set outline level on body paragraphs.
- Usual depth. Reports use Heading 1 to 3. Contracts and specifications may go to 4 or 5. Beyond that, restructure.

## Navigation pane

View, Navigation Pane (Ctrl+F opens it). The Headings tab lists every paragraph with an outline level. Drag a heading to move the whole section with its content. Right click to promote, demote, insert a new heading, or delete the section. Use it as the check that the structure is real. If a heading is missing there, it is formatted by hand.

## Multilevel numbered headings

For "1. Introduction", "1.1 Scope", "1.1.1 Terms":

1. Home, Multilevel List, choose the list that shows "1 Heading 1, 1.1 Heading 2" in the gallery, or Define New Multilevel List.
2. In Define New Multilevel List, click More. For each level pick "Link level to style" (Heading 1 for level 1, and so on). Set "Number format" (for level 2 type the level 1 number then a period then the level 2 number, Word shows them shaded). Set "Number style for this level" and "Include level number from".
3. Set the aligned position and text indent per level so numbers line up. Common choice is 0 cm aligned, text indent at 0.76 cm for level 1 and 1.02 cm for level 2, or no indent for all heading levels with a tab after the number.
4. "Restart list after" for each level is set to the higher level by default, so 2.1 follows 1.3 correctly.
5. "Legal style numbering" forces Arabic numerals in level references, used in contracts with Roman top levels.

Never type the numbers by hand. Typed numbers do not renumber when a section moves, and cross references cannot point at them.

Appendix headings (Appendix A, Appendix B) get their own style (for example "Appendix Heading", outline level 1) linked to a separate list with "Appendix " typed before the letter number style.

Korean documents often number with 1., 가., 1), 가) style levels. Word has the 가, 나, 다 number style (Ganada) and the circled numbers. Build that as a multilevel list linked to Heading 1 to 4, not as typed text.

## Bulleted and numbered lists

- Use the List Bullet and List Number styles (and List Bullet 2, List Number 2 for the second level) or the Bullets and Numbering buttons. Never type a bullet character, a hyphen or "1." followed by a space. AutoFormat as you type converts some of these, which then behave unpredictably.
- One idea per list item. Each item is its own paragraph.
- Change level with Tab and Shift+Tab at the start of the item, or Increase and Decrease Indent.
- Restart numbering. Right click the number, "Restart at 1". To continue a list after an interruption, "Continue Numbering". To start at a value, "Set Numbering Value". In the file, a restart is a new numbering instance (w:num) with a start override that points at the same abstract list.
- Two lists that should count separately must be separate instances. If the second list continues from the first, restart it.
- Numbered lists for steps and ranked items, bullets for unordered points. Parallel grammar across items. Punctuation consistent (all with a period or none).
- Spacing between items comes from the list style (Space after 3 to 6 pt, "Don't add space between paragraphs of the same style" for tight lists), not from blank lines.

## Tables

Build:

- Insert, Table. Choose the column count to fit the content and the page.
- Give the first row the header role. Table Design, Header Row checked, and Layout, Repeat Header Rows. Repeating the header on every page is also what tells screen readers which row is the header. It only repeats on automatic page breaks, not after a manual break.
- Apply a table style (Table Design gallery or a custom one) instead of shading cells by hand. Turn on Header Row, Banded Rows and First Column as needed in Table Style Options.
- Plain business default. Thin borders or horizontal rules only, header row bold with light shading, no vertical lines when the table has few columns, numbers right aligned, text left aligned, header labels aligned like their column.
- Table Grid is the plain bordered starting point.

Widths:

- Fit to the page width for most tables (Layout, AutoFit, AutoFit Window), then set fixed column widths where some columns need to be narrow (dates, amounts). Fixed widths (AutoFit, Fixed Column Width) stop a table jumping when text changes.
- Preferred width in percent keeps a table fitting when the margins change. In generated files, give every column and every cell an explicit width in twips (dxa), because some readers (Google Docs, LibreOffice) ignore percentages or autofit hints.
- A landscape table belongs in a landscape section, not rotated text.

Alignment and spacing:

- Cell margins 0.1 to 0.19 cm left and right. Vertical alignment center for short rows, top for multi line cells.
- Decimal tab or right alignment for numbers so digits line up. Keep the same number of decimals in a column. Units in the header, not in every cell.
- Layout, Properties, Row, uncheck "Allow row to break across pages" for short rows so a row never splits.
- Center the table on the page only if narrower than the text width. Otherwise align left with the text.

Merged and split cells:

- Merge cells only when the content truly spans (a group label over several columns). Merged cells break screen reader navigation, sorting, conversion to Excel and copy into other apps. The accessibility checker reports them.
- Never merge to fake layout. For side by side blocks use a borderless table without merges, or columns, or a text box only when needed.
- Nested tables are worse. Avoid them.
- Do not leave empty rows or columns for spacing. Use cell padding and paragraph spacing.

Other table features:

- Sort (Layout, Sort) with "My list has header row".
- Formula (Layout, Formula, `=SUM(ABOVE)`) inserts a field that does not recalculate on its own. Select and press F9 after editing numbers, or do the math elsewhere.
- Convert Text to Table and Table to Text for pasted data.
- Captions above tables, below figures, by convention. See references.md.
- Alt text on a table (Table Properties, Alt Text) gives a title and description for complex tables.

## Sections and section breaks

A section is a run of pages that shares page setup, headers and footers, columns, page numbering and line numbering. Breaks (Layout, Breaks):

| Break | Starts the new section | Use for |
| --- | --- | --- |
| Next Page | On a new page | A landscape page, a new chapter with its own header, front matter numbered i, ii |
| Continuous | On the same page | Switching to two columns mid page and back |
| Even Page | On the next even page | Chapters that must start on a left page |
| Odd Page | On the next odd page | Book chapters that start on the right page in a printed, double sided document |

- A page break (Ctrl+Enter) starts a new page but not a new section. Use "Page break before" on the Heading 1 style instead of manual page breaks when every chapter starts on a new page.
- The section's settings live in the break at its end. Deleting a section break makes the text before it take the settings of the section after it. Show formatting marks (Ctrl+Shift+8) before deleting breaks.
- Typical report. Section 1 cover (no header, no number), section 2 front matter (TOC, roman numerals), section 3 body (Arabic numbers starting at 1), extra sections for landscape pages, final section for appendices if they number differently.

## Page size, margins and orientation per section

- Layout, Size and Margins, then "Apply to: This section" or "This point forward". Apply to Whole document only when every section should change.
- Landscape for one page. Select the content, Layout, Margins, Custom Margins, Orientation Landscape, Apply to "Selected text". Word adds the section breaks for you. In code, insert a Next Page break and set the new section's orientation, and also swap width and height when the library does not do it (python-docx does not).
- Gutter and mirror margins for bound, double sided print.
- Vertical alignment (Layout dialog, Page, Vertical alignment Center) centers a cover page.
- Line numbering (Layout, Line Numbers) for legal drafts, per section.

## Columns

- Layout, Columns. Two columns for newsletters, some brochures and academic papers. Keep business reports in one column.
- To mix one and two columns on the same page, Word inserts Continuous section breaks around the selection.
- Column break (Layout, Breaks, Column) moves text to the next column. Balance the last page by ending the columns with a Continuous section break.
- Line between columns and custom widths in More Columns.

## Headers and footers

- Double click the top or bottom margin, or Insert, Header. Content there repeats on every page of the section.
- Different First Page (Header and Footer tab) gives the first page of the section its own header and footer, empty by default. Use for cover pages and letters where page 1 has the letterhead.
- Different Odd and Even Pages is a document wide setting that gives left and right pages different headers, for printed double sided documents (page numbers on the outside edge).
- Link to Previous is on by default for every new section. Turn it off in the section where the header should change, before you edit it, or the change flows back to the earlier sections. It is set separately for header and footer and for each of first, odd and even.
- Typical content. Header has the document title or chapter (a StyleRef field to Heading 1 puts the current chapter title in automatically), and the classification label if any. Footer has the page number, maybe the date or version and the file name.
- Header and footer distance from the edge sits in the Header and Footer tab or Layout dialog.
- Logos in the header go in as inline pictures or anchored behind text, sized small. Use alt text or mark them decorative.
- Watermarks (Design, Watermark) live in the header story as a shape. Draft and Confidential watermarks are built in.

## Page numbers

- Insert, Page Number, then pick a position. This inserts a PAGE field in the header or footer. For "Page 3 of 10" use PAGE and `NUMPAGES` fields (`NUMPAGES` counts the whole document; `SECTIONPAGES` counts the section).
- Format Page Numbers sets the number format (1, 2, 3; i, ii, iii; a, b, c; - 1 -), "Include chapter number" (needs numbered headings), and "Start at" per section.
- Front matter in roman numerals, body from 1. Put a Next Page section break between them, unlink the body footer from the previous one, set the front matter format to i, ii, iii, set the body to "Start at 1".
- The cover page usually shows no number. Use Different First Page, or a separate section with an empty footer, and decide whether the cover counts as page 1 (common) or the numbering starts after it.
- Page numbers that look wrong in print preview often need a field update (select all, F9, and the same in headers by printing or switching to Print Layout).

## Dot leaders and text pinned to the right margin

A price list, a signature line, a menu or a hand-made contents line puts text on the left and a number at the right margin, joined by dots. Never fake it with typed dots or spaces. They end at a different place on every line, and they move when the font or the text changes. Use one of these two instead.

- A right tab stop with a dot leader. Home, Paragraph, Tabs, set the position, Right, Leader 2, then type the left text, press Tab and type the number. Put the tab stop in the paragraph style when many lines share it. Set the position to the text width exactly, which is the page width minus both margins. Verified. A tab stop at 16 cm on a Letter page with 1.25 inch margins (15.24 cm of text width) put the numbers past the right margin.
- A positional tab (`w:ptab`) aligned to the margin. It measures from the margin itself, so it stays right when the margins change and needs no position. Verified. It put the number exactly at the right margin on the same page where the 16 cm tab stop overshot. In Word's interface it is Insert Alignment Tab on the Header and Footer tab, so in body text it mostly comes from code.

The contents page has its own leader setting in the table of contents dialog, see [references.md](references.md).

```python
from docx.shared import Cm
from docx.enum.text import WD_TAB_ALIGNMENT, WD_TAB_LEADER
from docx.oxml import parse_xml

p = doc.add_paragraph()
p.paragraph_format.tab_stops.add_tab_stop(Cm(15.24), WD_TAB_ALIGNMENT.RIGHT, WD_TAB_LEADER.DOTS)
p.add_run('Chapter one\t12')                     # the \t in the run text jumps to the tab stop

W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
p2 = doc.add_paragraph(); p2.add_run('Chapter two')
p2._p.append(parse_xml(f'<w:r {W}><w:ptab w:relativeTo="margin" w:alignment="right" w:leader="dot"/></w:r>'))
p2.add_run('27')
```

With the docx package for Node, put a `PositionalTab` inside the `TextRun` children: `new TextRun({ children: ['Chapter one', new PositionalTab({ alignment: PositionalTabAlignment.RIGHT, relativeTo: PositionalTabRelativeTo.MARGIN, leader: PositionalTabLeader.DOT }), '12'] })`. Verified with docx 9.16.2. It wrote the same `w:ptab` element, and Word's PDF showed the dots running to the number at the right margin.

Word's Range.Text showed the positional tab as a "0" character in this test ("Chapter two027"), so expect that when you read the paragraph back through COM.

## A checklist before you call the structure done

- Every heading paragraph uses a heading style, levels in order, visible in the navigation pane.
- No typed numbers or bullets, no blank paragraphs for spacing, no tab runs for alignment, no spaces for indents.
- Tables have a header row that repeats, consistent widths, no merges used for layout.
- Sections exist only where page setup, headers or numbering change. Link to Previous checked deliberately in each.
- Page numbers show in the right format and restart where intended.
- Show formatting marks once and scan for stray manual page breaks, double spaces and empty paragraphs.

## Related

- [references.md](references.md) shares heading styles, captions and page numbers. The table of contents and cross references depend on the structure built here.
- [review-and-forms.md](review-and-forms.md) shares accessibility and templates. Heading order and table headers are accessibility checks, and styles live in templates.
- [automation.md](automation.md) shares styles, numbering and sections. It shows how to apply built-in styles, multilevel lists and section breaks from code.
- [xml-editing.md](xml-editing.md) shares paragraph properties and style ids. The order Word's schema demands inside paragraph properties, and why a style defined twice changes the look silently.
- [../slides/design.md](../slides/design.md) shares themes, fonts and the idea of building on structure (styles in Word, placeholders and layouts in PowerPoint).
- [../spreadsheet/formatting.md](../spreadsheet/formatting.md) shares page setup, headers and footers and print layout for Excel sheets.
