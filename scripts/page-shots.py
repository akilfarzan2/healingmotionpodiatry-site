"""Section-by-section screenshots and layout metrics.
Serve the build first: node scripts/serve-dist.mjs dist/client 4323
Then: SLUG=<slug> python -X utf8 scripts/page-shots.py 1440 768 390"""
import json, os, sys
from playwright.sync_api import sync_playwright

SLUG = os.environ.get("SLUG", "custom-orthotics")
OUT = os.environ.get("SHOTS_OUT", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".shots", SLUG))
os.makedirs(OUT, exist_ok=True)
URL = "http://localhost:%s/%s" % (os.environ.get("PORT", "4323"), SLUG)
widths = [int(w) for w in sys.argv[1:]] or [1440, 768, 390]
report = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in widths:
        ctx = b.new_context(viewport={"width": w, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        errs = []
        page.on("console", lambda m: errs.append(m.text) if m.type in ("error", "warning") else None)
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.goto(URL, wait_until="networkidle")
        page.wait_for_timeout(500)
        # scroll through once so every reveal animation has fired before the screenshots
        height = page.evaluate("document.documentElement.scrollHeight")
        for y in range(0, height, 350):
            page.evaluate("window.scrollTo(0, %d)" % y)
            page.wait_for_timeout(110)
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(1800)
        info = page.evaluate("""() => ({
            scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
            h1: document.querySelectorAll('h1').length,
            details: document.querySelectorAll('main details').length,
            imgs: [...document.querySelectorAll('main img')].map(i => ({alt: i.alt, w: i.naturalWidth, ok: i.complete && i.naturalWidth > 0})),
            sections: [...document.querySelectorAll('main > section')].map(s => ({id: s.id, cls: s.className, h: Math.round(s.getBoundingClientRect().height)})),
            tbc: document.body.innerText.match(/TBC/g)?.length || 0,
        })""")
        info["console"] = errs
        report[w] = info
        page.screenshot(path=f"{OUT}/full-{w}.png", full_page=True)
        secs = page.query_selector_all("main > section")
        for i, s in enumerate(secs, 1):
            s.screenshot(path=f"{OUT}/s{i:02d}-{w}.png")
        ctx.close()
    b.close()
print(json.dumps(report, indent=1))
