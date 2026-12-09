# Visual companion

How to decide, question by question, whether the person would understand something better by seeing it, how to offer a browser view at the right moment, and how to run the loop of showing screens and reading their reactions.

Keywords: visual companion, mockup, wireframe, show don't tell, browser preview, side by side options, layout options, diagram, flowchart, clickable prototype, design choice, visual question, local preview server, 시각 자료, 목업, 와이어프레임, 화면 시안, 레이아웃 비교, 다이어그램, 프로토타입, 미리보기

## Show, do not only tell

Whenever seeing would help more than reading, sketch it in text first. A few lines of what they would see.

Offer a visual view when the look itself is theirs to decide.

- Something they will look at. A screen, a page, a printout, a sign.
- A layout or arrangement. Of a screen, a room, a schedule.
- A flow or a sequence of steps.
- Options that would look different from each other.
- A structure easier to see than read. A diagram, a timeline, a map.

Once accepted, use it for mockups to react to, side-by-side options and throwaway prototypes they can click.

## Per question, not per session

The test for each question. Would they understand this better by seeing it than by reading it?

| Use the visual view | Stay in text |
|---|---|
| Wireframes, layouts, navigation, component designs | Requirements and scope ("what does X mean?") |
| Architecture and data flow diagrams, relationship maps | Choices between approaches described in words |
| Two layouts, two color schemes, two directions side by side | Pros and cons, comparison tables |
| Look and feel, spacing, visual hierarchy | Technical decisions such as API design or data model |
| State machines, flowcharts, entity diagrams | Clarifying questions whose answer is words |

A question about a UI topic is not automatically a visual question. "What kind of setup wizard do you want?" is conceptual, so stay in text. "Which of these wizard layouts feels right?" is visual.

It is a tool, not a mode. Accepting it does not send every later question to the browser.

## Offer it just in time

- Offer it the first time one of the visual moments comes up, never at the start.
- The offer is its own message with nothing else in it. Something like "This may be easier if I show you. Want me to open a browser tab with a few mockups?"
- If they decline, stay in text and do not offer again unless they raise it.
- Headless, skip the offer. Put text sketches in the note, and save any mockup files next to the note for the reviewer.

## The loop

1. Make sure the preview is running before you mention its address or push a screen. If it stopped, restart it the same way, on the same port if you can, so their open tab reconnects.
2. Write each screen as a new file with a meaningful name (`platform.html`, `visual-style.html`, `layout.html`). Never reuse a name. For a revision, add a version (`layout-v2.html`, `layout-v3.html`). Write files with your file tool, not by pasting HTML through the shell.
3. Tell them what to expect and end your turn. Repeat the full address every time, summarize what is on screen in a line ("three layout options for the home page"), and ask them to reply in the chat, clicking an option if they like.
4. On your next turn, read their message first. It is the main feedback. If your preview records clicks, read those too and merge them. The click trail shows how they explored. The last pick is usually the choice, but hopping between options can show hesitation worth asking about. No clicks means use their words only.
5. Iterate or advance. If the feedback changes the current screen, write a new version. Move to the next question only when this one is settled.
6. When the next step goes back to text, push a plain waiting screen ("continuing in the chat") so they are not staring at a settled choice.
7. Repeat until done. Stop any server you started when the session ends.

## Serving the screens locally

Any static file server works. With Python 3, run this from any folder.

```
python -m http.server 8000 --bind 127.0.0.1 --directory <screens-folder>
```

Then the address is `http://127.0.0.1:8000/<file>.html`. Binding to 127.0.0.1 keeps it off the network. If the preview runs in a remote or container setup and the person cannot reach it, ask before binding to another address, since that exposes the screens to the network. If you use a preview tool that puts an access key in the address, always give the full address with the key.

Keep the mockups in the project (for example under a brainstorm folder) so they survive restarts, and make sure that folder is in `.gitignore` unless the person wants them committed. Files in a temp folder may be cleaned up.

## Writing a screen

- Scale fidelity to the question. Wireframes for layout, more polish only for polish questions.
- Put the question on each page ("Which layout feels more trustworthy?", not "Pick one").
- Two to four options per screen, at most.
- Use real content when it matters. A photo portfolio needs real images. Placeholder text hides design problems.
- Keep mockups simple. Layout and structure, not pixel perfection.
- For choices, give each option a letter, a short title and one line on what it is, and make the whole option clickable if your preview supports it. Allow picking several only when the question is "which of these do you want".
- Useful building blocks. Option cards, a split view for side by side, a pros and cons pair, and plain wireframe pieces (a nav bar, a sidebar, a content area, a button, an input, a gray placeholder box).

## Related

- [design-exploration.md](design-exploration.md) - wireframe, design variants; how to build the sketch and explore styles.
- [intent-confirmation.md](intent-confirmation.md) - playback with a sketch; when a chunk describes a screen.
- [alternatives.md](alternatives.md) - side-by-side options; approaches that look different.
- [../ui-quality.md](../ui-quality.md) - layout, visual hierarchy; the quality bar for the real UI.
- [../slides.md](../slides.md) - diagram, layout; visuals for a deck instead of an app.
