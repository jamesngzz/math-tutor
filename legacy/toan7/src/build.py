import os
d=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(d,f)).read()
s=r('src.html')
for k,f in [('TKBLOCK','tk_v1.js'),('HINHBLOCK','hinh_v1.js'),('GEOBLOCK','geo.js'),('GUIDEBLOCK','guide.js'),('GAMEBLOCK','game.js'),('SYNCBLOCK','sync.js')]:
    tag='/*'+k+'*/'
    if tag in s: s=s.replace(tag,r(f) if os.path.exists(os.path.join(d,f)) else '')
import json
cfg=os.path.join(d,'config.json')
if os.path.exists(cfg):
    c=json.load(open(cfg))
    s=s.replace("const CONFIG={SUPA_URL:'',SUPA_KEY:''};",'const CONFIG='+json.dumps({'SUPA_URL':c.get('SUPA_URL',''),'SUPA_KEY':c.get('SUPA_KEY','')})+';')
if os.environ.get('DEMO'):
    s=s.replace('const DEMO=false;','const DEMO=true;')
ch=r('chi.html') if os.path.exists(os.path.join(d,'chi.html')) else None
if ch and os.path.exists(cfg):
    ch=ch.replace("const CONFIG={SUPA_URL:'',SUPA_KEY:''};",'const CONFIG='+json.dumps({'SUPA_URL':c.get('SUPA_URL',''),'SUPA_KEY':c.get('SUPA_KEY','')})+';')
if ch and os.environ.get('CHI_OUT'):
    open(os.environ['CHI_OUT'],'w').write(ch)
out=os.environ.get('OUT')
if out:
    open(out,'w').write(s);print('test build',out);raise SystemExit
os.makedirs(os.path.join(d,'dist'),exist_ok=True)
open(os.path.join(d,'dist','index.html'),'w').write(s)
open(os.path.join(d,'index.html'),'w').write(s)
if ch: open(os.path.join(d,'dist','chi.html'),'w').write(ch)
print('built',len(s))
