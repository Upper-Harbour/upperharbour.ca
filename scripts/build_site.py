#!/usr/bin/env python3
"""Build the public site into _site/.

Every public page is published, with the assets the pages use.
Operational scripts, working files and prototypes stay in the repository and
are never copied. Run: python3 scripts/build_site.py
"""
import os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "_site")
ALWAYS = ["404.html", "intelligence.html", "CNAME", ".nojekyll", "robots.txt",
          "sitemap.xml", "favicon.ico", "favicon.svg", "llms.txt"]
NEVER_DIRS = ("ember/", ".github/", "scripts/", "data/", "_site/")
NEVER_EXT = (".py", ".md", ".bak", ".txt.bak")
NEVER_FILES = {"db-alerts.json", "tripwire-cache.json", "admin-alerts.html",
               "GOSPEL-CSS-REFERENCE.txt", "update-schema-stats.js",
               # design prototypes and superseded drafts
               "preview.html", "index-websummit.html", "index-research.html"}

def allowed(rel):
    if rel in ALWAYS: return True
    if rel.startswith(NEVER_DIRS) or rel in NEVER_FILES or rel.endswith(NEVER_EXT): return False
    return True

def resolve(url):
    """Map a site address to a file in the repository, the way the host does."""
    p = url.split("#")[0].split("?")[0]
    p = re.sub(r"^https?://(www\.)?upperharbour\.ca", "", p).strip("/")
    if p == "": return "index.html"
    for cand in (p, p + ".html", p + "/index.html"):
        if os.path.isfile(os.path.join(ROOT, cand)): return cand
    return None

def main():
    sitemap = open(os.path.join(ROOT, "sitemap.xml")).read()
    queue = [resolve(u) for u in re.findall(r"<loc>([^<]+)</loc>", sitemap)]
    queue += [f for f in ALWAYS if f.endswith(".html")]
    # Existing public pages stay published even where the sitemap omits them.
    for d, _, names in os.walk(ROOT):
        if "/.git" in d or d.startswith(OUT): continue
        for n in names:
            if n.endswith(".html"): queue.append(os.path.relpath(os.path.join(d, n), ROOT))
    seen, files, skipped = set(), set(), set()
    while queue:
        rel = queue.pop()
        if not rel or rel in seen: continue
        seen.add(rel)
        if not allowed(rel): skipped.add(rel); continue
        files.add(rel)
        if not rel.endswith((".html", ".js", ".css")): continue
        text = open(os.path.join(ROOT, rel), errors="ignore").read()
        refs = set(re.findall(r'(?:href|src)="(/[^"]*)"', text))
        refs |= set(re.findall(r'content="(https://www\.upperharbour\.ca/assets/[^"]+)"', text))
        refs |= set(re.findall(r"""['"(](/(?:assets/)?[A-Za-z0-9_./-]+\.(?:json|js|css|png|jpg|jpeg|svg|webp|pdf|ico|woff2?))['")]""", text))
        for r in refs:
            if r.startswith("//"): continue
            queue.append(resolve(r))
    for f in ALWAYS:
        if os.path.isfile(os.path.join(ROOT, f)): files.add(f)
    if os.path.isdir(OUT): shutil.rmtree(OUT)
    for rel in sorted(files):
        dst = os.path.join(OUT, rel); os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(os.path.join(ROOT, rel), dst)
    tracked = set()
    for d, _, names in os.walk(ROOT):
        if "/.git" in d or d.startswith(OUT): continue
        for n in names:
            tracked.add(os.path.relpath(os.path.join(d, n), ROOT))
    left = sorted(t for t in tracked if t not in files and not t.startswith((".git/", "_site/")))
    with open(os.path.join(OUT, "..", "_site-not-published.txt"), "w") as fh: fh.write("\n".join(left) + "\n")
    print("published %d files; left out %d (listed in _site-not-published.txt)" % (len(files), len(left)))
    if skipped: print("blocked from publishing:", ", ".join(sorted(skipped)))

if __name__ == "__main__":
    sys.exit(main())
