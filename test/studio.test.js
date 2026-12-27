// Chạy với Vilao, Google và ElevenLabs giả, không tốn tiền.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import readline from 'node:readline';

const root = path.resolve(import.meta.dirname, '..'), PORT = 4899, KEY = 'sk-testkey-12345678', GKEY = 'AIzaTestKey_1234567890abcdef', EKEY = 'sk_testtesttesttest1234';
let fake, web, mcp, env, seen = [], gseen = [], eseen = [], wseen = [], waiting = new Map(), n = 0;
const err = (res, code, message) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: { message } })); };
const api = async (name, args = {}, headers = {}) => { const r = await fetch(`http://localhost:${PORT}/api/${name}`, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(args) }); return { status: r.status, ...(await r.json()) }; };
const rpc = (method, params) => new Promise(r => { const id = ++n; waiting.set(id, r); mcp.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'); });
const tool = async (name, args) => { const { result } = await rpc('tools/call', { name, arguments: args }); return { isError: result.isError, text: result.content[0].text, get data() { return JSON.parse(this.text); } }; };

// ElevenLabs giả: HTTP cho v4, websocket cho v4 Turbo.
const MINE = 'aaaaaaaaaaaaaaaaaaaa', LINH = 'bbbbbbbbbbbbbbbbbbbb', RARE = 'cccccccccccccccccccc', LOCKED = 'dddddddddddddddddddd';
function eleven(req, res, b) {
  const send = (code, v) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(v)); }, key = req.headers['xi-api-key'];
  if (key === 'sk_chidocvanban12345678') return send(401, { detail: { status: 'missing_permissions', message: 'The API key you used is missing the permission models_read.' } });
  if (key !== EKEY) return send(401, { detail: { type: 'authentication_error', code: 'unauthorized', message: 'Invalid API key', status: 'invalid_api_key' } });
  const url = new URL(req.url.slice(2), 'http://x'), q = url.searchParams;
  if (url.pathname === '/v1/models') return send(200, []);
  if (url.pathname === '/v2/voices') return send(200, { has_more: false, voices: [{ voice_id: MINE, name: 'Giọng tôi', category: 'cloned', labels: { gender: 'male' } }, { voice_id: 'JBFqnCBsd6RMkjVDRZzb', name: 'George', category: 'premade', labels: {} }] });
  if (url.pathname === '/v1/shared-voices') {
    eseen.push(Object.fromEntries(q));
    const linh = { voice_id: LINH, name: 'Kiều Linh - Clear, Firm', gender: 'female', age: 'young', accent: 'southern', descriptive: 'confident', use_case: 'advertisement', language: 'vi' };
    if (q.get('search') === 'hiếm') return send(200, { total_count: 1, voices: [{ voice_id: RARE, name: 'Hiếm', gender: 'male', language: 'vi' }] });
    return send(200, { total_count: 10153, voices: q.get('page') === '0' || q.get('accent') === 'southern' ? [linh] : [] });
  }
  const j = JSON.parse(b), voice = url.pathname.split('/').pop(); eseen.push({ voice, format: q.get('output_format'), ...j });
  if (voice === LOCKED) return send(402, { detail: { type: 'payment_required', code: 'paid_plan_required', message: 'Free users cannot use library voices via the API.' } });
  if (j.text === 'hetcredit') return send(401, { detail: { status: 'quota_exceeded', message: 'This request exceeds your quota.' } });
  res.writeHead(200, { 'content-type': 'audio/mpeg' }); res.end(Buffer.alloc(5000, 1));
}
function elevenSocket(req, socket) {
  socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${createHash('sha1').update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')}\r\n\r\n`);
  const send = v => { const d = Buffer.from(JSON.stringify(v)), h = d.length < 126 ? Buffer.from([0x81, d.length]) : Buffer.from([0x81, 126, d.length >> 8, d.length & 255]); socket.write(Buffer.concat([h, d])); };
  const got = { url: req.url, inputs: [] }; let buf = Buffer.alloc(0); wseen.push(got);
  socket.on('error', () => {});
  socket.on('data', d => {
    buf = Buffer.concat([buf, d]);
    while (buf.length >= 6) {
      const op = buf[0] & 15; let len = buf[1] & 127, at = 2; if (len === 126) { len = buf.readUInt16BE(2); at = 4; }
      if (buf.length < at + 4 + len) return;
      const mask = buf.subarray(at, at + 4), data = Buffer.from(buf.subarray(at + 4, at + 4 + len)).map((x, i) => x ^ mask[i % 4]); buf = buf.subarray(at + 4 + len);
      if (op === 8) return socket.end();
      const m = JSON.parse(data.toString('utf8'));
      if (m.voices) { got.first = m; if (m.xi_api_key !== EKEY) return send({ message: 'Invalid API key', error: 'invalid_api_key', code: 1008 }); if (m.voices[0] === RARE) return send({ message: 'Voice not found', error: 'voice_not_found', code: 1008 }); }
      if (m.inputs) { got.inputs.push(...m.inputs); if (m.inputs[0].text.startsWith('dutngang')) return socket.end(Buffer.from([0x88, 0])); send({ audio: Buffer.alloc(3000, got.inputs.length).toString('base64') }); }
      if (m.close_socket) send({ is_final: true });
    }
  });
}

before(async () => {
  fake = http.createServer(async (req, res) => {
    let b = ''; for await (const c of req) b += c;
    if (req.url.startsWith('/e/')) return eleven(req, res, b);
    if (req.url.startsWith('/g/')) {
      const ok = v => { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify(v)); };
      if (req.headers['x-goog-api-key'] !== GKEY) { res.writeHead(400, { 'content-type': 'application/json' }); return res.end('[{"error":{"code":400,"message":"API key not valid. Please pass a valid API key.","details":[{"reason":"API_KEY_INVALID"}]}}]'); }
      if (req.url.startsWith('/g/models')) return ok({ models: [] });
      if (req.url.startsWith('/g/voices')) return ok(req.url.includes('page_token') ? { voices: [{ id: 'en-us-riko', display_name: 'Riko', language_code: 'en-US', description: '47-year-old Narrator. Sounds confident and clear.', gender: 'male' }] } : { next_page_token: 'x', voices: [{ id: 'vi-test', display_name: 'Lan', language_code: 'vi-VN', description: '24-year-old Teacher from Vietnam. Voice is relaxed.', gender: 'female' }] });
      const j = JSON.parse(b), c = j.input[0].content[0]; gseen.push(j);
      if (c.text === 'hetmuc') return err(res, 429, 'Quota exceeded.');
      if (j.generation_config.speech_config[0].voice === 'voice_sai') return err(res, 400, 'Voice voice_sai is not supported.');
      if (c.text === 'Một') await new Promise(r => setTimeout(r, 80)); // đoạn đầu về sau cùng
      return ok({ steps: [{ type: 'model_output', content: [{ type: 'audio', data: Buffer.alloc(24000, c.text === 'Một' ? 1 : 2).toString('base64') }] }] });
    }
    if (req.headers.authorization !== `Bearer ${KEY}`) return err(res, 401, 'Invalid API key.');
    if (req.url === '/models') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end('{"data":[]}'); }
    const j = JSON.parse(b); seen.push(j);
    if (j.voice === 'libraryvoice') return err(res, 400, 'Rejected. Upstream detail: Free users cannot use library voices via the API.');
    if (j.voice === 'khongco') return err(res, 404, 'Requested resource not found.');
    if (j.input === 'sap') return err(res, 502, 'overloaded');
    res.writeHead(200, { 'content-type': 'audio/mpeg' }); res.end(Buffer.alloc(5000, 1));
  }).on('upgrade', elevenSocket).listen(0, '127.0.0.1');
  await once(fake, 'listening');
  env = { ...process.env, PORT, TTS_STUDIO_DATA: fs.mkdtempSync(path.join(os.tmpdir(), 'tts-')), TTS_STUDIO_API: `http://127.0.0.1:${fake.address().port}`, TTS_STUDIO_GOOGLE_API: `http://127.0.0.1:${fake.address().port}/g`, TTS_STUDIO_ELEVENLABS_API: `http://127.0.0.1:${fake.address().port}/e` };
  web = spawn(process.execPath, ['server.js'], { cwd: root, env, stdio: ['ignore', 'pipe', 'inherit'] }); await once(web.stdout, 'data');
  mcp = spawn(process.execPath, [path.join(root, 'mcp.js')], { cwd: os.tmpdir(), env, stdio: ['pipe', 'pipe', 'inherit'] });
  readline.createInterface({ input: mcp.stdout }).on('line', l => { const m = JSON.parse(l); waiting.get(m.id)?.(m); });
});
after(() => { web.kill(); mcp.kill(); fake.close(); fs.rmSync(env.TTS_STUDIO_DATA, { recursive: true }); });

test('MCP có đủ mọi thao tác mà giao diện gọi', async () => {
  const init = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } });
  assert.equal(init.result.serverInfo.name, 'tts-studio');
  const names = (await rpc('tools/list')).result.tools.map(t => t.name);
  const used = new Set(fs.readdirSync(path.join(root, 'ui'), { recursive: true }).filter(f => /\.tsx?$/.test(f) && !f.startsWith('components')).flatMap(f => [...fs.readFileSync(path.join(root, 'ui', f), 'utf8').matchAll(/\bapi(?:<[^(]*>)?\("(\w+)"/g)].map(m => m[1])));
  assert.ok(used.size >= 12); for (const u of used) assert.ok(names.includes(u), `MCP thiếu ${u}`);
});
test('key: chưa có, sai, đúng, không lộ', async () => {
  assert.match((await api('generate', { text: 'a' })).error, /Chưa có API key Vilao/);
  assert.match((await api('set_api_key', { service: 'vilao', key: 'sk-saisaisai' })).error, /từ chối key/);
  assert.deepEqual((await api('get_state')).api_keys.map(k => [k.service, k.key]), [['vilao', null], ['google', null], ['elevenlabs', null]]);
  assert.equal((await tool('set_api_key', { service: 'vilao', key: KEY })).isError, undefined);
  assert.ok(!JSON.stringify(await api('get_state')).includes(KEY));
  assert.equal(fs.statSync(path.join(env.TTS_STUDIO_DATA, 'api-key')).mode & 0o777, 0o600);
});
test('các loại key độc lập, dán nhầm ô thì báo', async () => {
  assert.match((await api('generate', { provider: 'gemini', text: 'a' })).error, /Chưa có API key Google AI Studio/);
  assert.match((await api('set_api_key', { service: 'google', key: KEY })).error, /key Vilao/);
  assert.match((await api('set_api_key', { service: 'google', key: 'AIzaSaiSaiSaiSaiSaiSai123' })).error, /từ chối key/);
  assert.equal((await api('set_api_key', { service: 'constructor', key: KEY })).status, 400);
  assert.equal((await tool('set_api_key', { service: 'google', key: GKEY })).isError, undefined);
  const s = await api('get_state'); assert.deepEqual(s.api_keys.map(k => !!k.key), [true, true, false]); assert.ok(!JSON.stringify(s).includes(GKEY));
  await api('remove_api_key', { service: 'google' });
  assert.deepEqual((await api('get_state')).api_keys.map(k => !!k.key), [true, false, false]);
  await api('set_api_key', { service: 'google', key: GKEY });
});
test('Gemini: mỗi STYLE một request, ghép đúng thứ tự, không đọc dòng STYLE', async () => {
  const text = 'STYLE: calm\nMột\nSTYLE: excited\nHai <laugh>';
  const t = (await tool('generate', { provider: 'gemini', voice: 'kore', text, boost: false })).data;
  assert.deepEqual(gseen.map(j => j.input[0].content[0]).sort((a, b) => a.text < b.text ? 1 : -1), [
    { type: 'text', text: 'Một', annotations: [{ type: 'speech_metadata', style: 'calm' }] },
    { type: 'text', text: 'Hai <laugh>', annotations: [{ type: 'speech_metadata', style: 'excited' }] }]);
  assert.equal(gseen[0].generation_config.speech_config[0].voice, 'Kore');
  assert.ok(fs.existsSync(t.file)); assert.equal(t.voice, 'Kore');
  if (t.seconds) assert.ok(Math.abs(t.seconds - 1.25) < 0.2, `dài ${t.seconds}s`); // 0,5 + nghỉ 0,25 + 0,5
  assert.equal((await fetch(`http://localhost:${PORT}${t.url}`)).status, 200);
  await api('generate', { provider: 'grok', voice: 'leo', text, boost: false });
  assert.equal(seen.at(-1).input, 'Một\n\nHai <laugh>');
  assert.match((await api('generate', { provider: 'gemini', text: 'STYLE: calm' })).error, /Chưa có đoạn văn/);
  assert.match((await api('generate', { provider: 'gemini', text: 'hetmuc' })).error, /hết hạn mức/);
  assert.match((await api('generate', { provider: 'gemini', voice: 'voice_sai', text: 'a' })).error, /không nhận giọng/);
  const { voices } = await api('list_voices', { provider: 'gemini' });
  assert.equal(voices.find(v => v.id === 'vi-test').vietnamese, true); assert.equal(voices.find(v => v.id === 'voice_sai').status, 'unavailable');
});
test('thư viện giọng, style, temperature và Flash-Lite', async () => {
  const find = async search => (await tool('list_voices', { provider: 'gemini', search })).data.voices.map(v => v.id);
  assert.deepEqual(await find('riko'), ['en-us-riko']); assert.deepEqual(await find('nữ việt'), ['vi-test']); assert.deepEqual(await find('khongcogiongnay'), []);
  assert.match((await api('update_settings', { provider: 'gemini', voice: 'khongcogiongnay' })).error, /^Không được.*không có giọng/);
  let s = (await tool('update_settings', { provider: 'gemini', voice: 'Riko', style: 'promote', temperature: 0.7 })).data;
  assert.deepEqual([s.voice, s.style, s.temperature], ['en-us-riko', 'High energy, elongated vowels', 0.7]);
  s = await api('update_settings', { provider: 'gemini-lite' }); assert.equal(s.voice, 'en-us-riko');
  gseen.length = 0;
  const t = (await tool('generate', { text: 'Ba\nSTYLE: calm\nBốn', boost: false })).data;
  assert.deepEqual([t.voice_name, t.style, t.temperature], ['Riko, 47 tuổi, en-US, tự tin, rõ ràng', 'High energy, elongated vowels', 0.7]);
  const by = Object.fromEntries(gseen.map(j => [j.input[0].content[0].text, j]));
  assert.equal(by.Ba.input[0].content[0].annotations[0].style, 'High energy, elongated vowels'); assert.equal(by['Bốn'].input[0].content[0].annotations[0].style, 'calm');
  assert.equal(by.Ba.model, 'gemini-3.8-flash-lite-tts'); assert.deepEqual(by.Ba.generation_config, { temperature: 0.7, speech_config: [{ voice: 'en-us-riko' }] });
  assert.match((await api('update_settings', { temperature: 3 })).error, /từ 0 đến 2/);
  await api('update_settings', { style: '', temperature: 1 });
});
test('mẫu đã lưu: lưu, gọi lại bằng tên qua MCP, không đổi lựa chọn đang hiện', async () => {
  assert.match((await tool('generate', { preset: 'Quảng cáo', text: 'a' })).text, /chưa lưu mẫu nào/);
  await api('update_settings', { provider: 'gemini-lite', voice: 'riko', style: 'promote', temperature: 1.2, boost: false });
  const m = await api('save_preset', { name: '  Quảng  cáo Riko ', note: 'Clip bán hàng' });
  assert.deepEqual([m.name, m.provider, m.voice, m.style_name, m.temperature, m.boost], ['Quảng cáo Riko', 'gemini-lite', 'en-us-riko', 'Promote', 1.2, false]);
  assert.match((await api('save_preset', { name: 'quang cao riko' })).error, /Đã có mẫu tên "Quảng cáo Riko"/);
  await tool('save_preset', { name: 'Leo', provider: 'grok', voice: 'leo' });
  assert.deepEqual((await tool('list_presets', {})).data.presets.map(x => [x.name, x.note, x.style]), [['Quảng cáo Riko', 'Clip bán hàng', 'High energy, elongated vowels'], ['Leo', '', undefined]]);
  await api('update_settings', { provider: 'grok', voice: 'sal', style: '', temperature: 1, text: 'Đang soạn' }); gseen.length = 0;
  const t = (await tool('generate', { preset: 'QUANG CAO RIKO', text: 'Bài mới' })).data;
  assert.deepEqual([t.preset, t.provider, t.voice, t.style, t.temperature, t.boosted, t.text], ['Quảng cáo Riko', 'gemini-lite', 'en-us-riko', 'High energy, elongated vowels', 1.2, false, 'Bài mới']);
  assert.equal(gseen[0].model, 'gemini-3.8-flash-lite-tts'); assert.equal(gseen[0].generation_config.temperature, 1.2);
  let s = await api('get_state'); assert.deepEqual([s.provider, s.voice, s.style, s.text, s.presets.length], ['grok', 'sal', '', 'Đang soạn', 2]);
  assert.equal((await tool('generate', { preset: 'Quảng cáo Riko', style: 'whisper', text: 'b' })).data.style, 'whisper quietly');
  assert.equal((await tool('generate', { preset: 'Quảng cáo Riko', provider: 'grok', text: 'b' })).data.voice, 'sal');
  assert.match((await tool('generate', { preset: 'khongco', text: 'a' })).text, /Các mẫu đã lưu: "Quảng cáo Riko", "Leo"/);
  await tool('use_preset', { name: 'Quảng cáo Riko' });
  s = await api('get_state'); assert.deepEqual([s.provider, s.voice, s.style, s.temperature, s.text], ['gemini-lite', 'en-us-riko', 'High energy, elongated vowels', 1.2, 'Đang soạn']);
  assert.equal((await api('save_preset', { name: 'Leo', provider: 'grok', voice: 'ara', replace: true })).voice, 'ara');
  await api('delete_preset', { name: 'leo' }); assert.deepEqual((await api('list_presets')).presets.map(x => x.name), ['Quảng cáo Riko']);
  await api('delete_preset', { name: 'Quảng cáo Riko' }); await api('update_settings', { style: '', temperature: 1, boost: true });
});
test('ElevenLabs: key, kho giọng, v4 qua HTTP, v4 Turbo qua websocket', async () => {
  assert.match((await api('generate', { provider: 'eleven-v4', text: 'a' })).error, /Chưa có API key ElevenLabs/);
  assert.match((await api('set_api_key', { service: 'elevenlabs', key: KEY })).error, /key Vilao/);
  assert.match((await api('set_api_key', { service: 'vilao', key: EKEY })).error, /key ElevenLabs/);
  assert.match((await api('set_api_key', { service: 'elevenlabs', key: 'sk_saisaisaisaisaisaisai' })).error, /từ chối key/);
  assert.equal((await api('set_api_key', { service: 'elevenlabs', key: 'sk_chidocvanban12345678' })).status, 200); // key bị giới hạn quyền vẫn lưu được
  assert.equal((await tool('set_api_key', { service: 'elevenlabs', key: EKEY })).isError, undefined);
  assert.ok(!JSON.stringify(await api('get_state')).includes(EKEY));

  const list = async a => (await tool('list_voices', { provider: 'eleven-v4', ...a })).data, first = (await list()).voices;
  assert.equal(first.find(v => v.id === MINE).mine, true); assert.equal(first.find(v => v.id === LINH).vietnamese, true);
  assert.equal(first.find(v => v.id === LINH).name, 'Kiều Linh, trẻ, miền Nam, tự tin, quảng cáo'); assert.equal(first.filter(v => v.id === 'JBFqnCBsd6RMkjVDRZzb').length, 1);
  assert.ok(!first.some(v => v.id === RARE)); assert.ok(first.every(v => v.status === 'untested'));
  assert.deepEqual((await list({ search: 'hiếm' })).voices.map(v => v.id), [RARE]);
  eseen.length = 0; const south = await list({ search: 'nữ miền nam' }); assert.equal(south.voices[0].id, LINH); assert.equal(south.total, 10153);
  assert.deepEqual([eseen[0].gender, eseen[0].accent, eseen[0].language, eseen[0].search], ['female', 'southern', 'vi', undefined]);
  assert.match((await api('update_settings', { provider: 'eleven-v4', voice: 'khongco' })).error, /không có giọng "khongco"/);
  assert.equal((await api('update_settings', { provider: 'eleven-v4', voice: 'hiếm' })).voice, RARE); assert.equal((await api('get_state')).voice_name, 'Hiếm');
  assert.equal((await api('update_settings', { provider: 'eleven-v4-turbo' })).voice, RARE);

  eseen.length = 0;
  const t = (await tool('generate', { provider: 'eleven-v4', voice: 'George', text: 'STYLE: calm\n[excited] Chào bạn', stability: 0.2, boost: false })).data;
  assert.deepEqual(eseen, [{ voice: 'JBFqnCBsd6RMkjVDRZzb', format: 'mp3_44100_128', text: '[excited] Chào bạn', model_id: 'eleven_v4', voice_settings: { stability: 0.2, similarity_boost: 0.75 } }]);
  assert.deepEqual([t.stability, t.similarity, t.style, t.price_vnd], [0.2, 0.75, undefined, Math.round(18 / 1000 * 2102)]);
  const long = 'Câu này dài vừa phải để thử chia nhỏ. '.repeat(60).trim();
  const w = (await tool('generate', { provider: 'eleven-v4-turbo', voice: LINH, text: long, boost: false })).data;
  assert.match(wseen.at(-1).url, /^\/e\/v1\/text-to-dialogue\/stream-input\?model_id=eleven_v4_turbo&output_format=mp3_44100_128$/);
  assert.deepEqual(wseen.at(-1).first, { voices: [LINH], voice_settings: { stability: 0.5, similarity: 0.75 }, xi_api_key: EKEY });
  assert.ok(wseen.at(-1).inputs.length > 2 && wseen.at(-1).inputs.every(x => x.voice_id === LINH)); assert.equal(wseen.at(-1).inputs.map(x => x.text).join('').trim(), long);
  assert.equal(fs.statSync(w.file).size, 3000 * wseen.at(-1).inputs.length); assert.equal(w.voice_name.split(',')[0], 'Kiều Linh');

  assert.match((await api('generate', { provider: 'eleven-v4', voice: LOCKED, text: 'a' })).error, /^Không được.*miễn phí/);
  assert.equal((await list()).voices.find(v => v.id === LOCKED).status, 'unavailable');
  assert.match((await api('generate', { provider: 'eleven-v4', voice: LINH, text: 'hetcredit' })).error, /hết credit/);
  assert.match((await api('generate', { provider: 'eleven-v4-turbo', voice: RARE, text: 'a' })).error, /không nhận giọng/);
  assert.match((await api('generate', { provider: 'eleven-v4-turbo', voice: LINH, text: 'dutngang' })).error, /ngắt kết nối giữa chừng/);
  assert.match((await api('update_settings', { stability: 1.5 })).error, /stability phải từ 0 đến 1/);

  await api('update_settings', { provider: 'eleven-v4-turbo', voice: LINH, stability: 0.3 });
  const m = await api('save_preset', { name: 'Linh' }); assert.deepEqual([m.provider_name, m.stability, m.similarity, m.style, m.price_unit], ['Eleven v4 Turbo - ElevenLabs', 0.3, 0.75, undefined, '1000_chars']);
  await api('update_settings', { provider: 'grok', stability: 0.5 });
  assert.equal((await tool('generate', { preset: 'linh', text: 'a', boost: false })).data.stability, 0.3); assert.equal(wseen.at(-1).first.voice_settings.stability, 0.3);
  await api('use_preset', { name: 'Linh' }); assert.equal((await api('get_state')).stability, 0.3);
  await api('delete_preset', { name: 'Linh' }); await api('update_settings', { stability: 0.5 });
});
test('ô chọn model: đủ mọi model, tên dạng "model - nhà cung cấp", có giá, hướng dẫn và giọng mặc định', async () => {
  const { PROVIDERS, ORDER, SERVICES, GUIDES } = await import('../providers.js'), { providers } = (await tool('list_providers', {})).data;
  assert.deepEqual([...ORDER].sort(), Object.keys(PROVIDERS).sort());
  assert.deepEqual(providers.map(p => p.name), ['Gemini 3.8 Flash - Google', 'Gemini 3.8 Flash-Lite - Google', 'Eleven v4 - ElevenLabs', 'Eleven v4 Turbo - ElevenLabs', 'Eleven v4 - Vilao', 'Grok Voice - Vilao', 'Gemini Chirp - Vilao']);
  for (const p of providers) {
    assert.ok(p.price_vnd > 0 && SERVICES[p.service] && GUIDES[p.id] && p.note && p.page.startsWith('https://'), p.id);
    assert.ok(PROVIDERS[p.id].voices.some(v => v.id === PROVIDERS[p.id].defaultVoice) || p.id.startsWith('gemini'), p.id);
    assert.equal(new Set(PROVIDERS[p.id].voices.map(v => v.id)).size, PROVIDERS[p.id].voices.length);
  }
});
test('bài dài được chia đoạn, không mất chữ', async () => {
  const { chunk } = await import('../core.js'), flat = t => t.replace(/\s+/g, '');
  const long = 'Câu số một hơi dài một chút, có dấu phẩy. Câu hai!\n\n'.repeat(200) + 'x'.repeat(6000), cs = chunk(long);
  assert.ok(cs.length > 4 && cs.every(c => c.length <= 2500)); assert.equal(flat(cs.join('')), flat(long)); assert.deepEqual(chunk('Ngắn thôi.'), ['Ngắn thôi.']);
});
test('thêm vào ChatGPT: giữ nguyên cấu hình cũ, chạy lại không bị trùng', async () => {
  const home = path.join(env.TTS_STUDIO_DATA, 'codex'), file = path.join(home, 'config.toml'); fs.mkdirSync(home);
  const old = 'model = "x"\n\n[mcp_servers.tts-studio]\ncommand = "cu"\n\n[mcp_servers.tts-studio.env]\nA = "1"\n\n[mcp_servers.khac]\ncommand = "giu"\n'; fs.writeFileSync(file, old);
  for (let i = 0; i < 2; i++) await once(spawn(process.execPath, [path.join(root, 'connect-chatgpt.js')], { env: { ...env, CODEX_HOME: home } }), 'exit');
  const now = fs.readFileSync(file, 'utf8');
  assert.equal(now.match(/tts-studio\]/g).length, 1); assert.ok(!now.includes('"cu"') && !now.includes('A = "1"'));
  assert.ok(now.startsWith('model = "x"') && now.includes('command = "giu"') && now.includes('tool_timeout_sec = 900'));
});
test('AI đổi thì UI thấy, UI đổi thì AI thấy', async () => {
  await tool('update_settings', { provider: 'google', voice: 'kore', text: 'Xin chào' });
  let s = await api('get_state'); assert.deepEqual([s.provider, s.voice, s.text], ['google', 'Kore', 'Xin chào']);
  await api('update_settings', { provider: 'grok', voice: 'sal' });
  s = (await tool('get_state', {})).data; assert.deepEqual([s.provider, s.voice, s.text], ['grok', 'sal', 'Xin chào']);
});
test('giọng không được thì báo không được', async () => {
  assert.match((await api('update_settings', { provider: 'google', voice: 'abc' })).error, /^Không được/);
  assert.match((await tool('generate', { provider: 'elevenlabs', voice: 'libraryvoice' })).text, /^Không được.*Voice Library/);
  assert.match((await api('generate', { provider: 'grok', voice: 'khongco' })).error, /^Không được.*khongco/);
  assert.equal((await api('list_voices', { provider: 'grok' })).voices.find(v => v.id === 'khongco').status, 'unavailable');
  assert.match((await api('generate', { provider: 'grok', voice: 'leo', text: 'sap' })).error, /quá tải/);
  assert.equal((await api('list_voices', { provider: 'grok' })).voices.find(v => v.id === 'leo').status, 'ok');
});
test('tạo, tải theo đoạn, xóa', async () => {
  const t = (await tool('generate', { provider: 'grok', voice: 'leo', text: 'Chào', boost: false })).data;
  assert.deepEqual(seen.at(-1), { model: 'mgr/grok-voice-latest', input: 'Chào', voice: 'leo', response_format: 'mp3', language: 'vi' });
  assert.ok(fs.existsSync(t.file)); assert.equal((await api('get_state')).takes[0].id, t.id);
  const r = await fetch(`http://localhost:${PORT}${t.url}`, { headers: { range: 'bytes=0-9' } }); assert.equal(r.status, 206); assert.equal((await r.arrayBuffer()).byteLength, 10);
  await api('delete_take', { id: t.id }); assert.ok(!fs.existsSync(t.file));
  assert.ok((await tool('delete_take', { id: '../state' })).isError);
});
test('hướng dẫn ngữ điệu có cách làm và đoạn văn, theo provider', async () => {
  for (const [p, re] of [['grok', /<build-intensity>/], ['google', /KHÔNG có tag/], ['elevenlabs', /\[excited\]/], ['gemini', /STYLE: /]]) {
    const { prompt } = await api('get_intonation_guide', { provider: p, text: 'ĐOẠN THỬ 123' });
    assert.match(prompt, /CÁCH THÊM NGỮ ĐIỆU/); assert.match(prompt, re); assert.match(prompt, /ĐOẠN VĂN\n\nĐOẠN THỬ 123/);
  }
});
test('trang web khác không gọi được', async () => {
  assert.equal((await api('get_state', {}, { origin: 'https://evil.example' })).status, 403);
  const r = await fetch(`http://localhost:${PORT}/api/get_state`, { method: 'POST', body: '{}' }); assert.equal(r.status, 403);
  assert.equal((await api('constructor')).status, 400);
});
