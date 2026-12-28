from pathlib import Path
import zlib,re,base64,sys
sys.path.insert(0,'./qr-deps')
from PIL import Image
import zxingcpp
root=Path('../sites/starbeat-islands/dist')
img=Image.open(root/'qr/Starbeat-QR.png')
for i in [img,Image.open('public-small.png'),img.resize((338,450))]:
 q=zxingcpp.read_barcode(i);print(i.size,q and q.text)
 assert q and q.text=='https://starbeat-islands-skybeat.leapingstoat2048.chatgpt.site/android/'
html=(root/'android/index.html').read_text()
game=(root/'index.html').read_bytes()
assert base64.b64decode(re.search("const encoded='([^']+)'",html)[1])==game
for p in root.rglob('*.html'):
 s=p.read_text()
 assert not any(w in s for w in ['preview.chatgpt.site','/workspace/','source_repository_credential','appgprj_', 'oai-authenticated-'])
print('QR scan and game verified')
