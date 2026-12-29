// RUSE: servidor local para jogar em vários celulares no mesmo Wi-Fi, sem conta.
// Uso: deixe este arquivo ao lado do index.html e da pasta img e rode  node servidor.js  (porta 8080; mude com PORT=3000).
// Ele só serve a página e repassa o estado da mesa entre os celulares. Nada é gravado em disco.
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path');
const PORT = Number(process.env.PORT) || 8080;
const store = {}, clients = new Set();
const frame = () => 'data: ' + JSON.stringify(store) + '\n\n';
const broadcast = () => { const m = frame(); for (const r of clients) r.write(m); };
setInterval(() => { for (const r of clients) r.write(': ping\n\n'); }, 25000);

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/api/ping') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end('{"golpe":1}'); }
  if (url === '/api/events') {
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive' });
    res.write(frame()); clients.add(res); req.on('close', () => clients.delete(res)); return;
  }
  if (req.method === 'POST' && (url === '/api/set' || url === '/api/del')) {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 300000) req.destroy(); });
    req.on('end', () => {
      try {
        const j = JSON.parse(body);
        if (typeof j.path !== 'string' || !/^golpe[\w-]*\/[\w-]{1,80}$/.test(j.path)) throw 0;
        if (url === '/api/set') { if (!j.data || typeof j.data !== 'object') throw 0; store[j.path] = j.data; } else delete store[j.path];
        broadcast(); res.writeHead(204); res.end();
      } catch (e) { res.writeHead(400); res.end(); }
    });
    return;
  }
  if (url === '/' || url === '/index.html') {
    return fs.readFile(path.join(__dirname, 'index.html'), (err, buf) => {
      if (err) { res.writeHead(500); return res.end('index.html precisa estar na mesma pasta do servidor.js'); }
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); res.end(buf);
    });
  }
  const TYPES = { 'favicon.svg': 'image/svg+xml', 'favicon.png': 'image/png', 'icone-180.png': 'image/png', 'capa.jpg': 'image/jpeg', 'musica.mp3': 'audio/mpeg', 'versao.json': 'application/json', 'manifest.webmanifest': 'application/manifest+json', 'sw.js': 'text/javascript', 'icone-192.png': 'image/png', 'icone-512.png': 'image/png', 'peerjs.min.js': 'text/javascript' };
  const extra = TYPES[url.slice(1)];
  if (extra) {
    return fs.readFile(path.join(__dirname, url.slice(1)), (err, buf) => {
      if (err) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': extra, 'cache-control': 'max-age=3600' }); res.end(buf);
    });
  }
  const img = /^\/img\/([a-z-]+\.webp)$/.exec(url);
  if (img) {
    return fs.readFile(path.join(__dirname, 'img', img[1]), (err, buf) => {
      if (err) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': 'image/webp', 'cache-control': 'max-age=3600' }); res.end(buf);
    });
  }
  res.writeHead(404); res.end();
}).listen(PORT, '0.0.0.0', () => {
  console.log('\nRUSE no ar. No celular, com o mesmo Wi-Fi, abra:\n');
  for (const list of Object.values(os.networkInterfaces()))
    for (const a of list || []) if (a.family === 'IPv4' && !a.internal) console.log('   http://' + a.address + ':' + PORT);
  console.log('\nPara encerrar: Ctrl+C\n');
});
