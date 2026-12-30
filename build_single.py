"""Bundle the PIECE project into one self-contained index.html for the preview deploy.

The repo deploy is a single file because GitHub's web upload takes one file at a time;
the real project stays multi-file in app/. Everything is inlined verbatim: no CSS, JS
or image is rewritten.

usage: python3 build_single.py   ->  dist/index.html
"""
import base64
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(ROOT, 'app')
OUT = os.path.join(ROOT, 'dist')

MIME = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
        '.webp': 'image/webp', '.svg': 'image/svg+xml'}


def data_uri(rel_path):
    path = os.path.join(APP, rel_path)
    if not os.path.exists(path):
        return None
    ext = os.path.splitext(path)[1].lower()
    with open(path, 'rb') as fh:
        return 'data:%s;base64,%s' % (MIME.get(ext, 'application/octet-stream'),
                                      base64.b64encode(fh.read()).decode())


def main():
    html = open(os.path.join(APP, 'index.html'), encoding='utf-8').read()
    css = open(os.path.join(APP, 'css', 'site.css'), encoding='utf-8').read()
    js = open(os.path.join(APP, 'js', 'site.js'), encoding='utf-8').read()
    cfg = open(os.path.join(APP, 'js', 'config.js'), encoding='utf-8').read()

    # stylesheet -> inline style
    html = html.replace('<link rel="stylesheet" href="css/site.css">',
                        '<style>\n' + css + '\n</style>')

    # scripts -> inline, config first
    html = html.replace('<script src="js/config.js"></script>',
                        '<script>\n' + cfg + '\n</script>')
    html = html.replace('<script src="js/site.js"></script>',
                        '<script>\n' + js + '\n</script>')

    # every local image reference, in markup and in the catalog data
    missing = []

    def repl_markup(m):
        uri = data_uri(m.group(1))
        if uri is None:
            missing.append(m.group(1))
            return m.group(0)
        return m.group(0).replace(m.group(1), uri)

    html = re.sub(r'(?:src|href)="((?:assets|img)/[^"]+)"', repl_markup, html)

    def repl_data(m):
        uri = data_uri(m.group(2))
        if uri is None:
            missing.append(m.group(2))
            return m.group(0)
        return m.group(1) + '"' + uri + '"'

    html = re.sub(r'(img:)"((?:assets/)?(?:p\d+|look-0\d|hero2)\.jpg)"', repl_data, html)

    os.makedirs(OUT, exist_ok=True)
    out = os.path.join(OUT, 'index.html')
    open(out, 'w', encoding='utf-8').write(html)
    left = re.findall(r'(?:src|href)="((?:assets|img)/[^"]+)"', html)
    print('wrote', out, '%.2f MB' % (len(html) / 1e6))
    print('missing assets:', sorted(set(missing)) or 'none')
    print('unresolved local refs:', sorted(set(left)) or 'none')


if __name__ == '__main__':
    main()
