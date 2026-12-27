// MCP server (stdio). Tool sinh thẳng từ ACTIONS nên luôn ngang quyền với giao diện web.
import readline from 'node:readline';
import { ACTIONS, act, UserError } from './core.js';

const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const send = m => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
const tools = Object.entries(ACTIONS).map(([name, a]) => ({
  name, description: a.description,
  inputSchema: { type: 'object', properties: a.input, required: a.required || [], additionalProperties: false },
  annotations: { readOnlyHint: !!a.readOnly, destructiveHint: !!a.destructive },
}));
const INSTRUCTIONS = `TTS Studio đọc văn bản tiếng Việt pha tiếng Anh, với các model của Google (Gemini, có style), ElevenLabs (Eleven v4 và v4 Turbo, có stability và similarity) và Vilao (Grok, Gemini Chirp, Eleven v4 giá rẻ). Mỗi nơi cần một API key riêng. Tham số provider chọn cả model lẫn nhà cung cấp, xem list_providers. Giọng tìm bằng list_voices với search. Các tool làm được mọi thứ giao diện web làm được, và dùng chung dữ liệu với nó.
Quy trình thường dùng: get_state → update_settings (model, giọng, đoạn văn) → get_intonation_guide, tự viết lại đoạn văn theo hướng dẫn, lưu bằng update_settings → generate.
Mẫu đã lưu: khi người dùng nhắc tên một mẫu hay "style đã lưu", gọi list_presets, chọn mẫu đúng tên (hoặc hợp nhất theo ghi chú nếu họ để bạn chọn, và nói rõ đã chọn mẫu nào), rồi gọi generate với preset và text. Tag trong đoạn văn phải là của model trong mẫu: xem get_intonation_guide với provider đó. Người dùng ưng một cấu hình thì lưu bằng save_preset.
generate tốn tiền thật: chỉ gọi khi người dùng muốn tạo audio, và không tự gọi lại nhiều lần khi lỗi. Khi tool báo "Không được", nói lại lý do cho người dùng.`;

async function handle(m) {
  const { id, method, params = {} } = m;
  if (id === undefined || method === undefined) return; // notification hoặc response
  if (method === 'initialize') return send({ id, result: { protocolVersion: VERSIONS.includes(params.protocolVersion) ? params.protocolVersion : VERSIONS[1], capabilities: { tools: {} }, serverInfo: { name: 'tts-studio', version: '0.3.0' }, instructions: INSTRUCTIONS } });
  if (method === 'ping') return send({ id, result: {} });
  if (method === 'tools/list') return send({ id, result: { tools } });
  if (method === 'tools/call') {
    try {
      const out = await act(params.name, params.arguments);
      return send({ id, result: { content: [{ type: 'text', text: JSON.stringify(out, null, 1) }] } });
    } catch (e) {
      if (!(e instanceof UserError)) console.error(e);
      return send({ id, result: { isError: true, content: [{ type: 'text', text: e instanceof UserError ? e.message : `Studio gặp lỗi: ${e.message}` }] } });
    }
  }
  send({ id, error: { code: -32601, message: `Method not found: ${method}` } });
}
readline.createInterface({ input: process.stdin }).on('line', line => {
  if (!line.trim()) return;
  let m; try { m = JSON.parse(line); } catch { return send({ id: null, error: { code: -32700, message: 'Parse error' } }); }
  handle(m);
});
