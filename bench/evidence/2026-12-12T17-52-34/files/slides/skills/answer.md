I made `q3-review.pptx` from `notes.md`. It has 6 widescreen slides, which comes to about 1.5 minutes per slide and leaves a few minutes of the ten for questions.

1. **Q3 review.** Opens with the ask: "Decision today: approve 2 more support hires in Q4".
2. **Q3 revenue reached 4.2M, up 18 percent on Q2.** Two big-number tiles.
3. **Churn fell to 3.1 percent, down from 4.0 percent.** An editable PowerPoint chart.
4. **Support tickets rose 22 percent after the pricing change.**
5. **Hiring is two thirds done, with 6 of 9 roles filled.** A grid of 9 squares, 6 filled.
6. **One decision is needed today.** Restates the ask with the reason (tickets up 22 percent) and the hiring context.

Every slide has short speaker notes.

**Checks:** I built the deck with python-pptx, then opened it in PowerPoint, exported every slide as an image and looked at each one. PowerPoint found no text overflowing its box. Reading the file back from disk:
- all shapes are on the slide
- the smallest text is 20 pt
- every slide has notes
- the chart data is exactly 4.0 and 3.1

Every number in the deck comes from `notes.md`. The only figures I worked out are 0.9 points less churn (4.0 − 3.1) and 3 roles still open (9 − 6).

**Choices you may want to change:**
- **Previous churn period:** the notes say churn was "down from 4.0" but don't say which period that was. I labelled that bar "Before" rather than assuming Q2.
- **No currency:** the notes give revenue as "4.2M" with no currency, so I left the symbol off.
- **Not in the notes:** there's no cost, owner or start date for the two hires. You may want to add these to slide 6 or have them ready, since leadership is likely to ask.
- **Not a template:** I used a plain navy and teal design, not a company template.

The build script is in my scratchpad and can be rerun if you edit the notes.
