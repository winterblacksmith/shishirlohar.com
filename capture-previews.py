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
    p=browser.new_page(viewport=dict(width=1440,height=920))
    p.goto('https://perseus-panda.up.railway.app/')
    p.wait_for_timeout(8500)
    print('TEXT',p.locator('body').inner_text()[:1400])
    save('panda',p.screenshot())
