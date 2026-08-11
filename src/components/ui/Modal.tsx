"use client";

import type { MouseEvent, ReactNode, SyntheticEvent } from "react";
import { useEffect, useId, useRef } from "react";
import { Button } from "./Button";

type ModalProps = {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
};

export function Modal({ open, title, children, onClose }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    onClose();
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(48rem,calc(100%-2rem))] overflow-auto rounded-[var(--radius-lg)] border border-[var(--color-border-soft)] bg-white p-0 text-[var(--color-text-primary)] shadow-[var(--shadow-soft)] backdrop:bg-[var(--color-overlay)]"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <h2 id={titleId} className="font-serif text-3xl">
            {title}
          </h2>
          <Button variant="ghost" onClick={onClose} aria-label="Đóng cửa sổ">
            Đóng
          </Button>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </dialog>
  );
}
