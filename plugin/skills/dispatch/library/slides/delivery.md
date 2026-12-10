# Presenting and exporting a PowerPoint deck

How a deck is organized for the talk, animated, rehearsed, presented and turned into the files people ask for, PDF, handouts, images, video and shows, with the settings that keep it small and portable.

Keywords: sections, transitions, morph, animation, animation pane, presenter view, rehearse timings, record slide show, kiosk mode, export pdf, handouts, notes pages, export video, embed fonts, compress pictures, ppsx, 구역, 화면 전환, 모핑, 애니메이션, 발표자 보기, 예행 연습, 슬라이드 쇼 녹화, PDF 내보내기, 유인물, 비디오 만들기, 글꼴 포함, 그림 압축

## Sections

- Right click between thumbnails, Add Section, and name it. Sections group slides for editing (collapse, move or delete a whole section) and show up in Slide Sorter view.
- Use sections that match the storyline (Opening, Findings, Recommendation, Appendix). Section Zoom slides can link to them.
- Sections are a file structure, not a visible divider. Add a Section Header slide where the audience needs a pause.

## Transitions

- Transitions tab. Use one subtle transition for the whole deck (Fade or none) and Apply To All. Avoid mixed and flashy transitions in business decks.
- Duration 0.3 to 0.7 seconds. "After" timings advance automatically, used for kiosks and videos.
- Morph animates objects that appear on both slides. It matches objects with the same name, so rename shapes in the Selection Pane, and starting the name with two exclamation marks forces a match. Duplicate the slide, change positions, sizes or text, then apply Morph to the second slide.

## Animation

- Animations tab, with the Animation Pane open. Entrance, Emphasis, Exit and Motion Paths. Start On Click, With Previous or After Previous.
- Animate to reveal in the order you speak: bullets By Paragraph, charts By Series or By Category, a diagram step by step. Keep effects simple (Appear, Fade, Wipe).
- Every slide must still read as a still frame, because PDF, print and thumbnails show the final state.
- Triggers start an animation when a shape is clicked. Use sparingly.
- Animation Painter copies an animation to other objects.
- Deleting an animated object with code can leave timing entries behind, which makes PowerPoint repair the file. Remove the animation first.

## Presenting

- Slide Show, From Beginning (F5) or From Current Slide (Shift+F5). Presenter View shows the current slide, the next slide, notes and a timer on the presenter's screen while the audience sees the slide.
- During the show. B blacks the screen, W whites it, a number then Enter jumps to that slide, Ctrl+P a pen, Ctrl+L a laser pointer, G a grid of slides, Esc ends.
- Rehearse with Timings (Slide Show, Rehearse with Timings) records time per slide. Rehearse with Coach (Microsoft 365) gives feedback on pace and filler words.
- Set Up Slide Show. Presented by a speaker, browsed by an individual, or browsed at a kiosk (loops until Esc). Show a range of slides or a custom show. Use timings or advance manually.
- Custom Shows (Slide Show, Custom Slide Show) save a subset in an order, for a short version of the same deck.
- Live captions and subtitles (Slide Show, Subtitle Settings) display speech as text, including translation.
- Check on the real room setup. Projector resolution and aspect ratio, contrast in a bright room, fonts present on the presenting machine, videos playing, links reachable offline.

## Export formats

| Need | How | Notes |
| --- | --- | --- |
| PDF for reading | File, Export, Create PDF/XPS, Options | Choose Slides, Handouts (several per page) or Notes pages. Include hidden slides or not. Keep "Document structure tags" on. Animations are flattened |
| Handouts in Word | File, Export, Create Handouts | Notes next to slides, or blank lines. Pasted or linked slides |
| Images of every slide | File, Save As, PNG or JPEG, All Slides | Each slide becomes a file in a folder. Width follows the slide size. Code can export at any resolution |
| Video | File, Export, Create a Video | 4K, 1080p, 720p or 480p. Uses recorded timings and narration, or a set number of seconds per slide (default 5). Plays transitions, animations and media |
| A show that opens in slide show | Save As PowerPoint Show (.ppsx) | Opens straight into the show. Same content as pptx |
| Animated GIF | File, Export, Create an Animated GIF | Short loops for chat or web |
| Template | Save As PowerPoint Template (.potx) | See design.md |
| Package for another machine | File, Export, Package Presentation for CD, Copy to Folder | Copies linked files and media with the deck |

## Fonts and portability

- File, Options, Save, "Embed fonts in the file" with "Embed only the characters used" keeps the look on machines without the font, for TrueType fonts whose license allows it. Some fonts cannot be embedded, and older Mac versions ignore embedded fonts.
- Fonts that are not embedded and not installed are replaced, which changes line breaks and can make text overflow. Stick to common fonts when you cannot embed.
- Home, Replace, Replace Fonts swaps one font for another across the deck.

## File size

- Pictures are the usual cause. Picture Format, Compress Pictures for all pictures, delete cropped areas, choose 150 ppi for screen and email, 220 for print.
- File, Options, Advanced, Image Size and Quality. "Discard editing data" and a default resolution apply to the whole deck.
- Video and audio. File, Info, Compress Media.
- Many masters and unused layouts add size. Delete them.
- Embedded workbooks behind charts are small. Embedded Excel worksheet objects can be large.

## Final checks before sending or presenting

- Spelling checked, comments deleted, hidden slides intended, notes as intended for a deck that goes out.
- File, Info, Check for Issues, Inspect Presentation for hidden data, then Check Accessibility.
- Exported PDF opened and paged through. Video played to the end.
- File size reasonable for email (often under 10 to 20 MB). Use a share link for larger files.

## Related

- [design.md](design.md) shares templates, themes and fonts that decide how the deck looks on another machine.
- [content.md](content.md) shares speaker notes, video and accessibility.
- [automation.md](automation.md) shares export pdf, export video and render. It has the verified code for each.
- [../document/references.md](../document/references.md) shares PDF bookmarks and links in exported documents.
- [../pdf.md](../pdf.md) shares PDF output and checks on the exported file.
