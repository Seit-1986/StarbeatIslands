from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1366,'height':768})
 p.on('console',lambda msg: print('console',msg.text[:350]))
 p.on('pageerror',lambda e: print('error',e))
 p.route('**/*',lambda route:route.fulfill(content_type='text/html',body=Path('../output/index.html').read_text().replace('antialias:!0,powerPreference','antialias:!1,powerPreference').replace('1980/Math.max','930/Math.max')))
 p.goto('http://127.0.0.1:3000/')
 def shot(s,w=0,h=0):
  if w:p.set_viewport_size({'width':w,'height':h})
  p.wait_for_timeout(470)
  p.screenshot(path=s+'.jpg',quality=90,timeout=14000)
 if len(sys.argv)>1:exec(open(sys.argv[1]).read())
 else:
  shot('a')
  shot('b',390,844)
 b.close()
