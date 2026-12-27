import { FocusEvent, PointerEvent, useEffect, useRef, useState } from "react";

/** A menu that opens on hover, and on click for touch and keyboard. */
export function useHoverMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: globalThis.PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const rootHandlers = {
    onPointerEnter(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      hovering.current = true;
      setOpen(true);
    },
    onPointerLeave(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      hovering.current = false;
      setOpen(false);
    },
    onBlur(e: FocusEvent) {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
        setOpen(false);
      }
    },
  };

  /** Hover has already opened it, so a mouse click must not close it again. */
  function onButtonClick() {
    setOpen((wasOpen) => !wasOpen || hovering.current);
  }

  return { open, setOpen, rootRef, buttonRef, rootHandlers, onButtonClick };
}
