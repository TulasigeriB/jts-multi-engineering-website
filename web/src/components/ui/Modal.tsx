import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { useScroll } from "../layout/SmoothScroll";
import { EASE, gsap, prefersReducedMotion } from "../../lib/animations";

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
    if (!prefersReducedMotion()) {
      gsap.fromTo(dlg, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "power2.out" });
      gsap.fromTo(dlg.querySelector("[data-modal-body]"), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: EASE.out, delay: 0.05 });
    }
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
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/92 p-0 text-paper backdrop:bg-transparent"
    >
      <div className="flex min-h-full items-center justify-center p-4 md:p-10" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div data-modal-body className={`relative w-full ${className}`}>
          <button
            type="button"
            onClick={onClose}
            className="absolute -top-2 right-0 z-10 flex h-11 items-center gap-2 px-1 font-mono text-xs uppercase tracking-[0.2em] text-paper hover:text-accent md:-top-12"
          >
            Close <X size={18} aria-hidden />
          </button>
          {children}
        </div>
      </div>
    </dialog>
  );
}
