"use client";

import { useState } from "react";
import { Button, Input, Modal } from "@/components/ui";

interface Props {
  isOpen: boolean;
  userEmail: string;
  onVerify: (email: string, password: string) => Promise<void>;
  onCancel: () => void;
}

export function DeleteAccountVerifyModal({ isOpen, userEmail, onVerify, onCancel }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Email and password are required");
      return;
    }

    setIsVerifying(true);
    try {
      await onVerify(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title="Confirm account ownership"
      description="Enter your email and password to continue."
    >
      {error && (
        <div className="p-3 rounded-xl border border-error/30 bg-error-bg text-error text-sm mb-4" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          autoComplete="email"
          required
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          autoComplete="current-password"
          required
        />

        <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end pt-2">
          <Button
            type="button"
            variant="ghost"
            onClick={onCancel}
            disabled={isVerifying}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={isVerifying}
          >
            {isVerifying ? "Verifying..." : "Continue"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
