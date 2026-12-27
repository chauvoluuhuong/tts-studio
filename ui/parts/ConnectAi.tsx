import { CodeBlock } from "@/components/ui/code-block-clean";
import { Dialog } from "@/components/ui/dialog-clean";
import type { State } from "../studio";

export function ConnectAi({ state, open, onOpenChange }: { state: State; open: boolean; onOpenChange: (open: boolean) => void }) {
  const example = state.presets[0]?.name ?? "tên mẫu";
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      closeLabel="Đóng"
      title="Cho AI dùng studio này"
      description="AI làm được mọi thao tác trên trang này qua MCP. Chạy lệnh một lần trong terminal."
    >
      <div className="stack">
        <div>
          <CodeBlock filename="Claude Code" language="bash" wrap code={state.connect.claude} />
          <p className="quiet" style={{ marginTop: 6 }}>Sau đó mở phiên Claude Code mới.</p>
        </div>
        <div>
          <CodeBlock filename="ChatGPT (app trên máy) và Codex" language="bash" wrap code={state.connect.chatgpt} />
          <p className="quiet" style={{ marginTop: 6 }}>Sau đó thoát hẳn ChatGPT rồi mở lại. ChatGPT trên web và điện thoại không kết nối được, vì studio chỉ chạy trong máy này.</p>
        </div>
        <CodeBlock filename="Câu lệnh mẫu cho AI" wrap code={`Dùng mẫu "${example}" trong tts-studio, tạo audio cho đoạn này: …`} />
      </div>
    </Dialog>
  );
}
