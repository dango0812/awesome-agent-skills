I've made `q3-review.pptx` in the project folder. It's a 6-slide widescreen deck that opens with the ask and closes on the decision, which fits a 10-minute slot with time left for discussion.

| # | Slide title | Visual |
|---|---|---|
| 1 | Q3: revenue up, churn down, support under strain | Agenda line and a "Decision needed today" band: approve 2 more support hires in Q4 |
| 2 | Revenue reached 4.2M in Q3, up 18 percent on Q2 | Two big-number tiles |
| 3 | Churn fell to 3.1 percent, down from 4.0 percent | Editable PowerPoint chart (4.0% vs 3.1%) and "−0.9 points" |
| 4 | Support tickets rose 22 percent after the pricing change | Big +22% tile and the link to the ask |
| 5 | Hiring is at 6 of 9 roles filled, with 3 still open | 9 squares, 6 filled |
| 6 | Decision: approve 2 more support hires in Q4 | Ask card and three reasons |

Every slide has speaker notes. Every number matches `notes.md`, and nothing else was added.

**How I checked it:** I read the saved file back to confirm the 6 slides, the titles, the notes, the chart values and that nothing sits off the edge. I also rendered each slide in PowerPoint and measured the text. The first render found one number that didn't fit its box and a bullet that wrapped onto a second line. I fixed both, rebuilt, and the final check is clean. PowerPoint was closed afterwards.

**Choices to check before presenting:**
- **Churn chart label:** the notes say "down from 4.0" but don't say which period that was. The chart labels it "Previous" rather than assuming Q2. Rename it if it was Q2.
- **Currency:** revenue shows as "4.2M" with no currency, as in the notes.
- **Missing details for the ask:** the notes give no owner, cost or start date, so the deck doesn't either. Leadership may ask for them. It's also unclear whether the 2 hires are on top of the 9 planned roles, so the deck doesn't say either way.

The build script is in my scratch folder, so I can change and rebuild the deck if you want edits.
