import QRCode from 'qrcode-terminal/vendor/QRCode';
const major = 1, minor = 2;
export const VERSION = `${major}.${String(minor).padStart(3, '0')}`;
export const LIVE_URL = 'https://seit-1986.github.io/StarbeatIslands/';
export function qrSvg(): string {
  const qr = new QRCode(-1, 0); // Fehlerkorrektur M
  qr.addData(LIVE_URL);
  qr.make();
  const size = qr.getModuleCount();
  let path = '';
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (qr.isDark(y, x)) path += `M${x} ${y}h1v1h-1z`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR-Code zum Spiel" viewBox="-4 -4 ${size+8} ${size+8}" shape-rendering="crispEdges"><rect x="-4" y="-4" width="100%" height="100%" fill="white"/><path fill="#241037" d="${path}"/></svg>`;
}

export function sharePanel(): string {
  const svg = qrSvg();
  const download = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  return `<div class="scan">${svg}</div><p>Scanne den Code mit der Handykamera.</p><a class="row" href="${LIVE_URL}" target="_blank" rel="noopener">Spiel öffnen</a><a class="row" href="${download}" download="Starbeat-QR.svg">QR-Code speichern</a>`;
}
