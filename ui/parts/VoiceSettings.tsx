import { useState } from "react";
import { BookmarkAdd01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent, CardFooter } from "@/components/ui/card-clean";
import { NumberInput } from "@/components/ui/number-input-clean";
import { Select } from "@/components/ui/select-clean";
import { Switch } from "@/components/ui/switch-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { messageOf, type Options, type Settings, type State, type Studio } from "../studio";
import { price } from "../format";
import { Notice } from "./Notice";
import { VoicePicker } from "./VoicePicker";

const OWN = "own";
const NONE = "none";
const SLIDERS: { key: Exclude<keyof Options, "style">; label: string; hint: string; max: number; step: number; usual: number }[] = [
  { key: "temperature", label: "Temperature", hint: "Cao thì mỗi lần đọc mỗi khác, thấp thì đều hơn. Google đặt sẵn 1.", max: 2, step: 0.1, usual: 1 },
  { key: "stability", label: "Stability (độ ổn định)", hint: "Thấp thì giàu cảm xúc, cao thì đều và dễ đơn điệu. ElevenLabs đặt sẵn 0,5.", max: 1, step: 0.05, usual: 0.5 },
  { key: "similarity", label: "Similarity (độ giống giọng gốc)", hint: "Cao thì sát giọng gốc hơn nhưng bớt tự nhiên. ElevenLabs đặt sẵn 0,75.", max: 1, step: 0.05, usual: 0.75 },
];

export function VoiceSettings({ studio, state, onSave }: { studio: Studio; state: State; onSave: () => void }) {
  const provider = studio.providers.find((p) => p.id === state.provider)!;
  const [error, setError] = useState("");
  const change = (settings: Settings) => {
    setError("");
    studio.change(settings).catch((e) => setError(messageOf(e)));
  };

  return (
    <section>
      <div className="heading"><h2>Giọng đọc</h2></div>
      <Card>
        <CardContent className="stack">
          <Select
            label="Model"
            hint={provider.note}
            value={state.provider}
            onChange={(provider) => change({ provider })}
            options={studio.providers.map((p) => ({ value: p.id, label: p.name, description: price(p) + (state.api_keys.find((k) => k.service === p.service)?.key ? "" : ", chưa nhập key") }))}
          />
          <VoicePicker studio={studio} state={state} provider={provider} />
          {provider.styles && <StyleField styles={provider.styles} value={state.style} onChange={(style) => change({ style })} />}
          {SLIDERS.filter((o) => provider.options.includes(o.key)).map((o) => (
            <NumberInput
              key={o.key}
              label={o.label}
              hint={o.hint}
              locale="vi"
              min={0}
              max={o.max}
              step={o.step}
              value={state[o.key]}
              onValueChange={(value) => change({ [o.key]: value ?? o.usual })}
            />
          ))}
          <Switch placement="end" label="Tăng âm lượng" checked={state.boost} onChange={(e) => change({ boost: e.target.checked })} />
          <Notice text={error} />
        </CardContent>
        <CardFooter>
          <Button variant="secondary" style={{ width: "100%" }} icon={<HugeiconsIcon icon={BookmarkAdd01Icon} size={16} />} onClick={onSave}>
            Lưu thành mẫu
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}

function StyleField({ styles, value, onChange }: { styles: { name: string; text: string }[]; value: string; onChange: (style: string) => void }) {
  const known = !value || styles.some((s) => s.text === value);
  const [writing, setWriting] = useState(false);
  const [text, setText] = useState("");
  const own = writing || !known;

  function pick(next: string) {
    setWriting(next === OWN);
    if (next === OWN) setText(known ? "" : value);
    else onChange(next === NONE ? "" : next);
  }
  function submit() {
    if (!text.trim()) return;
    setWriting(false);
    onChange(text.trim());
  }

  return (
    <>
      <Select
        label="Style"
        value={own ? OWN : value || NONE}
        onChange={pick}
        options={[
          { value: NONE, label: "Tự nhiên (không style)" },
          ...styles.map((s) => ({ value: s.text, label: s.name, description: s.text })),
          { value: OWN, label: "Tự mô tả…" },
        ]}
      />
      {own && (
        <form className="row" onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <div style={{ flex: 1 }}>
            <TextField
              aria-label="Tự mô tả style"
              placeholder="warm, casual, slightly amused"
              maxLength={300}
              value={writing ? text : value}
              onChange={(e) => { setWriting(true); setText(e.target.value); }}
            />
          </div>
          <Button type="submit" variant="secondary" disabled={!writing || !text.trim()}>Dùng</Button>
        </form>
      )}
    </>
  );
}
