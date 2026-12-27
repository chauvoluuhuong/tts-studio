import { useEffect, useRef, useState } from "react";
import { AudioWave01Icon, BookmarkAdd01Icon, Delete02Icon, Download01Icon, MoreHorizontalIcon, RepeatIcon } from "@hugeicons/core-free-icons";
import { AlertDialog } from "@/components/ui/dialog-clean";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent } from "@/components/ui/card-clean";
import { DropdownMenu } from "@/components/ui/dropdown-menu-clean";
import { EmptyState } from "@/components/ui/empty-state-clean";
import { IconButton } from "@/components/ui/icon-button-clean";
import { api, messageOf, optionsOf, type Setup, type State, type Studio, type Take } from "../studio";
import { summary } from "../format";
import { Notice } from "./Notice";
import { Player } from "./Player";

export function Takes({ studio, state, onSave }: { studio: Studio; state: State; onSave: (setup: Setup) => void }) {
  const [error, setError] = useState("");
  const [toDelete, setToDelete] = useState<Take | null>(null);
  const [asking, setAsking] = useState(false);

  const reuse = (take: Take) => {
    const { provider, voice, text } = take;
    setError("");
    studio.change({ provider, voice, text, ...optionsOf(take) }).catch((e) => setError(messageOf(e)));
  };

  return (
    <section className="takes">
      <div className="heading"><h2>Bản đã tạo</h2></div>
      <Notice text={error} />
      {state.takes.length === 0 ? (
        <EmptyState icon={AudioWave01Icon} title="Chưa có bản nào" text="Audio bạn hoặc AI tạo sẽ hiện ở đây." />
      ) : (
        <Card>
          <CardContent>
            <ul>
              {state.takes.map((take) => (
                <TakeRow
                  key={take.id}
                  take={take}
                  title={summary(studio.providers, take)}
                  onReuse={() => reuse(take)}
                  onSave={() => onSave({ ...take, boost: take.boosted })}
                  onDelete={() => { setToDelete(take); setAsking(true); }}
                />
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
      <AlertDialog
        open={asking}
        onOpenChange={setAsking}
        title="Xóa hẳn bản audio này?"
        description={toDelete ? `${summary(studio.providers, toDelete)}. Không hoàn tác được.` : undefined}
        confirmLabel="Xóa audio"
        cancelLabel="Giữ lại"
        danger
        onConfirm={() => studio.run(() => api("delete_take", { id: toDelete!.id })).catch((e) => setError(messageOf(e)))}
      />
    </section>
  );
}

type TakeRowProps = { take: Take; title: string; onReuse: () => void; onSave: () => void; onDelete: () => void };

function TakeRow({ take, title, onReuse, onSave, onDelete }: TakeRowProps) {
  const [short, setShort] = useState(true);
  const [cut, setCut] = useState(false);
  const text = useRef<HTMLParagraphElement>(null);
  // Chỉ hiện "Xem hết" khi đoạn văn thật sự bị cắt ở bề rộng hiện tại
  useEffect(() => {
    if (!short) return;
    const watch = new ResizeObserver(([{ target }]) => setCut(target.scrollHeight > target.clientHeight + 1));
    watch.observe(text.current!);
    return () => watch.disconnect();
  }, [short]);

  const created = new Date(take.created).toLocaleString("vi", { dateStyle: "short", timeStyle: "short" });
  const download = () => Object.assign(document.createElement("a"), { href: take.url, download: `${title} ${take.url.split("/").pop()}` }).click();

  return (
    <li>
      <div className="take-head">
        <div>
          <b>{take.preset ?? title}</b>
          <p className="quiet">{take.preset ? `${title}, ` : ""}{created}</p>
        </div>
        <DropdownMenu
          align="end"
          items={[
            { label: "Dùng lại giọng và đoạn văn", icon: RepeatIcon, onSelect: onReuse },
            { label: "Lưu thành mẫu", icon: BookmarkAdd01Icon, onSelect: onSave },
            { label: "Tải về", icon: Download01Icon, onSelect: download },
            { label: "Xóa", icon: Delete02Icon, danger: true, divider: true, onSelect: onDelete },
          ]}
          trigger={({ triggerProps }) => <IconButton icon={MoreHorizontalIcon} label={`Thao tác với bản ${title}, ${created}`} title="" {...triggerProps} />}
        />
      </div>
      <Player src={take.url} length={take.seconds ?? 0} label={title} />
      <p ref={text} className={short ? "take-text short" : "take-text"}>{take.text}</p>
      {(cut || !short) && <Button variant="ghost" size="sm" style={{ marginInlineStart: -8 }} onClick={() => setShort(!short)}>{short ? "Xem hết" : "Thu gọn"}</Button>}
    </li>
  );
}
