"""Writes the text of the lab pages to src/pages/labs/content/*.json from a checkout of the labs repository.

    pip install -r scripts/labs/requirements.txt
    python scripts/labs/build_content.py PATH/TO/is459_labs

Lab pages come from each labs/lessonNN/README.md and the step scripts' docstrings, the guides from docs/,
the sample output (values already blanked) and diagrams from the checkout's site/ folder. Nothing is
written twice: change the labs, then run this again. It stops if a page breaks a rule (see check()).
"""
import hashlib
import html
import json
import re
import sys
from pathlib import Path

from markdown_it import MarkdownIt

if len(sys.argv) != 2:
    sys.exit(__doc__)
ROOT = Path(sys.argv[1]).resolve()
SITE, OUT = ROOT / "site", Path(__file__).resolve().parents[2] / "src/pages/labs/content"
DONE = []
REPO = "https://github.com/maruthiprithivi/is459_labs"
MD = MarkdownIt("commonmark", {"html": True}).enable("table")
ICONS = json.loads((SITE / "design/icons/icons.json").read_text(encoding="utf-8"))["icons"]
esc = html.escape

PAGES = {"docs/SETUP.md": "/setup", "docs/TROUBLESHOOTING.md": "/fix", "docs/LEARNING-PATH.md": "/learning-path", "README.md": "/"}
# (file, section heading) that a page needs and the Markdown must keep
QUESTIONS = "Lab questions"

# Short names for the cells of the course log. A new week falls back to its full title.
SHORT = {2: "Collect data from a real API", 3: "Queues and a landing zone", 4: "Data lake to star schema", 7: "Kafka groups and failures"}
# The browser exercises live in playground/ and are linked only when that folder exists.
EXERCISES = {6: ("/exercises/hdfs", "Stop a DataNode in your browser"), 7: ("/exercises/kafka", "Run a small Kafka in your browser")}


# Lines in the READMEs and docstrings that give away a lab question, and what the website says instead.
WITHHOLD = {int(n): rules for n, rules in json.loads((ROOT / "site/withhold.json").read_text(encoding="utf-8")).items()}


def withhold(n, text):
    for pattern, new in WITHHOLD.get(n, []):
        text = re.sub(pattern, lambda _: new, text)
    return text


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def slug(heading):
    """GitHub's heading anchor, as in tools/check_links.py."""
    h = re.sub(r"[`*_]", "", heading.strip().lower())
    return re.sub(r"[^\w\- ]", "", h).replace(" ", "-")


def icon(name):
    inner = ICONS[name]["inner"].replace("TINT", "var(--pale)").replace("INK", "var(--ink)")
    return f'<svg viewBox="0 0 48 48" aria-hidden="true">{inner}</svg>'


# ---- macOS and Windows -------------------------------------------------------------------------

def to_win(cmd):
    return cmd.replace("./lab.sh", ".\\lab.ps1").replace("bash lab.sh", ".\\lab.ps1")


def both(mac, win, tag="code"):
    if mac == win:
        return f"<{tag}>{esc(mac)}</{tag}>"
    return f'<{tag} class="only-mac">{esc(mac)}</{tag}><{tag} class="only-win">{esc(win)}</{tag}>'


def launcher(cmd):
    """The long docker command for a step is the same as the launcher's short one."""
    return re.sub(r"docker compose exec lab python labs/lesson0?(\d+)/step(\d+)_\w+\.py", r"./lab.sh step \1 \2", cmd)


def strip(cell):
    return cell.strip().strip("`")


def merge_os_tables(text):
    """A table with a macOS and a Windows column becomes one command column that follows the switch."""
    def table(m):
        rows = [[c.strip() for c in re.split(r"(?<!\\)\|", r.strip().strip("|"))] for r in m.group().strip().splitlines()]
        mac = next((i for i, c in enumerate(rows[0]) if "macOS" in c), None)
        win = next((i for i, c in enumerate(rows[0]) if "Windows" in c), None)
        if mac is None or win is None:
            return m.group()
        if len(rows[0]) == 2:
            return "\n" + "\n".join(f"```os\n{strip(r[mac])}\n===\n{strip(r[win])}\n```" for r in rows[2:]) + "\n"
        out = []
        for i, r in enumerate(rows):
            cell = "Command" if i == 0 else "---" if i == 1 else f"\ue000{strip(r[mac])}\ue001{strip(r[win])}\ue002"
            out.append("| " + " | ".join(cell if j == mac else c for j, c in enumerate(r) if j != win) + " |")
        return "\n".join(out) + "\n"
    return re.sub(r"(?:^\|.*\|[ ]*\n?){2,}", table, text, flags=re.M)


def os_marks(text):
    """`./lab.sh x` (Windows: `.\\lab.ps1 x`) and a lone `./lab.sh x` both follow the switch."""
    text = re.sub(r"`docker compose exec lab python labs/lesson[^`\n]*`", lambda m: launcher(m[0]), text)
    text = re.sub(r"`(\./lab\.sh[^`]*)` \(Windows: `(\.\\lab\.ps1[^`]*)`\)", "\ue000\\1\ue001\\2\ue002", text)
    return re.sub(r"`(\./lab\.sh [^`]*)`", lambda m: f"\ue000{m[1]}\ue001{to_win(m[1])}\ue002", text)


def command(mac, win=None, note=""):
    win = to_win(mac) if win is None else win
    return (f'<div class="term-box"><div class="cmd">{both(mac, win)}<button class="btn copy">Copy</button></div>{note}</div>')


def fence(token):
    code, lang = token.content.rstrip("\n"), token.info.strip()
    if lang == "mermaid":
        return ""
    if lang == "os":
        mac, win = code.split("\n===\n")
        return command(mac, win)
    if lang == "text":
        code = re.sub(r"[ ]*\(Windows:[^)\n]*\)", "", code)
        return f'<pre class="plain" tabindex="0">{both(code, to_win(code), "span")}</pre>' if "lab.sh" in code else f'<pre class="plain" tabindex="0">{esc(code)}</pre>'
    lines = [launcher(x) for x in re.sub(r"[ ]*\\\n[ ]*", " ", code).split("\n")]    # one line per command
    lines = [re.sub(r"\s+# Windows:.*", "", x) for x in lines]
    if lang == "ini" or any(x.startswith("#") for x in lines):
        return f'<pre class="plain" tabindex="0">{esc(code)}</pre>'
    return "".join(command(x) for x in lines if x.strip())


# ---- Markdown to HTML --------------------------------------------------------------------------

def link(href, src):
    """A link between Markdown files becomes a link between pages, or to GitHub if there is no page."""
    if re.match(r"(https?:|mailto:)", href):
        return href
    path, _, anchor = href.partition("#")
    if not path:
        return href
    target = (ROOT / src).parent.joinpath(path).resolve().relative_to(ROOT).as_posix()
    page = PAGES.get(target)
    lab = re.fullmatch(r"labs/lesson(\d+)(?:/README\.md)?", target)
    if lab:
        page = f"/labs/week-{int(lab[1])}"
    if page:
        return page + (f"#{anchor}" if anchor else "")
    kind = "tree" if (ROOT / target).is_dir() else "blob"
    return f"{REPO}/{kind}/main/{target}" + (f"#{anchor}" if anchor else "")


NAMES = {"TROUBLESHOOTING.md": "Fix a problem", "LEARNING-PATH.md": "The learning path", "SETUP.md": "Set up your laptop"}


def autolink(page):
    """Bare addresses become links, except inside code and existing links."""
    parts = re.split(r"(<a .*?</a>|<code.*?</code>|<pre.*?</pre>|<[^>]+>)", page, flags=re.S)
    return "".join(x if x.startswith("<") else re.sub(r"https?://[^\s<)]*[^\s<).,]", lambda m: f'<a href="{m[0]}">{m[0]}</a>', x) for x in parts)


def finish(page, src):
    page = re.sub(r"\ue000(.*?)\ue001(.*?)\ue002", lambda m: both(html.unescape(m[1]), html.unescape(m[2])), page, flags=re.S)
    page = re.sub(r'<a href="([^"]*)"', lambda m: f'<a href="{esc(link(html.unescape(m[1]), src))}"', page)

    page = re.sub(r">([A-Z-]+\.md)</a>", lambda m: f">{NAMES.get(m[1], m[1])}</a>", autolink(page))

    def table(m):
        heads = [re.sub("<.*?>", "", h) for h in re.findall(r"<th[^>]*>(.*?)</th>", m[0], re.S)]
        n = iter(range(10 ** 6))

        def cell(_):
            label = heads[next(n) % len(heads)]
            return f'<td data-l="{label}">' if label else '<td class="wide">'
        return re.sub(r"<td[^>]*>", cell, m[0]).replace("<table>", '<table class="tabl stack">')
    return re.sub(r"<table>.*?</table>", table, page, flags=re.S)


def md(text, src):
    text = os_marks(merge_os_tables(re.sub(r"<!--.*?-->", "", text, flags=re.S)))
    tokens = MD.parse(text)
    for i, t in enumerate(tokens):
        if t.type == "fence":
            t.type, t.content = "html_block", fence(t) + "\n"
        elif t.type == "heading_open":
            t.attrSet("id", slug(tokens[i + 1].content))
        elif t.type == "inline":
            for c in t.children or []:
                if c.type == "code_inline":
                    c.content = launcher(c.content)
    return finish(MD.renderer.render(tokens, MD.options, {}), src)


def inline(text, src):
    return re.sub(r"^<p>|</p>\s*$", "", md(text, src).strip())


def sections(text):
    """{heading: body} for the ## headings; the text before the first one is under ''."""
    parts = re.split(r"^## (.+)$", text, flags=re.M)
    return {"": parts[0], **{parts[i].strip(): parts[i + 1].strip() for i in range(1, len(parts), 2)}}


# ---- Diagrams ----------------------------------------------------------------------------------

def svg(name, src):
    path = SITE / f"diagrams/{name}.svg"
    source = re.search(r"```mermaid\n(.*?)\n```", src, re.S)[1]
    drawing = path.read_text(encoding="utf-8") if path.exists() else ""
    if f'data-source="{hashlib.sha256(source.encode()).hexdigest()[:12]}"' not in drawing:
        sys.exit(f"{path.relative_to(ROOT)} is missing or older than its diagram. Run tools/site_diagrams.mjs (its first lines say how).")
    return drawing.strip()


def graph(src):
    """The nodes and arrows of a Mermaid flowchart: ({id: label}, [(from, label, to)])."""
    source = re.search(r"```mermaid\n(.*?)\n```", src, re.S)[1]
    names, edges = {}, []
    shape = r'(\w+)(?:\[\[|\[\(|\(\[|\[|\()"(.*?)"(?:\]\]|\)\]|\]\)|\]|\))'
    for line in source.splitlines()[1:]:
        for m in re.finditer(shape, line):
            names[m[1]] = m[2]
        line = re.sub(shape, r"\1", line).strip()
        if line.startswith("subgraph") or not re.search(r"--|-\.", line):
            continue
        bits = re.split(r'\s*(?:--\s*"(.*?)"\s*-->|--\s*(\w+)\s*-->|-\.\s*"(.*?)"\s*\.->|-\.->|-->|---)\s*', line)
        ends, labels = bits[0::4], [a or b or c or "" for a, b, c in zip(bits[1::4], bits[2::4], bits[3::4])]
        for a, label, b in zip(ends, labels, ends[1:]):
            edges += [(x.strip(), label, y.strip()) for x in a.split("&") for y in b.split("&")]
    return names, edges


def label(text):
    first, *rest = re.split(r"<br/?>", text)
    first = re.sub(r"^\d+ · ", "", first)
    return f"<b>{esc(html.unescape(first))}</b>" + (f"<span>{esc(html.unescape(' '.join(rest)))}</span>" if rest else "")


def flow(src, steps):
    """What each step reads and what it calls or makes, as rows that also work on a phone."""
    names, edges = graph(src)
    rows = []
    for n in steps:
        me = f"s{n}"
        if me not in names:
            continue
        takes = [names[a] for a, _, b in edges if b == me and a in names]
        gives = [(names[b], how) for a, how, b in edges if a == me and b in names]
        col = lambda title, items: f"<div><small>{title}</small>" + "".join(f'<p class="thing">{i}</p>' for i in items) + "</div>" if items else "<div></div>"
        rows.append(f'<li>{col("Reads", [label(t) for t in takes])}<div class="does"><small>Step {n}</small><p>{label(names[me])}</p></div>'
                    + col("Calls or makes", [label(t) + (f"<em>{esc(how)}</em>" if how else "") for t, how in gives]).replace("<br/>", " ").replace("&lt;br/&gt;", " ") + "</li>")
    return f'<ol class="flowrows">{"".join(rows)}</ol>'


# ---- Page shell --------------------------------------------------------------------------------

SWITCH = ('<div class="seg" role="group" aria-label="Your laptop"><button type="button" data-set-os="mac" aria-pressed="false">macOS</button>'
          '<button type="button" data-set-os="win" aria-pressed="false">Windows</button></div>')


def write(name, title, body, about=""):
    DONE.append((name, dict(title=title, about=about or title, html=body)))


def opening(crumb, title, lead):
    return f'<div class="wrap open"><p class="crumb muted">{crumb}</p><h1>{title}</h1><div class="lead muted">{lead}</div>'


# ---- Moving figures ----------------------------------------------------------------------------

def figure(name):
    """Where the lab page puts the shared moving figure (src/pages/motion/Figure.jsx)."""
    return f'<div class="wrap labs-figure" data-figure="{name}"></div>'


# ---- Lab pages ---------------------------------------------------------------------------------

def weeks():
    """What the pages need to know about each week, from its README and its scripts."""
    stories = {int(m[1]): (m[2], m[3]) for m in re.finditer(r"^\| (\d+) \| \[(.+?)\]\(labs/lesson\d+/README\.md\) \| (.+?) \|$", read("README.md"), re.M)}
    out = []
    for folder in sorted((ROOT / "labs").glob("lesson*")):
        n, src = int(folder.name[6:]), f"labs/{folder.name}/README.md"
        text = read(src)
        title = stories[n][0] if n in stories else re.match(r"# .*?: (.+)", text)[1]
        secs = sections(text)
        path = next(v for k, v in secs.items() if k.startswith("The in-class path"))
        rows = {int(m[1]): (m[2], m[3]) for m in re.finditer(r"^\| (\d+) · (.+?) \| `.+?` \| (\d+) \|", path, re.M)}
        steps = {}
        for f in sorted(folder.glob("step*_*.py")):
            steps[int(re.match(r"step(\d+)", f.name)[1])] = f
        text, path = withhold(n, text), withhold(n, path)
        secs = {k: withhold(n, v) for k, v in secs.items()}
        out.append(dict(n=n, src=src, text=text, title=title, story=stories.get(n, ("", ""))[1], secs=secs, path=path, rows=rows, steps=steps,
                        need=[s for s in steps if s in rows]))
    return out


def codes(text):
    """Escape a docstring's text, setting file names and column names as code and a leading term in bold."""
    text = re.sub(r"^(\S.*?)\s{2,}(?=\S)", "\ue003\\1\ue004: ", text)
    text = re.sub(r"(?<![\w/`])(?:[\w./-]+\.(?:py|jsonl?|csv|parquet)|\w+_\w+)\b", lambda m: f"<code>{m[0]}</code>", esc(text, quote=False))
    return text.replace("\ue003", "<b>").replace("\ue004", "</b>")


def docstring(f, n):
    """(title, paragraphs as HTML) from the script itself."""
    doc = re.match(r'\s*"""(.*?)"""', f.read_text(encoding="utf-8"), re.S)[1].replace("\\\\", "\\")
    first, _, rest = withhold(n, doc).partition("\n")
    title = re.sub(r"^Step \d+ · |\s*\(about .*?\)", "", first)
    out = []
    for block in re.split(r"\n\s*\n", rest.strip("\n")):
        if re.match(r"\s*(Run:|Start )", block):
            continue
        lines = [x for x in block.split("\n") if not re.match(r"Run:", x)]
        text, drawn = [], []
        for x in lines:
            (drawn if x.startswith("  ") else text).append(x)
        if text:
            out.append("<p>" + codes(" ".join(text)) + "</p>")
        if drawn and "\\" in "".join(drawn):
            out.append(f'<pre class="plain" tabindex="0">{esc(chr(10).join(drawn))}</pre>')
        elif drawn:                                         # a list: one item per line, wrapped lines joined
            depth = min(len(x) - len(x.lstrip()) for x in drawn)
            items = []
            for x in drawn:
                if len(x) - len(x.lstrip()) == depth or not items:
                    items.append(x.strip())
                else:
                    items[-1] += " " + x.strip()
            out.append('<ul class="b">' + "".join(f"<li>{codes(re.sub(r'^(?:[-]|[0-9]+[.])[ ]+', '', i))}</li>" for i in items) + "</ul>")
    return title, "".join(out)


def output(n, s):
    path = SITE / f"output/week{n}-step{s}.txt"
    if not path.exists():
        sys.exit(f"No sample output for week {n} step {s}. Run: python tools/site_output.py {n}")
    shown = re.sub("▒+", '<u aria-label="your value">00000</u>', esc(path.read_text(encoding="utf-8").strip("\n")))
    return f'<pre tabindex="0" role="region" aria-label="Shape of the output, values blanked">{shown}</pre>'


def fold(title, body, open_=False, id_="", note=""):
    """A closed box with a short title. Everything a page does not need at first sight goes in one."""
    attrs = (f' id="{id_}"' if id_ else "") + (" open" if open_ else "")
    extra = f"<small>{note}</small>" if note else ""
    return f'<details class="labs-fold"{attrs}><summary><span>{title}</span>{extra}</summary><div class="labs-in">{body}</div></details>'


def card(number, title, body, note="", id_="", mark="", open_=False):
    """A numbered step that opens. The number square turns solid when the step is finished."""
    attrs = (f' id="{id_}"' if id_ else "") + (f' data-mark="{mark}"' if mark else "") + (" open" if open_ else "")
    extra = f"<small>{note}</small>" if note else ""
    return f'<details class="labs-card"{attrs}><summary><i>{number}</i><span>{title}</span>{extra}</summary><div class="labs-in">{body}</div></details>'


def picture(src, s):
    """What one step reads, and what it calls or makes, as a row of boxes and arrows."""
    names, edges = graph(src)
    me = f"s{s}"
    if me not in names:
        return ""

    def short(text):
        first = re.split(r"<br/?>", text)[0]
        return esc(html.unescape(re.sub(r"^\d+ · ", "", first)))

    def column(title, items):
        if not items:
            return ""
        return f"<div><small>{title}</small>" + "".join(f"<p>{short(x)}</p>" for x in items) + "</div>"

    takes = column("Reads", [names[a] for a, _, b in edges if b == me and a in names])
    gives = column("Calls or makes", [names[b] for a, _, b in edges if a == me and b in names])
    arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>'
    me_box = f'<div class="labs-me"><small>Step {s}</small><p>{short(names[me])}</p></div>'
    return '<div class="labs-flow">' + (takes + arrow if takes else "") + me_box + (arrow + gives if gives else "") + "</div>"


def step(w, s):
    title, about = docstring(w["steps"][s], w["n"])
    named = next((v for k, v in w["secs"].items() if k.startswith(f"Step {s} ·")), None)
    mac = f"./lab.sh step {w['n']} {s}"
    if s in w["rows"]:
        title = w["rows"][s][0]
    if named is not None:                                   # the README explains this step itself
        if s not in w["rows"]:
            title = re.sub(r"^Step \d+ · ", "", next(k for k in w["secs"] if k.startswith(f"Step {s} ·")))
        first = re.search(r"```bash\ndocker compose exec lab python (.+?)\n```\n?", named)
        extra = re.search(r"\.py( .+)", first[1])
        mac += extra[1] if extra else ""
        named = named.replace(first[0], "", 1)
        think = re.search(r"\*\*Question \d+\.\*\* (.+)", named)
        about = md(re.sub(r"\*\*Question \d+\.\*\* .+", "", named), w["src"])
        if think:
            about += f'<div class="note">{icon("lightbulb")}<p>{inline(think[1], w["src"])}</p></div>'
    when = f"about {w['rows'][s][1]} min" if s in w["rows"] else "homework"
    foot = "Shape only. Your own values go in the gaps."
    if (w["n"], s) == (2, 1):
        foot += " Recorded with --replay: yours is live, unless the API can’t be reached."
    if (w["n"], s) == (3, 2):
        foot += " Recorded with --mock. With MongoDB running, the first line says you are connected."
    body = (picture(w["text"], s) + command(mac)
            + fold("What this step does", about)
            + fold("What you should see", f'<div class="term-box">{output(w["n"], s)}<p>{foot}</p></div>')
            + f'<button class="btn" data-step="{w["n"]}-{s}">Mark as finished</button>')
    return card(s, inline(title, w["src"]), body, note=when, id_=f"step-{s}", mark=f'{w["n"]}-{s}')


def fixes(w):
    table = re.findall(rf"^\| {w['n']} \| (.+?) \| (.+?) \|$", sections(read("docs/TROUBLESHOOTING.md"))["Week-specific"], re.M)
    src = "docs/TROUBLESHOOTING.md"
    own = "".join(f"<details><summary>{inline(a, src)}</summary><p>{inline(b, src)}</p></details>" for a, b in table)
    return ('<details open><summary>I don’t know what’s wrong</summary><p>Run the doctor. It checks Docker, memory, ports and the simulator. '
            f'Read it from the top and fix the first problem you see.</p>{command("./lab.sh doctor")}</details>{own}'
            '<p class="after"><a href="/fix">Search all the fixes</a></p>')


def first_sentence(text):
    return re.split(r"(?<=[.!?])\s+(?=[A-Z])", text.strip())[0]


def next_step(to, title, also=None):
    """The same markup as NextStep in src/shared/cards.jsx."""
    other = f'<a class="btn" href="{also[0]}">{also[1]}</a>' if also else ""
    return f'<nav class="wrap cards-next" aria-label="Next"><a class="btn main" href="{to}">{title}</a>{other}</nav>'


def lab_page(w, everyone):
    n, src, secs = w["n"], w["src"], w["secs"]
    intro = re.sub(r"^# .+\n", "", secs[""]).strip()
    story = re.search(r"\*\*Use case\.\*\* (.+)", intro)[1]
    rest = intro.replace(re.search(r".*\*\*Use case\.\*\* .+", intro)[0], "")
    time = re.search(r"\*\*Time:\*\* .*", rest)
    rest = rest.replace(time[0], "").strip()
    need = re.search(r"\*\*You need:\*\* (.+)", time[0])[1]
    same = {2: ("Everyone’s numbers match", "Except step 1, which is live"), 5: ("Same data for everyone", "Timings depend on your laptop")}.get(
        n, ("Everyone’s numbers match", "The data comes from a fixed seed"))
    mins = sum(int(m) for _, m in w["rows"].values())
    lead = inline(w["story"].rstrip(".") + "." if w["story"] else first_sentence(story), src)
    body = [f'<div class="wrap open small-open"><p class="crumb muted"><a href="/labs">Labs</a>, week {n}</p><h1>{esc(w["title"])}</h1>'
            f'<p class="lead muted">{lead}</p><p class="labs-meta">{len(w["need"])} steps in class, about {mins} minutes</p></div>',
            f'<div class="tint"><div class="wrap bar">{SWITCH}<div class="prog" data-prog="{n}" data-all="{json.dumps(w["need"])}" role="status"></div></div></div>',
            figure(f"week-{n}")]

    rows = re.findall(r"^\| \*\*(.+?)\*\* \| (.+?) \|$", secs.get("How this week connects", ""), re.M)
    links = "".join(f"<div><dt>{k}</dt><dd>" + "".join(f"<p>{inline(x, src)}</p>" for x in v.split("<br>")) + "</dd></div>" for k, v in rows)
    start = "./lab.sh start 3" if n == 3 else "./lab.sh start"
    rest = rest.replace("docker compose --profile week03 pull\ndocker compose --profile week03 up -d", "./lab.sh start 3")
    need = need.replace("(see the main README)", "([first time? set it up](../../docs/SETUP.md))")
    if "For MongoDB" in need:
        need = "the lab container running. The command below also starts MongoDB, a separate download of about 300 MB, so run it once before class."
        rest = re.sub(r"```bash.*?```", "", rest, flags=re.S).strip()
    about = (f'<p>{inline(story, src)}</p><p>You need {inline(need, src)}</p>{md(rest, src)}'
             f'<p>No cloud account: Docker on your laptop. {same[0]}: {same[1][0].lower() + same[1][1:]}.</p>'
             f'<dl class="links">{links}</dl><p><a href="/learning-path">See the whole learning path</a></p>')

    body.append('<div class="wrap labs-steps"><h2>Start the lab</h2>' + command(start)
                + '<p class="labs-meta"><a href="/setup">First time? Set up your laptop</a></p>'
                + fold("About this lab", about)
                + "<h2>Run the steps</h2>" + "".join(step(w, s) for s in w["steps"]) + "</div>")

    if n in EXERCISES:
        page, name = EXERCISES[n]
        body.append(f'<section class="field band-s"><div class="wrap head"><div><h2>{name}</h2><p class="lead">No Docker needed.</p></div>'
                    f'<a class="btn main" href="{page}">Open the exercise</a></div></section>')

    qs = re.findall(r"^\d+\. (.+)$", secs[next(k for k in secs if k.startswith(QUESTIONS))], re.M)
    asked = "".join(f'<li><label for="q{i}">{inline(q, src)}</label><textarea id="q{i}" data-note="{n}-{i}" rows="3" placeholder="Your answer, in two or three sentences"></textarea></li>'
                    for i, q in enumerate(qs, 1))
    questions = ('<p class="muted">Bring your numbers to class. What you type stays in this browser.</p>'
                 f'<ol class="labs-qs">{asked}</ol><button class="btn" data-copy-notes>Copy my answers</button>')

    wide = withhold(n, svg(f"week{n}", read(src)))
    whole = f'<div class="scroll" tabindex="0" role="region" aria-label="Diagram of the week {n} lab">{wide}</div>'
    more = re.sub(r"(?:^\|.*\|\n?)+|^(?:Keep|Steps 2 and 3|The step-by-step).*$", "", w["path"], flags=re.M).strip()
    connect = re.search(r"\*\*Connect the weeks \(optional\)\.\*\* (.+)", secs.get("How this week connects", ""))
    further = md(secs.get("Going further", ""), src).replace("<ul>", '<ul class="b">')
    if connect:
        further += f'<h3>Connect the weeks</h3><p>{inline(connect[1], src)}</p>'
    further += f'<p><a href="{REPO}/tree/main/labs/lesson{n:02d}">Read the code for this lab</a></p>'
    body.append('<div class="wrap labs-steps labs-after"><h2>After the steps</h2>'
                + fold("Questions to discuss in class", questions, id_="questions", note=f"{len(qs)} questions")
                + fold("The whole lab in one picture", whole)
                + (fold("Look inside", md(more, src)) if more else "")
                + fold("Something went wrong?", fixes(w))
                + fold("Going further", further) + "</div>")
    near = {x["n"]: x for x in everyone}
    if n + 1 in near:
        body.append(next_step(f"/labs/week-{n + 1}", f"Next: week {n + 1}, {esc(near[n + 1]['title'])}", ("/labs", "All labs")))
    else:
        body.append(next_step("/learning-path", "See the learning path", ("/labs", "All labs")))
    write(f"week-{n}", f"Week {n}: {w['title']} · IS459", "\n".join(body), about=w["story"] or story)


# ---- Guides ------------------------------------------------------------------------------------

def top(crumb, title, lead, switch=True):
    bar = f'<div class="tint"><div class="wrap bar">{SWITCH}</div></div>' if switch else ""
    return f'<div class="wrap open small-open"><p class="crumb muted">{crumb}</p><h1>{title}</h1><p class="lead muted">{lead}</p></div>{bar}'


def items(body):
    """A README section with a numbered list: (text before it, [(title, body)], text after it)."""
    before, rows, after = [], [], []
    for line in body.split("\n"):
        start = re.match(r"\d+\. \*\*(.+?)\*\*\s*(.*)", line)
        if start:
            rows.append([start[1].rstrip(".:"), [start[2]]])
        elif rows and not after and (not line.strip() or line.startswith("   ")):
            rows[-1][1].append(line[3:])
        elif rows:
            after.append(line)
        else:
            before.append(line)
    if not rows:
        sys.exit("docs/SETUP.md has changed: a platform section has no numbered steps")
    return "\n".join(before).strip(), [(t, "\n".join(x).strip()) for t, x in rows], "\n".join(after).strip()


def setup_page():
    src = "docs/SETUP.md"
    text = re.sub(r"^# .+\n|^- \[.*\]\(#.*\)\n", "", read(src), flags=re.M)
    lead, _, text = text.strip().partition("\n## ")
    parts = sections("## " + text)
    body = [top("Before week 1", "Set up your laptop", "Do this once, before week 1. About 20 minutes."), '<div class="wrap labs-steps">',
            fold("What your laptop needs", md(lead.strip(), src))]
    count = {}
    for name, os_ in (("macOS", "mac"), ("Windows", "win")):
        before, rows, after = items(parts[name])
        count[os_] = len(rows)
        cards = "".join(card(i, inline(title, src), md(rest, src), id_=f"{os_}-{i}", open_=i == 1) for i, (title, rest) in enumerate(rows, 1))
        notes = "\n\n".join(x for x in (before, after) if x)
        body.append(f'<div class="only-{os_}" id="{slug(name)}">{cards}{fold("Good to know", md(notes, src)) if notes else ""}</div>')
    if count["mac"] != count["win"]:
        sys.exit("docs/SETUP.md has changed: macOS and Windows no longer have the same number of steps")
    check = "Check that it worked"
    body.append(card(count["mac"] + 1, check, md(parts[check], src), id_=slug(check)))
    for name, value in parts.items():
        if name and name not in ("macOS", "Windows", check):
            body.append(fold(inline(name, src), md(value, src), id_=slug(name)))
    body.append("</div>")
    body.append(next_step("/labs/week-1", "Start the week 1 lab", ("/fix", "Something went wrong?")))
    write("setup", "Set up your laptop · IS459", "".join(body), about="Set up your laptop for the labs, on macOS or Windows.")


def fix_page():
    src = "docs/TROUBLESHOOTING.md"
    out = []
    pictures = {"Week-specific": "lab", "Standalone projects": "cases", "Start completely fresh": "reset"}
    for name, body in sections(read(src)).items():
        if name in ("", "Contents"):
            continue
        rows = []
        if name == "Week-specific":
            rows = [(f"Week {a}: {b}", c) for a, b, c in re.findall(r"^\| (\d+) \| (.+?) \| (.+?) \|$", body, re.M)]
        elif name in ("Standalone projects", "Start completely fresh"):
            rows = [(name if name == "Start completely fresh" else "Something is wrong in a standalone project", body)]
        else:
            for part in re.split(r"^(?=\*\*|### )", body, flags=re.M):
                head, _, rest = part.strip().partition("\n")
                if head:
                    rows.append((re.sub(r"^### |^\*\*|\*\*$", "", head), rest.strip()))
        found = "".join(f'<details id="{slug(a)}"><summary>{inline(a, src)}</summary><div>{md(b, src)}</div></details>' for a, b in rows)
        art = pictures.get(name, "warning")
        mark = icon(art) if art in ICONS else icon("lab")
        out.append(f'<details class="labs-group" id="{slug(name)}-list"><summary>{mark}<span>{esc(name)}</span><small>{len(rows)}</small></summary><div class="labs-in">{found}</div></details>')
    write("fix", "Fix a problem · IS459",
          top("When something breaks", "Fix a problem", "Run the doctor, then fix the first problem it shows.")
          + f'<div class="wrap doctor">{command("./lab.sh doctor")}'
          '<div class="search"><label for="find">What does the error say?</label><input id="find" type="search" placeholder="port is already allocated" autocomplete="off" spellcheck="false"><p id="found" class="small" role="status"></p></div></div>'
          f'<div class="wrap fixes"><div class="labs-groups">{"".join(out)}</div>'
          '<p class="after">Not here? Post the doctor report, the command you ran and the full error in the course Slack.</p></div>'
          + next_step("/labs", "Back to the labs", ("/setup", "Set up your laptop")),
          about="Every known error in the IS459 labs and how to fix it, for macOS and Windows.")


def lane(ws):
    cells = "".join(f'<a href="/labs/week-{w["n"]}" data-week="{w["n"]}" data-need="{json.dumps(w["need"])}"><i>{w["n"]}</i><span class="name">{esc(SHORT.get(w["n"], w["title"]))}<small class="state"></small></span></a>' for w in ws)
    return cells + f'<span><i>{ws[-1]["n"] + 1}</i>Next</span>', len(ws) + 1


def path_page(ws):
    src = "docs/LEARNING-PATH.md"
    text = read(src)
    secs = sections(text)
    log = f'<div class="log"><div class="lane"><h3>{icon("lab")}Labs</h3><div class="cells">{lane(ws)[0]}</div><div class="reader" aria-hidden="true"><svg viewBox="0 0 20 16"><path d="M10 0 20 16H0z"/></svg></div></div></div>'
    drawn = (f'<section class="tint band-s wide-only"><div class="wrap"><div class="scroll pathmap" role="img" aria-label="How the weeks and projects connect. The list below says the same in words.">{svg("learning-path", text)}</div>'
             '<p class="labs-meta">Solid arrows: files or messages used again. Dotted arrows: ideas used again.</p></div></section>')
    folds = "".join(fold(inline(k, src), md(v, src), id_=slug(k)) for k, v in secs.items() if k)
    write("learning-path", "The learning path · IS459",
          top("All the weeks", "The learning path", "Each week builds on the ones before.", switch=True)
          + f'<section class="wrap band-s">{log}</section>{drawn}<div class="wrap labs-steps">{folds}</div>'
          + next_step("/labs/week-1", "Start the week 1 lab", ("/labs", "All labs")),
          about="How the IS459 weekly labs build on each other.")


# ---- Check -------------------------------------------------------------------------------------

def check():
    bad = []
    names = {f"/labs/{n}" for n, _ in DONE if n.startswith("week-")} | {"/labs", "/setup", "/fix", "/learning-path", "/", "/exercises/hdfs", "/exercises/kafka"}
    for name, page in DONE:
        s = page["html"]
        for ref in re.findall(r'(?:href|src)="([^"]+)"', s):
            ref = html.unescape(ref)
            if re.match(r"(https?:|mailto:|#)", ref):
                continue
            if ref.partition("#")[0] not in names:
                bad.append(f"{name}: broken link {ref}")
        words = re.sub(r"<(style|script|svg).*?</\1>|<[^>]+>", " ", s, flags=re.S) + page["title"] + page["about"]
        if re.search(r"\bSMU\b|Singapore Management|\bRestricted\b", words):
            bad.append(f"{name}: names the institution")
        plain = re.sub(r"\s+", " ", html.unescape(re.sub(r"<style.*?</style>|<[^>]+>", "", s, flags=re.S)))
        for pattern in [p for rules in WITHHOLD.values() for p, _ in rules]:
            if re.search(pattern.replace("`", ""), plain):
                bad.append(f"{name}: gives away an answer that site/withhold.json hides")
        if re.search(r"[\ue000-\ue002]|\{\{|```", s):
            bad.append(f"{name}: unfinished template text")
        if words.count("./lab.sh") != words.count(".\\lab.ps1") and "Bypass" not in words:
            bad.append(f"{name}: a macOS command without its Windows version")
    if bad:
        sys.exit("\n".join(bad))


def main():
    ws = weeks()
    for w in ws:
        lab_page(w, ws)
    setup_page()
    fix_page()
    path_page(ws)
    check()
    OUT.mkdir(exist_ok=True)
    for name, page in DONE:
        (OUT / f"{name}.json").write_text(json.dumps(page, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Wrote {len(DONE)} pages to {OUT}")


if __name__ == "__main__":
    main()
