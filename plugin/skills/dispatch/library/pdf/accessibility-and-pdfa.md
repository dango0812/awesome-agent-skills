# Accessible PDFs and PDF/A

How to make PDFs that screen readers can use and archives will accept: tags, language, title, reading order, alternative text, and the PDF/A rules, with checks you can run from code.

Keywords: accessible pdf, tagged pdf, pdf/ua, screen reader, alt text, reading order, document language, display doc title, structure tree, pdf/a, pdf/a-1b, pdf/a-2b, pdf/a-3, archival pdf, output intent, xmp, verapdf, accessibility check, 접근성 PDF, 태그 PDF, 스크린 리더, 대체 텍스트, 읽기 순서, 장기 보존, 보존용 PDF, PDF/A 변환

## What an accessible PDF needs

| Need | Why | How to check from code |
|---|---|---|
| Tags (a structure tree) | Screen readers follow headings, lists, tables and reading order from it | `/StructTreeRoot` in the catalog and `/MarkInfo` with `/Marked true` |
| Document language | Correct pronunciation | `/Lang` in the catalog (for example `ko`, `en-US`) |
| Title shown instead of the file name | Readers announce the title | Title in metadata and `/ViewerPreferences` with `/DisplayDocTitle true` |
| Real text | Scans are silent to a screen reader | Text extracts on every page; OCR scans first ([ocr-scans.md](ocr-scans.md)) |
| Alternative text on figures | Describes images | Figure tags carry `/Alt` |
| Table headers marked | Readers announce column names | Table header cells tagged as headers |
| Bookmarks on long files | Navigation | Outline present |
| Form field tooltips | Readers announce what each field is | `/TU` on every field ([form-design.md](form-design.md)) |
| Link text that says where it goes | "click here" is meaningless out of context | Read the link texts |
| Enough contrast, no meaning by color alone | Low vision and color blindness | Render and look |

The standard for accessible PDF is PDF/UA (ISO 14289). Its content rules follow WCAG, so the web guidance applies to the words, images, color and structure inside the PDF.

## Produce tagged PDFs

Pick a route that tags, since adding tags afterwards by hand is slow and error prone.

- Browser printing (verified with Edge 158): tagged by default, `/Lang` from `<html lang>`, the title from `<title>`, `DisplayDocTitle` set, bookmarks with `--generate-pdf-document-outline`. Write semantic HTML: real `h1` to `h6` in order, `ul`, `ol`, `table` with `th` and `scope`, `img` with `alt`, `figure` with `figcaption`, link text that describes the target.
- Word export (verified): `DocStructureTags=True` gave a tagged PDF with the document language. Use heading styles, alt text on pictures and a repeating header row in Word first; the tags come from them. See [../document/review-and-forms.md](../document/review-and-forms.md) for Word's accessibility checker.
- PowerPoint export: keep "Document structure tags" on ([../slides/delivery.md](../slides/delivery.md)).
- reportlab: the lab output had no structure tree. It sets the title and `/Lang`, but a reportlab PDF is not tagged. Use another route when accessibility is required, or say the output is untagged.
- Scans: OCR adds text but not structure. Say so.

## Check accessibility from code (verified)

```python
from pypdf import PdfReader
r = PdfReader("out.pdf")
root = r.trailer["/Root"]
print("tagged:", "/StructTreeRoot" in root, "marked:", root.get("/MarkInfo"))
print("lang:", root.get("/Lang"))
print("title:", r.metadata.title if r.metadata else None, "| shows title:", root.get("/ViewerPreferences"))
print("outline:", len(r.outline), "| fields without tooltip:",
      [n for n, f in (r.get_fields() or {}).items() if not f.get("/TU")])
print("pages with no text:", [i for i, p in enumerate(r.pages, 1) if not (p.extract_text() or "").strip()])
```

This catches the mechanical gaps. It does not prove the tags are right (heading order, table headers, reading order, alt text quality). For that, a validator (veraPDF for PDF/UA and PDF/A, or Acrobat's accessibility checker, or PAC on Windows) and a read through with a screen reader are needed. None were run here; do not install them without the owner asking. Report what you checked and what still needs a human or validator check.

## PDF/A for archives

PDF/A (ISO 19005) keeps a file readable for decades. It forbids what could change or break later.

| Rule | Meaning |
|---|---|
| All fonts embedded | No reliance on the reader's fonts |
| No encryption | An archive must open without a password |
| No JavaScript, no launch actions, no external content | Nothing runs or loads from outside |
| Device independent color, or an output intent with an ICC profile | Colors stay defined |
| XMP metadata with the PDF/A identification | `pdfaid:part` and `pdfaid:conformance` declare the level |
| No transparency in PDF/A-1 | Allowed from PDF/A-2 on |

Parts and levels.

- PDF/A-1 (based on PDF 1.4), PDF/A-2 (PDF 1.7, allows transparency, layers and JPEG 2000, and embedded PDF/A files), PDF/A-3 (like part 2, but any file may be attached, for example the source XML of an e-invoice), PDF/A-4 (based on PDF 2.0).
- Levels. b is basic (looks the same forever), u adds reliable Unicode text, a adds tags for accessibility (in parts 1 to 3).
- If the receiver names a level (a court, an archive, an e-invoice standard), produce exactly that. When nobody says, PDF/A-2b is a common default for archives, and PDF/A-2u or a level with tags is better when text must be searchable or accessible.

Routes.

- Word: `ExportAsFixedFormat(..., UseISO19005_1=True)`. Verified to write `pdfaid:part` 3 and conformance A with an output intent on this Word build, despite the parameter's name ([office-to-pdf.md](office-to-pdf.md)).
- ocrmypdf `--output-type pdfa` for scans, Ghostscript (`-dPDFA=2`) and LibreOffice export options can also produce PDF/A. Not run here.
- Libraries such as pypdf and reportlab do not convert to PDF/A. Setting the XMP identification by hand without meeting the rules produces a file that claims PDF/A falsely. Do not do that.

Check the claim (verified with pikepdf):

```python
import pikepdf
with pikepdf.open("out.pdf") as pdf:
    xmp = pdf.open_metadata()
    print("part:", xmp.get("pdfaid:part"), "level:", xmp.get("pdfaid:conformance"),
          "| output intent:", "/OutputIntents" in pdf.Root, "| encrypted:", pdf.is_encrypted)
```

Then check the fonts are all embedded ([checking-output.md](checking-output.md)). A claim plus embedded fonts is still not a validation; only a validator such as veraPDF confirms conformance. Say which checks you ran.

Do not edit a PDF/A file in ways that break it (adding a non embedded font, encrypting, attaching files in parts 1 and 2). After any edit, check again or tell the owner the file may no longer conform.

## Related

- [making-from-html.md](making-from-html.md) shares tagged pdf from the browser.
- [office-to-pdf.md](office-to-pdf.md) shares structure tags and PDF/A from Word.
- [checking-output.md](checking-output.md) shares font embedding checks.
- [../ui-quality/accessibility-wcag-22.md](../ui-quality/accessibility-wcag-22.md) shares WCAG. Open it for the content rules behind PDF/UA.
- [../ui-quality/accessibility-testing-and-audit.md](../ui-quality/accessibility-testing-and-audit.md) shares accessibility audits and reports.
- [../document/review-and-forms.md](../document/review-and-forms.md) shares Word's accessibility checker and alt text.
