from pathlib import Path
import json,sys
sys.path.insert(0,'./qr-deps')
from playwright.sync_api import sync_playwright
from PIL import Image
import zxingcpp
url='http://127.0.0.1:3000/'
target=json.loads(Path('matrix-meta.json').read_text())['target']
out=Path('../output/qr/Starbeat-QR.png')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport=json.loads(Path('size.json').read_text()), device_scale_factor=2)
 p.on('pageerror',lambda e: print('error',e))
 p.route('**/poster.html',lambda r:r.fulfill(content_type='text/html',path='poster.html'))
 p.goto(url+'poster.html')
 p.evaluate('document.fonts.ready')
 p.screenshot(path=str(out))
 p.screenshot(path='p_check.png',scale='css')
 b.close()
for file in [str(out),'p_check.png']:
 im=Image.open(file)
 result=zxingcpp.read_barcode(im)
 assert result and result.text==target
 print('QR verified',file,im.size,result.text)
