from playwright.sync_api import sync_playwright
from PIL import Image
import base64, io, subprocess, urllib.request, time, os, traceback
def save(key, raw):
    im=Image.open(io.BytesIO(raw)).convert("RGB")
    im.thumbnail((1100,820))
    out=io.BytesIO()
    im.save(out,format="WEBP",quality=84)
    print('SIZE',key,im.size,len(out.getvalue()))
    code=base64.b64encode(out.getvalue()).decode()
    for j in range(0,len(code),3000):print("SNAP",key,code[j:j+3000])
def grab(key,url,shift=0):
    p=browser.new_page(viewport=dict(width=1280,height=800))
    try:
        p.goto(url,wait_until='domcontentloaded',timeout=24000)
        p.wait_for_timeout(3500)
        if key=='cardlab':
            p.get_by_role('button',name='Call 1',exact=True).click(timeout=3500)
            p.wait_for_timeout(1600)
        if shift: p.mouse.wheel(0,shift); p.wait_for_timeout(1300)
        print('TITLE',key,p.title(),p.locator('body').inner_text()[:150])
        save(key,p.screenshot())
    except Exception:traceback.print_exc()
    p.close()
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    p=browser.new_page()
    for w in [1440,390]:
        p.set_viewport_size(dict(width=w,height=900))
        p.goto('https://shishirlohar.com/projects/')
        for attempt in range(14):
            if p.locator('.project-preview').count():break
            p.wait_for_timeout(4000)
            p.reload()
        p.wait_for_selector('.project-preview',timeout=5000)
        p.wait_for_timeout(1000)
        print('TITLE',w,p.evaluate("Array.from(document.querySelectorAll('.project-preview img'),i=>[i.naturalWidth,i.offsetWidth,Math.round(i.getBoundingClientRect().top)])"))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth && document.querySelectorAll('.project-preview img').length===7 && [...document.querySelectorAll('.project-preview img')].every(i=>i.naturalWidth)")
        if w==1440:save('grid',p.screenshot())
        p.locator('.project-preview').first.click(timeout=4000)
        p.wait_for_selector('.preview-modal[open]',timeout=3000)
        p.keyboard.press('Escape')
        assert not p.locator('.preview-modal').is_visible()
    for path in ['','projects/','experience/']:
        p.goto('https://shishirlohar.com/'+path)
        print('TITLE',path,p.evaluate("[document.body,document.documentElement].map(e=>getComputedStyle(e).backgroundColor+' '+getComputedStyle(e).backgroundImage.slice(0,65))"))
    browser.close()