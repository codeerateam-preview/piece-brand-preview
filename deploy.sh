#!/bin/sh
# stamps every asset URL and the content build file, then pushes
set -e
STAMP=$(date -u +%Y%m%d-%H%M%S)
cd "$(dirname "$0")"
printf '{"build":"%s"}\n' "$STAMP" > build.json
python3 - "$STAMP" <<'PY'
import glob,re,sys
st=sys.argv[1]
for f in glob.glob('*.html')+glob.glob('shop/*.html'):
    s=open(f,encoding='utf-8').read()
    s2=re.sub(r'\?v=[A-Za-z0-9._-]+','?v='+st,s)
    if s2!=s: open(f,'w',encoding='utf-8').write(s2)
print('stamped',st)
PY
