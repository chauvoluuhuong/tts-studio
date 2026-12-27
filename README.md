# TTS Studio

Local studio for Vietnamese text-to-speech (mixed with English words): pick a model and a voice, tune the delivery, save presets, and let an AI do all of it through MCP. The interface is in Vietnamese.

Studio nhỏ chạy trên máy để tạo giọng đọc tiếng Việt pha tiếng Anh. Chọn model, giọng, style, lưu thành mẫu, rồi tự tạo audio hoặc nhờ AI tạo qua MCP.

| Model | Key cần có | Tùy chọn riêng | Giá ước tính |
|---|---|---|---|
| Gemini 3.8 Flash, Flash-Lite - Google | Google AI Studio | style, temperature | theo phút audio |
| Eleven v4, v4 Turbo - ElevenLabs | ElevenLabs | stability, similarity | theo 1.000 ký tự |
| Eleven v4, Grok Voice, Gemini Chirp - Vilao | Vilao | không có | theo lần gọi |

Bạn dùng key của mình và trả tiền trực tiếp cho nhà cung cấp. Giá trong studio chỉ để ước lượng, sửa ở `providers.js`.

## Chạy

Cần Node 22 trở lên. Giao diện đã build sẵn nên không phải cài thư viện nào. Có `ffmpeg` thì mới tăng được âm lượng.

    git clone https://github.com/chauvoluuhuong/tts-studio.git
    cd tts-studio
    npm start

Mở http://localhost:4870, bấm "API key" và dán key của nơi bạn muốn dùng. Cổng bận thì chạy `PORT=4871 npm start`.

Với key ElevenLabs bị giới hạn quyền: cần quyền Text to Speech để tạo audio, và quyền đọc Voices để thấy giọng riêng của bạn. Tài khoản miễn phí không gọi được giọng Voice Library qua API.

## Mẫu đã lưu

Bấm "Lưu thành mẫu" để giữ model, giọng, các tùy chọn và âm lượng dưới một cái tên. AI gọi lại bằng tên: `generate` với `preset` và `text`. Ghi chú "Dùng khi nào" giúp AI tự chọn mẫu hợp nội dung.

## Cho AI dùng (MCP)

Nút "Kết nối AI" có sẵn lệnh cho Claude Code và ChatGPT. App ChatGPT trên máy và Codex dùng chung `~/.codex/config.toml`; `connect-chatgpt.js` thêm studio vào đó và lưu bản cũ. ChatGPT trên web không dùng được server chạy trên máy. MCP chạy qua stdio nên không mở cổng mạng, và dùng được cả khi trang web không chạy.

## Các file

- `providers.js`: model, giá, giọng có sẵn và hướng dẫn ngữ điệu. Thêm model hoặc đổi seller thì sửa ở đây.
- `core.js`: mọi thao tác (`ACTIONS`). Thêm một thao tác ở đây là UI và MCP cùng có.
- `ui/`: giao diện, React và [Affect UI](https://www.affectui.com/) kiểu Clean (các component miễn phí, giấy phép MIT). `public/` là bản đã build.
- `server.js`: phục vụ `public/` và API, chỉ mở trong máy. `mcp.js`: MCP server.
- `data/`: key (chỉ tài khoản của bạn đọc được), trạng thái và audio. Không đưa lên git.

## Sửa giao diện

    npm install
    npm run build

Thêm component: `npx shadcn@latest add @affectui/<tên>-clean`.

## Kiểm thử

    npm test

Dùng Vilao, Google và ElevenLabs giả nên không tốn tiền.
