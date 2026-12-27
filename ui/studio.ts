import { useCallback, useEffect, useRef, useState } from "react";

export type Service = "vilao" | "google" | "elevenlabs";
export type ApiKey = { service: Service; name: string; key: string | null; placeholder: string; page: string; used_for: string[] };
/** Tùy chọn riêng của từng model */
export type Options = { style?: string; temperature?: number; stability?: number; similarity?: number };
export type Style = { id: string; name: string; text: string };
export type Provider = {
  id: string; name: string; service: Service; note: string; price_vnd: number; price_unit: "request" | "minute" | "1000_chars";
  custom_voice: boolean; custom_hint?: string; options: (keyof Options)[]; styles?: Style[];
};
export type Voice = { id: string; name: string; gender: string; vietnamese?: boolean; mine?: boolean; status: "ok" | "untested" | "unavailable"; reason?: string };
/** Phần lưu được thành mẫu */
export type Setup = { provider: string; voice: string; voice_name: string; boost: boolean } & Options;
export type Preset = Setup & { id: string; name: string; note: string };
export type Take = Omit<Setup, "boost"> & { id: string; text: string; boosted: boolean; seconds: number | null; created: string; url: string; preset?: string };
export type State = Setup & Required<Options> & {
  text: string; voice_reason?: string;
  api_keys: ApiKey[]; presets: Preset[]; takes: Take[]; connect: { claude: string; chatgpt: string };
};
export type Settings = Partial<Pick<State, "provider" | "voice" | "boost" | "text">> & Options;

const OPTIONS = ["style", "temperature", "stability", "similarity"] as const;
/** Chỉ lấy các tùy chọn riêng có trong một lựa chọn, để gửi lại nguyên vẹn */
export const optionsOf = (setup: Options): Options => Object.fromEntries(OPTIONS.filter((k) => setup[k] !== undefined).map((k) => [k, setup[k]]));

export async function api<T = unknown>(name: string, args: object = {}): Promise<T> {
  const response = await fetch(`/api/${name}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(args),
  }).catch(() => {
    throw new Error('Không kết nối được studio. Kiểm tra cửa sổ đang chạy "npm start".');
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

export const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));

/** Trạng thái dùng chung với AI: đọc lại đều đặn để thấy thay đổi từ MCP, nhưng không đè lên chữ đang gõ. */
export function useStudio() {
  const [state, setState] = useState<State | null>(null);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [draft, setDraft] = useState<string | null>(null);
  const [problem, setProblem] = useState("");

  const latest = useRef({ draft: null as string | null, edits: 0, asked: 0, shown: 0, json: "" }).current;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const saving = useRef<Promise<unknown>>(Promise.resolve());

  const refresh = useCallback(async (force = true) => {
    const edits = latest.edits, turn = ++latest.asked;
    const next = await api<State>("get_state");
    if (turn < latest.shown || (!force && edits !== latest.edits)) return; // đã có dữ liệu mới hơn
    latest.shown = turn;
    const json = JSON.stringify(next);
    if (json !== latest.json) { latest.json = json; setState(next); }
  }, [latest]);

  const saveText = useCallback(() => {
    clearTimeout(timer.current);
    const text = latest.draft;
    if (text === null) return saving.current;
    latest.edits++;
    return (saving.current = saving.current.catch(() => {}).then(async () => {
      await api("update_settings", { text });
      latest.edits++;
      await refresh();
      if (latest.draft === text) { latest.draft = null; setDraft(null); }
    }));
  }, [latest, refresh]);

  const setText = useCallback((text: string) => {
    latest.draft = text;
    latest.edits++;
    setDraft(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => saveText().then(() => setProblem(""), (e) => setProblem(messageOf(e))), 400);
  }, [latest, saveText]);

  /** Gọi một thao tác có thay đổi dữ liệu rồi đọc lại trạng thái */
  const run = useCallback(async <T,>(action: () => Promise<T>) => {
    latest.edits++;
    try { return await action(); }
    finally { latest.edits++; await refresh().catch(() => {}); }
  }, [latest, refresh]);

  const change = useCallback((settings: Settings) => {
    if (settings.text !== undefined) { clearTimeout(timer.current); latest.draft = null; setDraft(null); }
    return run(() => api("update_settings", settings));
  }, [latest, run]);

  useEffect(() => {
    api<{ providers: Provider[] }>("list_providers")
      .then(({ providers }) => { setProviders(providers); return refresh(); })
      .catch((e) => setProblem(messageOf(e)));
    const poll = setInterval(() => {
      if (!document.hidden && latest.draft === null) refresh(false).catch(() => {});
    }, 1500);
    return () => clearInterval(poll);
  }, [latest, refresh]);

  return { state, providers, text: draft ?? state?.text ?? "", problem, setText, saveText, change, run };
}
export type Studio = ReturnType<typeof useStudio>;
