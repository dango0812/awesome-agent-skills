# Editing a Word file at the XML level

How to change an existing .docx by editing its XML without breaking it, from a safe unpack through finding split text and writing markup Word accepts to a repack and a check that proves the saved file is sound.

Keywords: docx xml, document.xml, ooxml, open xml, unzip docx, edit xml, split runs, merge runs, xml:space, paragraph properties, element order, schema validation, xsd, content types, relationships, corrupt file, word cannot open, repair, zipfile, symlink, 워드 XML, 문서 손상, 파일 손상, 복구, 스키마 검증, 런 병합

## When to edit the XML

A .docx is a zip archive of XML parts. The body is word/document.xml, styles are in word/styles.xml, and every part is listed in [Content_Types].xml and linked through the _rels folders.

- With Word installed, edit through Word (recipes in [automation.md](automation.md)). Word writes valid files by construction.
- Use python-docx when its API covers the change.
- Edit the XML when you need exact control, when a library would drop parts it does not understand, or for markup no library writes well (tracked changes, comment threads, positional tabs).
- Work on a copy and keep the original next to it. Several checks below compare against it.
- Convert a legacy .doc to .docx first (Word's SaveAs2 with format 16, or LibreOffice if it is already installed).

## Unpack safely

A .docx from outside is untrusted input. Extract it with Python's zipfile, not with the unzip command.

- Info-ZIP unzip restores symbolic links stored in an archive on Unix-like systems, so a crafted file can plant a link that a later write follows out of the folder. This is reported behavior, not run here.
- Python's zipfile writes a link entry as a plain file that holds the target path. Verified. An archive entry marked as a symbolic link to ../../../outside.txt came out as an ordinary file with that text in it. Its documentation also says extraction strips absolute paths and .. parts.

```python
import zipfile
zipfile.ZipFile('in.docx').extractall('unpacked')
```

Keep each part's layout exactly as you found it, with no added indentation or line breaks. Spaces inside `<w:t>` are content, and a reformatted part is hard to compare with the original. Edit with lxml or with exact string replacements, and write the part back without indentation.

## Find text that Word split across runs

Each stretch of text in document.xml sits in a run (`<w:r>`). Word starts a new run whenever an editing session, a proofing mark or a revision id changes, so the words "payment is" on screen can be stored as "pay" in one run and "ment is" in the next. Searching the raw XML for the phrase then finds nothing. Join neighbouring runs that carry identical formatting and hold only text, then search.

```python
from lxml import etree
W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
q = lambda t: f'{{{W}}}{t}'
SPACE = '{http://www.w3.org/XML/1998/namespace}space'

def merge_runs(root):
    """Join neighbouring runs that have the same formatting and hold only text."""
    merged = 0
    for p in root.iter(q('p')):
        for parent in [p] + list(p.iter(q('hyperlink'), q('ins'), q('del'))):
            prev = None
            for r in list(parent):
                if r.tag != q('r'):
                    prev = None; continue
                kids = [k for k in r if k.tag != q('rPr')]
                textual = kids and all(k.tag in (q('t'), q('delText')) for k in kids)
                if prev is not None and textual:
                    a, b = prev.find(q('rPr')), r.find(q('rPr'))
                    same = (a is None and b is None) or (a is not None and b is not None and etree.tostring(a) == etree.tostring(b))
                    if same and kids[0].tag == prev[-1].tag:
                        last = prev[-1]
                        last.text = (last.text or '') + ''.join(k.text or '' for k in kids)
                        if last.text != last.text.strip():
                            last.set(SPACE, 'preserve')
                        parent.remove(r); merged += 1
                        continue
                prev = r if textual else None
    return merged
```

Verified. A paragraph written as the runs "The total ", "pay", "ment is " and "due." became one run, the phrase "payment is" became searchable, and Word opened the result with the same text. On a 90 run report saved by Word it merged nothing and the file still passed the checks below. If the phrase is still missing after merging, it spans different formatting, so edit it run by run.

## Write markup Word accepts

Word is strict about some rules and silently forgiving about others. The forgiving cases still matter, because other readers, validators and future Word versions need not forgive them.

| Rule | What happened when it was broken (each verified with Word 365 through COM) |
| --- | --- |
| A `<w:t>` that starts or ends with a space needs xml:space="preserve" | Word dropped the space and showed "Helloworld" |
| Deleted text sits in `<w:delText>`, not `<w:t>` | Word refused to open the file and called it corrupt. The schema check passed, so a schema check alone is not enough |
| Children of `<w:pPr>` follow the schema order | `<w:pStyle>` placed after `<w:jc>` failed schema validation. Word opened it |
| In a paragraph mark's `<w:rPr>`, revision marks come first | `<w:b/>` before `<w:del/>` failed schema validation. Word opened it |
| Each style id is defined once in styles.xml | A second Heading1 definition at 36 pt silently replaced the first at 14 pt. Word uses the last definition and gives no warning |

The order inside `<w:pPr>` is pStyle, keepNext, keepLines, pageBreakBefore, framePr, widowControl, numPr, suppressLineNumbers, pBdr, shd, tabs, suppressAutoHyphens, kinsoku, wordWrap, overflowPunct, topLinePunct, autoSpaceDE, autoSpaceDN, bidi, adjustRightInd, snapToGrid, spacing, ind, contextualSpacing, mirrorIndents, suppressOverlap, jc, textDirection, textAlignment, textboxTightWrap, outlineLvl, divId, cnfStyle, then rPr, sectPr and pPrChange last. python-docx's own setters (paragraph.style, paragraph_format) insert at the right place. A raw append() puts the element at the end, which is how this mistake usually happens.

Inside run properties (`<w:rPr>`), the transitional schema that Word files use lets formatting children such as `<w:b/>` and `<w:sz/>` come in any order. Verified. `<w:sz>` before `<w:b>` passed the schema check, and Word showed the run bold at 16 pt. Two parts of the order are fixed. In a paragraph mark's run properties, `<w:ins>`, `<w:del>`, `<w:moveFrom>` and `<w:moveTo>` come first, and `<w:rPrChange>` always comes last. Copying the order Word itself writes keeps your edit easy to compare with Word's output.

More rules for specific markup.
- Tracked changes and comments have their own rules, in [review-and-forms.md](review-and-forms.md).
- Positional tabs and tab leaders are in [structure.md](structure.md).
- When you copy a paragraph to make a new one, remove or change its w14:paraId and w14:textId so ids stay unique. Reported by a validator that checks this, not run here.
- Before adding a style, look in styles.xml for its id. Style ids differ by the language of the Word that made the file, while style names stay English. See [automation.md](automation.md).

## Repack

Write every part back with zipfile, in the original order, compressed, with no folder entries.

```python
import os, zipfile
def repack(original, folder, out):
    names = zipfile.ZipFile(original).namelist()
    added = [os.path.relpath(os.path.join(d, f), folder).replace(os.sep, '/')
             for d, _, fs in os.walk(folder) for f in fs]
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        for n in [n for n in names if n in added] + [n for n in added if n not in names]:
            z.write(os.path.join(folder, n), n)
```

- Folder entries (names ending in a slash) are what `zip -r` adds by default. There are reports that a package holding them fails to open in Word when the file lives in an online co-authoring service. Not verified here, but a .docx never needs them, so leave them out. The check below flags them.
- A new part needs an Override in [Content_Types].xml (or a Default for its extension) and a relationship from the part that uses it.

## Check the saved file

Run all of these before you report the edit as done.

1. Run the package and markup checks below. They catch what Word refuses and what Word silently gets wrong.
2. Open the file in Word through COM with DisplayAlerts off when Word is installed. Verified. Documents.Open raised "the file is corrupt" for the file with `<w:t>` inside `<w:del>`. Then read the paragraphs, Revisions.Count and Comments.Count and compare them with what you meant to produce.
3. Render to PDF and look at the pages, as in [automation.md](automation.md).
4. For a redline, pass the original as well. Rejecting every tracked change must give back the original text.

```python
import posixpath, sys, zipfile
from lxml import etree

W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
MC = 'http://schemas.openxmlformats.org/markup-compatibility/2006'
REL = 'http://schemas.openxmlformats.org/package/2006/relationships'
CT = 'http://schemas.openxmlformats.org/package/2006/content-types'
XML_SPACE = '{http://www.w3.org/XML/1998/namespace}space'
w = lambda tag: f'{{{W}}}{tag}'
NS = {'w': W}

def problems(path, original=None, xsd=None):
    out = []
    z = zipfile.ZipFile(path); names = z.namelist()
    out += [f'folder entry in the zip: {n}' for n in names if n.endswith('/')]
    parts = {}
    for n in names:
        if n.endswith('.xml') or n.endswith('.rels'):
            try:
                parts[n] = etree.fromstring(z.read(n))
            except etree.XMLSyntaxError as e:
                out.append(f'{n} is not well formed: {e}')
    ct = parts.get('[Content_Types].xml')
    defaults = {e.get('Extension').lower() for e in ct.iter(f'{{{CT}}}Default')}
    overrides = {e.get('PartName').lstrip('/') for e in ct.iter(f'{{{CT}}}Override')}
    for n in names:
        if not n.endswith('/') and n != '[Content_Types].xml' and n not in overrides \
                and n.rsplit('.', 1)[-1].lower() not in defaults:
            out.append(f'no content type for {n}')
    for n, root in parts.items():
        if n.endswith('.rels'):
            base = posixpath.dirname(posixpath.dirname(n))
            for r in root.iter(f'{{{REL}}}Relationship'):
                t = r.get('Target')
                if r.get('TargetMode') != 'External':
                    target = t.lstrip('/') if t.startswith('/') else posixpath.normpath(posixpath.join(base, t))
                    if target not in names:
                        out.append(f'{n} points at a missing part: {target}')
    doc = parts['word/document.xml']
    for t in doc.iter(w('t')):
        if t.text and t.text != t.text.strip() and t.get(XML_SPACE) != 'preserve':
            out.append(f'w:t with edge spaces lacks xml:space="preserve": {t.text!r}')
    out += [f'w:t inside w:del (use w:delText): {t.text!r}' for t in doc.xpath('.//w:del//w:t', namespaces=NS)]
    out += ['w:instrText inside w:del (use w:delInstrText)' for _ in doc.xpath('.//w:del//w:instrText', namespaces=NS)]
    out += [f'w:delText inside w:ins: {t.text!r}' for t in doc.xpath('.//w:ins//w:delText[not(ancestor::w:del)]', namespaces=NS)]
    marks = (w('ins'), w('del'), w('moveFrom'), w('moveTo'))
    for e in doc.iter(*marks):
        if e.getparent().tag == w('rPr') and any(c.tag not in marks for c in e.itersiblings(preceding=True)):
            out.append(f'{etree.QName(e).localname} in a paragraph mark rPr must come before the formatting')
        if e.get(w('id')) is None or e.get(w('author')) is None:
            out.append(f'{etree.QName(e).localname} without w:id or w:author')
    starts = {e.get(w('id')) for e in doc.iter(w('commentRangeStart'))}
    ends = {e.get(w('id')) for e in doc.iter(w('commentRangeEnd'))}
    refs = {e.get(w('id')) for e in doc.iter(w('commentReference'))}
    out += [f'comment {i} has a start marker and no end' for i in starts - ends]
    out += [f'comment {i} has an end marker and no start' for i in ends - starts]
    comments = parts.get('word/comments.xml')
    known = {c.get(w('id')) for c in comments.iter(w('comment'))} if comments is not None else set()
    out += [f'marker for comment {i} that comments.xml lacks' for i in (starts | ends | refs) - known]
    out += [f'comment {i} has no marker in the text, so Word hides it' for i in known - refs]
    styles = parts.get('word/styles.xml')
    if styles is not None:
        ids = [s.get(w('styleId')) for s in styles.iter(w('style'))]
        out += [f'style id {i} defined {ids.count(i)} times, Word uses only the last' for i in sorted(set(ids)) if ids.count(i) > 1]
    if original:
        def text(root, rejected):
            root = etree.fromstring(etree.tostring(root))
            if rejected:
                for e in root.xpath('.//w:ins|.//w:moveTo', namespaces=NS):
                    if e.getparent().tag != w('rPr'):
                        e.getparent().remove(e)
            path = './/w:t/text()|.//w:delText/text()' if rejected else './/w:t/text()'
            s = ''
            for p in root.iter(w('p')):
                # a rejected inserted paragraph mark joins this paragraph to the next one
                joined = rejected and p.xpath('w:pPr/w:rPr/w:ins|w:pPr/w:rPr/w:moveTo', namespaces=NS)
                s += ''.join(p.xpath(path, namespaces=NS)) + ('' if joined else '\n')
            return s
        before = etree.fromstring(zipfile.ZipFile(original).read('word/document.xml'))
        if text(doc, True) != text(before, False):
            out.append('rejecting all tracked changes does not give the original text, so some edit is untracked')
    if xsd:
        root = etree.fromstring(etree.tostring(doc))
        ignorable = {root.nsmap.get(p) for p in (root.get(f'{{{MC}}}Ignorable') or '').split()}
        for alt in root.xpath('.//mc:AlternateContent', namespaces={'mc': MC}):
            fallback = alt.find(f'{{{MC}}}Fallback'); parent = alt.getparent(); i = parent.index(alt)
            for child in reversed(list(fallback) if fallback is not None else []):
                parent.insert(i, child)
            parent.remove(alt)
        for e in list(root.iter()):
            if not isinstance(e.tag, str):
                continue
            if etree.QName(e).namespace in ignorable:
                e.getparent().remove(e); continue
            for a in list(e.attrib):
                if a.startswith('{') and a[1:].split('}')[0] in ignorable | {MC}:
                    del e.attrib[a]
        schema = etree.XMLSchema(etree.parse(xsd))
        if not schema.validate(root):
            out += [f'schema: {e.message[:160]}' for e in list(schema.error_log)[:10]]
    return out

if __name__ == '__main__':
    args = sys.argv[1:]; xsd = None
    if '--xsd' in args:
        i = args.index('--xsd'); xsd = args[i + 1]; del args[i:i + 2]
    found = problems(args[0], args[1] if len(args) > 1 else None, xsd)
    print('\n'.join(found) or 'no problems found'); sys.exit(1 if found else 0)
```

Run it as `python docx_check.py edited.docx [original.docx] [--xsd wml.xsd]`. Verified with python-docx 1.2 and lxml 6.2 on test files. It flagged every planted mistake: an untracked edit, `<w:t>` inside `<w:del>`, a missing xml:space, a revision mark after the formatting, a comment with no markers, a style id defined twice, a folder entry in the zip, and (with --xsd) a `<w:pStyle>` out of order. It reported nothing for a clean tracked edit, for a python-docx comment, or for a report saved by Word. A whole new paragraph inserted under tracking also passes, because rejecting its inserted paragraph mark joins it to the next one. Verified. Word's Reject All on that file gave back the original two paragraphs, and the checker stayed silent, while the same paragraph added without tracking was flagged.

About the schema check.
- It needs the WordprocessingML schema file wml.xsd from the transitional schemas published with ECMA-376 Part 4 (ISO/IEC 29500-4), with the files it imports in the folders it expects. Without them, skip --xsd and rely on the other checks and on Word.
- Files saved by Word carry extension attributes such as w14:paraId that a plain schema check rejects. The script first drops everything in the namespaces the file lists as ignorable and keeps the fallback of each alternate content block. Verified. A Word-saved report failed the raw schema check on w14:paraId and passed after this step.
- A passing schema check proves the structure only. The `<w:t>` inside `<w:del>` file passed it and Word still refused it, which is why step 2 opens the file in Word.

## Related

- [review-and-forms.md](review-and-forms.md): tracked changes, comments, w:ins w:del markup. The rules for review markup that this page checks.
- [structure.md](structure.md): paragraph properties, tab leaders, styles. What the paragraph and style elements produce on the page.
- [automation.md](automation.md): python-docx, Word COM, read back. The routes to prefer before hand-editing XML, and rendering the result.
- [../spreadsheet/automation.md](../spreadsheet/automation.md): sheet XML, cached values, zipfile. The same unpack and repack for workbooks, and why an edited formula must lose its cached value.
- [../slides/automation.md](../slides/automation.md): pptx, python-pptx, read back. Presentations are the same kind of zip package.
