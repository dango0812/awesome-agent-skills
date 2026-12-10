# Encrypt, decrypt, set permissions and redact

How to protect a PDF with passwords and permissions, open a protected one with the owner's password, remove sensitive content for real, and prove that nothing is left.

Keywords: encrypt pdf, password protect pdf, decrypt pdf, remove password, owner password, user password, permissions, aes-256, redact pdf, redaction, remove sensitive data, black box, sanitize pdf, scrub metadata, hidden text, remove javascript, attachments, personal data, PDF 암호 설정, 비밀번호, 암호 해제, 권한 설정, 개인정보 가리기, 비식별 처리, 검게 가리기, 메타데이터 삭제

## Passwords and permissions

A PDF has two passwords.

- User password (open password). Needed to open the file. If it is empty, anyone can open it.
- Owner password (permissions password). Controls printing, copying, editing, filling forms and assembling pages.

Permissions without an open password are honored only by cooperative viewers; many tools ignore them. They stop casual edits, not a determined person. For secrecy, set a user password and send it through another channel.

Use AES-256. Older RC4 and 40 bit encryption are weak.

## Encrypt (verified)

```python
from pypdf import PdfWriter
from pypdf.constants import UserAccessPermissions as P

w = PdfWriter(clone_from="in.pdf")
w.encrypt(user_password="open-pw", owner_password="owner-pw", algorithm="AES-256")
w.write("locked.pdf")

w = PdfWriter(clone_from="in.pdf")                    # opens freely, only printing and copying allowed
w.encrypt(user_password="", owner_password="owner-pw", algorithm="AES-256",
          permissions_flag=P.PRINT | P.EXTRACT_TEXT_AND_GRAPHICS)
w.write("restricted.pdf")
```

Read back in the lab: `PdfReader("locked.pdf").decrypt("")` returned 0 (failed), the user password returned 1 and the owner password 2. The restricted file opened with an empty password and reported permission bits 516 (print plus extract).

For form files sent out for filling, allow form filling and printing: `P.PRINT | P.FILL_FORM_FIELDS`.

pikepdf (verified, revision 6 is AES-256):

```python
import pikepdf
with pikepdf.open("in.pdf") as pdf:
    pdf.save("locked.pdf", encryption=pikepdf.Encryption(owner="owner-pw", user="open-pw", R=6,
             allow=pikepdf.Permissions(extract=False, modify_other=False)))
```

qpdf (not run here): `qpdf --encrypt open-pw owner-pw 256 --print=none --modify=none -- in.pdf locked.pdf`, and `qpdf --show-encryption locked.pdf` to inspect.

Choose strong passwords, never put them in file names, logs or the report text, and tell the owner how they will be shared.

## Decrypt

Only with a password the owner gave you. Do not try to guess, crack or bypass a password; if a file is protected and you have no password, say so and stop.

```python
from pypdf import PdfReader, PdfWriter
r = PdfReader("locked.pdf", password="open-pw")
PdfWriter(clone_from=r).write("unlocked.pdf")          # verified: the result is not encrypted
```

```python
import pikepdf
with pikepdf.open("locked.pdf", password="owner-pw") as pdf:   # verified
    pdf.save("unlocked.pdf")
```

Command line: `qpdf --password=open-pw --decrypt locked.pdf unlocked.pdf` (not run here). Many files open with an empty user password and only restrict editing; `reader.decrypt("")` tells you which kind you have.

## Redaction removes content

A black rectangle drawn over text is not redaction. The text stays underneath, ready to copy. The lab proved it: after drawing a filled black box over a code with PyMuPDF, `get_text()` still returned the code.

Real redaction deletes the text, image pixels and drawings under the area. Verified with PyMuPDF: both target strings were gone from the extracted text and from the raw file bytes.

```python
import pymupdf
doc = pymupdf.open("in.pdf")
targets = ["ABC-123", "jane@example.com"]
hits = 0
for page in doc:
    for s in targets:
        for rect in page.search_for(s):
            page.add_redact_annot(rect, fill=(0, 0, 0))      # optional replacement text: text="[redacted]"
            hits += 1
    page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_PIXELS)   # blank only the covered pixels of images
doc.set_metadata({})
doc.del_xml_metadata()
doc.save("redacted.pdf", garbage=4, deflate=True, clean=True)       # garbage collection drops the removed objects
```

Procedure.

1. List what must go: names, numbers, emails, addresses, account and ID numbers, faces, signatures, whole paragraphs. Write the list down; it is the test.
2. Find every occurrence. `search_for` finds exact strings, case insensitive. Also search for variants (with and without dashes or spaces, full and short names) and use regular expressions over `get_text("words")` for patterns such as ID numbers, then redact each word's rectangle.
3. Look at pages where search may miss: scans (text is an image; redact by area after OCR or by eye), text split across lines, text in tables, headers and footers, charts, images with text.
4. Mark each area and apply redactions page by page.
5. Remove the same data everywhere else in the file (next section).
6. Save without incremental mode and with garbage collection, so old revisions do not keep the data.
7. Prove it (below).

Redaction is permanent. Keep the original in a safe place, and deliver only the redacted copy.

## Clean the rest of the file

Sensitive data hides outside the page text too.

| Place | How to clear it (PyMuPDF, verified unless noted) |
|---|---|
| Document info and XMP metadata | `doc.set_metadata({})`, `doc.del_xml_metadata()` |
| Attachments | `doc.scrub()` removed an attached file in the lab; or `doc.embfile_del(name)` |
| Annotations and comments | loop `a = page.first_annot` then `while a: a = page.delete_annot(a)`; `scrub()` does not remove ordinary annotations |
| Bookmarks | `doc.set_toc([])` |
| Form field values | `scrub(reset_fields=True)` (the default) resets them; or fill empty values |
| JavaScript, links, thumbnails, hidden text | `doc.scrub()` defaults (not checked one by one here) |
| Earlier revisions from incremental saves | Save a full rewrite with `garbage=4` |
| Hidden layers (optional content) | Check `doc.get_ocgs()`; remove or flatten layers before redacting |
| An OCR text layer over a scan | Redaction removes text under the area; check the layer by extraction afterwards |

## Prove it

1. Extract all text from the output and search for every item on the list, including variants. Expect zero hits.
2. Search the raw bytes of the file for each item, since some strings live in uncompressed metadata or attachments.
3. List annotations, attachments, bookmarks, form fields and metadata of the output and check each is clean.
4. Render every redacted page and look: boxes in the right places, nothing peeking out at the edges, no neighboring text removed by an oversized box.
5. Report the count of redactions per page and any item you could not find.

## Related

- [annotate-review-sign.md](annotate-review-sign.md) shares signed files and incremental updates that keep old content.
- [editing-pages.md](editing-pages.md) shares crop, which hides but does not remove content.
- [ocr-scans.md](ocr-scans.md) shares scans, where text to redact is an image.
- [tables-images-metadata.md](tables-images-metadata.md) shares metadata, attachments and annotations to inspect.
- [../research/research-ethics-and-privacy.md](../research/research-ethics-and-privacy.md) shares personal data handling. Open it to decide what must be removed.
