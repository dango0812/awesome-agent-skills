# Word review, forms, templates and accessibility

How to run a review cycle in Word, build fillable forms and templates, merge letters, set document properties and pass the accessibility checker, with the settings an office user expects.

Keywords: track changes, redline, accept changes, comments, compare documents, restrict editing, protect document, content controls, fillable form, mail merge, template, dotx, building blocks, document properties, inspect document, accessibility checker, alt text, 변경 내용 추적, 메모, 문서 비교, 편집 제한, 콘텐츠 컨트롤, 양식, 편지 병합, 서식 파일, 상용구, 문서 속성, 접근성 검사, 대체 텍스트

## Track changes

- Review, Track Changes (Ctrl+Shift+E). Every insertion, deletion, move and formatting change is then stored with author and time. Turn it on before the first edit, because earlier edits are not captured.
- Lock Tracking (Track Changes menu) with a password keeps others from switching it off.
- Author name comes from File, Options, General, User name, or "Always use these values regardless of sign in". Set it before editing on someone's behalf, for example to the team name, so the redline shows a sensible author.
- Display for Review. Simple Markup (a red bar in the margin), All Markup (every change in color), No Markup (the result as if accepted), Original. No Markup does not accept anything. The changes are still in the file.
- Show Markup filters by type (insertions and deletions, formatting, comments) and by reviewer. Balloons show changes in the margin or inline.
- Accept and Reject one by one with Next, or all at once (Accept All Changes, Accept All and Stop Tracking). Accept or reject only those of one reviewer by filtering first.
- Before sending a final version, accept or reject everything and delete comments, then run Inspect Document. A "clean" file with hidden tracked changes is a classic leak.
- Redline for a counterparty in legal work. Make every change under tracking, even small ones. Do not accept their changes silently, and keep formatting changes tracked only if they matter (Advanced Options can stop tracking formatting).
- Moves are tracked as moves (green double underline) when a whole paragraph is cut and pasted with tracking on.
- In the file, insertions are w:ins and deletions w:del with w:delText inside. A deleted paragraph mark merges two paragraphs when accepted.

## Comments

- Review, New Comment (Ctrl+Alt+M). Select the exact words the comment is about before inserting, so the anchor is precise.
- Modern comments (Microsoft 365) have threads. Reply under the comment instead of adding a new one. Resolve when done, which keeps the thread but greys it out. Delete removes it.
- @mention a person in a comment (in files stored on OneDrive or SharePoint) to notify them and optionally assign a task.
- Write comments as one clear question or request each, with the proposed fix: "Change to 18 percent to match Table 2?" rather than "check".
- Print with or without comments from the print settings (Print Markup).
- Delete All Comments in Document before sending the final file unless the comments are the deliverable.
- In the file, comments need several parts (comments.xml, plus commentsExtended, commentsIds and commentsExtensible for threads and resolved state) and range markers in the text. Libraries that write only comments.xml produce comments without replies or resolved state.

## Compare and combine

- Review, Compare, Compare. Original and revised documents give a third document that shows every difference as tracked changes, labeled with the author you choose. Use it when someone edited without tracking, or to check that a returned contract has no unmarked changes.
- Settings in More. Compare at word level (default) or character level, include or exclude formatting, case, white space, tables, headers and footers, comments, fields. Show changes in a new document (usual) or in one of the originals.
- Combine merges the tracked changes of several reviewers' copies into one document. Do it one copy at a time.
- After compare, review the result like any redline. Accept or reject to produce the agreed version.
- Legal blackline delivery is often a PDF of the comparison. Export with markup shown (see automation.md, export with markup).

## Protection and restricting editing

| Need | Setting |
| --- | --- |
| Ask people not to edit casually | File, Info, Protect Document, Mark as Final, or Always Open Read-Only. Both are easy to switch off |
| Only allow tracked edits | Review, Restrict Editing, Editing restrictions "Tracked changes" |
| Only allow comments | Restrict Editing "Comments", optionally with exceptions for named people on selected parts |
| Only allow filling in a form | Restrict Editing "Filling in forms". Content controls and legacy form fields stay editable, all else is locked |
| Block formatting changes | Restrict Editing, Formatting restrictions, limit to a set of styles |
| Keep others out | File, Info, Protect Document, Encrypt with Password. Real encryption. Lost passwords cannot be recovered |
| Allow editing only some regions | Restrict Editing "No changes (Read only)" plus Exceptions for selected ranges |

- Restrict Editing passwords are not security. Anyone can remove them by editing the XML. Use them to prevent accidents, and say so if the user asks for "security".
- Sensitivity labels (Microsoft Purview) may be required by the user's organization and can block saving until a label is chosen. If a save hangs or fails on a managed PC, this is a candidate.
- A protected document keeps protection after save. Remove it before an automated edit (Unprotect with the password), then reapply.

## Content controls and fillable forms

Developer tab (File, Options, Customize Ribbon, check Developer), Controls group:

| Control | Use for |
| --- | --- |
| Rich text, Plain text | Free text answers. Plain text for names and numbers |
| Picture | A photo or signature image |
| Building block gallery | Choose a standard clause or block |
| Check box | Yes or no items. Set checked and unchecked symbols in Properties |
| Combo box | Pick from a list or type a new value |
| Drop-down list | Pick only from a list. Set display text and value per entry |
| Date picker | A date with a fixed display format (yyyy-MM-dd, or the local format) and calendar |
| Repeating section | Rows that the user can add, like line items |

- Give every control a Title (shown to the user and to screen readers) and a Tag (for code and data mapping). Set placeholder text that says what to enter ("Enter the customer name").
- "Content control cannot be deleted" and "Contents cannot be edited" in Properties keep the form intact. Combine with Restrict Editing, Filling in forms, for a robust form.
- Design Mode shows the control boundaries for editing the placeholders.
- Put labels outside the control, in a table with two columns (label, control) for a clean, accessible layout.
- XML mapping (XML Mapping pane) binds controls to a custom XML part, so the same value appears in several places and code can read and write the answers without touching the text.
- Legacy form fields (Legacy Tools) and ActiveX controls still exist. Use content controls for new forms. Legacy fields only when an old process needs "Filling in forms" with calculated fields.
- If a fillable PDF is the real goal, build the form in Word for drafting, then make the fields in a PDF editor, because Word content controls do not become PDF form fields on export.

## Mail merge

- Mailings, Start Mail Merge, choose Letters, Email Messages, Envelopes, Labels or Directory.
- Select Recipients from an Excel sheet (first row headers, one row per recipient, no merged cells or blank rows), an Outlook contact list, or a CSV. Filter and sort in Edit Recipient List.
- Insert Merge Field for each placeholder. Address Block and Greeting Line combine fields with rules. Rules (IF, Skip Record If, Next Record) handle conditions.
- Numbers and dates come through in raw form (0.18, 7/1/2026). Format with switches, toggle the field code and add \# "#,##0" or \@ "yyyy-MM-dd" to the `MERGEFIELD`, or format the source column as text in Excel.
- Preview Results and Check for Errors before Finish & Merge. Edit Individual Documents produces one document with a section per record. Print or Send Email Messages sends directly.
- For individual files per record (one PDF per person), use code (see automation.md) or a merge to one document then split by section.
- Keep the main document and the data source together. The main document stores the data source path.

## Templates and building blocks

- A template (.dotx, or .dotm with macros) holds styles, page setup, headers and footers, boilerplate text, content controls, building blocks and custom ribbon settings. File, New from the template creates a new .docx and leaves the template untouched.
- Save as Word Template (.dotx). Personal templates go in the folder set in File, Options, Save, "Default personal templates location", and then show under New, Personal.
- Normal.dotm is the global template behind every blank document. Do not change it for one project.
- Attach a template to an existing document (Developer, Document Template) and tick "Automatically update document styles" to pull in its style definitions, then untick it so later template edits do not surprise the user.
- Organizer (Document Template, Organizer) copies styles, macros and building blocks between documents and templates.
- Building blocks (Insert, Quick Parts, Building Blocks Organizer) are reusable pieces like cover pages, headers, footers, text boxes, tables and AutoText. Save a selection with Quick Parts, Save Selection to Quick Part Gallery. They live in a template (Building Blocks.dotx or a custom one).
- When the user provides a template or an earlier document "to follow", build the new document from it. Do not rebuild the look with direct formatting.

## Document properties

- File, Info shows Title, Tags, Comments, Author, Company, and more under Properties, Advanced Properties. Custom properties (Version, Client, Status) can feed `DOCPROPERTY` fields in the text.
- Set Title always. It appears in the PDF title bar and is read by screen readers. Set Language too (see below).
- Inspect Document (File, Info, Check for Issues) finds and removes comments, revisions, document properties and personal information, hidden text, custom XML, headers and footers, invisible content. Run it before sending outside the organization, but read what it will remove first.
- "Remove personal information from file properties on save" is set by Inspect Document. Note it removes author names from comments too.

## Accessibility checker items

Review, Check Accessibility (or File, Info, Check for Issues). Fix every error and warning, then deliver. The items the checker and real screen reader users care about:

| Item | What to do |
| --- | --- |
| Alt text | Every picture, chart, SmartArt, shape and text box with meaning gets alt text (right click, View Alt Text) that says what it shows and why, in one or two sentences. Purely decorative items are marked Decorative. No "image of" |
| Heading order | Real heading styles, no skipped levels, the document starts at Heading 1 (or Title then Heading 1) |
| Table headers | Header row set and repeated, simple structure, no merged or split cells, no empty rows or columns, no tables for layout |
| Link text | Meaningful link text, not raw URLs or "click here" |
| Color contrast | Text at least 4.5 to 1 against its background, large text (18 pt, or 14 pt bold) at least 3 to 1. No light grey on white. Color never the only way to show meaning |
| Language | Review, Language, Set Proofing Language on the whole document, and on passages in another language. Screen readers use it for pronunciation. A Korean document with English terms is fine, set Korean as the main language |
| Document title | File, Info, Title filled in |
| Reading order | Text in the main flow, not floating text boxes. Objects in line with text where possible |
| Repeated blank characters | No runs of spaces, tabs or empty paragraphs for layout |
| Font size and readability | Body 11 pt or more, sans serif for on screen reading, left aligned text (justified text creates rivers) |
| Captions | Figures and tables have captions in addition to alt text where the reader needs a reference |

- Export to PDF with "Document structure tags for accessibility" checked (on by default) so the PDF is tagged.
- The checker cannot judge whether alt text is good. Write it for a reader who cannot see the item.

## Related

- [structure.md](structure.md) shares heading order, table headers and templates. The accessible structure is built there.
- [references.md](references.md) shares fields. `MERGEFIELD`, `DOCPROPERTY` and form data relate to the field system described there.
- [automation.md](automation.md) shares track changes, comments, compare, protection and content controls. It has the verified code for each.
- [../slides/content.md](../slides/content.md) shares alt text, contrast and accessibility for slides.
- [../spreadsheet/data-tools.md](../spreadsheet/data-tools.md) shares protection and the shape of a clean data source, which is what a mail merge needs.
