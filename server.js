// Server tĩnh siêu nhẹ, không cần cài thêm thư viện.
// - Chạy trên máy:  npm start  (mở http://localhost:3000)
// - Trên Vercel: file này được dùng làm hàm xử lý (xem vercel.json)
const http = require('http');
const fs = require('fs');
const path = require('path');

const PUBLIC_DIR = path.join(__dirname, 'public');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json'
};

function handler(req, res) {
  let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath === '/' || urlPath === '') urlPath = '/index.html';
  const file = path.normalize(path.join(PUBLIC_DIR, urlPath));
  // chặn truy cập ra ngoài thư mục public
  const target = file.startsWith(PUBLIC_DIR) && fs.existsSync(file) && fs.statSync(file).isFile()
    ? file
    : path.join(PUBLIC_DIR, 'index.html');
  res.setHeader('Content-Type', TYPES[path.extname(target)] || 'application/octet-stream');
  res.setHeader('Cache-Control', target.endsWith('.html') ? 'no-cache' : 'public, max-age=3600');
  fs.createReadStream(target).pipe(res);
}

module.exports = handler;

if (require.main === module) {
  const port = process.env.PORT || 3000;
  http.createServer(handler).listen(port, () => {
    console.log(`OmniPOS đang chạy: http://localhost:${port}`);
  });
}
