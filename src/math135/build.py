# Builds ../../math135.html (the MATH 135 deck for Study Deck) from the files in this folder.
# Run from this folder: python3 build.py   (needs Node.js for the syntax check)
import os, re, subprocess
here = os.path.dirname(os.path.abspath(__file__))
os.chdir(here)
parts = ['data0.js','u1_2.js','u3_4.js','u5_6.js','u7_8.js','u9_11.js','u_extra.js','drill.js','drill2.js','sheets.js','mocks.js',
         'full1.js','full2.js','full3.js','full4.js','bank1.js','bank2.js','bank3.js','bank4.js','bank5.js','bank6.js',
         'cards.js','extra_mc_cards.js','mobius_piazza.js','deck.js']
js = '\n'.join(open(p, encoding='utf-8').read() for p in parts)
tmp = os.path.join(here, '.deck_all.js'); open(tmp, 'w', encoding='utf-8').write(js)
r = subprocess.run(['node', '--check', tmp], capture_output=True, text=True); os.remove(tmp)
if r.returncode: raise SystemExit('JavaScript syntax error:\n' + r.stderr[:2000])
bad = 0
for p in parts[:-1]:
    s = open(p, encoding='utf-8').read()
    for m in re.finditer(r'\$\$?([^$]+?)\$\$?', s):
        if re.search(r'[<>]', m.group(1)): print('Use \\lt/\\gt in math:', p, m.group(1)[:60]); bad += 1
    for m in re.finditer(r'R`([^`]*)`', s):
        if m.group(1).replace('$$', '').count('$') % 2: print('Unbalanced $ in', p, m.group(1)[:80]); bad += 1
    if '${' in s: print('Template interpolation in content file', p); bad += 1
if bad: raise SystemExit(f'{bad} content problem(s); fix them before building.')
assert '</script' not in js and '<!--' not in js
ICON = "data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2064%2064%27%3E%3Crect%20width=%2764%27%20height=%2764%27%20rx=%2714%27%20fill=%27%234f2683%27/%3E%3Crect%20x=%2712%27%20y=%2716%27%20width=%2730%27%20height=%2722%27%20rx=%274%27%20fill=%27none%27%20stroke=%27%23e3b84a%27%20stroke-width=%274%27/%3E%3Crect%20x=%2722%27%20y=%2726%27%20width=%2730%27%20height=%2722%27%20rx=%274%27%20fill=%27%234f2683%27%20stroke=%27%23e3b84a%27%20stroke-width=%274%27/%3E%3C/svg%3E"
top = open('deck_top.html', encoding='utf-8').read()
i = top.index('<div class="wrap">')
html = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
  '<meta name="description" content="MATH 135 midterm deck on Study Deck: learn every topic from zero, practise proofs with full solutions, and take timed mock midterms.">\n'
  f'<link rel="icon" href="{ICON}">\n'
  '<script>document.documentElement.classList.add("gate")</script>\n<style>html,body{margin:0}</style>\n'
  + top[:i] + '</head>\n<body>\n' + top[i:]
  + '\n<script type="text/plain" id="appCode">\n' + js + '\n</script>\n<script>\n' + open('host_layer.js', encoding='utf-8').read() + '\n</script>\n</body>\n</html>\n')
out = os.path.join(here, '..', '..', 'math135.html')
open(out, 'w', encoding='utf-8').write(html)
print('Wrote math135.html,', len(html), 'characters')
