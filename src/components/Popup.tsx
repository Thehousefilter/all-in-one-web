"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

type Props = {
  /** What the button does, for screen readers when the button has no text of its own. */
  label: string;
  /** Text shown on the button. The button covers its whole card either way. */
  text?: string;
  className?: string;
  children: ReactNode;
};

/** A button that covers the card it sits in and opens its children in a window over the page. */
export default function Popup({ label, text, className = "", children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    const target = event.target as HTMLElement;
    // A click on the dark area around the window lands on the dialog itself.
    if (target === dialog.current || target.closest('a[href^="#"]')) dialog.current?.close();
  }

  return (
    <>
      <button type="button" className="opener" aria-label={label} onClick={() => dialog.current?.showModal()}>
        {text && (
          <>
            {text} <span aria-hidden="true">→</span>
          </>
        )}
      </button>
      <dialog ref={dialog} className={`popup ${className}`} aria-label={label} onClick={handleClick}>
        <div className="popup-body">
          <button type="button" className="close" onClick={() => dialog.current?.close()}>
            Close <span aria-hidden="true">✕</span>
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}
