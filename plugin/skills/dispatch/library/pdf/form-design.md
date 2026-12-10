# Design and build a fillable PDF form

How to make a form people can fill in a PDF viewer: real fields instead of underscores, the right field type for each answer, layout and wording that work, and code to create the fields.

Keywords: create fillable pdf, make pdf form, acroform fields, reportlab acroform, pymupdf add_widget, text field, checkbox, radio group, dropdown, combo box, required field, read only, tooltip, tab order, signature field, form layout, intake form, 작성 가능한 PDF 만들기, PDF 양식 만들기, 입력란, 체크박스, 드롭다운, 필수 항목, 서명란, 신청서 양식

## What makes a real form

A real form has structured fields that a viewer can fill and a program can read back. Underscore lines (`Name: ________`) or blank table cells are only drawings: nobody can type into them in a viewer, no data can be read back, and they pass every visual check while failing the job. Always create fields.

If the owner drafts the form in Word, export it and then add fields to the PDF. Word content controls and legacy form fields come out flat (verified in [office-to-pdf.md](office-to-pdf.md)).

## Pick the field type

| Answer | Field |
|---|---|
| Short text (name, phone, ID) | Text field, single line, with a maximum length when the format is fixed |
| Long text (explanations) | Text field with the multiline flag and a tall box |
| One of a fixed list | Radio group when the list is short and every option should be visible; dropdown when it is long |
| One of a list or a custom answer | Editable combo box |
| Yes or no, agree | Checkbox |
| Date | Text field with the format in the label (for example YYYY-MM-DD) |
| Signature | Signature field, signed later ([annotate-review-sign.md](annotate-review-sign.md)) |

A common pattern for compliance and medical intake: a yes or no checkbox followed by a multiline text field labeled "If yes, explain".

## Layout and wording

- Order the fields the way people think: identity first, then role or category, then dates, then free text, then confirmation and signature.
- Type scale that reads well on screen and paper: title 20 pt bold, section headings 14 pt bold, field labels 11 pt bold, instructions 11 pt italic in dark gray. Raise labels and instructions to 12 pt for older readers, medical and accessibility focused forms.
- Put a label above or left of each field, never inside it as the only cue; a label stuck to the box with no space reads as one run. Leave about 4 points between a label and its field and about 18 points before a new section.
- Signature block: the label on its own line, the signature field on the next line, with room above.
- Field boxes sized to the expected answer: wide for addresses, short for postal codes. Font size about 10 to 11 pt inside the field.
- Korean, Japanese or Chinese labels need a font with those glyphs; Helvetica prints boxes. Field values in such scripts also need a font in the field's appearance, which libraries do not always set; test by filling in a viewer.
- Write instructions once at the top of a section, in plain words.

## Naming and properties

- Give every field a short, unique, meaningful name (`last_name`, `dob`, `agree_terms`). Meaningless names like `Text12` make the form hard to fill by code and hard to maintain.
- Set a tooltip on every field (`/TU`). Screen readers announce it, and it doubles as the readable name for people filling by code.
- Mark required fields with the required flag and say "required" in the label too, since many viewers do not show the flag.
- Fields that one role must not change (a physician section on a patient form, the other party's section on a contract) can carry the read only flag in the copy sent to that role. Make one copy per role rather than relying on one file for both.
- Check the tab order follows reading order; viewers tab in the order widgets appear on the page unless the page sets an order.
- If the static text must not be altered, protect the file with an owner password that allows filling forms and printing only ([security-and-redaction.md](security-and-redaction.md)). It is advisory, but it keeps casual edits out.

## Build with reportlab (verified)

```python
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

c = canvas.Canvas("intake.pdf", pagesize=letter)
c.setTitle("Intake form")
form = c.acroForm
c.setFont("Helvetica-Bold", 11)
c.drawString(72, 700, "Last name")
form.textfield(name="last_name", tooltip="Last name", x=160, y=690, width=200, height=20,
               borderStyle="inset", forceBorder=True, fontSize=11)
c.drawString(72, 660, "18 or over")
form.checkbox(name="over_18", tooltip="18 or over", x=160, y=655, size=16, buttonStyle="check", checked=False)
c.drawString(72, 620, "Plan")
form.radio(name="plan", tooltip="Basic plan", value="Basic", selected=False, x=160, y=615, size=16, buttonStyle="circle")
form.radio(name="plan", tooltip="Pro plan", value="Pro", selected=False, x=220, y=615, size=16, buttonStyle="circle")
c.drawString(72, 580, "Country")
form.choice(name="country", tooltip="Country", value="Korea", options=["Korea", "Japan", "USA"],
            x=160, y=570, width=120, height=20)
c.showPage()
c.save()
```

Read back with pypdf in the lab: text field `/Tx` with tooltip, checkbox `/Btn` with states `/Off` and `/Yes`, radio group with `/Basic` and `/Pro`, choice `/Ch` with its three options. reportlab names the checkbox on state `/Yes`. A trap seen in the raw field: reportlab writes `/MaxLen 100` on every text field unless you pass `maxlen=`, so a long answer in a notes field is cut off. Pass a larger `maxlen` (and `fieldFlags="multiline"`) for free text fields; both were verified. Call `c.showPage()` before `c.save()`; one lab run without it failed with "forward reference to 'Page1' not resolved".

## Build with PyMuPDF (verified)

```python
import pymupdf
doc = pymupdf.open()
page = doc.new_page(width=595, height=842)
page.insert_text((72, 100), "Full name", fontsize=11)
w = pymupdf.Widget()
w.field_type = pymupdf.PDF_WIDGET_TYPE_TEXT
w.field_name = "full_name"
w.field_label = "Full name"                     # becomes the tooltip
w.rect = pymupdf.Rect(160, 86, 400, 106)        # y from the top in PyMuPDF
w.text_maxlen = 40
w.field_flags = pymupdf.PDF_FIELD_IS_REQUIRED
w.text_fontsize = 11
page.add_widget(w)
doc.save("form.pdf")
```

Read back: the field had type `/Tx`, tooltip "Full name" and the required flag (`/Ff` 2); a checkbox made the same way had on state `Yes`; a combo box kept its three options and default value. Read every property you set back with the library you used, since some (like maximum length) may sit on a parent object another library does not report.

## Test the form before sending it

1. List the fields and compare names, types, options and on states with the plan.
2. Fill every field by code with sample values and read them back ([forms-fillable.md](forms-fillable.md)).
3. Render the filled copy and look: values fit their boxes, checkboxes mark, radio options exclude each other.
4. Open it in at least one real viewer if available (a browser's PDF viewer is enough) and type into a field, tab through the form, and print preview.
5. Deliver the empty form, not the test copy.

## Related

- [forms-fillable.md](forms-fillable.md) shares acroform fields and checkbox states. Open it to fill or test the form.
- [making-with-reportlab.md](making-with-reportlab.md) shares reportlab and fonts.
- [office-to-pdf.md](office-to-pdf.md) shares Word forms that lose their fields on export.
- [accessibility-and-pdfa.md](accessibility-and-pdfa.md) shares tooltips and accessible forms.
- [../document/review-and-forms.md](../document/review-and-forms.md) shares content controls and form design in Word.
