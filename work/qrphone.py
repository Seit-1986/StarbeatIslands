from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json
sys.path.insert(0,'./qr-deps')
from PIL import Image
import zxingcpp
url='http://127.0.0.1:3000/'
target=json.loads(Path('matrix-meta.json').read_text())['target']
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 ctx=b.new_context(**pw.devices['Pixel 5'],accept_downloads=True)
 p=ctx.new_page()
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda msg:print(msg.type,msg.text[:180]) if msg.type in ['error','warning'] else None)
 p.goto(url+'qr/')
 p.screenshot(path='qrScreen.png',scale='css')
 result=zxingcpp.read_barcode(Image.open('qrScreen.png'))
 assert result and result.text==target
 decoded=url+result.text.split('.site/',1)[1]
 with p.expect_download(timeout=13000) as ev:
  p.goto(decoded)
 d=ev.value
 assert d.suggested_filename=='Starbeat-Islands.html'
 assert d.path().read_bytes()==Path('../output/index.html').read_bytes()
 print('Android emulation: initial download verified',d.suggested_filename)
 p.screenshot(path='androidScreen.png',scale='css')
 with p.expect_download(timeout=12000) as ev:p.locator('#download').tap()
 assert ev.value.path().read_bytes()==d.path().read_bytes()
 print('Manual download works too.')
 p.route('**/downloaded-game.html',lambda r:r.fulfill(content_type='text/html',body=d.path().read_bytes()))
 p.goto(url+'downloaded-game.html')
 ctx.set_offline(True)
 p.locator('#start').wait_for()
 p.locator('#start').tap(timeout=25000)
 p.wait_for_selector('#game',state='visible',timeout=30000)
 p.locator('#assist').tap(timeout=22000)
 print('Game running',p.locator('#task').inner_text())
 assert '1 / 115' in p.locator('#task').inner_text()
 print('Errors',errors);assert not errors
 b.close()
