#!/usr/bin/env python3
"""Assemble the CS 135 deck.
dist/cs135.html   -> copy to the Study Deck repo root (gated, account sync via /api)
dist/preview.html -> standalone preview (no login, progress in this browser)
dist/app.js       -> the combined script (used by verify.cjs)
Lesson markup shortcuts expanded here:
  <c>code</c>                -> inline code (< and > escaped)
  <pre class="rk">code</pre> -> code block (< and > escaped; coloured at runtime)
  <tryit>defs|||expr</tryit> -> a live stepper"""
import pathlib, re, sys, html
root = pathlib.Path(__file__).parent
dist = root / 'dist'; dist.mkdir(exist_ok=True)
read = lambda n: (root / n).read_text()

DATA = ['units_a.js', 'units_b.js', 'units_c.js', 'know.js', 'bank_mc.js', 'bank_val.js', 'bank_step.js', 'bank_code.js', 'bank_sa.js', 'bank_tests.js', 'bank_more.js', 'bank_style.js', 'bank_l11.js', 'mocks.js', 'mock_c.js', 'cards.js', 'notes.js']

def esc_lt(s):
    return s.replace('<', '&lt;').replace('>', '&gt;')

def attr(s):
    s = html.unescape(s)
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')

def expand(t):
    t = re.sub(r'<c>(.*?)</c>', lambda m: '<code class="ic">' + esc_lt(m.group(1)) + '</code>', t, flags=re.S)
    t = re.sub(r'<pre class="rk">(.*?)</pre>', lambda m: '<pre class="rk">' + esc_lt(m.group(1)) + '</pre>', t, flags=re.S)
    t = re.sub(r'<tryit>(.*?)\|\|\|(.*?)</tryit>', lambda m: '<div class="tryit" data-defs="' + attr(m.group(1).strip()) + '" data-expr="' + attr(m.group(2).strip()) + '"></div>', t, flags=re.S)
    return t

problems = []
parts = []
for f in DATA:
    t = read(f)
    if '</script' in t.lower(): problems.append(f + ': contains </script')
    t2 = expand(t)
    if '${' in t2: problems.append(f + ": contains '${' (template interpolation)")
    parts.append('/* ---- ' + f + ' ---- */\n' + t2)
if problems:
    print('\n'.join(problems)); sys.exit(1)

prelude = 'const R=String.raw;\nconst UNITS=[];\nconst BANK=[];const B=o=>BANK.push(o);\n'
app = read('bsl.js') + '\n' + prelude + '\n'.join(parts) + '\n' + read('engine.js')
(dist / 'app.js').write_text(app)
(dist / 'data.js').write_text(read('bsl.js') + '\n' + prelude + '\n'.join(parts) + '\nmodule.exports={BSL,UNITS,BANK,MOCKS,CARDS,NOTES};\n')
shell = read('shell.html').replace('/*CSS*/', read('style.css'))

site = shell.replace('<!--GATE-->', '<script>document.documentElement.classList.add("gate")</script>') \
    .replace('<!--ACCT-->', '') \
    .replace('<!--APP-->', '<script type="text/plain" id="appCode">\n' + app + '\n</script>\n<script>' + read('layer.js') + '</script>')
(dist / 'cs135.html').write_text(site)
preview = shell.replace('<!--GATE-->', '') \
    .replace('<!--ACCT-->', '<span>Preview · progress saves in this browser</span>') \
    .replace('<!--APP-->', '<script>\n' + app + '\n</script>')
(dist / 'preview.html').write_text(preview)
print('ok', len(site) // 1024, 'KB site,', len(preview) // 1024, 'KB preview')
