import os,sys,json
sys.path.insert(0,'./qr-deps')
import qrcode
from pathlib import Path
url=sys.argv[1]
assert url.startswith('https://') and url.endswith('/android/')
qr=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_Q,box_size=12,border=5)
qr.add_data(url,optimize=0)
qr.make(fit=True)
matrix=qr.get_matrix()
w=len(matrix)
path=''.join(f'M{x} {y}h1v1h-1z' for y,row in enumerate(matrix) for x,dark in enumerate(row) if dark)
Path('matrix.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w*12}" height="{w*12}" viewBox="0 0 {w} {w}" shape-rendering="crispEdges"><rect width="{w}" height="{w}" fill="#ffffff"/><path d="{path}" fill="#1e103c"/></svg>')
Path('matrix-meta.json').write_text(json.dumps({'width':w,'target':url}))
print(w,'modules, target',url)
