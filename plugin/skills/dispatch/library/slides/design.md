# PowerPoint design structure

How a deck is built underneath, slide size, masters, layouts, placeholders, themes, fonts, colors, grids and templates, so every slide looks consistent and stays easy to edit.

Keywords: slide size, widescreen, 16:9, 4:3, slide master, slide layout, placeholder, theme, theme colors, theme fonts, template, potx, guides, align, selection pane, autofit, reset slide, footer, slide number, 슬라이드 크기, 슬라이드 마스터, 레이아웃, 개체 틀, 테마, 테마 색, 테마 글꼴, 서식 파일, 안내선, 맞춤, 선택 창

## Why structure comes first

A deck made of loose text boxes on blank slides looks fine once and then breaks. Outline view shows nothing, the accessibility checker reports slides without titles, a font change has to be made on every slide, and a new template cannot be applied. Build on the slide master, layouts and placeholders, the same way a Word document is built on styles.

Defaults when nobody says otherwise:

- Widescreen 16:9. In current PowerPoint a new deck is 13.333 by 7.5 inches (33.867 by 19.05 cm), which is 960 by 540 points (verified, Microsoft 365). Standard 4:3 is 10 by 7.5 inches. Use 4:3 only for an old projector or a template that demands it.
- A white or very light background for decks that will be printed or read alone. A dark background only for live talks in dark rooms, and then check contrast on the projector.
- Fonts already on every viewer's machine. Calibri, Arial, Segoe UI, Cambria for Latin text. Malgun Gothic (맑은 고딕) for Korean on Windows, Apple SD Gothic Neo on Mac. Set the Korean font in the theme as the East Asian font, not by hand on each run.

## Slide size

- Design, Slide Size. Standard (4:3), Widescreen (16:9), or Custom (A4 paper, banner, 9:16 portrait for phones).
- Changing size on an existing deck asks Maximize (content keeps its size and may fall off the slide) or Ensure Fit (content scales down). Both need a slide by slide check afterwards. Decide the size before building.
- A 16:9 slide pasted into a 4:3 deck takes the 4:3 layouts, and the content no longer fits. Reuse Slides (Home, New Slide, Reuse Slides) with "Keep source formatting" off adopts the target design properly.

## Slide master, layouts and placeholders

View, Slide Master. The top thumbnail is the master. The ones under it are its layouts.

| Level | Holds | Edit it for |
| --- | --- | --- |
| Master | Theme, background, title and body text styles for five levels, footer, date and slide number positions, logo | Anything that should change on every slide |
| Layout | Which placeholders a slide type has and where (Title Slide, Title and Content, Section Header, Two Content, Comparison, Title Only, Blank, Content with Caption, Picture with Caption) | A slide type, like a two column layout with a picture on the right |
| Slide | The content in the placeholders, plus any extra shapes | Content only |

Rules that save rework:

- Every slide uses a layout with a title placeholder, and the title goes in it. Outline view (View, Outline) then lists every title, which is the fastest check that the story reads, and screen readers announce the titles.
- Put content in placeholders. A content placeholder takes text, a table, a chart, SmartArt, a picture or a video, and it inherits position and formatting from the layout.
- Add custom layouts for repeated slide types (Insert Layout in the Slide Master view, then Insert Placeholder). Name each layout plainly ("Chart with takeaway"). Rename and delete unused layouts so users pick the right one.
- Logos, footers and fixed decoration go on the master or layout, never copied onto each slide.
- Home, Reset puts moved or restyled placeholders back to the layout. Use it before blaming the template.
- Home, Layout changes a slide's layout. Content moves to the matching placeholders of the new layout. Content without a match is kept but may overlap.
- Insert, Header and Footer turns on the date, slide number and footer placeholders. "Don't show on title slide" hides them on the Title Slide layout. If they do not appear, the layout has no such placeholder, so add it in the master view.
- Several masters in one deck usually mean slides were pasted from other decks. Check View, Slide Master, and consolidate before delivery.

## Themes

Design tab. A theme bundles colors, fonts, effects and background styles. Variants offer alternate color sets.

Theme colors have twelve slots. Text and background Dark 1, Light 1, Dark 2, Light 2, then Accent 1 to Accent 6, Hyperlink and Followed Hyperlink. Charts, SmartArt, tables and shapes take their colors from the accents in order, so set the accents to the brand palette and the whole deck follows.

- Design, Variants, Colors, Customize Colors creates a named color set. Pick colors from the theme columns in every color menu, not from "More colors", so a theme change updates them.
- Accent 1 is the first chart series. Put the color that should dominate there.
- Hyperlink color must keep enough contrast with the background.

Theme fonts have a heading font and a body font, each with a Latin and an East Asian version. Design, Variants, Fonts, Customize Fonts sets them. The headings field drives the title placeholders, the body field drives everything else.

- In the file they appear as +mj-lt and +mn-lt (major and minor, Latin) and +mj-ea and +mn-ea (East Asian). A text run that uses these follows the theme. A run with a named font does not.
- For Korean decks set the East Asian heading and body fonts (for example Malgun Gothic). Otherwise Korean text falls back to a default and may render differently on the viewer's machine.
- Two fonts at most, or one family with two weights.

Save the theme (Design, Themes, Save Current Theme) as a .thmx to reuse colors and fonts in Word and Excel, which read the same theme files.

## Templates

- A template (.potx) holds masters, layouts, theme, sample slides and guides. File, New from it creates a new deck and leaves the template untouched.
- When the user gives a brand template or an earlier deck "to follow", build on it. Use its layouts. Do not rebuild its look with loose shapes on blank slides.
- Delete leftover sample slides, unused layouts and lorem text before delivery.
- Save As PowerPoint Template (.potx). Personal templates show under File, New, Personal when stored in the default personal templates location (File, Options, Save).

## Grid, guides and alignment

- View, Guides shows draggable guides. Set them in the master view so they appear on every slide and cannot be moved by accident there. Mark the margin and the column lines of the grid.
- View, Gridlines and Grid Settings set a snap grid. Smart guides show alignment with other shapes while dragging.
- Shape Format, Align: Align Left, Center, Top, and Distribute Horizontally or Vertically for equal gaps. Align to selected objects or to the slide.
- Selection Pane (Home, Arrange, Selection Pane, or Alt+F10) lists every shape on the slide. Rename shapes there (Title, KPI value, Chart Seoul) so automation and Morph can find them, hide shapes while editing, and change stacking order.
- Group shapes that move together. Lock position on decoration (right click, Lock) in current versions.
- A common grid for 13.333 by 7.5 inch slides. Margins 0.5 inch, twelve columns, gutter 0.25 inch. Titles at the same top and left on every content slide.

## Text boxes and AutoFit

- Placeholders shrink text on overflow by default (Format Shape, Text Options, Text Box, "Shrink text on overflow"). The result looks fitted but at smaller sizes than the design. Prefer "Do not Autofit" in the template and fix overflow by cutting words or splitting the slide.
- "Resize shape to fit text" grows the box instead, which can push into other content.
- Text box internal margins default to 0.1 inch left and right and 0.05 inch top and bottom. Set them to 0 when text must line up with a shape edge.
- Line spacing 0.9 to 1.0 for titles, 1.0 to 1.2 for body. Space before paragraphs for separation, not blank lines.
- Bullets come from the body placeholder levels. Use Increase List Level, never typed bullet characters or dashes.

## Backgrounds and pictures as design

- Design, Format Background sets a solid, gradient, picture or pattern fill. "Hide background graphics" removes the master's decoration on one slide.
- A full bleed photo needs a text area with a solid or semi transparent overlay so text keeps contrast. Never put body text straight on a busy photo.
- Crop pictures (Picture Format, Crop, Fill or Fit, Crop to Shape, Aspect Ratio 16:9) rather than stretch them. Hold Shift while resizing to keep the ratio.
- Picture placeholders on a layout crop the inserted picture to the placeholder shape, which keeps a grid of photos even.

## A checklist before you call the design done

- Every slide is on a layout with a filled title placeholder, and Outline view reads as the story.
- One master (or one per deliberate design), no unused layouts, no leftover sample slides.
- Theme colors and fonts set, including the East Asian font for Korean text. No hard coded colors outside the theme palette, except a deliberate highlight.
- Titles at the same position and size on every slide of a kind. Content inside the margins.
- No text box shrunk by AutoFit below the design size.
- Footer, date and slide number on or off as intended, not on the title slide.

## Related

- [content.md](content.md) shares placeholders, charts, tables and pictures. It covers what goes on each slide and how to keep it accessible.
- [delivery.md](delivery.md) shares sections, transitions and export. It covers presenting and the files a deck is turned into.
- [automation.md](automation.md) shares slide size, layouts and placeholders. It shows how code picks layouts and sets the size, and where libraries differ.
- [../document/structure.md](../document/structure.md) shares styles, themes, templates and fonts. Styles in Word play the role of masters and layouts here.
- [../spreadsheet/charts.md](../spreadsheet/charts.md) shares theme colors and chart formatting.
