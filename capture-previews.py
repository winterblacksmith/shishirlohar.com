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
    p=browser.new_page(viewport=dict(width=1280,height=800))
    p.goto('https://shishirlohar.com/quant/lab/')
    p.wait_for_timeout(2200)
    print('TITLE',p.locator('button').all_text_contents())
    p.locator('button').filter(has_text='Run').first.click(timeout=4000)
    p.wait_for_timeout(1800)
    p.evaluate("window.scrollTo(0,340)")
    p.wait_for_timeout(800)
    save('orion2',p.screenshot())
    browser.close()