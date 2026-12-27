import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { act, UserError, ROOT, AUDIO } from './core.js';

const PORT = Number(process.env.PORT) || 4870;
const HOSTS = new Set([`127.0.0.1:${PORT}`, `localhost:${PORT}`]);
const json = (res, code, body) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(body)); };

async function readBody(req) {
  let n = 0; const parts = [];
  for await (const c of req) { if ((n += c.length) > 2e6) throw new UserError('Đoạn văn quá dài.'); parts.push(c); }
  try { return JSON.parse(Buffer.concat(parts).toString('utf8') || '{}'); } catch { throw new UserError('Dữ liệu gửi lên không hợp lệ.'); }
}
// Giao diện đã build sẵn trong public/. Affect UI chèn style ngay trong trang nên cần 'unsafe-inline' cho style.
const PAGE = path.join(ROOT, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2' };
function sendPage(res, name) {
  const file = path.join(PAGE, name === '/' ? 'index.html' : name);
  if (!fs.existsSync(file)) return name === '/' ? json(res, 500, { error: 'Chưa build giao diện. Chạy: npm install && npm run build' }) : json(res, 404, { error: 'Không tìm thấy.' });
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': name === '/' ? 'no-store' : 'max-age=31536000, immutable', 'content-security-policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'" });
  fs.createReadStream(file).pipe(res);
}
function sendAudio(req, res, name) {
  const file = path.join(AUDIO, name);
  if (!fs.existsSync(file)) return json(res, 404, { error: 'Không tìm thấy audio.' });
  const size = fs.statSync(file).size, head = { 'content-type': name.endsWith('.wav') ? 'audio/wav' : 'audio/mpeg', 'accept-ranges': 'bytes', 'cache-control': 'no-store' };
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  if (!m) { res.writeHead(200, { ...head, 'content-length': size }); return fs.createReadStream(file).pipe(res); }
  const start = +m[1], end = Math.min(m[2] ? +m[2] : size - 1, size - 1);
  if (start > end) { res.writeHead(416, { 'content-range': `bytes */${size}` }); return res.end(); }
  res.writeHead(206, { ...head, 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 });
  fs.createReadStream(file, { start, end }).pipe(res);
}

http.createServer(async (req, res) => {
  try {
    // Chỉ nhận từ chính trang này: chặn web khác gọi lén vào studio.
    if (!HOSTS.has(req.headers.host)) return json(res, 403, { error: 'Host không được phép.' });
    const url = new URL(req.url, 'http://localhost');
    const audio = /^\/audio\/([\w-]+\.(?:mp3|wav))$/.exec(url.pathname);
    if (req.method === 'GET' && (url.pathname === '/' || /^\/assets\/[\w.-]+$/.test(url.pathname))) return sendPage(res, url.pathname);
    if (req.method === 'GET' && audio) return sendAudio(req, res, audio[1]);
    if (req.method === 'POST' && url.pathname.startsWith('/api/')) {
      const o = req.headers.origin;
      if ((o && !HOSTS.has(o.replace(/^http:\/\//, ''))) || !/^application\/json/.test(req.headers['content-type'] || '')) return json(res, 403, { error: 'Yêu cầu không được phép.' });
      return json(res, 200, await act(url.pathname.slice(5), await readBody(req)));
    }
    json(res, 404, { error: 'Không tìm thấy.' });
  } catch (e) {
    if (!(e instanceof UserError)) console.error(e);
    if (!res.headersSent) json(res, e instanceof UserError ? 400 : 500, { error: e instanceof UserError ? e.message : 'Studio gặp lỗi, xem terminal để biết chi tiết.' });
  }
}).listen(PORT, '127.0.0.1', () => console.log(`TTS Studio: http://localhost:${PORT}`))
  .on('error', e => { console.error(e.code === 'EADDRINUSE' ? `Cổng ${PORT} đang bận. Studio có thể đã chạy sẵn, hoặc dùng: PORT=4871 npm start` : e); process.exit(1); });
