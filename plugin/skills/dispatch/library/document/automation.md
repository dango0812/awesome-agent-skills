# Automating Word from an agent

How an agent creates, edits, updates and exports Word documents for real, by driving Word itself, by writing the file with a library, or through LibreOffice, with recipes that were run on a real machine and the traps they hit.

Keywords: word automation, com, powershell word, New-Object -ComObject Word.Application, pywin32, win32com, applescript word, python-docx, docx npm, docx js, libreoffice headless, soffice, update toc, update fields, export pdf, ExportAsFixedFormat, SaveAs2, tracked changes code, comments code, content controls code, compare documents, read back, 워드 자동화, 파워셸, 파이썬 워드, 문서 자동 생성, 목차 업데이트, 필드 업데이트, PDF 변환, 리브레오피스

Verification note. Every recipe marked verified was run on Windows 11 with Word 16 (Microsoft 365, Korean user interface), Windows PowerShell 5.1, Python 3.12 with pywin32, python-docx 1.2.0 and docx 9.16.2 from npm, then the saved file was read back. Items marked unverified were not run here.

## The rule that comes first

Never claim a feature the file does not hold. After saving, open the saved file again (with the app, or by reading its XML) and confirm each promised item: the TOC has entries and page numbers, headings use heading styles, lists are real numbering, the header row repeats, tracked changes and comments exist, fields show current values. If a route could not build something, say so and give the user the two or three clicks to finish it, or update it with the app yourself.

## Choose the route

| Situation | Route | Why |
| --- | --- | --- |
| Windows with Word installed | Word through COM (PowerShell, no install; or Python with pywin32) | The real engine. The only route that lays out pages, updates the TOC, page numbers and fields, compares documents and exports a faithful PDF |
| Mac with Word installed | AppleScript (osascript) for updates and export, a library for bulk building | Word's Mac scripting dictionary covers open, save, update fields, export |
| No Word, Python available | python-docx to build or edit, then LibreOffice to update and convert if present | Deterministic and fast. Cannot lay out pages or update fields by itself |
| No Word, Node available | docx (npm) to build new files | Good styles, numbering, TOC field, headers and footers. Cannot open existing files |
| Editing a document from someone else | Word through COM, or careful XML edits | Libraries can drop parts they do not understand. Keep the original and work on a copy |
| Large batch on a server | Library plus LibreOffice | Microsoft does not support unattended server use of Office |

A strong combined pattern. Build with a library (fast, repeatable), then open the result once in Word or LibreOffice to update the TOC and fields, save, export the PDF, and read both back.

## Route A, Word through COM on Windows

### Safety skeleton (verified)

- Work on a copy. Copy-Item the source into a working folder first, never open the user's only copy for writing.
- New-Object -ComObject Word.Application starts a new, separate `WINWORD` process each time, so you do not touch the user's open Word. Still, never stop Word processes by name. Find your own process id from your document window handle and stop only that one if Quit fails.
- Visible false and DisplayAlerts 0 (wdAlertsNone) so no dialog waits for a click.
- try and finally. Close every document with 0 (wdDoNotSaveChanges) after you saved what you need, Quit, release the COM object, collect garbage, then check your process id is gone.
- Run the script in its own powershell.exe with a time limit (Start-Job plus Wait-Job -Timeout, or a watchdog that stops your process id). A hidden Word that waits on something will otherwise hang forever.

```powershell
$ErrorActionPreference = 'Stop'
Add-Type @'
using System; using System.Runtime.InteropServices;
public class Pid { [DllImport("user32.dll")] public static extern int GetWindowThreadProcessId(IntPtr h, out int pid); }
'@
# Call through IDispatch. In Windows PowerShell 5.1 a direct $doc.SaveAs2(...), $doc.ExportAsFixedFormat(...)
# or $word.Documents.Open(...) hung forever on the test machine; the same call through InvokeMember returned in under a second.
function Invoke-Com($obj, [string]$method, [object[]]$params = @()) {
  # unwrap PowerShell wrappers (Join-Path output is one), or COM answers with a type mismatch
  $params = [object[]]@($params | ForEach-Object { if ($null -ne $_) { $_.PSObject.BaseObject } else { $null } })
  [System.__ComObject].InvokeMember($method, [Reflection.BindingFlags]::InvokeMethod, $null, $obj, $params)
}
$work = 'C:\work\report.docx'
$word = $null; $doc = $null; $myPid = 0
try {
  $word = New-Object -ComObject Word.Application
  $word.Visible = $false
  $word.DisplayAlerts = 0
  $doc = $word.Documents.Add()          # or: Invoke-Com $word.Documents 'Open' @($work, $false, $false, $false)
  [void][Pid]::GetWindowThreadProcessId([IntPtr]$doc.ActiveWindow.Hwnd, [ref]$myPid)
  # ... build or edit ...
  Invoke-Com $doc 'SaveAs2' @($work, 16)                 # 16 = wdFormatXMLDocument (.docx)
}
finally {
  if ($doc) { try { $doc.Close(0) } catch {} }
  if ($word) { try { $word.Quit() } catch {}; [void][Runtime.InteropServices.Marshal]::ReleaseComObject($word) }
  $word = $null; [GC]::Collect(); [GC]::WaitForPendingFinalizers()
  for ($i = 0; $i -lt 20 -and $myPid -and (Get-Process -Id $myPid -ErrorAction SilentlyContinue); $i++) { Start-Sleep -Milliseconds 500 }
  if ($myPid -and (Get-Process -Id $myPid -ErrorAction SilentlyContinue)) { Stop-Process -Id $myPid -Force }
}
```

Run it so it cannot hang the agent:

```powershell
$job = Start-Job { powershell -NoProfile -ExecutionPolicy Bypass -File 'C:\work\build-report.ps1' }
if (Wait-Job $job -Timeout 150) { Receive-Job $job } else { 'timed out'; Receive-Job $job }
```

Traps found while verifying, all on Windows PowerShell 5.1:

- Direct calls to SaveAs2, ExportAsFixedFormat and Documents.Open hung with no dialog on screen. Calling them through InvokeMember (the Invoke-Com helper) works. Ordinary methods and properties (Styles, Range, Tables.Add, TablesOfContents.Add, Fields.Update, Comments.Add) work when called directly.
- BuiltInDocumentProperties cannot be used with dot syntax from PowerShell. Use InvokeMember GetProperty 'Item' then SetProperty 'Value' (recipe below).
- Optional arguments in the middle of a call. [Type]::Missing works in direct calls (Footnotes.Add). ContentControl.SetPlaceholderText failed with a type mismatch every way it was tried, so leave the default placeholder or set it in a template.
- Style and caption names are localized. Korean Word calls Heading 1 "제목 1" and Table Grid "표 구분선", and assigning the English name fails with "the requested member does not exist". Use the WdBuiltinStyle numbers below, and $word.CaptionLabels.Item(-2).Name for the Table label.
- Paragraph indexes shift. After inserting a TOC, $doc.Paragraphs.Item(5) is a TOC line, and a TOC update then wipes any edit made there. Find targets by text (Range.Find.Execute) or by bookmark, not by index.
- Assigning Range.Text on a whole paragraph range replaces its paragraph mark too, which merges it with the next paragraph. Shrink the range first with $r.MoveEnd(1, -1).
- Python with pywin32 does not hit the hang (DispatchEx plus doc.SaveAs2 saved in 0.4 s here). Use it when PowerShell gives trouble.

### Built-in style numbers (work in every UI language)

| Style | Number | Style | Number |
| --- | --- | --- | --- |
| Normal | -1 | Title | -63 |
| Heading 1 to 9 | -2 to -10 | Subtitle | -75 |
| List Bullet | -49 | List Number | -50 |
| List Bullet 2 | -55 | List Number 2 | -59 |
| Caption | -35 | Table Grid (table style) | -155 |
| TOC 1 to 9 | -20 to -28 | Footnote Text | -30 |
| Quote | -181 | Intense Quote | -182 |

$doc.Styles.Item(-2) returns Heading 1. $style.NameLocal gives the name shown in this Word.

### Recipes (all verified unless marked)

Apply styles while typing (verified):

```powershell
$normal = $doc.Styles.Item(-1); $h1 = $doc.Styles.Item(-2); $h2 = $doc.Styles.Item(-3)
$sel = $word.Selection
$sel.Style = $doc.Styles.Item(-63); $sel.TypeText('Quarterly report'); $sel.TypeParagraph()
$sel.Style = $h1; $sel.TypeText('Summary'); $sel.TypeParagraph()
$sel.Style = $normal; $sel.TypeText('Body text.'); $sel.TypeParagraph()
$sel.Style = $doc.Styles.Item(-49); $sel.TypeText('First point'); $sel.TypeParagraph()
# To restyle an existing paragraph: $doc.Paragraphs.Item($n).Style = $h2
```

Multilevel numbered headings, 1. and 1.1. (verified, Word showed "1.", "1.1.", "2." on the right headings):

```powershell
$lt = $doc.ListTemplates.Add($true)              # outline numbered template owned by this document
$l1 = $lt.ListLevels.Item(1); $l1.NumberFormat = '%1.';    $l1.NumberStyle = 0; $l1.LinkedStyle = $h1.NameLocal
$l2 = $lt.ListLevels.Item(2); $l2.NumberFormat = '%1.%2.'; $l2.NumberStyle = 0; $l2.LinkedStyle = $h2.NameLocal
$l2.TextPosition = $word.CentimetersToPoints(1.0); $l2.NumberPosition = 0
$h1.LinkToListTemplate($lt, 1); $h2.LinkToListTemplate($lt, 2)   # without these two calls nothing is numbered
# check: $p.Range.ListFormat.ListString on a heading paragraph gives "1." or "1.1."
```

Table with a repeating header row and a caption above it (verified, the saved XML had w:tblHeader and a SEQ Table field):

```powershell
$t = $doc.Tables.Add($sel.Range, 3, 3)
$t.Style = $doc.Styles.Item(-155)                # Table Grid
$t.Cell(1,1).Range.Text = 'Region'; $t.Cell(1,2).Range.Text = 'Q1'; $t.Cell(1,3).Range.Text = 'Q2'
$t.Rows.Item(1).HeadingFormat = -1               # repeat header row on every page
$t.Rows.Item(1).Range.Font.Bold = $true
$t.Rows.Item(1).AllowBreakAcrossPages = 0
$t.Range.InsertCaption($word.CaptionLabels.Item(-2).Name, ': Sales by region', '', 0)   # -2 Table label, 0 above
```

Footnote, and Page X of Y in the footer (verified):

```powershell
$null = $doc.Footnotes.Add($targetRange, [Type]::Missing, 'Source: internal data.')
$ft = $doc.Sections.Item(1).Footers.Item(1)      # 1 = primary footer
$r = $ft.Range; $r.Text = 'Page '; $r.Collapse(0)
$null = $doc.Fields.Add($r, 33)                  # wdFieldPage
$r = $ft.Range; $r.InsertAfter(' of '); $r.Collapse(0)
$null = $doc.Fields.Add($r, 26)                  # wdFieldNumPages
$ft.Range.ParagraphFormat.Alignment = 1          # center
```

Landscape section at the end (verified):

```powershell
$end = $doc.Content; $end.Collapse(0); $end.InsertBreak(2)   # wdSectionBreakNextPage
$doc.Sections.Item($doc.Sections.Count).PageSetup.Orientation = 1   # wdOrientLandscape, Word swaps width and height
# Other section settings: PageSetup.TopMargin (points), PaperSize, DifferentFirstPageHeaderFooter = -1,
# Headers.Item(1).LinkToPrevious = $false before changing a later section's header.
```

Table of contents and updating every field (verified, TOC listed all six headings with page numbers):

```powershell
$tocRange = $doc.Paragraphs.Item(2).Range        # an empty paragraph after the title
$toc = $doc.TablesOfContents.Add($tocRange, $true, 1, 3)   # use heading styles, levels 1 to 3
foreach ($story in $doc.StoryRanges) { $null = $story.Fields.Update() }   # body, headers, footers, notes
foreach ($t in $doc.TablesOfContents) { $t.Update() }                    # whole table, not page numbers only
# A file built by a library that holds a TOC field: open it, run the two lines above, save. Verified on both
# a python-docx file and a docx npm file.
```

The StoryRanges loop above reaches the first story of each type. For a document with several sections whose headers differ, also walk $story.NextStoryRange until it is null.

Tracked changes, a comment and a reply (verified, the XML held one w:ins, two comments with threading parts):

```powershell
$word.UserName = 'Report Bot'; $word.UserInitials = 'RB'   # author shown on changes and comments
$doc.TrackRevisions = $true
$f = $doc.Content
if ($f.Find.Execute('Body text for Results.')) { $f.InsertAfter(' Added under tracking.') }
$doc.TrackRevisions = $false
$f = $doc.Content
if ($f.Find.Execute('Detail of Results')) { $c = $doc.Comments.Add($f, 'Please check this heading.') }
$null = $c.Replies.Add($c.Scope, 'Checked.')
# $doc.Revisions.Count, $doc.Comments.Count (replies count as comments)
# Accept or reject: $doc.Revisions.AcceptAll() / RejectAll(); delete comments: $doc.DeleteAllComments()
```

Bookmark, internal and web links, cross references (verified, REF and `PAGEREF` fields to a _Ref bookmark were written):

```powershell
$null = $doc.Bookmarks.Add('ScopeStart', $doc.Paragraphs.Item(2).Range)
$r = $doc.Paragraphs.Item(4).Range; $null = $r.MoveEnd(1, -1)
$null = $doc.Hyperlinks.Add($r, '', 'ScopeStart', 'Jump to scope')        # Anchor, Address, SubAddress, ScreenTip
$null = $doc.Hyperlinks.Add($otherRange, 'https://example.com/policy')
$items = $doc.GetCrossReferenceItems(1)          # 1 = headings; returns their texts, 1-based
$r = $doc.Content; $r.Collapse(0); $r.InsertAfter('As described in '); $r.Collapse(0)
$r.InsertCrossReference(1, -1, 1, $true)         # heading, its text, item 1, as a link
$r = $doc.Content; $r.Collapse(0); $r.InsertAfter(' on page '); $r.Collapse(0)
$r.InsertCrossReference(1, 7, 1, $true)          # 7 = page number
```

Content controls and restricting editing (verified):

```powershell
$cc = $doc.ContentControls.Add(1, $range)        # 1 text, 0 rich text, 3 combo box, 4 dropdown, 6 date, 8 check box
$cc.Title = 'Customer name'; $cc.Tag = 'customer'
$dc = $doc.ContentControls.Add(6, $range2); $dc.Title = 'Signed on'; $dc.DateDisplayFormat = 'yyyy-MM-dd'
$dd = $doc.ContentControls.Add(4, $range3); $dd.Title = 'Status'
$null = $dd.DropdownListEntries.Add('Draft'); $null = $dd.DropdownListEntries.Add('Final')
$doc.Protect(2, $false, 'secret')                # 2 forms only, 1 comments only, 0 tracked changes only, 3 read only
$doc.Unprotect('secret')
```

Compare two versions and accept the result (verified, 3 revisions found, 0 after AcceptAll):

```powershell
$a = Invoke-Com $word.Documents 'Open' @($original, $false, $true, $false)   # read-only
$b = Invoke-Com $word.Documents 'Open' @($revised,  $false, $true, $false)
$cmp = Invoke-Com $word 'CompareDocuments' @($a, $b, 2)   # 2 = result in a new document
Invoke-Com $cmp 'SaveAs2' @($compareOut, 16)
# Close $a, $b and $cmp in finally as well
```

Document title property (verified):

```powershell
$p = [System.__ComObject].InvokeMember('Item', [Reflection.BindingFlags]::GetProperty, $null, $doc.BuiltInDocumentProperties, @('Title'))
[void][System.__ComObject].InvokeMember('Value', [Reflection.BindingFlags]::SetProperty, $null, $p, @('Quarterly report'))
```

Export to PDF (verified, the PDF outline listed every numbered heading):

```powershell
# OutputFileName, ExportFormat 17 PDF, OpenAfterExport, OptimizeFor 0 print, Range 0 whole document, From, To,
# Item 0 content (7 = with markup, for a redline PDF, verified), IncludeDocProps, KeepIRM,
# CreateBookmarks 1 from headings, DocStructureTags (tagged PDF for accessibility, default true)
Invoke-Com $doc 'ExportAsFixedFormat' @($pdf, 17, $false, 0, 0, 1, 1, 0, $true, $true, 1)
```

Page count and statistics. $doc.ComputeStatistics(2) gives pages (0 words, 1 lines, 3 characters). Use it to report length honestly.

Mail merge through COM (unverified). MailMerge.OpenDataSource on an Excel or CSV file, then MailMerge.Destination = 0 (new document) and MailMerge.Execute. Opening a CSV can raise a hidden encoding dialog, so prefer a .xlsx source and a time limit.

### Python with pywin32

The object model is the same, without the PowerShell hang. Install with pip install pywin32.

```python
import win32com.client as win32, win32process
word = win32.DispatchEx('Word.Application')        # DispatchEx always starts a new Word
word.Visible = False; word.DisplayAlerts = 0
doc = word.Documents.Add()
_, pid = win32process.GetWindowThreadProcessId(doc.ActiveWindow.Hwnd)
try:
    doc.Range().Text = 'Hello'
    doc.SaveAs2(r'C:\work\out.docx', FileFormat=16)   # verified, 0.4 s
finally:
    doc.Close(0); word.Quit()
    # then check pid with tasklist and taskkill /F /PID only that pid if it is still there
```

Quit may take a few seconds to end the process. Wait before checking.

### Mac with AppleScript (unverified here, no Mac available)

Word for Mac answers osascript. The commands that matter:

```applescript
tell application "Microsoft Word"
    open POSIX file "/Users/me/work/report.docx"
    set r to text object of active document
    update fields in r                                   -- body fields
    update table of contents (table of contents 1 of active document)
    save active document
    save as active document file name "/Users/me/work/report.pdf" file format format PDF
    close active document saving no
end tell
```

macOS asks once for Automation permission (System Settings, Privacy and Security, Automation). In a headless run that prompt cannot be answered, so check for an error and fall back to a library plus LibreOffice. Quit Word at the end only if your script started it.

## Route B, libraries

### python-docx (verified with 1.2.0)

Can do well:

- Headings with real built-in styles. doc.add_heading(text, level) uses "Heading 1" and so on, and doc.add_heading(text, 0) uses Title. Styles are looked up by their English name even when the template came from Korean Word, because the XML stores English built-in names.
- Paragraph styles by name (style='List Bullet', 'List Number', 'Quote', 'Caption'), runs with bold, italic, size, color, fonts.
- Tables with a style (table.style = 'Table Grid'), cell text, merged cells (cell.merge), widths per cell.
- Sections (doc.add_section), orientation, page size, margins, header and footer text, different first page (section.different_first_page_header_footer).
- Pictures (add_picture with width), page breaks, core properties (title, author, subject, keywords).
- Comments since 1.2 (doc.add_comment(runs, text, author, initials), verified). Only comments.xml is written, so no replies and no resolved state.
- Reading every paragraph, its style and runs, and tables, for verification.

Cannot do, and the workaround:

| Gap | Workaround |
| --- | --- |
| Update a TOC or any field, count pages | Insert the field code (helper below) and let Word or LibreOffice update it. Setting w:updateFields in settings makes Word offer to update on open. Tell the user, or update it yourself with Route A or C |
| Repeat header row | Add w:tblHeader to the first row's trPr (below) |
| Restart list numbering | Add a new w:num that points at the same abstract list with a startOverride and give the paragraphs that numId (below) |
| Multilevel heading numbering | Define an abstractNum with levels linked to the heading styles (w:pStyle in each w:lvl), or start from a template that has it |
| Tracked changes | Write w:ins and w:del by hand, or use Word |
| Footnotes, endnotes | No API. Write the footnotes part by hand or use Word or docx npm |
| Content controls, fields like REF and SEQ | Raw XML (w:sdt, w:fldChar) |
| Landscape | Setting orientation does not swap the page size. Swap page_width and page_height yourself |

Helpers that were verified (Word opened the file, updated the TOC and fields, and showed lists restarting at 1):

```python
from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

def add_field(paragraph, code, placeholder=''):
    """A complex field: begin, instruction, separate, cached result, end."""
    def fld(kind):
        e = OxmlElement('w:fldChar'); e.set(qn('w:fldCharType'), kind); return e
    paragraph.add_run()._r.append(fld('begin'))
    t = OxmlElement('w:instrText'); t.set(qn('xml:space'), 'preserve'); t.text = f' {code} '
    paragraph.add_run()._r.append(t)
    paragraph.add_run()._r.append(fld('separate'))
    paragraph.add_run(placeholder)
    paragraph.add_run()._r.append(fld('end'))

doc = Document()
add_field(doc.add_paragraph(), 'TOC \\o "1-3" \\h \\z \\u', 'Update this field to build the table of contents.')
footer = doc.sections[0].footer.paragraphs[0]
footer.add_run('Page '); add_field(footer, 'PAGE', '1'); footer.add_run(' of '); add_field(footer, 'NUMPAGES', '1')
upd = OxmlElement('w:updateFields'); upd.set(qn('w:val'), 'true'); doc.settings.element.append(upd)

def repeat_header(table):
    trPr = table.rows[0]._tr.get_or_add_trPr()
    h = OxmlElement('w:tblHeader'); h.set(qn('w:val'), 'true'); trPr.append(h)

def restart_numbering(doc, paragraphs):
    """Make these List Number paragraphs a new list that starts at 1."""
    numbering = doc.part.numbering_part.element
    num_id = paragraphs[0].style.element.pPr.numPr.numId.val
    abstract_id = numbering.num_having_numId(num_id).abstractNumId.val
    new_num = numbering.add_num(abstract_id)
    new_num.add_lvlOverride(ilvl=0).add_startOverride(1)
    for p in paragraphs:
        numPr = p._p.get_or_add_pPr().get_or_add_numPr()
        numPr.get_or_add_ilvl().val = 0
        numPr.get_or_add_numId().val = new_num.numId
```

Restart the whole list, not only its first item. If only the first paragraph gets the new numId, the second item continues the old list.

When editing a document made in another language version of Word, remember that style ids differ ("Heading1" in English Word, "1" in Korean Word) while style names stay English. Look up styles by name through python-docx, and never write w:pStyle values by hand without reading styles.xml first.

### docx for Node (verified with 9.16.2)

- Builds new files only. It cannot open an existing .docx.
- Headings with HeadingLevel.HEADING_1 map to the Heading1 style. Define paragraphStyles with id 'Heading1', name 'Heading 1' and outlineLevel 0, 1 for full control of font, spacing and keepNext.
- Real lists through numbering.config with `LevelFormat.BULLET` or `LevelFormat.DECIMAL`. Give paragraphs numbering: { reference, level, instance } and a new instance number restarts the count (verified, each instance started at 1).
- new TableOfContents('Contents', { hyperlink: true, headingStyleRange: '1-3' }) writes the TOC field. Version 9.16 also writes the entries without page numbers. features: { updateFields: true } makes Word offer an update on open. Page numbers appear only after Word or LibreOffice updates it.
- Footer page numbers with `PageNumber.CURRENT` and `PageNumber.TOTAL_PAGES` inside a TextRun (verified as PAGE and `NUMPAGES` fields).
- Tables need columnWidths on the table and a width on every cell in DXA, and tableHeader: true on the first row to repeat it. Shading with `ShadingType.CLEAR`.
- Page size in twips (A4 is 11906 by 16838, Letter 12240 by 15840). For landscape give portrait numbers plus orientation `LANDSCAPE`, the library swaps them.
- Footnotes, comments and tracked change runs are supported by the library. They were not part of this verification.
- Never put literal bullet characters or line breaks in text. One Paragraph per paragraph.

## Route C, LibreOffice headless (unverified here, LibreOffice was not installed)

- Convert to PDF: soffice --headless --convert-to pdf --outdir out report.docx. Convert old .doc to .docx with --convert-to docx.
- A plain conversion does not always refresh a TOC. To update indexes and fields, run a small macro or a Python UNO script that loads the document, calls updateAll on the document and update on each index from getDocumentIndexes, then stores it. Read the result back to confirm.
- Use a fresh profile per run (-env:UserInstallation=file:///tmp/lo-profile) so a stuck instance does not block the next one, and always pass a time limit.
- Fonts missing on the machine are substituted, so line breaks and page counts can differ from Word. Install the document's fonts or treat page numbers from LibreOffice as approximate.

## Read the file back

After every build, check the saved file, not your script:

```python
import re, zipfile
z = zipfile.ZipFile('report.docx'); doc = z.read('word/document.xml').decode('utf8')
print('fields', re.findall(r'<w:instrText[^>]*>([^<]*)<', doc))          # TOC, REF, SEQ, PAGE
print('styles', sorted(set(re.findall(r'<w:pStyle w:val="([^"]*)"', doc))))
print('insertions', doc.count('<w:ins '), 'deletions', doc.count('<w:del '), 'comments', doc.count('<w:commentRangeStart'))
print('repeat header rows', doc.count('<w:tblHeader'), 'landscape sections', doc.count('w:orient="landscape"'))
print('numbering part', 'word/numbering.xml' in z.namelist())
```

Headers and footers live in word/header1.xml and word/footer1.xml, so check their fields there. A TOC field with no `PAGEREF` entries inside has not been updated yet.

For a visual check, export a PDF with Word (or LibreOffice) and render pages to PNG (for example with PyMuPDF, page.get_pixmap(dpi=80).save(...)), then look at them. Check the TOC page numbers against the real pages, the header and footer on the first page and on a landscape page, and that no table row or heading is stranded at a page bottom.

## Related

- [structure.md](structure.md) shares styles, numbering, tables and sections. It explains what each recipe here should produce.
- [references.md](references.md) shares the TOC, fields and update fields keywords. It explains field codes and switches used in the recipes.
- [review-and-forms.md](review-and-forms.md) shares track changes, comments, compare, protection and content controls.
- [../slides/automation.md](../slides/automation.md) shares COM, pywin32, LibreOffice and export PDF. PowerPoint has its own traps (single instance, no hidden window).
- [../spreadsheet/automation-windows-com.md](../spreadsheet/automation-windows-com.md) shares COM automation from PowerShell, including quitting safely and releasing objects.
- [../spreadsheet/automation.md](../spreadsheet/automation.md) shares the route choice between the app, LibreOffice and file libraries.
