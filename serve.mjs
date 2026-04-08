import http from 'http';
import fs from 'fs';
import path from 'path';
const port = 3000;
const mime = { '.html':'text/html', '.css':'text/css', '.js':'application/javascript', '.json':'application/json', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml', '.mp4':'video/mp4' };
const server = http.createServer((req,res) => {
  const safeUrl = req.url === '/' ? '/index.html' : decodeURIComponent(req.url.split('?')[0]);
  const filePath = path.join(process.cwd(), safeUrl);
  fs.readFile(filePath, (err,data) => {
    if (err) { res.writeHead(404, { 'Content-Type':'text/plain' }); res.end('Not found'); return; }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    res.end(data);
  });
});
server.listen(port, () => { console.log(`Serving on http://localhost:${port}`); });
