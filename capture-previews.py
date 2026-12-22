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
    p.get_by_text('Dataset library',exact=True).first.click(timeout=6000)
    p.wait_for_timeout(2500)
    save('library',p.screenshot())
    p.keyboard.press('Escape')
    p.wait_for_timeout(2000)
    box=p.locator('textarea:visible').last
    box.fill('Show a map of the stands colored by stand age for the earliest available year.',timeout=6000)
    box.press('Enter')
    for i in range(12):
        p.wait_for_timeout(4000)
        if p.frames[1:] and any('folium' in f.url for f in p.frames):break
    p.wait_for_timeout(3500)
    print('TEXT',p.locator('body').inner_text()[-600:])
    save('answer',p.screenshot())
    for f in p.frames:
        if f.locator('.leaflet-container').count():
            save('map',f.locator('.leaflet-container').first.screenshot(timeout=6000))
            save('mapview',p.screenshot())
            break
