"use client";

import { useState } from "react";
import { Button, Modal } from "@/components/ui";

interface Props {
  isOpen: boolean;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}

export function DeleteAccountConfirmModal({ isOpen, onConfirm, onCancel }: Props) {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await onConfirm();
    } catch (err) {
      setIsDeleting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={isDeleting ? () => {} : onCancel}
      title="Permanent account deletion"
      description="This action cannot be undone."
    >
      <div className="space-y-4 mb-6">
        <div className="rounded-xl border border-error/30 bg-error-bg p-4">
          <p className="text-text-primary text-sm font-medium mb-2">
            All of your data will be permanently deleted, including:
          </p>
          <ul className="text-text-secondary text-sm space-y-1 pl-4 list-disc marker:text-error">
            <li>Account information</li>
            <li>Books</li>
            <li>Chapters</li>
            <li>Purchases</li>
            <li>Reading history</li>
            <li>Profile data</li>
            <li>Any other data associated with your account</li>
          </ul>
        </div>
      </div>

      <label
        htmlFor="confirm-checkbox"
        className="flex items-start gap-3 mb-6 cursor-pointer text-text-secondary text-sm min-h-11"
      >
        <input
          type="checkbox"
          id="confirm-checkbox"
          checked={isConfirmed}
          onChange={(e) => setIsConfirmed(e.target.checked)}
          className="mt-0.5 w-5 h-5 shrink-0 cursor-pointer"
        />
        <span>I understand that this action is permanent.</span>
      </label>

      <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          disabled={isDeleting}
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="danger"
          onClick={handleConfirm}
          disabled={!isConfirmed || isDeleting}
        >
          {isDeleting ? "Deleting..." : "Delete account permanently"}
        </Button>
      </div>
    </Modal>
  );
}
