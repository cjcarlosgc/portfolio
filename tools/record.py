"""Record desktop/mobile walkthrough videos + screenshots of the portfolio, in EN and ES.
Adapted from portfolio-preview/record2.py (original untouched).
Usage: python3 tools/record.py [dm] [en,es]      e.g.  python3 tools/record.py dm en,es
Outputs to /workspace/portfolio-site-media/.  Needs: playwright (python), ffmpeg."""
import subprocess, time, shutil, os, sys
from playwright.sync_api import sync_playwright
SITE=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
import os as _o
SUF=_o.environ.get('SUFFIX','')
OUT=_o.environ.get('OUTDIR','/workspace/portfolio-site-media'); PORT=int(_o.environ.get('PORT','8772'))
os.makedirs(OUT,exist_ok=True)
srv=subprocess.Popen(['python3','-m','http.server',str(PORT),'--bind','127.0.0.1','-d',SITE],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
def st(pg,sel,dur,off=0,pause=0):
    # fallback timer: when the contact dialog opens on scroll, lenis is stopped and onComplete never fires
    pg.evaluate("([s,d,o])=>new Promise(r=>{lenis.scrollTo(typeof s==='number'?s:document.querySelector(s),{duration:d,offset:o,easing:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,onComplete:r});setTimeout(r,(d+3)*1000)})",[sel,dur,off])
    pg.wait_for_timeout(pause)
def by(pg,px,dur,pause=0):
    y=pg.evaluate("scrollY")+px; st(pg,y,dur,0,pause)
def hover(pg,sel,pause=500,steps=20):
    bb=pg.locator(sel).first.bounding_box(); pg.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2,steps=steps); pg.wait_for_timeout(pause)
def shot(pg,name,sel=None,off=0,wait=900):
    if sel: st(pg,sel,0.01,off,wait)
    pg.screenshot(path=f'{OUT}/{name}{SUF}.png')
def finish(ctx,pg,name,trim=0.0):
    pg.wait_for_timeout(300); path=pg.video.path(); ctx.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(trim),'-i',path,'-c:v','libx264','-preset','slow','-crf','20','-pix_fmt','yuv420p','-r','30','-movflags','+faststart','-an',f'{OUT}/{name}{SUF}.mp4'],check=True); print(name,'ok')
# elements wider than the viewport / text clipped, to catch broken Spanish copy
OVERFLOW_JS="""()=>{const W=innerWidth,bad=[];document.querySelectorAll('body *').forEach(e=>{
  if(e.closest('.mosaic,.thread,.ring-txt,.fl,.stage,.marquee,.intro,#intro,.contact'))return;
  const r=e.getBoundingClientRect(); if(!r.width||getComputedStyle(e).position==='fixed')return;
  if(r.right>W+1||r.left<-1)bad.push([e.tagName+'.'+(e.className.baseVal??e.className),Math.round(r.left),Math.round(r.right),(e.textContent||'').trim().slice(0,40)]);
  if(e.children.length===0&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible')bad.push(['CLIP '+e.tagName+'.'+e.className,e.scrollWidth,e.clientWidth,(e.textContent||'').trim().slice(0,40)]);});
  return bad.slice(0,25)}"""
which=sys.argv[1] if len(sys.argv)>1 else 'dm'
langs=(sys.argv[2] if len(sys.argv)>2 else 'en,es').split(',')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--enable-gpu-rasterization'])
    vd=f'{OUT}/_vid{SUF}'
    for L in langs:
        url=f'http://127.0.0.1:{PORT}/index.html?lang={L}'
        if 'd' in which:
            shutil.rmtree(vd,ignore_errors=True)
            ctx=b.new_context(viewport={'width':1440,'height':900},record_video_dir=vd,record_video_size={'width':1440,'height':900})
            pg=ctx.new_page(); pg.goto(url)
            pg.wait_for_timeout(6800)
            shot(pg,f'desktop-{L}-hero',wait=300)
            pg.mouse.move(380,300,steps=25); pg.wait_for_timeout(500); pg.mouse.move(900,520,steps=40); pg.wait_for_timeout(700)
            hover(pg,'.hero__pri',700,15)
            pg.mouse.move(640,400,steps=10)
            st(pg,'.statement',2.4,0,1800)
            shot(pg,f'desktop-{L}-statement',wait=100)
            by(pg,700,3.0,300)
            st(pg,'#work',1.8,-20,500); hover(pg,'#mrow1 .tile:nth-child(3)',900,18)
            by(pg,420,1.8,200)
            st(pg,'#project',1.6,0,1100); st(pg,'.arch',1.2,-120,1500)
            shot(pg,f'desktop-{L}-rag',wait=100)
            st(pg,'#experience',1.4,0,700); st(pg,'#case-01',1.2,-60,1300); hover(pg,'#case-01 .deck',600,12)
            shot(pg,f'desktop-{L}-case01',wait=100)
            st(pg,'#case-02',1.0,-60,900); st(pg,'#case-05',1.4,-60,1000)
            st(pg,'#stack',1.5,0,1700); hover(pg,'.aicard:nth-child(2)',700,14)
            shot(pg,f'desktop-{L}-stack',wait=100)
            st(pg,'#services',1.4,0,1000); by(pg,500,2.4,600)
            shot(pg,f'desktop-{L}-services',wait=100)
            st(pg,'#about',1.4,0,1300); st(pg,'.filllist',1.8,-300,400)
            st(pg,'#talk',1.4,0,300)
            if pg.evaluate("document.querySelector('#contact').hidden"): hover(pg,'#talkBtn',1100,16)
            if pg.locator('#talkBtn').is_visible() and not pg.evaluate("document.querySelector('#talkBtn').closest('[inert]')!==null || !document.querySelector('#contact').hidden"): pg.click('#talkBtn')
            pg.wait_for_timeout(2300)
            shot(pg,f'desktop-{L}-contact',wait=100)
            finish(ctx,pg,f'portfolio-desktop-{L}')
        if 'm' in which:
            shutil.rmtree(vd,ignore_errors=True)
            ctx=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2,record_video_dir=vd,record_video_size={'width':390,'height':844})
            pg=ctx.new_page(); pg.goto(url)
            pg.wait_for_timeout(5600)
            shot(pg,f'mobile-{L}-hero',wait=300)
            st(pg,'.statement',1.6,0,2200); shot(pg,f'mobile-{L}-statement',wait=100); by(pg,500,1.6,100)
            st(pg,'#work',1.2,0,500)
            st(pg,'#project',1.1,0,500); shot(pg,f'mobile-{L}-rag',wait=100)
            st(pg,'#case-01',1.2,-60,700); shot(pg,f'mobile-{L}-case01',wait=100)
            st(pg,'#case-02',1.0,-60,700); shot(pg,f'mobile-{L}-case02',wait=100)
            st(pg,'#stack',1.2,0,1000); shot(pg,f'mobile-{L}-stack',wait=100)
            st(pg,'#services',1.1,0,200); by(pg,450,1.4,600); shot(pg,f'mobile-{L}-services',wait=100)
            st(pg,'#about',1.1,0,600); shot(pg,f'mobile-{L}-about',wait=100)
            st(pg,'#talk',1.0,0,300); shot(pg,f'mobile-{L}-talk',wait=100)
            if pg.evaluate("document.querySelector('#contact').hidden"): pg.tap('#talkBtn')
            pg.wait_for_timeout(1700)
            shot(pg,f'mobile-{L}-contact',wait=100)
            print(L,'mobile overflow candidates:',pg.evaluate(OVERFLOW_JS))
            finish(ctx,pg,f'portfolio-mobile-{L}')
    shutil.rmtree(vd,ignore_errors=True)
    b.close()
srv.terminate()
