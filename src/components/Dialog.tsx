import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "./Button";

// Uses the native <dialog>: focus is trapped and Esc closes it without extra code.
export function Dialog({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="dialog-title">
      <h2 id="dialog-title">{title}</h2>
      {children}
      <div className="dialog-actions"><Button variant="secondary" onClick={onClose}>Close</Button></div>
    </dialog>
  );
}
