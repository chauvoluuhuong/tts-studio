import { useState } from "react";
import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button-clean";

export function CopyButton({ text, label, autoFocus }: { text: string; label: string; autoFocus?: boolean }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  async function copy() {
    setState(await navigator.clipboard.writeText(text).then(() => "done" as const, () => "failed" as const));
    setTimeout(() => setState("idle"), 1800);
  }
  return (
    <Button data-autofocus={autoFocus || undefined} onClick={copy} icon={<HugeiconsIcon icon={state === "done" ? Tick02Icon : Copy01Icon} size={16} />}>
      {{ idle: label, done: "Đã sao chép", failed: "Hãy bôi đen và chép tay" }[state]}
    </Button>
  );
}
