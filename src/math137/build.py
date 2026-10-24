#!/usr/bin/env python3
"""Assemble the MATH 137 deck.
dist/math137.html  -> drop into the Study Deck repo (gated, account sync via /api)
dist/preview.html  -> standalone preview (no login, progress in this browser)"""
import pathlib, re, sys
root = pathlib.Path(__file__).parent
src = root  # sources sit next to this script in the site repo
dist = root / 'dist'; dist.mkdir(exist_ok=True)
read = lambda n: (src / n).read_text()

data_files = ['units_a.js', 'units_b.js', 'units_c.js', 'bank_pp1.js', 'bank_pp2.js', 'bank_more.js', 'drills.js', 'mocks.js', 'notes.js', 'features.js', 'bank_notes.js', 'bank_quiz.js', 'bank_lect.js', 'bank_mobius.js', 'cards_more.js']
problems = []
for f in data_files:
    t = read(f)
    if '${' in t: problems.append(f"{f}: contains '${{' (template interpolation)")
    if '</script' in t.lower(): problems.append(f"{f}: contains </script")
if problems:
    print('\n'.join(problems)); sys.exit(1)

app = 'const R=String.raw;\nconst UNITS=[];\nconst BANK=[];const B=o=>BANK.push(o);\n' + '\n'.join(read(f) for f in data_files) + '\n' + read('engine.js')
(dist / 'app.js').write_text(app)
shell = read('shell.html').replace('/*CSS*/', read('style.css'))

site = shell.replace('<!--GATE-->', '<script>document.documentElement.classList.add("gate")</script>') \
    .replace('<!--ACCT-->', '') \
    .replace('<!--APP-->', '<script type="text/plain" id="appCode">\n' + app + '\n</script>\n<script>' + read('layer.js') + '</script>')
(dist / 'math137.html').write_text(site)

preview = shell.replace('<!--GATE-->', '') \
    .replace('<!--ACCT-->', '<span>Preview · progress saves in this browser</span>') \
    .replace('<!--APP-->', '<script>\n' + app + '\n</script>')
(dist / 'preview.html').write_text(preview)
art = preview
for tag in ['<!doctype html>\n','<html lang="en">\n','<head>\n','</head>\n','<body>\n','</body>\n','</html>\n','<meta charset="utf-8">\n','<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n']:
    art = art.replace(tag, '', 1)
ti = art.index('<title>'); te = art.index('</title>')+8
art = art[ti:te] + '\n' + art[:ti] + art[te:]
(dist / 'artifact.html').write_text(art)
print('ok', len(site)//1024, 'KB site,', len(preview)//1024, 'KB preview')
