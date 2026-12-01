"""Verify one BUILT page: python -X utf8 scripts/verify-built.py <slug> "<head phrase>". Reads dist/client/<slug>.html."""
import json, os, re, sys
from html.parser import HTMLParser

SLUG = sys.argv[1] if len(sys.argv) > 1 else "custom-orthotics"
HEAD = sys.argv[2] if len(sys.argv) > 2 else "custom orthotics"
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dist", "client", SLUG + ".html")
html = open(P, encoding='utf-8').read()

title = re.search(r'<title>(.*?)</title>', html, re.S).group(1)
desc = re.search(r'<meta name="description" content="(.*?)"', html, re.S).group(1)
robots = re.search(r'<meta name="robots" content="(.*?)"', html).group(1)
canon = re.search(r'<link rel="canonical" href="(.*?)"', html).group(1)
print('title', len(title), '|', title[:80], '...')
print('meta ', len(desc), '|', desc)
print('robots', robots, '| canonical', canon)

main = re.search(r'<main id="main">(.*?)</main>', html, re.S).group(1)
text = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', main, flags=re.S)
heads = re.findall(r'<h([1-3])[^>]*>(.*?)</h\1>', text, re.S)
clean = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', s)).strip()
print('H1:', [clean(h) for l, h in heads if l == '1'])
print('H2s:'); [print('  -', clean(h)) for l, h in heads if l == '2']
print('H3 count:', sum(1 for l, h in heads if l == '3'))
body = clean(text)
norm = lambda t: re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9$ ]+', ' ', t.lower().replace('-', ' '))).strip()
n = norm(body)
words = len(n.split())
print('main words', words)
for ph in [HEAD, 'craigieburn', 'medicare']:
    c = len(re.findall(r'\b' + re.escape(ph) + r'\b', n))
    print(f'  {ph:24s} {c:3d}  density(2x for 2-word)={c * len(ph.split()) / words * 100:.2f}%')
print('near-me family:', len(re.findall(r'\bnear (me|you|by)\b', n)))
first100 = ' '.join(n.split()[:100])
print('keyword in first 100 words:', HEAD in first100, '| guide-only line in first 100:', 'general guides only' in first100)
print('details tags in main:', len(re.findall(r'<details', main)), '| FAQ h3 questions:', len(re.findall(r'class="ds-qa__q"', main)))
print('banned words:', re.findall(r'\b(best|cure[sd]?|guarantee[sd]?|testimonial\w*)\b', body, re.I))
print('em/en dashes in main:', len(re.findall('[\u2013\u2014]', body)))
print('TBC occurrences (placeholders to confirm):', re.findall(r'.{25}TBC.{25}', body))
print('$ figures:', sorted(set(re.findall(r'\$[\d,\.]+', body))))
links = re.findall(r'<a [^>]*href="([^"]+)"', main)
internal = [l for l in links if l.startswith('/')]
external = [l for l in links if l.startswith('http')]
print('internal links in main:', len(internal), sorted(set(internal)))
print('external links in main:', external)
imgs = re.findall(r'<img [^>]*alt="([^"]*)"', main)
print('img alts:', imgs)
for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
    j = json.loads(m.group(1))
    types = [x.get('@type') for x in j.get('@graph', [j])]
    print('JSON-LD types:', types)
    for x in j.get('@graph', []):
        if x.get('@type') == 'FAQPage':
            print('  FAQPage questions:', len(x['mainEntity']))
    s = m.group(1)
    print('  has Review/Rating/aggregate:', bool(re.search(r'Review|AggregateRating|ratingValue', s)))
