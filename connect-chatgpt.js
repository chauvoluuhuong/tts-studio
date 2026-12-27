// Thêm studio vào app ChatGPT trên máy (và Codex): cả hai đọc chung ~/.codex/config.toml.
// Chạy lại được nhiều lần. Chỉ thay mục tts-studio, có lưu bản cũ trước khi ghi.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { NODE, MCP_FILE } from './core.js';

const dir = process.env.CODEX_HOME || path.join(os.homedir(), '.codex'), file = path.join(dir, 'config.toml');
const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
let mine = false;
const rest = old.split('\n').filter(l => {
  if (/^\s*\[/.test(l)) mine = /^\s*\[mcp_servers\.(tts-studio|"tts-studio")[.\]]/.test(l);
  return !mine;
}).join('\n').trimEnd();
// Bài dài có thể đọc lâu hơn mức chờ mặc định 60 giây.
const block = `[mcp_servers.tts-studio]\ncommand = ${JSON.stringify(NODE)}\nargs = [${JSON.stringify(MCP_FILE)}]\ntool_timeout_sec = 900\n`;
fs.mkdirSync(dir, { recursive: true });
if (old) fs.copyFileSync(file, `${file}.before-tts-studio`);
const tmp = `${file}.${process.pid}.tmp`;
fs.writeFileSync(tmp, (rest ? rest + '\n\n' : '') + block, { mode: old ? fs.statSync(file).mode & 0o777 : 0o600 });
fs.renameSync(tmp, file);
console.log(`Đã thêm tts-studio vào ${file}\nThoát hẳn ChatGPT rồi mở lại, gõ /mcp trong ô chat để kiểm tra.`);
