import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { useScroll } from "../layout/SmoothScroll";

interface Props {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  className?: string;
}

/** Native <dialog>: focus trap, Esc to close and inert background come from the browser. */
export function Modal({ open, onClose, label, children, className = "" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { lock, unlock } = useScroll();

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg || !open) return;
    dlg.showModal();
    lock();
    return () => {
      if (dlg.open) dlg.close();
      unlock();
    };
  }, [open, lock, unlock]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-navy/80 p-0 backdrop:bg-transparent"
    >
      <div className="flex min-h-full items-center justify-center p-3 md:p-8" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className={`relative w-full overflow-hidden rounded-md bg-white shadow-2xl ${className}`}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink shadow hover:bg-white"
          >
            <X size={20} aria-hidden />
          </button>
          {children}
        </div>
      </div>
    </dialog>
  );
}
