# spreadsheet

Workbooks that recalculate, read clearly and have no errors.

## Core

- Follow the spec to the letter. The tab names, headers and formulas the user named stay exactly as given.
- Calculate with formulas, never pasted results. Change an input and the sheet must update.
- Keep inputs, calculations and results apart, and put every assumption in its own labeled cell.
- Zero formula errors. Read every formula back and check its ranges before you hand it over.
- Editing an existing file? Its conventions beat every rule here. Work on a copy.

## Structure

- One table per block. One header row, one row per record, no blank rows or merged cells inside the data.
- One kind of value per column, with the unit in the header. Revenue (KRW million).
- Inputs on their own sheet or block. Formulas point at them and never repeat the number.
- Name sheets by what they hold. Put a short how to use note on the first sheet when others will fill it in.
- Raw data stays untouched on its own sheet. Clean and summarize on another.

## Formulas

- Reference cells, do not type the number again. A rate typed inside ten formulas is ten places to miss.
- Prefer functions every version has. SUMIFS, INDEX with MATCH, IFERROR. Newer ones can break in older apps and in other tools.
- Guard a division against a zero or empty denominator.
- Anchor ranges with absolute references before filling down or across.
- One formula pattern per column. A row that differs is a bug or needs a note.
- Quote a sheet name that has a space when another sheet refers to it.

## Format

- One font. Bold headers, a frozen header row, a filter on data tables.
- Set column widths so nothing shows as hash marks or gets cut off.
- A number format on every number. Thousands separators, a fixed number of decimals, real dates, percent as percent.
- A common convention for models is blue text for typed inputs and black for formulas. Say which you used.
- Color means something or it goes. No rainbow tables.
- Set the print area and fit to width when it will be printed or sent as a PDF.

## Charts and summaries

- Put a summary on top. The three numbers the reader came for, then the detail.
- One chart, one question. Title it with the answer.
- Sort bars by value unless the order has meaning, such as time.
- Label axes with units.

## Check

- Recalculate when LibreOffice or Excel is already installed, then search every sheet for error values. Do not install one for this.
- Without an engine, read every formula back and check that its ranges cover the rows you meant.
- A formula that evaluates is not yet a formula that is right. Check a few totals by hand or with a second method.
- Change one input and watch the results move.
- Reading a file with a library returns formulas or values, not both. Never save a values only load over the original, it wipes the formulas.
- Macros, shapes and pivot tables can be lost on save. Check for them first and say so.
