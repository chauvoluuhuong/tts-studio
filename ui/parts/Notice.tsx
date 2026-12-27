import type { ReactNode } from "react";

export function Notice({ text, action }: { text?: string; action?: ReactNode }) {
  if (!text) return null;
  return (
    <div className="notice" role="alert">
      <span>{text}</span>
      {action}
    </div>
  );
}
