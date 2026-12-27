import { useEffect, useState } from "react";
import { Search01Icon, UnfoldMoreIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Dialog } from "@/components/ui/dialog-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { api, messageOf, type Provider, type State, type Studio, type Voice } from "../studio";
import { count, splitVoice } from "../format";
import { Notice } from "./Notice";

type Found = { total: number; voices: Voice[] };

const GROUPS: { title: string; has: (voice: Voice) => boolean }[] = [
  { title: "Đã chạy được", has: (v) => v.status === "ok" },
  { title: "Giọng trong tài khoản của bạn", has: (v) => v.status === "untested" && !!v.mine },
  { title: "Giọng Việt bản xứ", has: (v) => v.status === "untested" && !v.mine && !!v.vietnamese },
  { title: "Giọng khác, chưa thử", has: (v) => v.status === "untested" && !v.mine && !v.vietnamese },
  { title: "Không dùng được", has: (v) => v.status === "unavailable" },
];

export function VoicePicker({ studio, state, provider }: { studio: Studio; state: State; provider: Provider }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<Found | null>(null);
  const [error, setError] = useState("");
  const current = splitVoice(state.voice_name);
  const search = query.trim();

  useEffect(() => {
    if (!open) return;
    let stale = false;
    const timer = setTimeout(async () => {
      try {
        const result = await api<Found>("list_voices", { provider: provider.id, ...(search && { search }) });
        if (!stale) setFound(result);
      } catch (e) {
        if (!stale) setError(messageOf(e));
      }
    }, search ? 200 : 0);
    return () => { stale = true; clearTimeout(timer); };
  }, [open, search, provider.id]);

  function toggle(next: boolean) {
    setOpen(next);
    if (next) { setQuery(""); setError(""); setFound(null); }
  }
  async function pick(voice: string) {
    setError("");
    try {
      await studio.change({ voice });
      setOpen(false);
    } catch (e) {
      setError(messageOf(e));
    }
  }

  return (
    <div className="stack" style={{ gap: 8 }}>
      <div className="voice-field">
        <span id="voice-label">Giọng</span>
        <button type="button" className="voice-button" aria-labelledby="voice-label voice-name" aria-haspopup="dialog" onClick={() => toggle(true)}>
          <div id="voice-name">
            {current.title}
            {current.traits && <small>{current.traits}</small>}
          </div>
          <HugeiconsIcon icon={UnfoldMoreIcon} size={16} className="quiet" />
        </button>
      </div>
      <Notice text={state.voice_reason} />

      <Dialog open={open} onOpenChange={toggle} closeLabel="Đóng" title={`Chọn giọng ${provider.name}`}>
        <TextField
          aria-label="Tìm giọng"
          placeholder={provider.service === "elevenlabs" ? "Tìm: linh, nam miền bắc, nữ việt…" : "Tìm: riko, nam việt, nữ trẻ trung…"}
          prefix={<HugeiconsIcon icon={Search01Icon} size={16} />}
          clearable
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          hint={found ? hint(found, search) : "Đang tải…"}
        />
        <Notice text={error} />
        <div className="voices">
          {GROUPS.map((group) => {
            const voices = found?.voices.filter(group.has) ?? [];
            if (!voices.length) return null;
            return (
              <section key={group.title}>
                <h3>{group.title}</h3>
                {voices.map((voice) => <VoiceRow key={voice.id} voice={voice} current={voice.id === state.voice} onPick={() => pick(voice.id)} />)}
              </section>
            );
          })}
          {provider.custom_voice && search && found && !found.voices.length && (
            <Button variant="secondary" onClick={() => pick(search)}>{`Dùng mã giọng "${search}"`}</Button>
          )}
        </div>
      </Dialog>
    </div>
  );
}

function hint(found: Found, search: string) {
  if (!search) return `${count(found.total)} giọng. Gõ để tìm trong tất cả.`;
  if (!found.total) return "Không có giọng nào khớp. Thử từ khác.";
  return found.total > found.voices.length ? `${count(found.total)} giọng, hiện ${found.voices.length} giọng đầu. Gõ thêm để lọc.` : `${count(found.total)} giọng`;
}

function VoiceRow({ voice, current, onPick }: { voice: Voice; current: boolean; onPick: () => void }) {
  const { title, traits } = splitVoice(voice.name);
  return (
    <button type="button" className="voice-row" aria-pressed={current} onClick={onPick}>
      <div>
        {title}
        {(voice.reason || traits) && <small>{voice.reason ?? traits}</small>}
      </div>
      {voice.gender && <Badge>{voice.gender}</Badge>}
    </button>
  );
}
