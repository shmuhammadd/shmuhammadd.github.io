#!/usr/bin/env python3
"""Add new papers from the ACL Anthology and arXiv to _bibliography/papers.bib.

Run by .github/workflows/update-publications.yml, which opens a pull request with the result.
Prints a Markdown summary of what changed. Usage: update_publications.py [papers.bib] [skip_ids.txt]
"""
import html, re, sys, time, unicodedata, urllib.request

BIB = sys.argv[1] if len(sys.argv) > 1 else "_bibliography/papers.bib"
SKIP = sys.argv[2] if len(sys.argv) > 2 else "_bibliography/skip_ids.txt"
ME = "Muhammad, Shamsuddeen Hassan"
ACL_PAGE = "https://aclanthology.org/people/shamsuddeen-hassan-muhammad/"
ARXIV_API = ("https://export.arxiv.org/api/query?search_query=au:%22Shamsuddeen+Hassan+Muhammad%22"
             "&max_results=300&sortBy=submittedDate&sortOrder=descending")
# venue badge by the middle part of an Anthology ID; anything else gets the part in capitals
ABBR = {"findings": "Findings", "semeval": "SemEval", "africanlp": "AfricaNLP", "winlp": "WiNLP",
        "loreslm": "LoResLM", "ijcnlp": "AACL"}
ORDER = ["abbr", "author", "title", "journal", "booktitle", "volume", "pages", "address", "year",
         "pdf", "html", "arxiv", "selected", "note"]


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "publication-list-updater"})
    for wait in (0, 5, 20):
        time.sleep(wait)
        try:
            return urllib.request.urlopen(req, timeout=60).read().decode("utf8")
        except Exception as e:
            err = e
    raise SystemExit(f"could not fetch {url}: {err}")


def norm(s):
    s = unicodedata.normalize("NFKD", html.unescape(re.sub(r"\\.|[{}]", "", s))).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()


def field(b, k):
    """Value of BibTeX field k, with balanced braces or quotes."""
    m = re.search(r"(?<![A-Za-z])" + k + r'\s*=\s*(["{])', b)
    if not m:
        return ""
    q, i, depth, out = m.group(1), m.end(), 0, []
    while i < len(b):
        c = b[i]
        if c == "\\":
            out.append(b[i:i + 2]); i += 2; continue
        if c == "{":
            depth += 1
        elif c == "}":
            if q == "{" and depth == 0:
                break
            depth -= 1
        elif c == '"' and q == '"' and depth == 0:
            break
        out.append(c); i += 1
    return " ".join("".join(out).split())


def me(name):
    return ME if "Muhammad" in name and "Shamsuddeen" in name else name


def render(d, keys):
    first = d["author"].split(" and ")[0]
    last = first.split(",")[0] if "," in first else first.split()[-1]
    word = norm(d["title"]).title().replace(" ", "")[:24]
    key = re.sub(r"[^A-Za-z]", "", norm(last).title()) + d["year"] + "_" + word
    while key in keys:
        key += "b"
    keys.add(key)
    for f in ("title", "booktitle", "journal"):
        if f in d:
            d[f] = re.sub(r"(?<!\\)([&%#])", r"\\\1", d[f])
    body = ",\n".join(f"  {k:<12} = {{{d[k]}}}" for k in ORDER if d.get(k))
    return f"@{d['type']}{{{key},\n{body}\n}}\n\n"


text = open(BIB, encoding="utf8").read()
try:
    skip = set(re.findall(r"^[^#\s]+", open(SKIP, encoding="utf8").read(), re.M))
except FileNotFoundError:
    skip = set()
parts = re.split(r"(?m)^(?=@)", text)
head, entries = parts[0], parts[1:]
titles = {norm(field(e, "title")): i for i, e in enumerate(entries)}
keys = {e.split("{", 1)[1].split(",")[0] for e in entries}
new, log = [], []

# 1. ACL Anthology: every paper on the author page that the list does not link yet
for aid in sorted(set(re.findall(r'href="?/(\d{4}\.[a-z0-9-]+\.\d+)/', get(ACL_PAGE)))):
    if f"aclanthology.org/{aid}" in text or aid in skip:
        continue
    b = get(f"https://aclanthology.org/{aid}.bib")
    venue = aid.split(".")[1].split("-")[0]
    d = dict(type="article" if field(b, "journal") else "inproceedings", abbr=ABBR.get(venue, venue.upper()),
             author=" and ".join(me(a.strip()) for a in re.split(r"\s+and\s+", field(b, "author"))),
             title=field(b, "title"), pdf=f"https://aclanthology.org/{aid}.pdf", html=f"https://aclanthology.org/{aid}/")
    for k in ("journal", "booktitle", "volume", "pages", "address", "year"):
        if field(b, k):
            d[k] = field(b, k)
    if f'"{d["abbr"]}":' not in open("_data/venues.yml", encoding="utf8").read():
        log.append(f"- `{d['abbr']}` is a new venue: add it to `_data/venues.yml` so the page statistics count it.")
    i = titles.get(norm(d["title"]))
    if i is not None and field(entries[i], "abbr") != "arXiv":
        log.append(f"- Skipped `{aid}`: *{field(b, 'title')}* is already listed at {field(entries[i], 'abbr')}.")
        continue
    if i is not None:  # the preprint is now published: replace it, keep its arXiv id and flags
        for k in ("arxiv", "selected", "note"):
            if field(entries[i], k):
                d[k] = field(entries[i], k)
        keys.discard(entries[i].split("{", 1)[1].split(",")[0])
        entries[i] = render(d, keys)
        log.append(f"- **Published**: *{field(b, 'title')}* moved from arXiv to {d['abbr']} {d['year']} (`{aid}`).")
    else:
        new.append(render(d, keys))
        titles[norm(d["title"])] = -1
        log.append(f"- **New at {d['abbr']} {d['year']}**: {field(b, 'title')} (`{aid}`). "
                   "If an arXiv entry with an older title exists, delete it.")

# 2. arXiv: preprints whose id and title are both absent from the list
for e in get(ARXIV_API).split("<entry>")[1:]:
    xid = re.search(r"<id>.*?abs/([0-9.]+)", e).group(1)
    title = " ".join(html.unescape(re.search(r"<title>(.*?)</title>", e, re.S).group(1)).split())
    names = [html.unescape(n) for n in re.findall(r"<name>(.*?)</name>", e)]
    if xid in text or xid in skip or norm(title) in titles or not any(me(n) == ME for n in names):
        continue
    d = dict(type="article", abbr="arXiv", author=" and ".join(me(n) for n in names), title=title,
             journal="arXiv preprint", year=re.search(r"<published>(\d{4})", e).group(1),
             pdf=f"https://arxiv.org/pdf/{xid}", arxiv=xid)
    new.append(render(d, keys))
    titles[norm(title)] = -1
    log.append(f"- **New preprint**: {title} (arXiv:{xid}).")

if log:
    out = head + "".join(new) + "".join(entries)
    assert out.count("{") == out.count("}"), "unbalanced braces in generated BibTeX"
    if new or out != text:
        open(BIB, "w", encoding="utf8").write(out)
    print("Weekly check of the ACL Anthology author page and arXiv.\n")
    print("\n".join(log))
    print(f"\nCheck each paper is yours before merging. To stop a wrong paper coming back, "
          f"add its id on a line of `{SKIP}`.")
