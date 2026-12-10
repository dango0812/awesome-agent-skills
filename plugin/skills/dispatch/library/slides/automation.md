# Automating PowerPoint from an agent

How an agent builds, edits, renders and exports decks for real, by driving PowerPoint, by writing the file with python-pptx or pptxgenjs, or through LibreOffice, with recipes that were run on a real machine and the traps they hit.

Keywords: powerpoint automation, com, powershell powerpoint, New-Object -ComObject PowerPoint.Application, pywin32, applescript powerpoint, python-pptx, pptxgenjs, libreoffice headless, render slides, export png, export pdf, create video, AddChart2, chart data, read back, text overflow, 파워포인트 자동화, 파워셸, 파이썬 파워포인트, 슬라이드 이미지 내보내기, PDF 변환, 비디오 만들기, 차트 데이터

Verification note. Recipes marked verified were run on Windows 11 with PowerPoint 16 (Microsoft 365, Korean user interface), Windows PowerShell 5.1, Python 3.12 with pywin32 and python-pptx, and pptxgenjs from npm, then the saved deck was read back and rendered. Items marked unverified were not run here.

## The rule that comes first

Never claim a feature the deck does not hold. After saving, reopen the file and list every slide with its layout, title, shapes, charts (with their series values), tables, pictures and notes. Render the slides when PowerPoint or LibreOffice is available, and look at the images. A library cannot tell whether text fits, so without a render say that fit was not checked.

## Choose the route

| Situation | Route | Why |
| --- | --- | --- |
| Windows with PowerPoint installed | Build with a library, then open in PowerPoint through COM to render, measure text and export | The app is the only exact renderer, and builds native charts with their workbook |
| Edits that need the app (charts from data, video, exact fit) | PowerPoint through COM, Python with pywin32 for charts | PowerShell could not drive the chart workbook (see traps) |
| Mac with PowerPoint | AppleScript for open, notes, export | Unverified here |
| No PowerPoint, Node | pptxgenjs for new decks | 16:9 by default, masters with placeholders, native charts, notes, sections |
| No PowerPoint, Python, or an existing deck or template | python-pptx | Opens and edits existing files and templates |
| No PowerPoint, need images or PDF | LibreOffice headless if already installed | Approximate fonts and layout |

## Route A, PowerPoint through COM on Windows

### What differs from Word and Excel

- PowerPoint runs as one instance per user. New-Object -ComObject PowerPoint.Application attaches to a PowerPoint the user already has open, and Quit would then close the user's decks. The verified scripts check for a running `POWERPNT` process first and stop if one exists. If you must work beside the user's session, never call Quit and close only the presentation you opened.
- The application window cannot be hidden (setting Visible to false raises an error). Instead open or create presentations without a window: Presentations.Add(0) and Presentations.Open(path, ReadOnly, Untitled, WithWindow 0). Everything below except charts was verified with no window.
- Call SaveAs and Presentations.Open through InvokeMember, as for Word (the Invoke-Com helper in [../document/automation.md](../document/automation.md)). The verified scripts did, and they never hung.
- Find your process id from Application.HWND (GetWindowThreadProcessId), and after Quit wait for it to exit. In two of the runs it did not exit on its own and was stopped by id. Never stop PowerPoint by name.
- Run each script in its own powershell.exe with a time limit (Start-Job plus Wait-Job -Timeout), and add a watchdog that stops only your process id after a fixed time.

### Safety skeleton (verified)

```powershell
$ErrorActionPreference = 'Stop'
Add-Type @'
using System; using System.Runtime.InteropServices;
public class Pid { [DllImport("user32.dll")] public static extern int GetWindowThreadProcessId(IntPtr h, out int pid); }
'@
function Invoke-Com($obj, [string]$method, [object[]]$params = @()) {
  $params = [object[]]@($params | ForEach-Object { if ($null -ne $_) { $_.PSObject.BaseObject } else { $null } })
  [System.__ComObject].InvokeMember($method, [Reflection.BindingFlags]::InvokeMethod, $null, $obj, $params)
}
if (@(Get-Process POWERPNT -ErrorAction SilentlyContinue).Count) { throw 'PowerPoint is open: not attaching to the user session' }
$app = $null; $pres = $null; $myPid = 0
try {
  $app = New-Object -ComObject PowerPoint.Application
  [void][Pid]::GetWindowThreadProcessId([IntPtr]$app.HWND, [ref]$myPid)
  $pres = $app.Presentations.Add(0)                 # 0 = no window
  # ... build ...
  Invoke-Com $pres 'SaveAs' @('C:\work\deck.pptx', 24)   # 24 = ppSaveAsOpenXMLPresentation
}
finally {
  if ($pres) { try { $pres.Close() } catch {} }
  if ($app) { try { $app.Quit() } catch {} }
  Remove-Variable pres, app -ErrorAction SilentlyContinue
  [GC]::Collect(); [GC]::WaitForPendingFinalizers(); [GC]::Collect()
  for ($i = 0; $i -lt 20 -and $myPid -and (Get-Process -Id $myPid -ErrorAction SilentlyContinue); $i++) { Start-Sleep -Milliseconds 500 }
  if ($myPid -and (Get-Process -Id $myPid -ErrorAction SilentlyContinue)) { Stop-Process -Id $myPid -Force }
}
```

### Build recipes (verified, no window)

```powershell
"size $($pres.PageSetup.SlideWidth) x $($pres.PageSetup.SlideHeight) points"   # 960 x 540 = 16:9
$s1 = $pres.Slides.Add(1, 1)                       # ppLayoutTitle
$s1.Shapes.Placeholders.Item(1).TextFrame.TextRange.Text = 'Q3 sales review'
$s1.Shapes.Placeholders.Item(2).TextFrame.TextRange.Text = 'Regional team, October 2026'
$s2 = $pres.Slides.Add(2, 2)                       # ppLayoutText, title and body
$s2.Shapes.Placeholders.Item(1).TextFrame.TextRange.Text = 'Seoul grew 18 percent and now leads'
$body = $s2.Shapes.Placeholders.Item(2).TextFrame.TextRange
$body.Text = "Seoul up 18 percent`rNew retail partner`rBusan flat"   # `r separates paragraphs
$body.Paragraphs(2).IndentLevel = 2
$s2.NotesPage.Shapes.Placeholders.Item(2).TextFrame.TextRange.Text = 'Open with the Seoul number.'
$s3 = $pres.Slides.Add(3, 11)                      # ppLayoutTitleOnly
$tbl = $s3.Shapes.AddTable(3, 3, 60, 110, 840, 120).Table   # positions in points
$tbl.Cell(1, 1).Shape.TextFrame.TextRange.Text = 'Region'
$tbl.FirstRow = $true
$null = $pres.SectionProperties.AddBeforeSlide(1, 'Opening')
$null = $pres.SectionProperties.AddBeforeSlide(3, 'Data')
foreach ($s in $pres.Slides) { $s.SlideShowTransition.EntryEffect = 1793; $s.SlideShowTransition.Duration = 0.5 }  # fade
$s3.SlideShowTransition.Hidden = -1                # hide a backup slide
```

Slides.Add takes the old ppLayout numbers. To use a template's own layouts, use Slides.AddSlide(index, $pres.SlideMaster.CustomLayouts.Item(n)) (unverified here). $pres.SlideMaster.CustomLayouts lists the layout names (verified: the default deck has the eleven usual layouts).

### Render, measure and export an existing deck (verified)

```powershell
$pres = Invoke-Com $app.Presentations 'Open' @($deck, -1, 0, 0)     # read only, not untitled, no window
$w = 1600; $h = [int](1600 * $pres.PageSetup.SlideHeight / $pres.PageSetup.SlideWidth)
foreach ($s in $pres.Slides) {
  $s.Export(("C:\work\render-{0:d2}.png" -f $s.SlideIndex), 'PNG', $w, $h)
  foreach ($sh in $s.Shapes) { if ($sh.HasTextFrame) {
    $tr = $sh.TextFrame.TextRange
    if ($tr.BoundHeight -gt $sh.Height) { "slide $($s.SlideIndex) $($sh.Name) overflows: text $([int]$tr.BoundHeight) box $([int]$sh.Height) lines $($tr.Lines().Count)" }
  } }
}
Invoke-Com $pres 'SaveAs' @('C:\work\deck.pdf', 32)                 # 32 = ppSaveAsPDF
```

Verified on a python-pptx deck: a title that wrapped to two lines reported text 106 points in a 90 point box, and the render showed it running into the body. The placeholder was set to shrink text on overflow, yet with no window the shrink was not applied, so BoundHeight shows the real overflow. Fix overflow in the build, not by relying on AutoFit.

### Video export (verified)

```powershell
# CreateVideo(FileName, UseTimingsAndNarrations, DefaultSlideDuration, VertResolution, FramesPerSecond, Quality)
Invoke-Com $pres 'CreateVideo' @('C:\work\deck.mp4', 0, 2, 720, 24, 80)
while ($pres.CreateVideoStatus -in 1, 2) { Start-Sleep 1 }   # 1 queued, 2 in progress, 3 done, 4 failed
```

A four slide deck took about 2 seconds at 720p (about 0.5 MB). Do not close the presentation until the status is 3.

### Native charts with data (verified with pywin32)

AddChart2 creates a native chart whose data lives in an embedded workbook opened in a separate Excel process. From PowerShell the chart was created, but the workbook object came back without type information: property reads failed with E_FAIL at first and then with "Unknown name" (DISP_E_UNKNOWNNAME) even through InvokeMember with an en-US culture, and the chart Excel process was left running. Python with pywin32 worked:

```python
import time, win32com.client as win32
app = win32.Dispatch('PowerPoint.Application')       # check first that PowerPoint was not already running
pres = app.Presentations.Add(True)                    # charts were only built with a document window
app.WindowState = 2                                   # minimized
s = pres.Slides.Add(1, 11)
s.Shapes.Placeholders(1).TextFrame.TextRange.Text = 'Seoul passed Busan in Q3'
chart = s.Shapes.AddChart2(-1, 51, 60, 110, 840, 400, True).Chart   # 51 clustered column, 4 line
chart.ChartData.Activate()
wb = None
for _ in range(30):                                   # the workbook opens asynchronously
    try: wb = chart.ChartData.Workbook; break
    except Exception: time.sleep(0.5)
ws = wb.Worksheets(1)
# The default data is A1:D5 (4 categories, 3 series). Write first, clear leftovers after, then point the chart.
ws.Range('A1:C4').Value = (('', 'Seoul', 'Busan'), ('Q1', 120, 130), ('Q2', 135, 128), ('Q3', 160, 127))
ws.Range('D1:D5').ClearContents(); ws.Range('A5:C5').ClearContents()
chart.SetSourceData(f"='{ws.Name}'!$A$1:$C$4")
wb.Close()
chart.HasTitle = False                                # or set the title text; the default is localized ("차트 제목")
```

Traps found:

- Clearing the default block before writing left both series empty (their formula lost its ranges). Write over it first.
- ws.ListObjects(1).Resize failed. SetSourceData was enough.
- Read back gave series Seoul [120, 135, 160] and Busan [130, 128, 127] with categories Q1 to Q3, and the render matched.
- After the run, check for Excel processes that started after your script and stop only those. Quit did not end PowerPoint within 3 seconds under pywin32 here, so wait, then stop your own process id.
- If PowerPoint charts from code are not needed, a library chart (python-pptx or pptxgenjs) is simpler: it embeds the workbook too, and PowerPoint opens it as a native chart.

### Mac with AppleScript (unverified here, no Mac available)

```applescript
tell application "Microsoft PowerPoint"
    open POSIX file "/Users/me/work/deck.pptx"
    set n to count of slides of active presentation
    tell slide 1 of active presentation
        set content of text range of text frame of shape 2 of notes page to "What the speaker says."
    end tell
    save active presentation in "/Users/me/work/deck.pdf" as save as PDF
    close active presentation saving no
end tell
```

macOS asks once for Automation permission, which a headless run cannot answer. Check for an error and fall back to a library.

## Route B, libraries

### python-pptx (verified)

- A new Presentation() is 4:3, 10 by 7.5 inches. Setting slide_width and slide_height to 16:9 (12192000 by 6858000 EMU) does not move the layout placeholders. In the render the title stayed in the left 10 inches and wrapped. Start from a 16:9 template instead (save a blank widescreen deck from PowerPoint, or one the user gives) with Presentation('template.pptx').
- The default template's layouts by index. 0 Title Slide, 1 Title and Content, 2 Section Header, 3 Two Content, 4 Comparison, 5 Title Only, 6 Blank, 7 Content with Caption, 8 Picture with Caption. In a user template, find layouts by name, not index.
- Fill placeholders (slide.shapes.title, slide.placeholders[idx]) rather than adding text boxes. Bullet levels with paragraph.level.
- Native charts with CategoryChartData and add_chart (the workbook is embedded and PowerPoint edits it). Data labels, legend position, gridlines are settable.
- Tables with add_table, speaker notes with slide.notes_slide.notes_text_frame.text, pictures with add_picture.
- Alt text has no API. Set it on the shape's XML: shape._element.nvGraphicFramePr.cNvPr.set('descr', text) for a chart or table, shape._element.nvPicPr.cNvPr for a picture (verified for a chart).
- Cannot render, measure text, duplicate slides, add sections, transitions or animations. Sections and transitions need XML or PowerPoint.

### pptxgenjs (verified)

- pres.layout = `'LAYOUT_WIDE'` gives 13.33 by 7.5 inches. The default `LAYOUT_16x9` is 10 by 5.625 inches, also 16:9 but with smaller numbers for every position.
- defineSlideMaster with placeholder objects creates a real layout (read back as a layout named `CONTENT` with title and body placeholders). Fill them with slide.addText(text, { placeholder: 'title' }).
- A title placeholder defined without align rendered centered. Set align: 'left' when the design wants left aligned titles.
- addSection plus sectionTitle on addSlide creates sections. addNotes writes speaker notes. addChart writes a native chart with an embedded workbook and accepts altText. addTable with colW widths. slideNumber on the master adds numbers.
- Builds new decks only. It cannot open an existing file.
- Render check in PowerPoint showed the chart, labels, colors and slide number as specified.

## Route C, LibreOffice headless (unverified here, LibreOffice was not installed)

- soffice --headless --convert-to pdf --outdir out deck.pptx, then render pages with pdftoppm or PyMuPDF.
- Use a fresh profile per run (-env:UserInstallation=file:///tmp/lo-profile) and a time limit.
- Fonts it lacks are replaced, so line breaks and overflow differ from PowerPoint. Treat its render as approximate, and say so.

## Read the deck back

```python
from pptx import Presentation
p = Presentation('deck.pptx')
print('size in', p.slide_width / 914400, 'x', p.slide_height / 914400)
for n, s in enumerate(p.slides, 1):
    kinds = []
    for sh in s.shapes:
        if sh.has_chart:
            c = sh.chart
            kinds.append(f'chart {c.chart_type} ' + str([(x.name, list(x.values)) for x in c.plots[0].series]))
        elif sh.has_table: kinds.append('table')
        else: kinds.append(str(sh.shape_type))
    notes = s.notes_slide.notes_text_frame.text if s.has_notes_slide else ''
    print(n, s.slide_layout.name, s.shapes.title.text if s.shapes.title else '(no title)', kinds, 'notes:', notes[:40])
```

Then render with Route A or C and look at every image: overflow, overlap, contrast, titles that jump between slides, leftover placeholder text, and charts whose numbers match the source.

## Related

- [design.md](design.md) shares slide size, masters, layouts and placeholders that the code fills.
- [content.md](content.md) shares charts, tables, notes and alt text. It says what each should hold.
- [delivery.md](delivery.md) shares export pdf, create video and sections.
- [../document/automation.md](../document/automation.md) shares COM, the Invoke-Com helper, pywin32 and LibreOffice for Word.
- [../spreadsheet/automation-windows-com.md](../spreadsheet/automation-windows-com.md) shares COM automation of Excel, which also runs the chart workbook here.
