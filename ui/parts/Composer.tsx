import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent, CardFooter } from "@/components/ui/card-clean";
import { CodeBlock } from "@/components/ui/code-block-clean";
import { Dialog } from "@/components/ui/dialog-clean";
import { TextArea } from "@/components/ui/text-area-clean";
import { api, messageOf, type State, type Studio } from "../studio";
import { cost, count } from "../format";
import { CopyButton } from "./CopyButton";
import { Notice } from "./Notice";

export function Composer({ studio, state, onNeedKey }: { studio: Studio; state: State; onNeedKey: () => void }) {
  const { text, providers } = studio;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [guide, setGuide] = useState("");
  const [guideOpen, setGuideOpen] = useState(false);

  const provider = providers.find((p) => p.id === state.provider)!;
  const missingKey = state.api_keys.find((k) => k.service === provider.service && !k.key);

  // Đổi provider hoặc giọng thì lỗi của lần tạo trước không còn đúng
  useEffect(() => setError(""), [state.provider, state.voice]);

  async function generate() {
    if (busy) return;
    if (missingKey) return onNeedKey();
    setBusy(true);
    setError("");
    try {
      await studio.saveText();
      const take = await studio.run(() => api<{ warning?: string }>("generate"));
      setError(take.warning ?? "");
    } catch (e) {
      setError(messageOf(e));
    }
    setBusy(false);
  }

  async function openGuide() {
    setError("");
    try {
      await studio.saveText();
      setGuide((await api<{ prompt: string }>("get_intonation_guide")).prompt);
      setGuideOpen(true);
    } catch (e) {
      setError(messageOf(e));
    }
  }

  return (
    <section className="compose">
      <div className="heading"><h2>Đoạn văn</h2></div>
      <Card>
        <CardContent className="stack">
          <TextArea
            aria-label="Đoạn văn"
            placeholder="Dán đoạn văn cần đọc vào đây…"
            inputClassName="passage"
            minRows={9}
            maxRows={20}
            value={text}
            onChange={(e) => studio.setText(e.target.value)}
            onSubmitShortcut={generate}
          />
          <Notice text={error} />
        </CardContent>
        <CardFooter className="compose-foot">
          <span>{count(text.length)} ký tự</span>
          <span className="push" />
          <Button variant="secondary" onClick={openGuide}>Hướng dẫn tạo ngữ điệu</Button>
          <Button loading={busy} onClick={generate}>
            {busy ? "Đang tạo audio" : missingKey ? `Nhập key ${missingKey.name}` : `Tạo audio (${cost(provider, text)})`}
          </Button>
        </CardFooter>
      </Card>

      <Dialog
        open={guideOpen}
        onOpenChange={setGuideOpen}
        size="lg"
        closeLabel="Đóng"
        title={`Cách tạo ngữ điệu cho ${provider.name}`}
        description="Dán toàn bộ vào một AI bất kỳ, rồi dán kết quả trở lại ô Đoạn văn."
        footer={<CopyButton text={guide} label="Sao chép" autoFocus />}
      >
        <CodeBlock code={guide} filename="Prompt" wrap copyable={false} maxHeight="52vh" />
      </Dialog>
    </section>
  );
}
