# Citations and source lists

How to place citations, attribute internal sources, format a bibliography in the common styles, and pull citations out of a document.

Keywords: citation, cite, reference, bibliography, source list, APA, APA 7, IEEE, Chicago, Harvard, MLA, DOI, in-text citation, footnote, attribution, quote, citation extraction, 인용, 출처 표기, 참고문헌, 각주, 레퍼런스, 인용 형식

## Placement

- Put the citation right after the claim it supports.
- One citation can cover a run of sentences from the same source. "Revenue grew, costs fell and margin improved (Q4 financial report)." Citing each of those three sentences separately is over-citing; citing none is under-citing.
- When a whole section comes from one source, say so once at the top of the section.
- Several sources for one claim go together in one parenthesis.
- Data tables carry a "Source." line under the table.
- Mark direct quotes with quotation marks, or as a block quote for longer passages, with the location (page, section, timestamp).
- Note superseded sources. "The original design (API spec v1, last updated January 2024) was replaced by API spec v2."
- End with a source list that contains every source cited and nothing that was not cited. Group long lists into primary sources, supporting research and background.
- Use one style for the whole document.

## Attributing internal sources

For material from inside an organization, a reader needs enough to find it again.

| Source kind | Include |
| --- | --- |
| Chat | Tool, channel name, thread or message date, author when it matters |
| Email | Subject line, sender, date |
| Document or file | Title, location or folder, last modified date, the section or row |
| Tracker | Task or ticket title or ID, status, date |
| Meeting | Meeting name, date, the notes or transcript and timestamp |
| CRM record | Record name, field, as read, with a link to the record |

Example source list entries.

- Chat, engineering channel, thread of 14 January, the initial decision discussion
- Email, "API decision" from the tech lead, 15 January, formal confirmation
- Doc, "API design v3", last modified 15 January, updated section 2

Use only links the tool returned for that item. Never build a link by guessing a host from an email domain or a tenant name. If no link came back, write the source in words. "Not queried" and "blank" are different, so say which when a field is empty.

## Choosing a style

| Field or setting | Style |
| --- | --- |
| Social sciences, business, psychology, internal business and product research | APA 7 (the default here) |
| Engineering, computer science, technical work | IEEE |
| Humanities, history | Chicago notes and bibliography |
| Arts and humanities | MLA 9 |
| UK and Australian academic work | Harvard |

## Style quick reference

The examples below use invented works. Style guides set page ranges with an en dash; a hyphen is shown here.

APA 7.
- Journal article. Author, A. A., & Author, B. B. (Year). Title of article. *Journal Name*, *volume*(issue), pages. https://doi.org/xx.xxxx/xxxx
- Example. Kim, J., & Park, S. (2023). Release cadence and defect rates in mobile teams. *Journal of Software Practice*, *12*(3), 45-62. https://doi.org/10.1234/jsp.2023.045
- Book. Author, A. A. (Year). *Title of work: Subtitle in sentence case*. Publisher.
- Web page. Author, A. A. (Year, Month Day). *Title of page*. Site Name. URL
- In text. Parenthetical (Kim & Park, 2023), narrative Kim and Park (2023), three or more authors (Lee et al., 2022).

IEEE.
- Pattern. [N] A. Author, "Title of article," *Abbrev. Journal*, vol. X, no. Y, pp. Z-Z, Mon. Year, doi: xx.
- Conference paper. [2] A. Author, B. Author, and C. Author, "Title," in *Proc. Conference Name*, Year, pp. Z-Z.
- Book. [3] A. Author, *Title of Book*. City, Country: Publisher, Year.
- In text. Numbered in order of first citation, "as shown in [1]", ranges as [5]-[7].

Chicago notes and bibliography.
- Footnote. 1. First Last, *Title of Book* (Place: Publisher, Year), page.
- Footnote for an article. 2. First Last, "Title of Article," *Journal* Volume, no. Issue (Year): pages.
- Bibliography. Last, First. *Title of Book*. Place: Publisher, Year.

Harvard.
- Book. Author, A.A. (Year) *Title of book*. Edition. Place: Publisher.
- Article. Author, A.A. (Year) 'Title of article', *Journal*, Volume(Issue), pp. X-Y.
- In text. (Kim and Park, 2023).

MLA 9.
- Book. Last, First. *Title of Book*. Publisher, Year.
- Article. Last, First. "Title of Article." *Journal*, vol. X, no. Y, Year, pp. Z-Z.
- In text. (Kim and Park 45).

Formatting rules change between editions. For a formal submission, check the current official guide or the venue's author instructions, and use a reference manager such as Zotero to generate the entries from DOIs.

## Extracting citations from a document

1. Find the candidates. DOIs (they start with "10." then a registrant code, a slash and a suffix), URLs, author-year citations such as (Kim & Park, 2023), and numbered references such as [3] or [5-7].
2. Deduplicate. The same work cited many times is one entry.
3. Catch what the pattern missed by reading the reference section by hand.
4. Classify each as primary (original research or data), secondary (reviews, meta-analyses, commentary) or tertiary (textbooks, encyclopedias).
5. Format in the requested style, APA 7 by default, with the tier as a tag.
6. Flag missing fields (year, author, title) as "not stated". Never invent them.
7. Check that the count of extracted works matches the count in your bibliography, and explain any gap.

A small extractor, tested with Python 3.12, to run outside the plugin folder.

```python
import re, sys, json

DOI = re.compile(r'\b10\.\d{4,9}/[^\s"<>]+', re.I)
URL = re.compile(r'https?://[^\s<>"\)\]]+')
AUTHOR_YEAR = re.compile(r"\(([A-Z][A-Za-z'-]+(?: et al\.)?(?:,? (?:and|&) [A-Z][A-Za-z'-]+)?),? (\d{4}[a-z]?)\)")
NUMBERED = re.compile(r'\[(\d+(?:\s*[-,]\s*\d+)*)\]')

def extract(text):
    found = {
        'doi': sorted({d.rstrip('.,;') for d in DOI.findall(text)}),
        'url': sorted({u.rstrip('.,;') for u in URL.findall(text)}),
        'author_year': sorted({f'{a}, {y}' for a, y in AUTHOR_YEAR.findall(text)}),
        'numbered': sorted(set(NUMBERED.findall(text))),
    }
    found['total'] = sum(len(v) for v in found.values())
    return found

text = open(sys.argv[1], encoding='utf-8').read()
print(json.dumps(extract(text), indent=2))
```

It finds candidates only. A DOI inside a URL shows up in both lists, and author-year citations with three named authors or page numbers are missed, so the manual pass in step 3 is required.

## Validation checklist

- Every key claim has a citation.
- Every cited source is in the source list, and every listed source is cited.
- Each citation, when followed, lands on the thing itself and not on a write-up of it. Open two or three at random to check.
- Quotes match the source word for word, with location.
- Numbers match the source with unit and period.
- Outdated or superseded sources are marked.
- Data tables name their source.
- One style throughout.

## Related

- [source-evaluation.md](source-evaluation.md) shares primary source and provenance. It decides which sources deserve a citation.
- [summarizing-sources.md](summarizing-sources.md) shares quotes and page references. It anchors findings to locations in one source.
- [brief-templates.md](brief-templates.md) shares the sources section. Every template ends with one.
- [literature-review.md](literature-review.md) shares academic references. It covers finding and organizing scholarly papers.
