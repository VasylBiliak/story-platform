"use client";

import { Button } from "../Button/Button";
import { Modal } from "../Modal/Modal";

interface Props {
  isOpen: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmButtonText?: string;
  /** Use "danger" when confirming a destructive action */
  confirmVariant?: "primary" | "danger";
}

export function ConfirmModal({
  isOpen,
  title,
  description,
  onConfirm,
  onCancel,
  confirmButtonText = "Confirm",
  confirmVariant = "primary",
}: Props) {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title={title} description={description}>
      <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="button" variant={confirmVariant} onClick={onConfirm}>
          {confirmButtonText}
        </Button>
      </div>
    </Modal>
  );
}
