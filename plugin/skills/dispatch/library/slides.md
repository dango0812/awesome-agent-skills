# slides

Decks with one message per slide that look designed, open cleanly and survive a read back.

## Core

- Settle what the deck is for and how it will be used first. A decision, an update or a pitch, presented live or read alone.
- Write every title as the slide's message in a full sentence, and check that the titles alone tell the story.
- Every slide carries one visual that informs. Text stays text, charts stay native charts, the script goes in speaker notes.
- Nothing overflows, overlaps or drops below 14 point body text. Cut words, grow the box or split the slide instead.
- Read the saved deck back and list what it holds. Render it only when a renderer is already installed.

## Topics

The full PowerPoint reference is in the folder, verified on PowerPoint 365 where marked. The list with keywords is in [slides/index.md](slides/index.md).

- [design.md](slides/design.md). Slide size, masters, layouts, placeholders, themes, fonts, colors, grids and templates.
- [content.md](slides/content.md). Story and titles, text, native charts, tables, pictures, icons, SmartArt, video, speaker notes, links and accessibility.
- [delivery.md](slides/delivery.md). Sections, transitions, animation, rehearsal, presenting, and exports to PDF, handouts, images and video.
- [automation.md](slides/automation.md). Driving PowerPoint on Windows, python-pptx, pptxgenjs and LibreOffice, with the recipes that ran and the traps they hit.

## When to use

- A new deck, pitch, training or review deck, or a pptx or potx file as input or output.
- Editing, restyling, merging or splitting slides, or filling a template.
- Pulling the text, notes or chart data out of a deck for another use.
- Not for a deck that must live in Google Slides or a slides tool the session offers instead of a file. Not for a one page handout, which is a `document` or a `pdf`.

## Procedure

1. Frame the job. Write down the purpose, the audience, the setting (live, read alone, or both), the time slot, the brand or template, and the done criteria. In an interactive session, ask only when a wrong guess would be costly. In a one shot or scripted run, infer all of it from the request and the files, write the guesses down, and report them at the end.
2. Take stock of the inputs. For an existing deck or template, list every slide with its title, body text, notes, layout name and charts before you change anything. List the layouts the template offers.
3. Size the deck. For a live talk, plan about 1.5 to 2 minutes a slide and keep a few minutes for questions. A 20 minute slot is about 10 content slides. A deck read alone can be denser but still one idea a slide.
4. Write the title list before building anything. Pick one title grammar (full sentence statements) and hold it. Read the list top to bottom. If someone who sees only the titles cannot follow the argument, fix the list now.
5. Pick the visual and layout pattern for each slide (see Layout). Never put the same pattern on two slides in a row.
6. Fix the design once. Palette, two fonts, type sizes, grid, margins, gap size and one repeated motif. A template or brand file overrides all of it.
7. Plan the tests before the build. Write the expected slide count, the title list, the numbers that must match the source, and which slides need notes. These become the Check.
8. Pick the route by what is installed (see Pick the tool). Build with a file library, and use PowerPoint, if present, to render and measure. Write the build as a script file so it can be rerun after a fix.
9. Build in display order. Theme and layouts first, then each slide from background to title to content, then its notes. Name shapes as you add them.
10. Save, then run the Check. Fix in the build script and rebuild, never by hand in the output. Stop after three fix rounds that keep finding new issues and report what is left and its likely cause.
11. Report the file path, slide count, the route you used, the assumptions you made, and anything you could not verify, such as no render.

## Pick the tool

What each route can really do.

- pptxgenjs (node) creates new decks with layouts, placeholders, text, shapes, images, tables, native charts with their data, sections and speaker notes. It cannot open an existing deck.
- python-pptx opens and edits existing decks and templates, and creates new ones with the same parts, including native charts and notes. It cannot duplicate a slide, read SVG or EMF art, render a slide, or tell you whether text fits its box.
- Neither can render, play animation or measure text, so a visual check needs something else.
- The real PowerPoint app does everything a person can. It renders each slide to an image, measures text as laid out, builds native charts backed by an embedded workbook, applies themes and layouts exactly, and exports to PDF.

The routes from strongest to weakest. Check what is there first, and never install a desktop app. Try `require('pptxgenjs')` in node and `import pptx` in python, and install one (npm or pip, project or user scope) only when neither is there.

1. PowerPoint driven by automation, for checking and finishing. On Windows, check `[type]::GetTypeFromProgID("PowerPoint.Application")` in PowerShell, then use `New-Object -ComObject PowerPoint.Application` or Python with pywin32. On a Mac with PowerPoint, AppleScript. Open a copy without a window with `Presentations.Open(path, $true, $false, $false)` (read only, not untitled, no window). Render with `Slides.Item(i).Export(file, "PNG", 1600, 900)`, export PDF with `SaveAs(path, 32)`, and find overflow by comparing each shape's `TextFrame.TextRange.BoundHeight` with its height.
2. LibreOffice headless, when it is already installed. Converts the deck to PDF so pdftoppm can render pages. Fonts it lacks are swapped, so fit is approximate.
3. File libraries only. Build everything, read the file back, and run the text fit estimate in Build notes. Say in the report that no slide was rendered.

Rules for the app route.

- Work on a copy and never touch a deck the user has open. PowerPoint cannot be fully hidden, so open the file without a window, and always close the presentation and quit in a `finally` block so no process is left behind.
- Do not claim a visual check you did not do. A render from the app or LibreOffice is the only proof that text fits. After saving, read the file back and confirm the charts, notes and pictures are really there (see Check).

## Story and copy

- Open with the answer or the ask. Then a short summary of the sections, then the sections, then the decision or next steps with an owner and a date. No thank you slide as the ending.
- A short deck may skip the agenda and the summary. A deck over about 12 slides gets section dividers, each placed before its section.
- A live deck has few words and big visuals, and the detail moves into notes. A deck read alone needs full sentences on the slide.
- A title states the point. Sales grew 18 percent in Q3, not Q3 sales. No period at the end. Keep it to about 12 words.
- Body at most three to five lines, about 50 words. Cut any word the speaker will say anyway.
- Use the same name for the same thing on every slide. Every number carries its unit.
- Cut hype words and fake drama. Let the number carry the point. Follow `plain-writing` for the sentences.
- Speaker notes on every content slide, written as what the speaker says, not a copy of the slide.

## Layout and type

- Widescreen 16:9 unless told otherwise. In pptxgenjs the default 16:9 canvas is 10 by 5.625 inches and `LAYOUT_WIDE` is 13.33 by 7.5. In python-pptx a new `Presentation()` is 4:3, so set `slide_width` to 12192000 and `slide_height` to 6858000 EMU first.
- Sizes. Title 36 to 44 point bold, at least about twice the body. Section header 20 to 24. Body 18 to 22 for a live deck, never below 14. Captions, sources and axis labels 10 to 12, muted. One big number at 60 to 72 point with a label of five words or fewer.
- Margins at least 0.5 inch on every side. Pick one gap between blocks, 0.3 or 0.5 inch, and use it everywhere. Leave about a fifth of each slide empty.
- For a row of N cards, compute the width as (slide width minus both margins minus the gaps) divided by N. Do not guess x positions.
- Palette. One dominant color for about 60 to 70 percent of the weight, one supporting tone, one sharp accent, plus neutrals. Choose it from the topic, not a default blue. White background when nothing is given, not cream or beige.
- Fonts. One heading font and one body font. Arial, Calibri, Cambria, Times New Roman and similar Office fonts render at the right width everywhere. Avoid Aptos and unusual fonts unless the user asks, and leave about 10 percent slack in any box that uses them.
- Korean, Japanese or Chinese text needs a font that has those glyphs, such as Malgun Gothic, Noto Sans CJK or Yu Gothic. Set it on those runs.
- Left align body text. Center only titles and hero numbers. Keep titles at the same position and size on every slide of the same kind.
- Patterns to vary between. Two columns (text and visual), icon rows, a 2 by 2 grid, a half bleed image, a big number row, a comparison, a timeline or flow with numbered steps and arrowheads.
- Contrast. On a dark fill, text and icons must be white or very light. Mid gray text vanishes on a projector.
- Images keep their aspect ratio. A photo fills its area and is cropped. A screenshot or logo fits whole. Text never sits raw on a busy photo. Every picture has alt text.
- Skip the classic generated look. No thin accent line under titles, no colored stripe down one edge of a card, no emoji as icons, no decoration that carries no meaning.
- Animation only to reveal or build, and every slide must still read as a still frame.

## Charts and numbers

- One chart, one point, and the title says the point.
- Columns or bars to compare categories (horizontal bars past about six categories), a line for change over time, a pie only for two to five parts of a whole, a scatter for a relation, a table when exact values matter, a big number shape for a single KPI.
- More than three series and more than eight categories means split the chart or use a table.
- Bar and column value axes start at zero. A growth line that starts near its lowest value misleads, so set the minimum to zero.
- Label the data directly and drop the legend for a single series. Highlight the one series that matters and gray the rest. Keep axis and label styling the same across all charts.
- Use native charts so the numbers stay editable. A picture of a chart is only for a type PowerPoint cannot draw, such as a Sankey.
- Every number traces to a source cell or document. Put the source in a small line on the slide when the audience may doubt it.
- For a pitch deck, follow the usual order (problem, solution, market, product, model, traction, team, financials, ask). Give market size one stated method, top down or bottom up. ARR is recurring contracts times twelve, not revenue. State CAC, LTV and payback for later rounds. The ask slide names the amount, the use of funds in a few buckets, and the milestone the runway reaches. The team slide names prior roles.

## Build notes

pptxgenjs, the usual footguns:

- Set `pres.layout` before adding slides. Positions past the edge are written, not clamped.
- Colors are six hex digits with no `#`. A `#` or an eight digit color corrupts the file. Use `transparency` for see through fills.
- Options objects are changed in place. Build a fresh object for every `add*` call, never share one shadow object.
- Lists use `bullet: true` on each item and `breakLine: true` on all but the last. Never type a bullet character.
- `addText` without a placeholder needs `isTextBox: true`. Set `margin: 0` when text must line up with a shape edge.
- Notes go in `slide.addNotes("...")`.
- Charts render bare by default. Set the title, data labels, `chartColors` and quiet gridlines. On stacked bars, a data label position of `outEnd` corrupts the file. A combo chart on a secondary axis needs two entries in both `valAxes` and `catAxes`.
- Write `&amp;` for an ampersand in `pres.company` or a layout title. Those two are not escaped for you.
- One `new pptxgen()` per output file.

python-pptx, the usual footguns:

- Setting `text_frame.text` wipes the run formatting. Change `run.text` to keep the style.
- It cannot duplicate a slide or read SVG and EMF art from templates.
- It has no layout engine, so it cannot tell you if text fits. Estimate. A line holds about frame width divided by (0.55 times the font size) characters, plus 12 percent safety, and a line is about 1.35 times the font size tall, plus about 18 percent. Sum all runs of a paragraph, not each run alone.
- Native chart, kept editable:

```python
from pptx.chart.data import CategoryChartData
from pptx.enum.chart import XL_CHART_TYPE
data = CategoryChartData()
data.categories = ["Q1", "Q2", "Q3", "Q4"]
data.add_series("Revenue", (42, 45, 48, 55))
chart = slide.shapes.add_chart(XL_CHART_TYPE.COLUMN_CLUSTERED, x, y, cx, cy, data).chart
chart.value_axis.minimum_scale = 0
slide.notes_slide.notes_text_frame.text = "What the speaker says here."
```

## Editing an existing deck or template

- Work on a copy. Keep its masters, layouts, theme, fonts and sizes. The template's conventions beat this card.
- Do structural work first (add, delete, reorder slides), then edit content. A duplicated slide still points at the original's chart parts, so editing one chart can change both.
- When the template has more slots than items (four team cards, three people), delete the whole extra group, picture and text together, not only its text.
- One paragraph per list item. Let bullets come from the layout.
- When you delete an animated shape, delete the slide's timing data too, or PowerPoint asks to repair the file.
- Convert a legacy ppt to pptx first, with LibreOffice only if it is already installed. A potx keeps its extension.
- If you edit the XML directly, parse it with a namespace safe parser and zip from inside the unpacked folder.

## Cases to cover

- A title that wraps to two lines and pushes into the body, or a decoration sized for one line.
- Body text that overflows its placeholder or box, or a narrow box that wraps to one or two words a line.
- A KPI value too wide for its card, such as $84.2M at 60 point. Split the unit into the label.
- A word or a number broken across lines, a figure separated from its unit.
- A deck that runs over time. Count slides against the slot and cut or move detail to an appendix.
- Fewer or more items than template slots, and leftover sample text such as lorem, xxxx, click to add, or a placeholder token.
- Empty placeholders that show prompt text in edit view.
- A font the viewer does not have, Korean text in a Latin only font, a dollar sign or ampersand eaten by the shell or the XML.
- Low contrast text or icons on dark fills, a chart series color that disappears on the background.
- A pie with too many slices, a bar axis that does not start at zero, chart labels styled differently from chart to chart.
- Stretched or cropped logos, pictures without alt text.
- A source citation or footer colliding with content above it.
- A 4:3 deck made by accident, or a 16:9 deck pasted into a 4:3 template.
- Hidden slides, comments, and notes in an existing deck that must survive the edit.
- A deck that will be printed or exported to PDF, where animation and builds disappear.

## Red flags

- I will make it a title and bullets. Pick a visual and a layout pattern for the slide instead.
- I will shrink the font so it fits. Cut words, grow the box or split the slide. The size floor holds.
- I will paste the chart as an image. Build a native chart from the data.
- The title is Overview or Results. Rewrite it as the sentence the slide proves.
- I will add a few stats so the slide does not look empty. Fix it with layout and space, never invented content.
- It looked right in the code. Read the file back and look at the render, with fresh eyes or a separate reviewer.
- I need to ask which template to use, and nobody is there to answer. Infer from the files, state the guess, go on.
- I will install LibreOffice to check it. Do not. Use the read back, and say the render was skipped.
- I will fix this one shape by hand in the output. Fix the build script and rebuild, or the next run brings the bug back.

## Check

1. Reopen the saved file with python-pptx (or the library at hand) and print, for every slide, its number, title, word count, number of charts, pictures and tables, and whether it has notes.

```python
from pptx import Presentation
p = Presentation("deck.pptx")
W, H = p.slide_width, p.slide_height
for i, s in enumerate(p.slides, 1):
    title = s.shapes.title.text if s.shapes.title else "(no title placeholder)"
    words = sum(len(sh.text_frame.text.split()) for sh in s.shapes if sh.has_text_frame)
    off = [sh.name for sh in s.shapes if sh.left is not None and (sh.left < 0 or sh.top < 0 or sh.left + sh.width > W or sh.top + sh.height > H)]
    notes = s.has_notes_slide and s.notes_slide.notes_text_frame.text.strip() != ""
    print(i, title, words, "notes" if notes else "NO NOTES", off)
```

2. Compare against the plan. Slide count, title order, notes on every content slide, nothing off the slide.
3. Search all text and notes for leftovers such as lorem, ipsum, xxxx, TODO, click to add, an unreplaced token in braces, or an empty chart title.
4. Check every font size you set against the floor, every picture for alt text, and every chart's series values against the source by a second method, such as recomputing the totals from the raw data.
5. Render when you can. With PowerPoint present, export each slide to PNG through automation and list every shape whose text is taller than its box. Otherwise, if LibreOffice and pdftoppm are already installed, convert to PDF and render each page at about 100 to 150 dpi. Look at every image. Look first for text overflow, then overlaps, tight margins, uneven gaps, low contrast, titles that jump between slides, and leftover placeholders. Compare slides with each other, not only each with itself. A font the renderer lacks can show false overflow, so trust the slack you left.
6. After a fix, rebuild and rerun the whole Check, since one fix often causes another.
7. Report what passed, what you could not check (no render, fonts substituted, animation untested), and the assumptions you made. Hand off to `verify-work` for the final evidence.
