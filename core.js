// Lõi dùng chung. Mọi thao tác nằm trong ACTIONS: UI gọi qua POST /api/<tên>, MCP lộ đúng các tên đó thành tool.
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { ORDER, PROVIDERS, SERVICES, STYLES, buildPrompt } from './providers.js';

// App trên máy (ChatGPT, Claude) mở MCP với PATH rút gọn, nên thêm chỗ Homebrew cài ffmpeg.
process.env.PATH = [process.env.PATH, '/opt/homebrew/bin', '/usr/local/bin'].filter(Boolean).join(path.delimiter);
const run = promisify(execFile);
export const ROOT = path.dirname(fileURLToPath(import.meta.url));
export const MCP_FILE = path.join(ROOT, 'mcp.js');
// Đường dẫn "node" trong PATH, vì đường dẫn thật của Homebrew đổi sau mỗi lần nâng cấp.
export const NODE = process.env.PATH.split(path.delimiter).map(d => path.join(d, 'node')).find(f => path.isAbsolute(f) && fs.existsSync(f)) || process.execPath;
export const DATA = process.env.TTS_STUDIO_DATA || path.join(ROOT, 'data');
export const AUDIO = path.join(DATA, 'audio');
const API = process.env.TTS_STUDIO_API || 'https://api.vilao.ai/v1';
const GOOGLE = process.env.TTS_STUDIO_GOOGLE_API || 'https://generativelanguage.googleapis.com/v1beta';
const ELEVEN = process.env.TTS_STUDIO_ELEVENLABS_API || 'https://api.elevenlabs.io';
const STATE = path.join(DATA, 'state.json');
const keyFile = service => path.join(DATA, SERVICES[service].file);
fs.mkdirSync(AUDIO, { recursive: true, mode: 0o700 });

export class UserError extends Error {}
const fail = m => { throw new UserError(m); };

// ---- lưu trữ ----
const blank = () => ({ provider: 'elevenlabs', voices: {}, text: '', boost: true, style: '', temperature: 1, stability: 0.5, similarity: 0.75, voiceStatus: {}, takes: [], presets: [] });
function load() {
  let raw;
  try { raw = fs.readFileSync(STATE, 'utf8'); } catch (e) { if (e.code === 'ENOENT') return blank(); throw e; }
  return { ...blank(), ...JSON.parse(raw) };
}
function writeAtomic(file, data) {
  const tmp = `${file}.${process.pid}.${randomBytes(3).toString('hex')}`;
  fs.writeFileSync(tmp, data, { mode: 0o600 });
  fs.renameSync(tmp, file);
}
function update(fn) { const s = load(); fn(s); writeAtomic(STATE, JSON.stringify(s, null, 1)); return s; }
const readKey = service => { try { return fs.readFileSync(keyFile(service), 'utf8').trim(); } catch { return ''; } };
const mask = k => k ? `${k.slice(0, 7)}…${k.slice(-4)}` : null;

// ---- giọng ----
const prov = id => PROVIDERS[id] || fail(`Không có provider "${id}". Chọn một trong: ${ORDER.join(', ')}.`);
const own = p => PROVIDERS[p].voicesOf || p; // Flash và Flash-Lite nhớ chung một giọng, v4 và v4 Turbo cũng vậy
const voiceOf = (s, p) => s.voices[own(p)] || PROVIDERS[p].defaultVoice;
async function checkVoice(p, voice) {
  const P = prov(p), q = voice.toLowerCase(), known = P.voices.find(x => x.id.toLowerCase() === q) || P.voices.find(x => x.name.split(', ')[0].toLowerCase() === q);
  if (known) return known.id;
  if (LIBRARIES[P.service] && !(P.service === 'google' ? /^voice(key)?_/ : /^[A-Za-z0-9]{20}$/).test(voice)) {
    const lib = await library(P.service), same = lib.filter(x => x.label.toLowerCase() === q);
    const hit = lib.find(x => x.id.toLowerCase() === q) || same.find(x => x.mine) || same.find(x => x.vietnamese) || same.find(x => x.lang === 'en-US') || same[0];
    if (hit) return hit.id;
    if (lib.length || P.service === 'elevenlabs') fail(`Không được: ${P.name} không có giọng "${voice}". Hãy tìm trong thư viện giọng rồi dùng mã giọng.`);
  }
  if (!P.customVoice) fail(`Không được: ${P.name} không có giọng "${voice}". Hãy chọn trong danh sách.`);
  if (!/^[\w-]{2,64}$/.test(voice)) fail(`Không được: "${voice}" không phải mã giọng hợp lệ.`);
  return voice;
}
const voiceName = (p, id) => (PROVIDERS[p].voices.find(x => x.id === id) || cached(PROVIDERS[p].service).find(x => x.id === id))?.name || id;

// ---- thư viện giọng của Google và ElevenLabs. Lỗi thì vẫn còn các giọng có sẵn trong providers.js ----
const TRAITS = {
  'Sounds confident and clear': 'tự tin, rõ ràng', 'Tone is professional yet approachable': 'chuyên nghiệp mà gần gũi', 'Voice is warm and engaging': 'ấm, cuốn hút',
  'Tone is objective, direct, and helpful': 'khách quan, thẳng', 'Voice is light, airy, and precise': 'nhẹ, thoáng', 'Voice is cool, confident, and collaborative': 'điềm tĩnh, tự tin',
  'Voice is clear, medium-pitch, and friendly': 'rõ, thân thiện', 'Voice is crisp and eager': 'gọn, hăng hái', 'Voice is textured, resonant, and soothing': 'vang, dễ chịu',
  'Voice is engaging and empathic': 'đồng cảm', 'Voice is comforting someone who is stressed': 'vỗ về', 'Voice is natural and clear': 'tự nhiên, rõ', 'Voice is fast-paced, articulate, energetic': 'nhanh, nhiều năng lượng',
  'Voice is bright, breezy, and youthful': 'tươi, trẻ trung', 'Voice is highly approachable': 'gần gũi', 'Voice is intimate talkshow': 'tâm tình talkshow', 'Voice is relaxed': 'thư thả',
  'Voice is laid-back, encouraging, and chill': 'thoải mái, khích lệ', 'Voice is deep, velvety, and unhurried': 'trầm, mượt, chậm rãi', 'Tone is peer-to-peer and curious': 'ngang hàng, tò mò',
  'Tone is reflective, calm, and reassuring': 'trầm ngâm, trấn an', 'Tone is conversational, slightly dry humor, and warm': 'trò chuyện, hơi hài', 'Tone is enthusiastic, engaging, and fun': 'hào hứng, vui',
  'Voice is resonant and witty': 'vang, dí dỏm', 'Voice is energetic, colorful, and fast': 'sôi nổi, nhanh',
};
const words = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().match(/[a-z0-9]+/g) || [];
function describeGoogle(x) {
  const d = (x.description || '').trim().replace(/\.$/, ''), last = d.split('. ').at(-1), age = /(\d+)-year-old/.exec(d)?.[1], label = x.display_name || x.id;
  const gender = { male: 'nam', female: 'nữ', neutral: 'trung tính' }[x.gender] || '', vi = x.language_code === 'vi-VN';
  const name = [label, age && `${age} tuổi`, !vi && x.language_code, TRAITS[last] || last.replace(/^(Voice|Tone) is |^Sounds /, '')].filter(Boolean).join(', ').slice(0, 90);
  return { id: x.id, label, name, gender, lang: x.language_code, ...(vi && { vietnamese: true }), find: [...new Set(words([x.id, name, gender, vi ? 'tiếng việt' : '', x.pitch, x.accent, x.persona, x.context, d].join(' ')))].join(' ') };
}
const SAY = {
  young: 'trẻ', middle_aged: 'trung niên', old: 'lớn tuổi', northern: 'miền Bắc', southern: 'miền Nam', central: 'miền Trung', standard: '',
  conversational: 'trò chuyện', narrative_story: 'kể chuyện', advertisement: 'quảng cáo', social_media: 'mạng xã hội', informative_educational: 'giảng giải', entertainment_tv: 'giải trí', characters_animation: 'nhân vật',
  calm: 'điềm tĩnh', confident: 'tự tin', crisp: 'gọn, rõ', deep: 'trầm', professional: 'chuyên nghiệp', casual: 'thoải mái', upbeat: 'sôi nổi', excited: 'hào hứng', hyped: 'cuồng nhiệt', soft: 'mềm', gentle: 'dịu dàng', pleasant: 'dễ chịu',
  warm: 'ấm', raspy: 'khàn', modulated: 'trầm bổng', mature: 'chững chạc', cute: 'dễ thương', sad: 'buồn', serious: 'nghiêm túc', relaxed: 'thư thả', classy: 'sang', formal: 'trang trọng', whispery: 'thì thầm', sassy: 'cá tính', chill: 'thư giãn', meditative: 'thiền',
};
// Giọng của tài khoản (/v2/voices) để mô tả trong "labels", giọng thư viện (/v1/shared-voices) thì để ngay bên ngoài.
function describeEleven(x, mine = false) {
  const l = { ...x, ...x.labels }, say = t => { const k = String(t || '').toLowerCase().replace(/[\s-]+/g, '_'); return SAY[k] ?? k.replace(/_/g, ' '); };
  const clean = (x.name || x.voice_id).replace(/\s*,\s*/g, ' ').trim(), label = clean.split(/ [-–|] /)[0], vi = l.language === 'vi';
  const gender = { male: 'nam', female: 'nữ', neutral: 'trung tính' }[String(l.gender || '').toLowerCase()] || '';
  const name = [label, !vi && l.language, say(l.age), vi && say(l.accent), say(l.descriptive), say(l.use_case)].filter(Boolean).join(', ').slice(0, 90);
  return { id: x.voice_id, label, name, gender, lang: l.locale || l.language, ...(vi && { vietnamese: true }), ...(mine && { mine }), find: [...new Set(words([x.voice_id, clean, name, gender, vi ? 'tiếng việt' : '', l.age, l.accent, l.descriptive, l.use_case, x.description].join(' ')))].join(' ') };
}
async function getJson(url, headers) {
  const r = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}
// Giọng có giá riêng tính đắt hơn bảng giá, nên bỏ ra khỏi danh sách.
const sharedVoices = (key, query) => getJson(`${ELEVEN}/v1/shared-voices?${new URLSearchParams({ sort: 'usage_character_count_1y', include_custom_rates: 'false', ...query })}`, { 'xi-api-key': key });
const LIBRARIES = {
  google: {
    file: 'google-voices.json', ttl: 864e5,
    async load(key) {
      const all = []; let token = '';
      do {
        const j = await getJson(`${GOOGLE}/voices?page_size=1000${token && `&page_token=${encodeURIComponent(token)}`}`, { 'x-goog-api-key': key });
        all.push(...(j.voices || [])); token = j.next_page_token || '';
      } while (token && all.length < 10000);
      return all.filter(x => x.id).map(describeGoogle);
    },
  },
  // Kho ElevenLabs có hơn 10.000 giọng Việt: tải giọng của tài khoản và 200 giọng Việt được dùng nhiều nhất, còn lại tìm trực tiếp.
  elevenlabs: {
    file: 'elevenlabs-voices.json', ttl: 6e5,
    async load(key) {
      const own = async () => {
        const all = []; let token = '';
        do {
          const j = await getJson(`${ELEVEN}/v2/voices?page_size=100${token && `&next_page_token=${encodeURIComponent(token)}`}`, { 'xi-api-key': key });
          all.push(...(j.voices || [])); token = j.has_more ? j.next_page_token || '' : '';
        } while (token && all.length < 1000);
        return all.map(x => describeEleven(x, x.category !== 'premade'));
      };
      // Key có thể chỉ được bật một phần quyền, nên phần nào đọc được thì dùng phần đó.
      const parts = await Promise.allSettled([own(), ...[0, 1].map(async page => (await sharedVoices(key, { language: 'vi', page_size: 100, page })).voices.map(x => describeEleven(x)))]);
      const got = parts.filter(x => x.status === 'fulfilled').flatMap(x => x.value);
      if (!got.length) throw new Error('no voices');
      return [...new Map(got.reverse().map(x => [x.id, x])).values()].reverse();
    },
    async search(key, text) {
      const t = text.toLowerCase(), accent = /miền\s+(bắc|trung|nam)/.exec(t)?.[1], rest = t.replace(/miền\s+(bắc|trung|nam)/, ' ').split(/\s+/).filter(Boolean);
      const has = (...w) => rest.some(x => w.includes(x)), free = rest.filter(x => !['nam', 'nữ', 'nu', 'giọng', 'việt', 'viet', 'tiếng'].includes(x)).join(' ');
      const j = await sharedVoices(key, {
        page_size: 40, ...(free && { search: free }), ...(has('nam') ? { gender: 'male' } : has('nữ', 'nu') && { gender: 'female' }),
        ...((accent || has('việt', 'viet')) && { language: 'vi' }), ...(accent && { accent: { bắc: 'northern', trung: 'central', nam: 'southern' }[accent] }),
      });
      return { total: j.total_count || 0, voices: j.voices.map(x => describeEleven(x)) };
    },
  },
};
const libs = {}; // service → { mtime, at, voices }
const libFile = service => path.join(DATA, LIBRARIES[service].file);
// Web và MCP là hai tiến trình dùng chung file, nên file đổi thì đọc lại.
function cachedLib(service) {
  if (!LIBRARIES[service]) return { at: 0, voices: [] };
  try {
    const { mtimeMs } = fs.statSync(libFile(service));
    if (libs[service]?.mtime !== mtimeMs) libs[service] = { mtime: mtimeMs, ...JSON.parse(fs.readFileSync(libFile(service), 'utf8')) };
  } catch { libs[service] = { at: 0, voices: [] }; }
  return libs[service];
}
const cached = service => cachedLib(service).voices;
function keep(service, at, voices) {
  const base = new Set(Object.values(PROVIDERS).filter(p => p.service === service).flatMap(p => p.voices.map(x => x.id.toLowerCase())));
  writeAtomic(libFile(service), JSON.stringify({ at, voices: voices.filter(x => !base.has(x.id.toLowerCase())) }));
}
const loading = {};
async function library(service) {
  if (!LIBRARIES[service]) return [];
  const { at, voices } = cachedLib(service), key = readKey(service);
  if (!key || (voices.length && Date.now() - at < LIBRARIES[service].ttl)) return voices;
  await (loading[service] ||= LIBRARIES[service].load(key).then(v => keep(service, Date.now(), v)).catch(() => { /* dùng bản cũ nếu có */ }).finally(() => { delete loading[service]; }));
  return cached(service);
}
// Tìm trong cả kho của nhà cung cấp, rồi nhớ giọng tìm được để hiện đúng tên sau khi chọn.
async function searchOnline(service, text) {
  const key = readKey(service), L = LIBRARIES[service];
  if (!L?.search || !key) return { total: 0, voices: [] };
  try {
    const found = await L.search(key, text), { at, voices } = cachedLib(service), have = new Set(voices.map(x => x.id));
    const fresh = found.voices.filter(x => !have.has(x.id)).map(x => ({ ...x, found: true }));
    if (fresh.length) keep(service, at, [...voices, ...fresh].slice(-5000));
    return found;
  } catch { return { total: 0, voices: [] }; }
}

const MAX_HITS = 60;
async function listVoices(s, p, search) {
  const P = prov(p), st = s.voiceStatus[own(p)] || {}, lib = await library(P.service);
  let all = [...lib.filter(x => x.mine || (x.vietnamese && !x.found)), ...P.voices], total;
  if (search) {
    const q = words(search), online = await searchOnline(P.service, search);
    all = [...lib, ...P.voices.map(x => ({ ...x, find: words(`${x.name} ${x.gender}`).join(' ') }))].filter(x => { const w = x.find?.split(' ') || []; return q.every(t => w.some(y => y.startsWith(t))); });
    const have = new Set(all.map(x => x.id)); all.push(...online.voices.filter(x => !have.has(x.id)));
    all.sort((a, b) => (b.name.toLowerCase().startsWith(search.toLowerCase()) - a.name.toLowerCase().startsWith(search.toLowerCase())) || (!!b.mine - !!a.mine) || (!!b.vietnamese - !!a.vietnamese));
    total = Math.max(all.length, online.total); all = all.slice(0, MAX_HITS);
  } else {
    const ids = new Set(all.map(x => x.id));
    for (const id of new Set([...Object.keys(st), voiceOf(s, p)])) if (!ids.has(id)) all.push(lib.find(x => x.id === id) || { id, name: id, gender: '', custom: true });
    total = lib.length + P.voices.length;
  }
  return { total, voices: all.map(({ verified, find, label, found, ...x }) => ({
    ...x, status: st[x.id] ? (st[x.id].ok ? 'ok' : 'unavailable') : verified ? 'ok' : 'untested',
    ...(st[x.id]?.reason && { reason: st[x.id].reason }),
  })) };
}

// ---- gọi provider ----
function explainVilao(status, body, P, voice) {
  let code = '', msg = '';
  try { const e = JSON.parse(body).error || {}; code = e.code || ''; msg = e.message || ''; } catch { msg = body.slice(0, 200); }
  const detail = msg.replace(/^.*Upstream detail:\s*/s, '');
  if (status === 401) return { text: 'Không được: API key Vilao sai hoặc đã bị thu hồi. Hãy nhập lại key.' };
  if (/library voice/i.test(msg)) return { voice: true, text: `Không được: giọng "${voice}" thuộc Voice Library, mà seller này dùng tài khoản ElevenLabs miễn phí nên không gọi được. Hãy chọn giọng có sẵn trong danh sách.` };
  if (status === 402 || /insufficient|balance|quota|credit|spend|limit exceeded|hạn mức|số dư/i.test(`${code} ${msg}`)) return { text: `Không được: hết số dư hoặc key đã chạm hạn mức trên Vilao. (${detail})` };
  if (status === 404 || (/voice/i.test(detail) && status < 500)) return { voice: true, text: `Không được: ${P.name} không nhận giọng "${voice}". (${detail || status})` };
  if (status === 429) return { text: `Không được: gọi quá nhanh, đợi một chút rồi thử lại. (${detail})` };
  if (status >= 500) return { text: `Không được: ${P.name} đang lỗi hoặc quá tải. Thử lại sau, hoặc đổi model. (${detail || status})` };
  return { text: `Không được: ${detail || `lỗi ${status}`}` };
}
function explainGoogle(status, body, P, voice) {
  let e = {};
  try { const j = JSON.parse(body); e = (Array.isArray(j) ? j[0] : j).error || {}; } catch { e = { message: body.slice(0, 200) }; }
  const msg = e.message || `lỗi ${status}`;
  if (status === 401 || /API_KEY_INVALID|api key not valid/i.test(JSON.stringify(e))) return { text: 'Không được: API key Google sai hoặc đã bị thu hồi. Hãy nhập lại key.' };
  if (status === 403) return { text: `Không được: key Google này chưa có quyền dùng Gemini API. (${msg})` };
  if (status === 429) return { text: `Không được: key Google đã hết hạn mức hoặc gọi quá nhanh. Đợi rồi thử lại, hoặc bật thanh toán trong Google AI Studio. (${msg})` };
  if (status >= 500) return { text: `Không được: ${P.name} đang lỗi hoặc quá tải, thử lại sau. (${msg})` };
  if (/voice/i.test(msg)) return { voice: true, text: `Không được: ${P.name} không nhận giọng "${voice}". (${msg})` };
  return { text: `Không được: ${msg}` };
}
// Lỗi HTTP để chi tiết trong "detail", lỗi websocket thì để ngay bên ngoài.
function explainEleven(status, body, P, voice) {
  let d = body;
  try { const j = JSON.parse(body); d = j.detail ?? j; } catch { /* không phải JSON */ }
  if (Array.isArray(d)) d = d[0]?.msg;
  const code = d && typeof d === 'object' ? [d.status, d.code, d.type, d.error].filter(x => typeof x === 'string').join(' ') : '', msg = (typeof d === 'string' ? d.slice(0, 200) : d?.message) || `lỗi ${status}`, all = `${code} ${msg}`;
  if (/library voice|free users|free tier/i.test(all) && /voice/i.test(all)) return { voice: true, text: `Không được: giọng "${voice}" thuộc Voice Library, gói ElevenLabs miễn phí không gọi được qua API. Hãy chọn giọng có sẵn, hoặc nâng gói. (${msg})` };
  if (/permission/i.test(all)) return { text: `Không được: key ElevenLabs này chưa bật quyền Text to Speech. Sửa key trên trang ElevenLabs rồi thử lại. (${msg})` };
  if (/invalid_api_key|needs_authorization|authentication_required/i.test(code)) return { text: 'Không được: API key ElevenLabs sai hoặc đã bị thu hồi. Hãy nhập lại key.' };
  if (status === 402 || /quota|payment_required|insufficient|credit/i.test(all)) return { text: `Không được: tài khoản ElevenLabs hết credit, hoặc key đã chạm hạn mức. (${msg})` };
  if (/voice_not_found|invalid_voice|voice.*(not found|does not exist|invalid)/i.test(all)) return { voice: true, text: `Không được: ${P.name} không nhận giọng "${voice}". (${msg})` };
  if (status === 429 || /rate_limit|concurren|too_many/i.test(all)) return { text: `Không được: gọi quá nhanh hoặc quá nhiều cùng lúc, đợi một chút rồi thử lại. (${msg})` };
  if (status >= 500) return { text: `Không được: ${P.name} đang lỗi hoặc quá tải, thử lại sau. (${msg})` };
  return { text: `Không được: ${msg}` };
}
async function call(url, opts, ms, who = 'Vilao') {
  try { return await fetch(url, { ...opts, signal: AbortSignal.timeout(ms) }); }
  catch (e) { fail(e.name === 'TimeoutError' ? `Không được: ${who} không trả lời kịp. Request có thể đã tính tiền, hãy xem nhật ký bên ${who} trước khi thử lại.` : `Không được: không kết nối được tới ${who}. Kiểm tra mạng.`); }
}
async function tool(name, args) {
  for (const bin of [name, `/opt/homebrew/bin/${name}`, `/usr/local/bin/${name}`]) {
    try { return (await run(bin, args, { timeout: 60000 })).stdout; } catch (e) { if (e.code !== 'ENOENT') throw e; }
  }
  return null; // chưa cài
}

// Tách đoạn theo dòng "STYLE: ...". Provider khác Gemini thì bỏ các dòng này để không bị đọc lên.
// Phần trước dòng STYLE đầu tiên dùng style đang chọn trong studio.
export function splitStyles(text, style = '') {
  const parts = [{ style, lines: [] }];
  for (const line of text.split('\n')) {
    const m = /^\s*STYLE:\s*(.*)$/i.exec(line);
    if (m) parts.push({ style: m[1].trim(), lines: [] }); else parts.at(-1).lines.push(line);
  }
  return parts.map(p => ({ style: p.style, text: p.lines.join('\n').trim() })).filter(p => p.text);
}
const plain = text => splitStyles(text).map(p => p.text).join('\n\n');
// Google giới hạn mỗi lần gọi khoảng 10 phút audio và khuyên chia nhỏ để giọng ổn định.
export function chunk(text, max = 2500) {
  const out = []; let now = '';
  for (const s of text.match(/[^.!?…\n]*[.!?…\n]*\s*/g) || []) for (let i = 0; i < s.length; i += max) {
    const piece = s.slice(i, i + max);
    if (now && now.length + piece.length > max) { out.push(now); now = ''; }
    now += piece;
  }
  return [...out, now].map(x => x.trim()).filter(Boolean);
}
const RATE = 24000;
function wav(pcm) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(RATE, 24); h.writeUInt32LE(RATE * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}
class ProviderError extends Error { constructor(e) { super(e.text); this.voice = e.voice; } }

// Mỗi hàm trả về { data, ext } hoặc ném ProviderError.
const SPEAK = {
  async vilao({ P, key, voice, text }) {
    const input = plain(text);
    const r = await call(`${API}/audio/speech`, {
      method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ model: P.model, input, voice, response_format: 'mp3', ...P.extra }),
    }, 180000);
    const data = Buffer.from(await r.arrayBuffer());
    if (!r.ok) throw new ProviderError(explainVilao(r.status, data.toString('utf8'), P, voice));
    if (!/^audio\//.test(r.headers.get('content-type') || '') || data.length < 1000) fail('Không được: Vilao trả về dữ liệu không phải audio.');
    return { data, ext: 'mp3' };
  },
  // Mỗi đoạn STYLE là một request riêng rồi ghép lại, theo khuyến nghị của tài liệu Gemini.
  async google({ P, key, voice, text, style, temperature }) {
    const parts = splitStyles(text, style).flatMap(p => chunk(p.text).map(text => ({ style: p.style, text }))), out = [];
    for (let i = 0; i < parts.length; i += 3) out.push(...await Promise.all(parts.slice(i, i + 3).map(async part => {
      const r = await call(`${GOOGLE}/interactions`, {
        method: 'POST', headers: { 'x-goog-api-key': key, 'content-type': 'application/json' },
        body: JSON.stringify({
          model: P.model,
          input: [{ type: 'user_input', content: [{ type: 'text', text: part.text, ...(part.style && { annotations: [{ type: 'speech_metadata', style: part.style }] }) }] }],
          response_format: { type: 'audio', mime_type: 'audio/l16' },
          generation_config: { temperature, speech_config: [{ voice }] },
        }),
      }, 300000, 'Google');
      const body = await r.text();
      if (!r.ok) throw new ProviderError(explainGoogle(r.status, body, P, voice));
      let j; try { j = JSON.parse(body); } catch { fail('Không được: Google trả về dữ liệu không đọc được.'); }
      const b64 = (j.steps || []).filter(s => s.type === 'model_output').flatMap(s => s.content || []).filter(c => c.type === 'audio' && c.data).at(-1)?.data;
      if (!b64) fail(`Không được: Google không trả về audio cho đoạn "${part.text.slice(0, 40)}…". Thử sửa câu chữ rồi tạo lại.`);
      const pcm = Buffer.from(b64, 'base64');
      return pcm.subarray(0, 4).toString('latin1') === 'RIFF' ? pcm.subarray(pcm.indexOf('data') + 8) : pcm;
    })));
    const gap = Buffer.alloc(RATE * 2 * 0.25); // nghỉ 1/4 giây giữa các đoạn
    return { data: wav(Buffer.concat(out.flatMap((b, i) => i ? [gap, b] : [b]))), ext: 'wav' };
  },
  async elevenlabs({ P, key, voice, text, stability, similarity }) {
    const input = plain(text);
    if (P.socket) return { data: await dialogue({ P, key, voice, input, stability, similarity }), ext: 'mp3' };
    const r = await call(`${ELEVEN}/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_128`, {
      method: 'POST', headers: { 'xi-api-key': key, 'content-type': 'application/json' },
      body: JSON.stringify({ text: input, model_id: P.model, voice_settings: { stability, similarity_boost: similarity } }),
    }, 600000, 'ElevenLabs');
    const data = Buffer.from(await r.arrayBuffer());
    if (!r.ok) throw new ProviderError(explainEleven(r.status, data.toString('utf8'), P, voice));
    if (!/^audio\//.test(r.headers.get('content-type') || '') || data.length < 1000) fail('Không được: ElevenLabs trả về dữ liệu không phải audio.');
    return { data, ext: 'mp3' };
  },
};
// v4 Turbo chỉ chạy qua websocket Text to Dialogue, không có trên /v1/text-to-speech.
function dialogue({ P, key, voice, input, stability, similarity }) {
  return new Promise((resolve, reject) => {
    const audio = [], ws = new WebSocket(`${ELEVEN.replace(/^http/, 'ws')}/v1/text-to-dialogue/stream-input?model_id=${P.model}&output_format=mp3_44100_128`);
    let timer;
    const end = (error, data) => { clearTimeout(timer); try { ws.close(); } catch { /* đã đóng */ } if (error) reject(error); else resolve(data); };
    const wait = () => { clearTimeout(timer); timer = setTimeout(() => end(new UserError('Không được: ElevenLabs không trả lời kịp. Phần đã đọc có thể đã tính tiền, hãy xem nhật ký bên ElevenLabs trước khi thử lại.')), 90000); };
    wait();
    ws.onopen = () => {
      ws.send(JSON.stringify({ voices: [voice], voice_settings: { stability, similarity }, xi_api_key: key }));
      for (const part of chunk(input, 1000)) ws.send(JSON.stringify({ inputs: [{ text: `${part} `, voice_id: voice, new_turn: false }] }));
      ws.send(JSON.stringify({ close_socket: true }));
    };
    ws.onmessage = e => {
      let m; try { m = JSON.parse(e.data); } catch { return; }
      if (m.error) return end(new ProviderError(explainEleven(0, JSON.stringify(m), P, voice)));
      wait();
      if (m.audio) audio.push(Buffer.from(m.audio, 'base64'));
      if (m.is_final) end(audio.length ? null : new UserError('Không được: ElevenLabs không trả về audio cho đoạn này.'), Buffer.concat(audio));
    };
    ws.onclose = e => end(new UserError(`Không được: ElevenLabs ngắt kết nối giữa chừng. ${e.reason ? `(${e.reason})` : 'Thử lại sau.'}`));
    ws.onerror = () => end(new UserError('Không được: không kết nối được tới ElevenLabs. Kiểm tra mạng.'));
  });
}

// ---- mẫu đã lưu: provider + giọng + style + temperature + âm lượng, gọi lại bằng tên ----
const nameKey = t => words(t).join(' ') || t.trim().toLowerCase();
const findPreset = (s, name) => s.presets.find(x => nameKey(x.name) === nameKey(name));
const needPreset = (s, name) => findPreset(s, name) || fail(s.presets.length
  ? `Không có mẫu "${name}". Các mẫu đã lưu: ${s.presets.map(x => `"${x.name}"`).join(', ')}.`
  : `Không có mẫu "${name}", vì chưa lưu mẫu nào. Lưu bằng save_preset hoặc nút "Lưu thành mẫu" trong studio.`);
const priceOf = P => P.price ? { price_vnd: P.price, price_unit: 'request' } : P.pricePerThousand ? { price_vnd: P.pricePerThousand, price_unit: '1000_chars' } : { price_vnd: P.pricePerMinute, price_unit: 'minute' };
const publicPreset = x => {
  const P = PROVIDERS[x.provider], style = STYLES.find(y => y.text === x.style);
  return { ...x, provider_name: P.name, voice_name: voiceName(x.provider, x.voice), ...(P.options?.includes('style') && { style_name: style ? style.name.split(' (')[0] : x.style || 'Tự nhiên' }), ...priceOf(P) };
};

// ---- hành động ----
const str = (description, extra = {}) => ({ type: 'string', description, ...extra });
const PROVIDER = str(`Model và nhà cung cấp: ${ORDER.map(id => `${id} = ${PROVIDERS[id].name}`).join('; ')}. Người dùng nói "ElevenLabs" mà không nhắc Vilao thì là eleven-v4 hoặc eleven-v4-turbo`, { enum: ORDER });
const STYLE = str(`Chỉ cho Gemini. Style cho cả bài: ${STYLES.map(x => x.id).join(', ')}, hoặc tự mô tả ngắn bằng tiếng Anh. Chuỗi rỗng là đọc tự nhiên. Dòng "STYLE: ..." trong đoạn văn được ưu tiên hơn`);
const TEMPERATURE = { type: 'number', minimum: 0, maximum: 2, description: 'Chỉ cho Gemini. Độ biến hóa từ 0 đến 2, mặc định 1 như Google AI Studio' };
const STABILITY = { type: 'number', minimum: 0, maximum: 1, description: 'Chỉ cho eleven-v4 và eleven-v4-turbo. Từ 0 đến 1, mặc định 0.5. Thấp thì giàu cảm xúc và mỗi lần mỗi khác, cao thì đều và dễ đơn điệu' };
const SIMILARITY = { type: 'number', minimum: 0, maximum: 1, description: 'Chỉ cho eleven-v4 và eleven-v4-turbo. Từ 0 đến 1, mặc định 0.75. Cao thì sát giọng gốc hơn nhưng bớt tự nhiên' };
const checkStyle = x => { const t = x.trim(); if (t.length > 300 || /\n/.test(t)) fail('Không được: style phải là một dòng ngắn, dưới 300 ký tự.'); return STYLES.find(y => y.id === t.toLowerCase())?.text ?? t; };
const range = (name, max) => t => t >= 0 && t <= max ? t : fail(`Không được: ${name} phải từ 0 đến ${max}.`);
// Tùy chọn riêng của từng model. Model nào có tùy chọn nào thì ghi ở "options" trong providers.js.
const OPTIONS = { style: checkStyle, temperature: range('temperature', 2), stability: range('stability', 1), similarity: range('similarity', 1) };
const OPTION_INPUT = { style: STYLE, temperature: TEMPERATURE, stability: STABILITY, similarity: SIMILARITY };
const pick = (o, keys = Object.keys(OPTIONS)) => Object.fromEntries(keys.filter(k => o[k] !== undefined).map(k => [k, o[k]]));
const optionsFor = (P, a, s) => Object.fromEntries((P.options || []).map(k => [k, OPTIONS[k](a[k] ?? s[k])]));
const PRESET = str('Tên mẫu đã lưu (xem list_presets). Không phân biệt hoa thường và dấu');
const SERVICE = str(`Loại key: ${Object.keys(SERVICES).map(id => `${id} (${ORDER.filter(p => PROVIDERS[p].service === id).map(p => PROVIDERS[p].title).join(', ')})`).join('; ')}`, { enum: Object.keys(SERVICES) });
const service = id => Object.hasOwn(SERVICES, id) ? SERVICES[id] : fail(`Loại key phải là: ${Object.keys(SERVICES).join(', ')}.`);
const fileOf = t => `${t.id}.${t.ext || 'mp3'}`;
const publicTake = t => ({ ...t, file: path.join(AUDIO, fileOf(t)), url: `/audio/${fileOf(t)}` });
const listKeys = () => Object.entries(SERVICES).map(([id, x]) => ({
  service: id, name: x.name, key: mask(readKey(id)), placeholder: x.placeholder, page: x.page,
  used_for: ORDER.map(p => PROVIDERS[p]).filter(p => p.service === id).map(p => p.title),
}));

export const ACTIONS = {
  get_state: {
    description: 'Xem trạng thái hiện tại của studio, giống những gì người dùng đang thấy: các loại API key đã có chưa (chỉ hiện dạng che), model, giọng, đoạn văn, tăng âm lượng, các mẫu đã lưu, và các bản audio đã tạo.',
    readOnly: true, input: {},
    async run() {
      const s = load();
      return {
        api_keys: listKeys(), provider: s.provider, voice: voiceOf(s, s.provider), voice_name: voiceName(s.provider, voiceOf(s, s.provider)),
        voice_reason: s.voiceStatus[own(s.provider)]?.[voiceOf(s, s.provider)]?.reason,
        text: s.text, boost: s.boost, ...pick(s), presets: s.presets.map(publicPreset), takes: s.takes.map(publicTake),
        connect: { claude: `claude mcp add --scope user tts-studio -- "${NODE}" "${MCP_FILE}"`, chatgpt: `"${NODE}" "${path.join(ROOT, 'connect-chatgpt.js')}"` },
      };
    },
  },
  set_api_key: {
    description: 'Lưu API key vào máy sau khi kiểm tra key còn dùng được. Có ba loại: vilao, google và elevenlabs. Chỉ dùng khi người dùng đưa key và yêu cầu.',
    input: { service: SERVICE, key: str('API key. Vilao bắt đầu bằng sk-, ElevenLabs bắt đầu bằng sk_, Google lấy ở Google AI Studio') }, required: ['service', 'key'],
    async run({ service: id, key }) {
      const { name } = service(id); key = key.trim();
      if (id !== 'vilao' && /^sk-/.test(key)) fail('Không được: đây là key Vilao, hãy dán vào ô Vilao.');
      if (id !== 'elevenlabs' && /^sk_/.test(key)) fail('Không được: đây là key ElevenLabs, hãy dán vào ô ElevenLabs.');
      if (id === 'vilao' && !/^sk-[\w-]{8,}$/.test(key)) fail('Không được: key Vilao phải bắt đầu bằng "sk-".');
      if (id === 'elevenlabs' && !/^\w{20,}$/.test(key)) fail('Không được: đây không giống key ElevenLabs.');
      if (id === 'google' && !/^[\w.-]{20,}$/.test(key)) fail('Không được: đây không giống key Google AI Studio.');
      const [url, headers] = { vilao: [`${API}/models`, { authorization: `Bearer ${key}` }], google: [`${GOOGLE}/models?pageSize=1`, { 'x-goog-api-key': key }], elevenlabs: [`${ELEVEN}/v1/models`, { 'xi-api-key': key }] }[id];
      const r = await call(url, { headers }, 20000, name);
      // Key ElevenLabs chỉ bật quyền đọc văn bản thì không xem được danh sách model, nhưng vẫn là key đúng.
      const limited = id === 'elevenlabs' && [401, 403].includes(r.status) && /permission/i.test(await r.text());
      if (!limited && [400, 401, 403].includes(r.status)) fail(`Không được: ${name} từ chối key này. Key sai, đã bị thu hồi, hoặc chưa có quyền gọi API.`);
      if (!limited && !r.ok) fail(`Không được: chưa kiểm tra được key, ${name} trả lỗi ${r.status}. Thử lại sau.`);
      writeAtomic(keyFile(id), key);
      if (id === 'elevenlabs') fs.rmSync(libFile(id), { force: true }); // giọng riêng của tài khoản cũ
      return { service: id, key: mask(key) };
    },
  },
  remove_api_key: {
    description: 'Xóa một API key khỏi máy này. Key bên nhà cung cấp vẫn còn.', destructive: true, input: { service: SERVICE }, required: ['service'],
    async run({ service: id }) { service(id); fs.rmSync(keyFile(id), { force: true }); if (id === 'elevenlabs') fs.rmSync(libFile(id), { force: true }); return { service: id, key: null }; },
  },
  list_providers: {
    description: 'Liệt kê các model theo dạng "model - nhà cung cấp", kèm loại key cần dùng, các tùy chọn riêng, giá ước tính (price_vnd theo price_unit: request = mỗi lần gọi, minute = mỗi phút audio, 1000_chars = mỗi 1.000 ký tự) và lưu ý.', readOnly: true, input: {},
    async run() {
      return { providers: ORDER.map(id => [id, PROVIDERS[id]]).map(([id, p]) => ({ id, name: p.name, title: p.title, service: p.service, model: p.model, ...priceOf(p), note: p.note, page: p.page, custom_voice: p.customVoice, custom_hint: p.customHint, options: p.options || [], ...(p.options?.includes('style') && { styles: STYLES }) })) };
    },
  },
  list_voices: {
    description: 'Liệt kê giọng của một model. Gemini có hơn 2.000 giọng, ElevenLabs có hơn 10.000 giọng Việt: bỏ trống search thì hiện giọng của tài khoản, giọng Việt hay dùng và giọng mặc định, có search thì tìm cả thư viện. status: ok = đã chạy được, untested = chưa thử, unavailable = không dùng được (kèm lý do).', readOnly: true,
    input: { provider: PROVIDER, search: str('Từ khóa tìm giọng, ví dụ: riko, nam việt, narrator, nữ miền nam') },
    async run({ provider, search }) { const s = load(), p = provider || s.provider; return { provider: p, selected: voiceOf(s, p), ...await listVoices(s, p, search?.trim()) }; },
  },
  update_settings: {
    description: 'Đổi lựa chọn đang hiện trong studio: model, giọng, đoạn văn, tăng âm lượng và các tùy chọn riêng của model. Chỉ gửi phần cần đổi. Giao diện web tự cập nhật theo. Không tốn tiền.',
    input: { provider: PROVIDER, voice: str('Mã giọng (id trong list_voices), hoặc mã khác nếu provider cho phép'), text: str('Đoạn văn cần đọc, kèm tag ngữ điệu nếu có'), boost: { type: 'boolean', description: 'Tăng âm lượng sau khi tạo' }, ...OPTION_INPUT },
    async run(a) {
      if (a.provider) prov(a.provider);
      const p = a.provider || load().provider, voice = a.voice?.trim() && await checkVoice(p, a.voice.trim());
      const options = pick(a); for (const k in options) options[k] = OPTIONS[k](options[k]);
      const s = update(s => {
        s.provider = p;
        if (voice) s.voices[own(p)] = voice;
        Object.assign(s, options);
        if (a.text !== undefined) s.text = a.text;
        if (a.boost !== undefined) s.boost = a.boost;
      });
      return { provider: s.provider, voice: voiceOf(s, p), text: s.text, boost: s.boost, ...pick(s) };
    },
  },
  list_presets: {
    description: 'Liệt kê các mẫu người dùng đã lưu. Mỗi mẫu gồm model, giọng, tùy chọn riêng của model, tăng âm lượng và ghi chú khi nào nên dùng. Gọi trước khi generate nếu người dùng nhắc tới mẫu, "style đã lưu" hay tên một mẫu.', readOnly: true, input: {},
    async run() { return { presets: load().presets.map(publicPreset) }; },
  },
  save_preset: {
    description: 'Lưu một mẫu để dùng lại bằng tên. Phần nào bỏ trống thì lấy theo lựa chọn đang có trong studio. Trùng tên thì báo lỗi, trừ khi replace = true. Không tốn tiền.',
    input: { name: str('Tên mẫu, dưới 60 ký tự, ví dụ: Quảng cáo Riko'), note: str('Ghi chú ngắn: mẫu này hợp với nội dung gì'), provider: PROVIDER, voice: str('Mã giọng (id trong list_voices)'), ...OPTION_INPUT, boost: { type: 'boolean', description: 'Tăng âm lượng' }, replace: { type: 'boolean', description: 'true để thay mẫu cũ cùng tên. Chỉ dùng khi người dùng đồng ý thay' } }, required: ['name'],
    async run(a) {
      const name = a.name.trim().replace(/\s+/g, ' '), note = a.note?.trim().replace(/\s+/g, ' ');
      if (!name || name.length > 60) fail('Không được: tên mẫu phải có từ 1 đến 60 ký tự.');
      if (note?.length > 200) fail('Không được: ghi chú phải dưới 200 ký tự.');
      const now = load(), p = a.provider || now.provider, P = prov(p), voice = await checkVoice(p, a.voice?.trim() || voiceOf(now, p));
      const options = optionsFor(P, a, now);
      let saved;
      update(s => {
        const old = findPreset(s, name);
        if (old && !a.replace) fail(`Đã có mẫu tên "${old.name}". Đặt tên khác, hoặc thay mẫu cũ.`);
        saved = { id: old?.id || randomBytes(4).toString('hex'), name, note: note ?? old?.note ?? '', provider: p, voice, ...options, boost: a.boost ?? now.boost, created: new Date().toISOString() };
        if (old) s.presets[s.presets.indexOf(old)] = saved; else s.presets.push(saved);
      });
      return publicPreset(saved);
    },
  },
  use_preset: {
    description: 'Đưa một mẫu đã lưu lên studio, thay các lựa chọn đang hiện. Không tạo audio, không tốn tiền. Muốn tạo audio luôn thì gọi generate với preset, không cần gọi tool này trước.',
    input: { name: PRESET }, required: ['name'],
    async run({ name }) {
      let used;
      update(s => {
        used = needPreset(s, name); s.provider = used.provider; s.voices[own(used.provider)] = used.voice; s.boost = used.boost;
        Object.assign(s, pick(used));
      });
      return publicPreset(used);
    },
  },
  delete_preset: {
    description: 'Xóa hẳn một mẫu đã lưu. Các bản audio đã tạo vẫn còn.', destructive: true, input: { name: PRESET }, required: ['name'],
    async run({ name }) { let gone; update(s => { gone = needPreset(s, name); s.presets = s.presets.filter(x => x !== gone); }); return { deleted: gone.name }; },
  },
  generate: {
    description: 'Tạo audio. TỐN TIỀN mỗi lần gọi, trong ví Vilao, tài khoản Google hoặc ElevenLabs tùy model (giá ở list_providers). Có preset thì dùng đúng mẫu đã lưu, tham số nào gửi kèm thì thay phần đó của mẫu, và lựa chọn đang hiện trong studio không đổi. Không có preset thì phần bỏ trống lấy theo studio. Trả về đường dẫn file audio. Nếu giọng không dùng được sẽ báo "Không được" kèm lý do.',
    input: { preset: PRESET, provider: PROVIDER, voice: str('Mã giọng, bỏ trống để dùng giọng đang chọn'), text: str('Đoạn văn, bỏ trống để dùng đoạn đang có'), boost: { type: 'boolean', description: 'Tăng âm lượng' }, ...OPTION_INPUT },
    async run(a) {
      const s = load(), m = a.preset === undefined ? null : needPreset(s, a.preset);
      // Đổi provider khác với mẫu thì giọng của mẫu không còn đúng, nên quay về giọng của provider đó.
      if (m) a = { boost: m.boost, ...pick(m), ...((!a.provider || own(a.provider) === own(m.provider)) && { voice: m.voice }), provider: m.provider, ...a };
      const p = a.provider || s.provider, P = prov(p);
      const key = readKey(P.service) || fail(`Chưa có API key ${SERVICES[P.service].name}. ${P.name} cần loại key này.`);
      const voice = await checkVoice(p, a.voice?.trim() || voiceOf(s, p));
      const options = optionsFor(P, a, s);
      const text = (a.text ?? s.text).trim();
      if (!splitStyles(text).length) fail('Chưa có đoạn văn để đọc.');
      const boost = a.boost ?? s.boost;
      const setStatus = v => update(s => { (s.voiceStatus[own(p)] ||= {})[voice] = v; });
      let audio;
      try { audio = await SPEAK[P.service]({ P, key, voice, text, ...options }); }
      catch (e) {
        if (!(e instanceof ProviderError)) throw e;
        const worked = load().voiceStatus[own(p)]?.[voice]?.ok || P.voices.find(x => x.id === voice)?.verified;
        if (e.voice && !worked) setStatus({ ok: false, reason: e.message });
        fail(e.message);
      }

      const id = `${new Date().toISOString().replace(/\D/g, '').slice(0, 14)}-${randomBytes(2).toString('hex')}`;
      const raw = path.join(AUDIO, `${id}.raw`), mp3 = path.join(AUDIO, `${id}.mp3`);
      fs.writeFileSync(raw, audio.data, { mode: 0o600 });
      // Có ffmpeg thì tăng âm lượng và đổi sang mp3, không có thì giữ nguyên bản gốc.
      let converted = false, warning;
      if (boost || audio.ext !== 'mp3') {
        try { converted = await tool('ffmpeg', ['-v', 'error', '-y', '-i', raw, ...(boost ? ['-af', 'loudnorm=I=-14:TP=-1:LRA=11', '-ar', '44100'] : []), '-b:a', '160k', mp3]) !== null; } catch { /* giữ bản gốc */ }
      }
      const boosted = boost && converted, ext = converted ? 'mp3' : audio.ext;
      if (boost && !converted) warning = 'Chưa tăng được âm lượng (cần cài ffmpeg), đang giữ bản gốc.';
      const out = path.join(AUDIO, `${id}.${ext}`);
      if (converted) fs.rmSync(raw); else fs.renameSync(raw, out);
      let seconds = null;
      try { seconds = Math.round(parseFloat(await tool('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out])) * 10) / 10 || null; } catch { /* không bắt buộc */ }
      const take = { id, ext, provider: p, voice, voice_name: voiceName(p, voice), ...(m && { preset: m.name }), text, ...options, boosted, seconds, price_vnd: P.price ?? Math.round(P.pricePerThousand ? plain(text).length / 1000 * P.pricePerThousand : (seconds || 0) / 60 * P.pricePerMinute), created: new Date().toISOString() };
      update(s => { (s.voiceStatus[own(p)] ||= {})[voice] = { ok: true }; s.takes.unshift(take); });
      return { ...publicTake(take), ...(warning && { warning }) };
    },
  },
  delete_take: {
    description: 'Xóa hẳn một bản audio khỏi máy. Không hoàn tác được.', destructive: true,
    input: { id: str('id của bản audio trong get_state') }, required: ['id'],
    async run({ id }) {
      const take = load().takes.find(t => t.id === id) || fail('Không tìm thấy bản audio này.');
      update(s => { s.takes = s.takes.filter(t => t.id !== id); });
      fs.rmSync(path.join(AUDIO, fileOf(take)), { force: true });
      return { deleted: id };
    },
  },
  get_intonation_guide: {
    description: 'Lấy prompt gồm "Cách thêm ngữ điệu" của provider và đoạn văn hiện tại. Nếu bạn là AI: tự làm theo prompt này để viết lại đoạn văn, rồi lưu bằng update_settings.', readOnly: true,
    input: { provider: PROVIDER, text: str('Đoạn văn, bỏ trống để dùng đoạn đang có') },
    async run(a) {
      const s = load(), p = a.provider || s.provider; prov(p);
      const text = (a.text ?? s.text).trim() || fail('Chưa có đoạn văn. Hãy nhập đoạn văn trước.');
      return { provider: p, prompt: buildPrompt(p, text) };
    },
  },
};

export async function act(name, args = {}) {
  const a = Object.hasOwn(ACTIONS, name) ? ACTIONS[name] : fail(`Không có thao tác "${name}".`);
  if (!args || typeof args !== 'object' || Array.isArray(args)) fail('Tham số không hợp lệ.');
  for (const k of a.required || []) if (args[k] === undefined) fail(`Thiếu tham số "${k}".`);
  for (const [k, v] of Object.entries(args)) {
    const def = Object.hasOwn(a.input, k) ? a.input[k] : fail(`Không có tham số "${k}".`);
    if (typeof v !== def.type) fail(`Tham số "${k}" phải là ${def.type}.`);
    if (def.enum && !def.enum.includes(v)) fail(`"${k}" phải là một trong: ${def.enum.join(', ')}.`);
  }
  return a.run(args);
}
