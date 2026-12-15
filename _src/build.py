#!/usr/bin/env python3
"""Build the profile pages of hafizmz.github.io.

Usage:
    python3 _src/build.py .            # build into the site root (live)
    python3 _src/build.py preview --sub   # build into ./preview/ for review

Only the profile pages are written (index.html, about/, research/, ...).
Other folders in the repository are never touched.
"""
import html, json, os, sys, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content import *  # noqa

OUT = sys.argv[1] if len(sys.argv) > 1 else "."
SUB = "--sub" in sys.argv          # output sits one folder below the site root
SRC = os.path.dirname(os.path.abspath(__file__))
PUB = {p["id"]: p for p in PUBS}

NAV = [("about/", "About"), ("research/", "Research"), ("publications/", "Publications"),
       ("people/", "People"), ("code/", "Code"), ("teaching/", "Teaching"),
       ("outreach/", "Outreach"), ("news/", "News")]

esc = html.escape


def month_label(d):
    months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
    if len(d) == 7:
        return f"{months[int(d[5:7]) - 1]} {d[:4]}"
    return d


# ------------------------------------------------------------------ figures
def fig(kind):
    s = 'viewBox="0 0 320 200" role="img" class="fig-svg"'
    B, N, L, A = "#1E4FA3", "#0D1B2E", "#C9D7F2", "#F2A33A"
    if kind == "oct":
        return f'''<svg {s} aria-hidden="true"><rect width="320" height="200" fill="#EEF3FB"/>
<rect x="22" y="80" width="40" height="40" rx="6" fill="{B}"/><path d="M62 92h60M62 100h60M62 108h60" stroke="{A}" stroke-width="2"/>
<rect x="122" y="40" width="76" height="120" rx="8" fill="#fff" stroke="{N}" stroke-width="2"/>
<ellipse cx="160" cy="100" rx="26" ry="44" fill="#E5ECF8" stroke="{B}" stroke-width="2"/>
<ellipse cx="160" cy="96" rx="12" ry="16" fill="{B}" opacity=".55"/><ellipse cx="160" cy="96" rx="6" ry="8" fill="{B}"/>
<path d="M198 92h50M198 100h50M198 108h50" stroke="{A}" stroke-width="2" stroke-dasharray="4 4"/>
<rect x="248" y="76" width="50" height="48" rx="6" fill="{N}"/><circle cx="273" cy="100" r="11" fill="#fff"/><circle cx="273" cy="100" r="5" fill="{B}"/>
<path d="M140 168a40 10 0 0 0 40 0" fill="none" stroke="{N}" stroke-width="2"/><path d="M178 166l6 3-6 3" fill="none" stroke="{N}" stroke-width="2"/></svg>'''
    if kind == "tof":
        pts = " ".join(f"{x},{150 - 26 * (1 - ((x - 60) / 100) ** 2) if 60 <= x <= 160 else 150}" for x in range(40, 281, 20))
        dots = "".join(f'<circle cx="{x}" cy="{150 - 26 * (1 - ((x - 60) / 100) ** 2) if 60 <= x <= 160 else 150:.0f}" r="3" fill="{B}"/>' for x in range(40, 281, 20))
        return f'''<svg {s} aria-hidden="true"><rect width="320" height="200" fill="#EEF3FB"/>
<rect x="128" y="14" width="64" height="30" rx="6" fill="{N}"/><circle cx="160" cy="29" r="8" fill="#fff"/><circle cx="160" cy="29" r="4" fill="{B}"/>
<path d="M150 44L70 130M160 44v80M170 44L250 146" stroke="{A}" stroke-width="2" stroke-dasharray="4 4"/>
<polyline points="{pts}" fill="none" stroke="{N}" stroke-width="2"/>{dots}
<rect x="30" y="152" width="260" height="10" rx="3" fill="{L}"/>
<path d="M30 186q20-14 40 0t40 0 40 0" fill="none" stroke="{B}" stroke-width="2"/><path d="M150 176h60q10 0 10 10" fill="none" stroke="{B}" stroke-width="2"/><path d="M220 186q20-14 40 0t30 0" fill="none" stroke="{B}" stroke-width="2"/></svg>'''
    if kind == "cbct":
        return f'''<svg {s} aria-hidden="true"><rect width="320" height="200" fill="#EEF3FB"/>
<circle cx="160" cy="100" r="78" fill="none" stroke="{L}" stroke-width="14"/>
<rect x="148" y="10" width="24" height="18" rx="3" fill="{N}"/><path d="M160 28L118 150M160 28l42 122" stroke="{A}" stroke-width="2"/><path d="M118 150h84" stroke="{A}" stroke-width="2"/>
<rect x="114" y="160" width="92" height="12" rx="3" fill="{N}"/>
<ellipse cx="160" cy="108" rx="44" ry="26" fill="#fff" stroke="{N}" stroke-width="2"/>
<path d="M160 108h34M160 108v-30M160 108l-22 16" stroke="{B}" stroke-width="2.5"/><circle cx="160" cy="108" r="4" fill="{B}"/>
<text x="198" y="112" font-family="Inter,sans-serif" font-size="12" fill="{B}">x</text><text x="156" y="72" font-family="Inter,sans-serif" font-size="12" fill="{B}">y</text><text x="128" y="134" font-family="Inter,sans-serif" font-size="12" fill="{B}">z</text></svg>'''
    if kind == "log":
        bars = "".join(f'<rect x="{30 + i * 14}" y="{40 + (i % 5) * 6}" width="10" height="{50 - (i % 4) * 9}" rx="2" fill="{B if i % 3 else N}"/>' for i in range(9))
        bars += "".join(f'<rect x="{30 + i * 14}" y="{110 + (i % 3) * 5}" width="10" height="{48 - (i % 5) * 6}" rx="2" fill="{B if i % 2 else N}"/>' for i in range(9))
        cells = "".join(f'<rect x="{190 + (i % 6) * 18}" y="{40 + (i // 6) * 18}" width="16" height="16" fill="{B}" opacity="{0.2 + ((i * 37) % 7) / 10:.1f}"/>' for i in range(36))
        return f'''<svg {s} aria-hidden="true"><rect width="320" height="200" fill="#EEF3FB"/>{bars}
<path d="M160 100h20" stroke="{A}" stroke-width="3"/><path d="M174 94l8 6-8 6" fill="none" stroke="{A}" stroke-width="3"/>{cells}
<path d="M190 168q15-30 30-10t30-6 30-14 18 4" fill="none" stroke="{N}" stroke-width="2"/></svg>'''
    if kind == "audit":
        return f'''<svg {s} aria-hidden="true"><rect width="320" height="200" fill="#EEF3FB"/>
<path d="M96 160c-18-10-28-34-26-60 3-36 28-62 62-62s58 26 60 60c2 30-12 52-30 62z" fill="#fff" stroke="{N}" stroke-width="2"/>
<rect x="112" y="78" width="40" height="52" rx="8" fill="#E5ECF8" stroke="{B}" stroke-width="2"/><ellipse cx="132" cy="104" rx="10" ry="14" fill="{B}" opacity=".6"/>
<path d="M202 100h40" stroke="{A}" stroke-width="2" stroke-dasharray="4 4"/>
<circle cx="268" cy="100" r="28" fill="{B}"/><path d="M254 100l10 10 18-20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'''
    return ""


# ------------------------------------------------------------------ helpers
def author_html(a):
    out = esc(a)
    for n in sorted(ME, key=len, reverse=True):
        if n in a:
            out = out.replace(esc(n), f"<strong>{esc(n)}</strong>", 1)
            break
    return out


def pub_html(p, pre, show_year=True):
    a = author_html(p["authors"])
    if p.get("corr"):
        a = a.replace("</strong>", "*</strong>", 1)
    ref = f' {esc(p["ref"])}' if p["ref"] else ""
    links = []
    if p["doi"]:
        links.append(f'<a class="chip-link" href="https://doi.org/{p["doi"]}">DOI</a>')
    if p.get("code"):
        links.append(f'<a class="chip-link" href="{p["code"]}">Code</a>')
    yr = f'<span class="pub-year">{p["year"]}</span>' if show_year else ""
    return (f'<li class="pub" data-topic="{p["topic"]}">{yr}<div class="pub-body"><p class="pub-title">{esc(p["title"])}</p>'
            f'<p class="pub-meta">{a}. <em>{esc(p["journal"])}</em>{ref}.</p>'
            + (f'<p class="pub-links">{"".join(links)}</p>' if links else "") + "</div></li>")


def news_link(item, pre, root):
    if len(item) < 4:
        return ""
    t = item[3]
    if t.startswith("doi:"):
        return f' <a href="https://doi.org/{t[4:]}">Read the paper</a>'
    return f' <a href="{root}{t}">Find out more</a>'


def news_html(items, pre, root):
    out = []
    for it in items:
        out.append(f'<li class="news-item"><time>{month_label(it[0])}</time><div><h3>{esc(it[1])}</h3>'
                   f'<p>{it[2]}{news_link(it, pre, root)}</p></div></li>')
    return '<ul class="news">' + "".join(out) + "</ul>"


def section_head(label, title, intro=""):
    i = f'<p class="lead">{intro}</p>' if intro else ""
    e = f'<p class="eyebrow">{label}</p>' if label else ""
    return f'<header class="sec-head">{e}<h2>{title}</h2>{i}</header>'


def sdg_badge(pre=""):
    return (f'<div class="sdg">'
            f'<img class="sdg-icon" src="{pre}assets/sdg-goal-03.png" alt="Sustainable Development Goal 3: Good health and well-being" width="96" height="96">'
            f'<div class="sdg-text"><img class="sdg-logo" src="{pre}assets/sdg-logo.png" alt="Sustainable Development Goals" width="240" height="44">'
            f'<p>This research supports <a href="https://sdgs.un.org/goals/goal3">SDG 3, good health and well-being</a>, through safer, more precise and more accessible cancer radiotherapy.</p></div></div>')


# ------------------------------------------------------------------ layout
def page(path, title, body, desc, current="", extra_head=""):
    depth = path.count("/")
    pre = "../" * depth                      # to the profile root
    root = pre + ("../" if SUB else "")      # to the repository/site root
    nav = "".join(
        f'<li><a href="{pre}{h}"{" aria-current=\"page\"" if current == h else ""}>{t}</a></li>' for h, t in NAV)
    full_title = f"{title} · {SITE['name']}" if title else f"{SITE['name']} — Medical Physics | {SITE['brand']}"
    canon = SITE["url"] + path
    html_ = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(full_title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{canon}">
<meta property="og:title" content="{esc(full_title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="{canon}">
<meta property="og:image" content="{SITE['url']}portrait.jpg">
<link rel="icon" href="{pre}assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{pre}assets/site.css">
{extra_head}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
<div class="wrap bar">
<a class="brand" href="{pre or './'}" aria-label="{SITE['brand']}, home"><img src="{pre}assets/icon.svg" alt="" width="28" height="28"><span>RTI² Research</span></a>
<button class="menu-btn" aria-expanded="false" aria-controls="site-nav"><span class="sr">Menu</span><span class="burger" aria-hidden="true"></span></button>
<nav id="site-nav" aria-label="Main"><ul>{nav}</ul><a class="btn btn-small" href="{pre}join/"{" aria-current=\"page\"" if current == "join/" else ""}>Join us</a></nav>
</div>
</header>
<main id="main">
{body}
</main>
<footer class="site-footer">
<div class="wrap foot-grid">
<div><p class="foot-name">{SITE['name']}</p><p>{SITE['office']}</p><p><a href="mailto:{SITE['email']}">{SITE['email']}</a></p></div>
<div><p class="foot-label">Profiles</p><ul class="foot-links">
<li><a href="{SITE['scholar']}">Google Scholar</a></li><li><a href="{SITE['orcid']}">ORCID</a></li>
<li><a href="{SITE['linkedin']}">LinkedIn</a></li><li><a href="{SITE['github']}">GitHub</a></li></ul></div>
<div><p class="foot-label">Site</p><ul class="foot-links"><li><a href="{pre}news/">News</a></li><li><a href="{pre}join/">Join us</a></li><li><a href="{pre}about/#contact">Contact</a></li></ul></div>
</div>
<div class="wrap foot-base"><span>© 2026 {SITE['name']} · {SITE['brand']}</span><span>Last updated {SITE['updated']}</span></div>
<div class="wrap foot-note"><p>The Sustainable Development Goals logo and icons are used for information. The content of this website has not been approved by the United Nations and does not reflect the views of the United Nations or its officials or Member States.</p></div>
</footer>
<script src="{pre}assets/site.js" defer></script>
</body>
</html>
'''
    target = os.path.join(OUT, path, "index.html")
    os.makedirs(os.path.dirname(target), exist_ok=True)
    with open(target, "w", encoding="utf-8") as f:
        f.write(html_)
    return pre, root


def rel(path):
    depth = path.count("/")
    return "../" * depth, "../" * depth + ("../" if SUB else "")


# ------------------------------------------------------------------ pages
def build_home():
    path = ""
    pre, root = rel(path)
    roles = "".join(f"<li>{r}</li>" for r in ROLES)
    tiles = "".join(
        f'<a class="tile" href="{pre}research/{p["slug"]}/"><figure>{fig(p["fig"])}</figure><div class="tile-body"><h3>{esc(p["title"])}</h3><p>{esc(p["short"])}</p></div></a>'
        for p in PROJECTS)
    hl = "".join(pub_html(PUB[i], pre) for i in HIGHLIGHTS)
    collab = "".join(f"<li>{esc(c)}</li>" for c in COLLABORATORS)
    person = {
        "@context": "https://schema.org", "@type": "Person", "name": SITE["name"],
        "jobTitle": "Associate Professor of Medical Physics", "email": "mailto:" + SITE["email"],
        "image": SITE["url"] + "portrait.jpg", "url": SITE["url"],
        "affiliation": {"@type": "Organization", "name": "Universiti Sains Malaysia"},
        "sameAs": [SITE["scholar"], SITE["orcid"], SITE["linkedin"], SITE["github"]],
        "knowsAbout": ["Medical physics", "Radiotherapy", "Radiation dosimetry", "Image-guided radiotherapy"],
    }
    ld = f'<script type="application/ld+json">{json.dumps(person)}</script>'
    body = f'''
<section class="hero">
<div class="wrap hero-grid">
<div class="hero-text">
<div class="name-block"><p class="eyebrow title-line"><span>{SITE['title_line']}</span></p>
<h1><span>{SITE['name']}, PhD</span></h1></div>
<p class="lead">{INTRO}</p>
<ul class="roles">{roles}</ul>
<div class="cta-row"><a class="btn" href="{pre}research/">Explore the research</a><a class="btn btn-ghost" href="{pre}join/">Study with me</a></div>
</div>
<div class="hero-photo"><img src="{root}portrait.jpg" alt="Portrait of {SITE['name']}" width="320" height="380"></div>
</div>
</section>
<section class="strip" aria-label="Visiting and collaborating centres"><div class="wrap strip-inner"><p class="eyebrow">Visiting &amp; collaborating centres</p><ul class="collab">{collab}</ul></div></section>
<section class="wrap block">
{section_head("Latest", "News", "")}
{news_html(NEWS[:3], pre, root)}
<p class="more"><a href="{pre}news/">All news →</a></p>
</section>
<section class="tint"><div class="wrap block">
{section_head("Research", "Radiotherapy imaging &amp; instrumentation", "Translating novel image sensors and radiation detectors into the radiotherapy clinic, from measuring dose in three dimensions to confirming, in real time, that the patient and the beam are where the plan expects.")}
{sdg_badge(pre)}
<div class="tiles">{tiles}</div>
</div></section>
<section class="wrap block">
{section_head("Publications", "Selected papers")}
<ol class="pubs">{hl}</ol>
<p class="small">* Corresponding author</p>
<p class="more"><a href="{pre}publications/">All publications →</a></p>
</section>
<section class="wrap block two-cta">
<a class="cta-card dark" href="{pre}join/"><p class="eyebrow">Prospective students</p><h2>MSc &amp; PhD by research</h2><p>Projects in radiotherapy, medical imaging and medical physics, with access to a clinical linac, CT and the oncology team.</p><span class="arrow">How to apply →</span></a>
<a class="cta-card" href="{pre}outreach/"><p class="eyebrow">Outreach</p><h2>Beam On! games</h2><p>Free browser games that let children and teenagers step into the role of a medical physicist.</p><span class="arrow">Play and learn →</span></a>
</section>
'''
    page(path, "", body, f"{SITE['name']}, medical physicist at the Tun Abdullah Ahmad Badawi Cancer Centre, Universiti Sains Malaysia, and President of the Malaysian Association of Medical Physics. Radiotherapy imaging, dosimetry and instrumentation.", "", ld)


def build_about():
    path = "about/"
    pre, root = rel(path)
    bio = "".join(f"<p>{b}</p>" for b in BIO)
    roles = "".join(f"<li>{r}</li>" for r in ROLES if "MAMP" not in r and "Editor-in-Chief" not in r)
    service = "".join(f"<li><span class=\"ed-journal\">{a}</span><span class=\"ed-role\">{b}</span></li>" for a, b in SERVICE if b != "President")
    collab = "".join(f"<li>{esc(c)}</li>" for c in COLLABORATORS)
    body = f'''
<section class="wrap block page-top">
<div class="about-grid">
<div>{section_head("About", "Biography")}<div class="prose">{bio}</div>
<h3 class="h3">Current roles</h3><ul class="roles">{roles}</ul></div>
<div><img class="about-photo" src="{root}portrait.jpg" alt="Portrait of {SITE['name']}" width="320" height="380"></div>
</div>
</section>
<section class="tint"><div class="wrap block">
{section_head("", "Serving the profession and scientific communities")}
<div class="card"><p class="eyebrow">President · Malaysian Association of Medical Physics</p><h3>Leading MAMP with a strategic focus</h3><p>{MAMP}</p></div>
<div class="split mt">
<div class="card"><h3>Editorial appointments</h3><ul class="plain centres editorial">{service}</ul></div>
<div class="card"><h3>Visiting &amp; collaborating centres</h3><ul class="plain centres">{collab}</ul></div>
</div>
</div></section>
<section class="wrap block" id="contact">
{section_head("Contact", "Get in touch", "For interviews or outreach programmes, please get in touch by email.")}
<dl class="contact">
<div><dt>Email</dt><dd><a href="mailto:{SITE['email']}">{SITE['email']}</a></dd></div>
<div><dt>Office</dt><dd>{SITE['office']}</dd></div>
<div><dt>Profiles</dt><dd><a href="{SITE['scholar']}">Google Scholar</a> · <a href="{SITE['orcid']}">ORCID</a> · <a href="{SITE['linkedin']}">LinkedIn</a> · <a href="{SITE['github']}">GitHub</a></dd></div>
</dl>
</section>
<section class="wrap block">
<div class="card beyond"><div><p class="eyebrow">Beyond the science</p><p>Hafiz also has a keen interest in art, history and travel: the stories behind places, objects and the people who made them.</p></div>
<div class="cta-row"><a class="btn btn-ghost" href="{SITE['instagram']}">@lifeandscience.travels</a><a class="btn btn-ghost" href="{root}penang-hill/">Penang Hill trail guide</a></div></div>
</section>
'''
    page(path, "About", body, f"Biography, roles and contact details for {SITE['name']}.", path)


def build_research():
    path = "research/"
    pre, root = rel(path)
    cards = "".join(
        f'<a class="proj" href="{p["slug"]}/"><figure>{fig(p["fig"])}</figure><div><h3>{esc(p["title"])}</h3><p>{esc(p["short"])}</p><span class="arrow">Read more →</span></div></a>'
        for p in PROJECTS)
    fac = "".join(f"<li>{f}</li>" for f in FACILITIES)
    body = f'''
<section class="wrap block page-top">
{section_head("Research", "Radiotherapy imaging &amp; instrumentation", "My research translates novel image sensors and radiation detectors into the radiotherapy clinic. The aim is more precise targeted radiotherapy, through better image guidance and real-time tracking of what the machine actually delivers.")}
{sdg_badge(pre)}
<div class="projects">{cards}</div>
</section>
<section class="tint"><div class="wrap block" id="facilities">
{section_head("Facilities", "Where the work happens")}
<ul class="ticks">{fac}</ul>
</div></section>
'''
    page(path, "Research", body, "Research themes in radiotherapy imaging, dosimetry and instrumentation.", "research/")
    for p in PROJECTS:
        build_project(p)


def build_project(p):
    path = f"research/{p['slug']}/"
    pre, root = rel(path)
    body_txt = "".join(f"<p>{b}</p>" for b in p["body"])
    papers = "".join(pub_html(PUB[i], pre) for i in sorted(p["papers"], key=lambda i: -PUB[i]["year"]))
    side = ""
    if p["people"]:
        side += '<h3 class="h3">Students</h3><ul class="plain">' + "".join(f"<li>{esc(x)}</li>" for x in p["people"]) + "</ul>"
    if p["partners"]:
        side += f'<h3 class="h3">Collaborators</h3><p>{esc(p["partners"])}</p>'
    if p["code"]:
        side += '<h3 class="h3">Code</h3><ul class="plain">' + "".join(f'<li><a href="{u}">{esc(n)} on GitHub</a></li>' for n, u in p["code"]) + "</ul>"
    others = "".join(f'<li><a href="../{q["slug"]}/">{esc(q["title"])}</a></li>' for q in PROJECTS if q is not p)
    body = f'''
<section class="wrap block page-top">
<nav class="crumbs" aria-label="Breadcrumb"><a href="../">Research</a> / <span>{esc(p["title"])}</span></nav>
<div class="proj-head"><div><h1 class="h1">{esc(p["title"])}</h1><p class="lead">{esc(p["short"])}</p></div>
<figure class="proj-fig">{fig(p["fig"])}<figcaption>{esc(p["alt"])}</figcaption></figure></div>
<div class="proj-grid"><div class="prose">{body_txt}
<h2 class="h2">Key papers</h2><ol class="pubs">{papers}</ol></div>
<aside class="proj-side">{side}<h3 class="h3">Other research themes</h3><ul class="plain">{others}</ul>
<a class="btn btn-small mt" href="{pre}join/">Projects for students</a></aside></div>
</section>
'''
    page(path, p["title"], body, p["short"], "research/")


def build_publications():
    path = "publications/"
    pre, root = rel(path)
    years = sorted({p["year"] for p in PUBS}, reverse=True)
    groups = ""
    for y in years:
        items = "".join(pub_html(p, pre, show_year=False) for p in PUBS if p["year"] == y)
        groups += f'<section class="year" data-year="{y}"><h2 class="year-h">{y}</h2><ol class="pubs">{items}</ol></section>'
    chips = "".join(
        f'<button type="button" class="filter" data-filter="{k}" aria-pressed="{"true" if k == "all" else "false"}">{v}</button>' for k, v in TOPICS)
    body = f'''
<section class="wrap block page-top">
{section_head("Publications", "Journal articles &amp; books", f"Selected peer-reviewed work, grouped by year. My name is in bold; * marks corresponding author. The complete record is on <a href=\"{SITE['scholar']}\">Google Scholar</a> and <a href=\"{SITE['orcid']}\">ORCID</a>.")}
<div class="filters" role="group" aria-label="Filter by topic">{chips}</div>
<p class="small" id="count" aria-live="polite"></p>
{groups}
</section>
'''
    page(path, "Publications", body, f"Publications by {SITE['name']} in radiotherapy physics, dosimetry and image guidance.", path)


def build_people():
    path = "people/"
    pre, root = rel(path)

    def proj_link(slug):
        return f' <a class="tag" href="{pre}research/{slug}/">Research theme</a>' if slug else ""

    cur = "".join(f'<tr><th scope="row">{esc(n)}</th><td>{esc(d)}</td><td>{esc(t)}{proj_link(s)}</td><td>{y}</td></tr>' for n, d, t, y, s in CURRENT)
    alu = "".join(f'<tr><th scope="row">{esc(n)}</th><td>{esc(d)}</td><td>{esc(t)}</td><td>{y}</td></tr>' for n, d, t, y in ALUMNI)
    cos = "".join(f'<tr><th scope="row">{esc(n)}</th><td>{esc(d)}</td><td>{esc(t)}</td><td>{y}</td></tr>' for n, d, t, y in COSUP)
    thead = '<thead><tr><th scope="col">Name</th><th scope="col">Degree</th><th scope="col">Thesis</th><th scope="col">{}</th></tr></thead>'
    body = f'''
<section class="wrap block page-top">
{section_head("People", "Research group", "Postgraduate researchers I supervise at the Tun Abdullah Ahmad Badawi Cancer Centre, USM. Over 20 undergraduate and postgraduate dissertations and clinical trainees have also been mentored in radiotherapy physics.")}
<div class="pi card"><img src="{root}portrait.jpg" alt="" width="96" height="96"><div><h3>{SITE['name']}</h3><p>Principal investigator · Associate Professor of Medical Physics</p><a href="{pre}about/">Biography →</a></div></div>
<h2 class="h2">Current students</h2>
<div class="table-wrap"><table class="table">{thead.format("Since")}<tbody>{cur}</tbody></table></div>
<h2 class="h2">Graduates</h2>
<div class="table-wrap"><table class="table">{thead.format("Years")}<tbody>{alu}</tbody></table></div>
<div class="card mt"><h3>Interested in joining?</h3><p>See the research areas and how to apply.</p><a class="btn btn-small" href="{pre}join/">Join us</a></div>
</section>
'''
    page(path, "People", body, "Current PhD students and graduates of the research group.", path)


def build_software():
    path = "code/"
    pre, root = rel(path)
    cards = ""
    for s in SOFTWARE:
        meta = " · ".join(x for x in [s["lang"], s["licence"] and f"Licence: {s['licence']}"] if x)
        cite = ""
        if s["cite"]:
            p = PUB[s["cite"]]
            cite = f'<p class="cite"><strong>Please cite:</strong> {author_html(p["authors"])}. {esc(p["title"])}. <em>{esc(p["journal"])}</em> {esc(p["ref"])}. <a href="https://doi.org/{p["doi"]}">doi:{p["doi"]}</a></p>'
        cards += f'<article class="card sw"><p class="eyebrow">{esc(meta)}</p><h3>{esc(s["name"])}</h3><p>{esc(s["desc"])}</p>{cite}<a class="btn btn-small btn-ghost" href="{s["repo"]}">View on GitHub</a></article>'
    body = f'''
<section class="wrap block page-top">
{section_head("Code", "Code from the lab", f"Research code is shared on <a href=\"{SITE['github']}\">GitHub</a>. If you use it, please cite the related paper.")}
<div class="sw-grid">{cards}</div>
<div class="card mt"><h3>SafeRT</h3><p>Software for safe radiotherapy treatment delivery using linac log data, registered with MyIPO (versions 1.0 and 2.0). Contact me about access or collaboration.</p></div>
</section>
'''
    page(path, "Code", body, "Research code for radiotherapy QA, image guidance and education.", path)


def build_teaching():
    path = "teaching/"
    pre, root = rel(path)
    cards = "".join(f'<article class="card"><p class="eyebrow">{a}</p><h3>{b}</h3><p>{c}</p></article>' for a, b, c in COURSES)
    body = f'''
<section class="wrap block page-top">
{section_head("Teaching & supervision", "Training the next medical physicists")}
<div class="course-grid">{cards}</div>
<div class="card dark mt"><p class="eyebrow">Research supervision</p><h3>MSc and PhD by research</h3><p>Six postgraduate researchers have graduated with me as main supervisor, and five PhD and two MSc students are in progress.</p><div class="cta-row"><a class="btn btn-light" href="{pre}people/">Meet the group</a><a class="btn btn-ghost-light" href="{pre}join/">Join us</a></div></div>
</section>
'''
    page(path, "Teaching", body, "Teaching and postgraduate supervision in medical physics.", path)


def build_outreach():
    path = "outreach/"
    pre, root = rel(path)
    games = "".join(f'<a class="game" href="{root}{u}"><p class="eyebrow">{esc(m)}</p><h3>{esc(t)}</h3><p>{esc(d)}</p><span class="arrow">Play →</span></a>' for t, u, m, d in GAMES)
    body = f'''
<section class="wrap block page-top">
{section_head("Outreach", "Medical physics for everyone", "Free games and books that show children and teenagers what medical physicists do, from a first look inside hospital machines to running a whole radiotherapy department.")}
<div class="games">{games}</div>
<p class="more"><a href="{root}beam-on/">All Beam On! games →</a></p>
</section>
<section class="tint"><div class="wrap block">
{section_head("In the community", "Talks and public engagement")}
<div class="prose"><p>Through the Malaysian Association of Medical Physics I help run public events such as Radiation Awareness Week and the International Day of Medical Physics. {OUTREACH_EARLIER}</p>
<p>For school visits or talks, please <a href="{pre}about/#contact">get in touch</a>.</p></div>
</div></section>
'''
    page(path, "Outreach", body, "Beam On! medical physics games and public engagement.", path)


def build_news():
    path = "news/"
    pre, root = rel(path)
    body = f'''
<section class="wrap block page-top">
{section_head("News", "Updates from the lab and the profession")}
{news_html(NEWS, pre, root)}
</section>
'''
    page(path, "News", body, f"News from {SITE['brand']}.", path)


def build_join():
    path = "join/"
    pre, root = rel(path)
    topics = "".join(f'<a class="topic" href="{pre}research/{s}/"><h3>{esc(t)}</h3><p>{esc(d)}</p></a>' for t, s, d in JOIN_TOPICS)
    check = "".join(f"<li>{esc(c)}</li>" for c in JOIN_CHECKLIST)
    body = f'''
<section class="wrap block page-top">
{section_head("Join us", "MSc &amp; PhD by research", "I supervise MSc and PhD by research at the Tun Abdullah Ahmad Badawi Cancer Centre, Universiti Sains Malaysia, in radiotherapy, medical imaging and medical physics. Projects use experimental and clinical systems, with access to a clinical linac, CT and the oncology team.")}
<h2 class="h2">Research areas for new projects</h2>
<div class="topics">{topics}</div>
<div class="split mt">
<div class="card"><h3>Before you apply, email me with</h3><ol class="steps">{check}</ol>
<a class="btn" href="mailto:{SITE['email']}?subject=Postgraduate%20research%20enquiry">Email me</a></div>
<div class="card"><h3>How it works</h3><ol class="steps"><li>We agree a project area and discuss funding.</li><li>You apply for the MSc or PhD by research programme at Universiti Sains Malaysia.</li><li>Once admitted, you join the group and start your project.</li></ol>
<p class="small">See the <a href="{pre}people/">People</a> page for current students and graduates, and their thesis topics.</p></div>
</div>
</section>
'''
    page(path, "Join us", body, "Postgraduate research opportunities in radiotherapy and medical physics at USM.", path)


def write_assets():
    a = os.path.join(OUT, "assets")
    os.makedirs(a, exist_ok=True)
    for f in ("site.css", "site.js", "icon.svg"):
        shutil.copy(os.path.join(SRC, f), os.path.join(a, f))
    for f in os.listdir(os.path.join(SRC, "img")):
        shutil.copy(os.path.join(SRC, "img", f), os.path.join(a, f))


def write_sitemap():
    if SUB:
        return
    urls = ["", "about/", "research/", "publications/", "people/", "code/", "teaching/", "outreach/", "news/", "join/"]
    urls += [f"research/{p['slug']}/" for p in PROJECTS]
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    xml += "".join(f"<url><loc>{SITE['url']}{u}</loc></url>\n" for u in urls) + "</urlset>\n"
    open(os.path.join(OUT, "sitemap.xml"), "w").write(xml)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    write_assets()
    build_home(); build_about(); build_research(); build_publications(); build_people()
    build_software(); build_teaching(); build_outreach(); build_news(); build_join()
    write_sitemap()
    print("built into", os.path.abspath(OUT))
