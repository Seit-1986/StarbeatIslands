from urllib.request import build_opener,Request
from pathlib import Path
import zlib,re,base64,sys
sys.path.insert(0,'./qr-deps')
from PIL import Image
import zxingcpp
from io import BytesIO
origin='https://starbeat-islands-skybeat.leapingstoat2048.chatgpt.site'
def anon(path):
 res=build_opener().open(Request(origin+path,headers={'User-Agent':'Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Mobile Safari/537.36'}),timeout=23)
 raw=res.read()
 print(path,res.status,res.geturl().split('?')[0],len(raw),res.headers.get_content_type())
 assert res.geturl().startswith(origin+'/')
 return raw
qr=zxingcpp.read_barcode(Image.open(BytesIO(anon('/qr/Starbeat-QR.png'))))
assert qr and qr.text==origin+'/android/'
html=anon(qr.text[len(origin):]).decode()
assert base64.b64decode(re.search("const encoded='([^']+)'",html)[1])==Path('../sites/starbeat-islands/dist/index.html').read_bytes()
assert b'Starbeat-QR.png' in anon('/qr/')
assert b'Starbeat Islands' in anon('/')
print('Success on four anonymous requests, no cookies or credentials')
