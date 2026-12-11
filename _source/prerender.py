# Fills every data-bind element in index.html with the current text from data/content.json.
import json, re, html
s = open('index.html', encoding='utf-8').read()
c = json.load(open('data/content.json', encoding='utf-8'))
def get(path):
    o = c
    for k in path.split('.'):
        o = o.get(k) if isinstance(o, dict) else None
    return '' if o is None else str(o)
s = re.sub(r'(<(\w+)\b[^>]*\bdata-bind="([^"]+)"[^>]*>)([^<]*)(</\2>)',
           lambda m: m.group(1) + html.escape(get(m.group(3)), quote=False) + m.group(5), s)
open('index.html', 'w', encoding='utf-8').write(s)
