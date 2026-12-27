import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button-clean";
import { Dialog } from "@/components/ui/dialog-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { api, messageOf, optionsOf, type Setup, type Studio } from "../studio";
import { summary } from "../format";

export function SavePreset({ studio, setup, onClose }: { studio: Studio; setup: Setup | null; onClose: () => void }) {
  const [kept, setKept] = useState<Setup | null>(null); // giữ nội dung trong lúc hộp thoại đang đóng
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const taken = error.startsWith("Đã có mẫu");

  useEffect(() => {
    if (setup) { setKept(setup); setName(""); setNote(""); setError(""); }
  }, [setup]);

  async function save() {
    if (!kept || !name.trim() || busy) return;
    const { provider, voice, boost } = kept;
    setBusy(true);
    try {
      await studio.run(() => api("save_preset", {
        name, provider, voice, boost,
        ...(note.trim() && { note }),
        ...optionsOf(kept),
        ...(taken && { replace: true }),
      }));
      onClose();
    } catch (e) {
      setError(messageOf(e));
    }
    setBusy(false);
  }

  return (
    <Dialog
      open={!!setup}
      onOpenChange={(open) => { if (!open) onClose(); }}
      size="sm"
      closeLabel="Đóng"
      title="Lưu thành mẫu"
      description={kept ? summary(studio.providers, kept) : undefined}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Hủy</Button>
          <Button type="submit" form="save-preset" loading={busy} disabled={!name.trim()}>{taken ? "Thay mẫu cũ" : "Lưu mẫu"}</Button>
        </>
      }
    >
      <form id="save-preset" className="stack" onSubmit={(e) => { e.preventDefault(); save(); }}>
        <TextField label="Tên mẫu" placeholder="Quảng cáo Riko" maxLength={60} autoComplete="off" value={name} error={error || undefined} onChange={(e) => { setName(e.target.value); setError(""); }} />
        <TextField label="Dùng khi nào" optional placeholder="Clip bán hàng ngắn" maxLength={200} autoComplete="off" hint="AI đọc dòng này để chọn mẫu hợp với nội dung." value={note} onChange={(e) => setNote(e.target.value)} />
      </form>
    </Dialog>
  );
}
