import { useState } from "react";
import { Button } from "@/components/ui/button-clean";
import { Dialog } from "@/components/ui/dialog-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { api, messageOf, type ApiKey, type Studio } from "../studio";
import { Notice } from "./Notice";

type Props = { studio: Studio; keys: ApiKey[]; open: boolean; onOpenChange: (open: boolean) => void };

export function ApiKeys({ studio, keys, open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} closeLabel="Đóng" title="API key" description="Key chỉ lưu trong máy này. Dùng model của nơi nào thì nhập key của nơi đó.">
      <div className="stack" style={{ gap: 24 }}>
        {keys.map((key) => <KeyForm key={key.service} studio={studio} item={key} />)}
      </div>
    </Dialog>
  );
}

function KeyForm({ studio, item }: { studio: Studio; item: ApiKey }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const usedFor = `Dùng cho ${item.used_for.join(", ")}.`;

  async function submit(action: () => Promise<unknown>) {
    setBusy(true);
    setError("");
    try {
      await studio.run(action);
      setValue("");
    } catch (e) {
      setError(messageOf(e));
    }
    setBusy(false);
  }

  if (item.key) {
    return (
      <div className="stack" style={{ gap: 8 }}>
        <div className="row" style={{ flexWrap: "nowrap", alignItems: "flex-start" }}>
          <div>
            <b>{item.name}</b> <span className="quiet wrap">{item.key}</span>
            <p className="quiet">{usedFor}</p>
          </div>
          <Button className="push" variant="secondary" size="sm" loading={busy} onClick={() => submit(() => api("remove_api_key", { service: item.service }))}>Xóa key</Button>
        </div>
        <Notice text={error} />
      </div>
    );
  }
  return (
    <form className="stack" style={{ gap: 8 }} onSubmit={(e) => { e.preventDefault(); submit(() => api("set_api_key", { service: item.service, key: value })); }}>
      <TextField label={item.name} type="password" autoComplete="off" spellCheck={false} placeholder={item.placeholder} hint={usedFor} error={error || undefined} value={value} onChange={(e) => setValue(e.target.value)} />
      <div className="row">
        <Button type="submit" size="sm" loading={busy} disabled={!value.trim()}>{busy ? "Đang kiểm tra" : "Lưu key"}</Button>
        <a className="quiet" href={item.page} target="_blank" rel="noopener">Lấy key</a>
      </div>
    </form>
  );
}
