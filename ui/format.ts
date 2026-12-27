import type { Provider, Setup } from "./studio";

const number = (value: number, digits = 1) => value.toLocaleString("vi", { maximumFractionDigits: digits });

export const count = (value: number) => number(value, 0);
export const seconds = (value: number) => `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, "0")}`;
const UNIT = { minute: "phút", request: "lần", "1000_chars": "1.000 ký tự" };
export const price = (p: Provider) => `${p.price_unit === "request" ? "" : "~"}${count(p.price_vnd)} ₫/${UNIT[p.price_unit]}`;

/** Giọng Việt đọc khoảng 17 ký tự mỗi giây (đo từ các bản đã tạo). */
export function cost(p: Provider, text: string) {
  if (p.price_unit === "request") return `${count(p.price_vnd)} ₫`;
  const units = p.price_unit === "minute" ? text.length / 17 / 60 : text.length / 1000;
  return `~${count(Math.max(1, Math.ceil(units * p.price_vnd)))} ₫`;
}

/** "Riko, 47 tuổi, en-US, tự tin" → tên và phần mô tả */
export function splitVoice(name: string) {
  const [title, ...rest] = name.split(", ");
  return { title, traits: rest.join(", ") };
}

export function styleName(providers: Provider[], style?: string) {
  if (!style) return "";
  const known = providers.flatMap((p) => p.styles ?? []).find((s) => s.text === style);
  return known ? known.name.split(" (")[0] : style;
}

/** Một dòng tóm tắt lựa chọn: "Riko · Promote · Gemini 3.8 Flash - Google" */
export function summary(providers: Provider[], setup: Pick<Setup, "provider" | "voice_name" | "style">) {
  const provider = providers.find((p) => p.id === setup.provider);
  return [splitVoice(setup.voice_name).title, provider?.styles && styleName(providers, setup.style), provider?.name ?? setup.provider].filter(Boolean).join(" · ");
}
