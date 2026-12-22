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
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    for w in [1440,390]:
        p=browser.new_page(viewport=dict(width=w,height=900))
        p.goto('https://shishirlohar.com/experience/#warnell')
        for i in range(10):
            if p.locator('.panda-gallery').count():break
            p.wait_for_timeout(5000)
            p.reload()
        p.wait_for_timeout(1300)
        print('CHECK',w,p.locator('#warnell .tags').inner_text(timeout=3000),p.locator('#warnell').bounding_box())
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth && document.querySelectorAll('.panda-gallery img').length===2 && [...document.querySelectorAll('.panda-gallery img')].every(i=>i.naturalWidth)")
        save('screen'+str(w),p.screenshot())
        for i in range(2):
            p.locator('.panda-gallery button').nth(i).click(timeout=4000)
            p.wait_for_selector('.preview-modal[open]',timeout=3000)
            p.keyboard.press('Escape')
            assert not p.locator('.preview-modal').is_visible()
        p.close()
