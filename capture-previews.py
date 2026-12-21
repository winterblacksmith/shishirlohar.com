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
    grab('cardlab','https://shishirlohar.com/cardlab/#poker')
    grab('orion','https://shishirlohar.com/quant/lab/',340)
    grab('spotr','https://spotrcars.com/')
    for key in ['age-species-2022','tcuft-2022']:
        try:save(key,urllib.request.urlopen('https://raw.githubusercontent.com/winterblacksmith/PANDA-docs/main/static/img/'+key+'.jpg').read())
        except Exception:traceback.print_exc()
    subprocess.run(['git','clone','--depth','1','https://github.com/winterblacksmith/health-trend-predictor.git','/tmp/health'],check=True)
    os.chdir('/tmp/health')
    subprocess.run(['pip','install','-q','streamlit','scikit-learn','pandas'],check=True)
    subprocess.run(['python','train_model.py'],cwd='src',check=True)
    server=subprocess.Popen(['streamlit','run','app.py','--server.headless=true','--server.address=127.0.0.1','--browser.gatherUsageStats=false'])
    time.sleep(4)
    grab('health','http://127.0.0.1:8501/',100)
    server.terminate()
    browser.close()
