import { useState } from "react";
import { Bookmark01Icon, Delete02Icon } from "@hugeicons/core-free-icons";
import { AlertDialog } from "@/components/ui/dialog-clean";
import { Card, CardHeader } from "@/components/ui/card-clean";
import { EmptyState } from "@/components/ui/empty-state-clean";
import { IconButton } from "@/components/ui/icon-button-clean";
import { api, messageOf, optionsOf, type Options, type Preset, type State, type Studio } from "../studio";
import { summary } from "../format";
import { Notice } from "./Notice";

const inUse = (p: Preset, s: State) =>
  p.provider === s.provider && p.voice === s.voice && p.boost === s.boost && Object.entries(optionsOf(p)).every(([key, value]) => s[key as keyof Options] === value);

export function Presets({ studio, state }: { studio: Studio; state: State }) {
  const [error, setError] = useState("");
  const [toDelete, setToDelete] = useState("");
  const [asking, setAsking] = useState(false);

  async function use(name: string) {
    setError("");
    try { await studio.run(() => api("use_preset", { name })); } catch (e) { setError(messageOf(e)); }
  }

  return (
    <section>
      <div className="heading"><h2>Mẫu đã lưu</h2></div>
      {state.presets.length === 0 && (
        <EmptyState style={{ paddingBlock: 20 }} icon={Bookmark01Icon} title="Chưa có mẫu nào" text="Chọn giọng và style ưng ý bên dưới rồi lưu lại. AI gọi được mẫu theo tên." />
      )}
      <ul className="presets">
        {state.presets.map((preset) => (
          <Card as="li" key={preset.id} interactive selected={inUse(preset, state)}>
            <CardHeader
              title={<button type="button" aria-pressed={inUse(preset, state)} onClick={() => use(preset.name)}>{preset.name}</button>}
              description={<>{summary(studio.providers, preset)}{preset.note && <p className="wrap">{preset.note}</p>}</>}
              action={<IconButton size="sm" icon={Delete02Icon} label={`Xóa mẫu ${preset.name}`} onClick={() => { setToDelete(preset.name); setAsking(true); }} />}
            />
          </Card>
        ))}
      </ul>
      <Notice text={error} />
      <AlertDialog
        open={asking}
        onOpenChange={setAsking}
        title={`Xóa mẫu "${toDelete}"?`}
        description="AI sẽ không gọi được mẫu này nữa. Các bản audio đã tạo vẫn còn."
        confirmLabel="Xóa mẫu"
        cancelLabel="Giữ lại"
        danger
        onConfirm={() => studio.run(() => api("delete_preset", { name: toDelete })).catch((e) => setError(messageOf(e)))}
      />
    </section>
  );
}
