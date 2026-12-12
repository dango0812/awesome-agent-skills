I've made `q3-review.pptx` in the project folder. It's a 16:9 deck of 6 slides with speaker notes on every slide. At about a minute and a half per slide it runs roughly 8 minutes, which leaves time for questions. I couldn't render it to check the layout visually (details below).

Each slide title states its point, so the titles alone tell the story:

1. **Q3 grew revenue and cut churn, and support now needs two more hires.** A dark opening slide with three headline numbers: 4.2M, 3.1% and +22%.
2. **Revenue reached 4.2M in Q3, up 18% on Q2.** Two large figures.
3. **Churn fell to 3.1% in Q3 from 4.0% in Q2.** An editable chart comparing the two quarters, plus "−0.9 points".
4. **Support tickets rose 22% after the pricing change.** A three-step flow: pricing change → tickets up 22% → the ask.
5. **We filled 6 of 9 open roles; 3 remain open.** A grid of 9 squares with 6 filled in.
6. **Decision: approve 2 more support hires for Q4.** The ask, with the reason and a request for a yes or no in the meeting.

**What I checked:** I opened the saved file again and confirmed it has 6 slides, all with notes. Nothing sits outside the margins and no placeholder text is left. The chart data is 4.0 and 3.1, matching `notes.md`, and every other number on the slides comes straight from the notes. Body text is 14 pt or larger; only the two small "Source" lines are 12 pt.

**Not checked:** PowerPoint is installed, but drawing the slides through it needed an approval that wasn't available in this session. I estimated text fit from character counts instead. The estimate puts the three two-line titles (slides 4–6) right at their limit, though it allows about 30% spare room. Please flip through the deck in PowerPoint once before the meeting.

**Choices I made because the notes don't say:**
- **No currency on revenue:** I wrote "4.2M" with no currency symbol, since the notes don't give one.
- **Ticket increase:** I said tickets rose "after" the pricing change, not "because of" it. The notes don't say what the 22% is measured against.
- **Hiring:** I treated the 2 support hires as additional to the 9 roles; slide 5 and its notes say so. If they're among the 3 open roles, that line needs to change.
- **Facts left out:** I didn't add a Q2 revenue figure, an owner, a deadline or a cost for the hires, because none of them are in the notes.

The build script is in my scratchpad folder (`build_deck.py`), so the deck can be regenerated after any edits.
