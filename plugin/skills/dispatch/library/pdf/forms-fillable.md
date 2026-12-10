# Fill a PDF form that has fields

How to inventory the fields of a fillable PDF, map cryptic field names to the labels on the page, fill text, checkboxes, radio buttons and lists so every viewer shows the values, flatten when asked, and handle XFA forms honestly.

Keywords: fill pdf form, fillable pdf, acroform, form fields, get_fields, update_page_form_field_values, need appearances, checkbox on state, radio button, dropdown, choice field, widget, flatten form, bake, read only field, xfa form, pdf-lib form, pymupdf widgets, PDF 양식 채우기, 입력 필드, 체크박스, 라디오 버튼, 드롭다운, 양식 병합, 평면화

## Procedure

Do these steps in order. Do not write fill code before you have the field inventory and the value list.

1. Confirm the form has fields: `PdfReader(path).get_fields()` returns a dict, and the catalog has `/AcroForm`. If not, use [forms-flat.md](forms-flat.md). If `/XFA` is present, read the XFA section below first.
2. Inventory every field with page, rectangle, type, and the allowed values.
3. Render the pages with fields and map each field to its printed label.
4. Write a value list, one entry per field.
5. Validate the value list against the inventory.
6. Fill on a copy.
7. Read the values back from the output and render the pages to look.

## Inventory the fields

`get_fields()` gives names, types (`/Tx` text, `/Btn` checkbox or radio, `/Ch` list or combo, `/Sig` signature), current values (`/V`) and, for buttons and lists, `/_States_`. Widgets on the pages give positions. This function, run on a reportlab test form with a text field, checkbox, radio group, dropdown and a field on page two, returned all of them with pages and rectangles.

```python
from pypdf import PdfReader

def field_info(path):
    r = PdfReader(path)
    out = {}
    for pno, page in enumerate(r.pages, 1):
        for a in page.get("/Annots") or []:
            a = a.get_object()
            if a.get("/Subtype") != "/Widget":
                continue
            f = a["/Parent"].get_object() if "/T" not in a and "/Parent" in a else a   # radio kids share a parent
            name, ft = f.get("/T"), f.get("/FT")
            e = out.setdefault(name, {"field_id": name, "type": ft, "pages": set(), "rects": [],
                                      "states": set(), "options": []})
            e["pages"].add(pno)
            e["rects"].append([round(float(x), 1) for x in a["/Rect"]])     # left, bottom, right, top; y from the bottom
            if ft == "/Btn":
                e["states"].update(s for s in a.get("/AP", {}).get("/N", {}).keys() if s != "/Off")
            if ft == "/Ch":
                e["options"] = [o if isinstance(o, str) else o[1] for o in f.get("/Opt", [])]
    return out
```

For forms with nested names (for example `form1[0].page1[0].f1_1[0]`), `get_fields()` reports the fully qualified name joined with dots. Use names exactly as the library reports them and confirm by reading back.

PyMuPDF gives the same inventory with less code (verified): `for w in page.widgets(): w.field_name, w.field_type_string, w.field_value, w.rect`, plus `w.button_states()` and `w.on_state()` for buttons and `w.choice_values` for lists.

Write the inventory to a JSON file so the next steps can be rerun.

```json
[
  {"field_id": "Text1", "page": 1, "rect": [150, 690, 350, 710], "type": "text"},
  {"field_id": "Check1", "page": 1, "type": "checkbox", "checked_value": "/Yes", "unchecked_value": "/Off"},
  {"field_id": "Plan", "page": 1, "type": "radio_group",
   "radio_options": [{"value": "/Basic", "rect": [150, 615, 166, 631]}, {"value": "/Pro", "rect": [200, 615, 216, 631]}]},
  {"field_id": "Country", "page": 1, "type": "choice",
   "choice_options": [{"value": "Korea", "text": "Korea"}, {"value": "Japan", "text": "Japan"}]}
]
```

## Map names to labels

Field names are often meaningless (`Text12`, `f1_1`, `c1_1`). The label is printed next to the field, not stored in it. The tooltip (`/TU`) sometimes holds a readable name; check it first.

1. Render each page with fields at 100 to 150 dpi ([checking-output.md](checking-output.md)).
2. Convert each field rectangle to image pixels: `px = x * dpi / 72`, and for y, `py = (page_height - y) * dpi / 72`, because PDF y counts from the bottom and images from the top.
3. Read the label left of or above each box. Write the meaning into the value list.
4. When still unsure, fill a test copy with each field's own name as its value, render it, and read which name lands where.

## Build and validate the value list

```json
[
  {"field_id": "Text1", "description": "Last name", "page": 1, "value": "Simpson"},
  {"field_id": "Check1", "description": "Checked if 18 or over", "page": 1, "value": "/Yes"},
  {"field_id": "Plan", "description": "Plan chosen", "page": 1, "value": "/Pro"}
]
```

- A checkbox takes its own on state (`/Yes`, `/On`, `/1`, a word in another language). Read it from the inventory; never guess. Unchecked is `/Off`.
- A radio group takes the on state of the option you want; each option is a widget under one parent.
- A list or combo field takes one of its options, by export value.
- Dates, amounts and IDs: match the format the label or the field's own formatting script expects (for example MM/DD/YYYY on a US form). Libraries do not run the form's JavaScript, so nothing will reformat or check your value for you.
- Respect `/MaxLen` on text fields; comb fields spread one character per box and need exactly that many characters.
- Values come from the owner's request and files. In a headless run, leave a field empty rather than invent personal data, and list the empty fields in the report.

Validate before filling. This check caught a wrong checkbox state (`/On` where the field wanted `/Yes`), a list value not in the options, a wrong page and an unknown field name in the lab.

```python
def validate(info, values):
    errors = []
    for v in values:
        f = info.get(v["field_id"])
        if f is None:
            errors.append(f"{v['field_id']}: no such field"); continue
        if v.get("page") and v["page"] not in f["pages"]:
            errors.append(f"{v['field_id']}: on pages {sorted(f['pages'])}, not {v['page']}")
        if f["type"] == "/Btn" and v["value"] not in f["states"] | {"/Off"}:
            errors.append(f"{v['field_id']}: {v['value']} is not one of {sorted(f['states'])} or /Off")
        if f["type"] == "/Ch" and v["value"] not in f["options"]:
            errors.append(f"{v['field_id']}: {v['value']} is not one of {f['options']}")
    return errors
```

## Fill

pypdf (verified, every value read back, and the radio kid for Pro got appearance state `/Pro`):

```python
from pypdf import PdfWriter
values = {"Text1": "Simpson", "Check1": "/Yes", "Plan": "/Pro", "Country": "Japan", "Notes": "Second page"}
writer = PdfWriter(clone_from="form.pdf")
for page in writer.pages:                       # every page, fields may be on any of them
    writer.update_page_form_field_values(page, values, auto_regenerate=False)
writer.set_need_appearances_writer(True)        # ask viewers to redraw the field appearances
writer.write("filled.pdf")
```

PyMuPDF (verified; `update()` writes a fresh appearance, so values show even in viewers that ignore NeedAppearances):

```python
import pymupdf
doc = pymupdf.open("form.pdf")
for page in doc:
    for w in page.widgets():
        if w.field_name == "Plan":
            if w.on_state() == "Pro":           # pick the radio kid by its on state
                w.field_value = w.on_state(); w.update()
        elif w.field_name in values:
            w.field_value = True if w.field_name == "Check1" else values[w.field_name]
            w.update()
doc.save("filled.pdf")
```

pdf-lib in JavaScript is in [making-with-reportlab.md](making-with-reportlab.md) (verified).

Notes.

- A field with the same name on several pages is one field with several widgets. Setting it once sets all of them.
- Read only fields (field flag bit 1) are still writable by libraries. Fill them only if the owner's data is meant to go there.
- To lock a value after filling, pypdf accepts `flags=` on `update_page_form_field_values`; with `FieldDictionaryAttributes.FfBits.ReadOnly` the field's `/Ff` became 1 in the lab.
- Calculated fields (totals) are not recalculated by libraries. Compute them yourself and fill them, or tell the owner the viewer will recalculate on open.
- Signature fields are separate. Leave them for [annotate-review-sign.md](annotate-review-sign.md).
- If some viewer still shows empty fields, regenerate appearances with PyMuPDF `w.update()`, or flatten if the owner agrees.

## Flatten only when asked

Flattening burns the values into the page and removes the fields. Nobody can edit them afterwards. Do it only when the owner asks, or when the receiver must not change values; keep the fillable copy too.

pypdf (verified, no fields left, values extract as page text):

```python
writer = PdfWriter(clone_from="form.pdf")
for page in writer.pages:
    writer.update_page_form_field_values(page, values, auto_regenerate=False, flatten=True)
writer.remove_annotations(subtypes="/Widget")
if "/AcroForm" in writer._root_object:
    del writer._root_object["/AcroForm"]
writer.write("flat.pdf")
```

PyMuPDF (verified, zero widgets after): fill as above, save, reopen, `doc.bake()`, save. `bake()` also turns other annotations into page content; pass `annots=False` to keep them. In pdf-lib, `form.flatten()`.

## XFA forms

- XFA stores the form as XML inside the PDF. Static XFA usually also carries AcroForm fields; dynamic XFA often carries none and shows a "please wait" or "this document requires Adobe Reader" page in other viewers.
- Detect it: `"/XFA" in reader.trailer["/Root"]["/AcroForm"]`.
- pypdf, PyMuPDF and pdf-lib do not fill the XFA data. Filling only the AcroForm copy leaves the two out of step, and Acrobat shows the XFA version.
- If the file has real AcroForm fields, removing `/XFA` from the AcroForm dictionary makes viewers use the AcroForm fields; this changes the form's behavior (scripts, dynamic sections) and must be the owner's choice. Not run here on a real XFA file.
- Otherwise say plainly that the form needs Adobe Acrobat or Reader, and offer to prepare the value list for the owner to type in.

## Check

1. Read the fields back from the output and compare every value with the value list. Count filled fields against all fields; list the empty ones.
2. Render every page with fields and look: values inside their boxes, checkboxes showing a mark, no text clipped, the right radio option selected.
3. Open the output in a second engine if you can (PyMuPDF and pypdfium2 render differently from browsers).
4. If flattened, confirm `get_fields()` returns nothing and the values extract as page text.

## Related

- [forms-flat.md](forms-flat.md) shares form filling. Open it when the form has no fields or is a scan.
- [form-design.md](form-design.md) shares field types and checkbox states. Open it to make a fillable form.
- [annotate-review-sign.md](annotate-review-sign.md) shares signature fields and signing.
- [checking-output.md](checking-output.md) shares render and read back.
- [../document/review-and-forms.md](../document/review-and-forms.md) shares forms in Word, which do not become PDF fields.
