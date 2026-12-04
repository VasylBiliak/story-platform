"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import { Button, Input } from "@/components/ui";
import { AUTH_LIMITS } from "@/lib/constants/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    try {
      await login(email, password);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-4 py-10 sm:py-16">
      <div className="surface w-full max-w-md rounded-3xl p-6 sm:p-9 shadow-raised">
        <div className="mb-8 text-center">
          <h1 className="text-4xl text-text-primary mb-2">
            Log in
          </h1>
          <p className="text-text-secondary">Welcome back. Pick up where you left off.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="p-3 rounded-xl border border-error/30 bg-error-bg text-error text-sm" role="alert">
              {error}
            </div>
          )}

          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => {
              if (e.target.value.length <= AUTH_LIMITS.EMAIL_MAX_LENGTH) {
                setEmail(e.target.value);
              }
            }}
            placeholder="Enter your email"
            autoComplete="email"
            required
            maxLength={AUTH_LIMITS.EMAIL_MAX_LENGTH}
          />

          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => {
              if (e.target.value.length <= AUTH_LIMITS.PASSWORD_MAX_LENGTH) {
                setPassword(e.target.value);
              }
            }}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            maxLength={AUTH_LIMITS.PASSWORD_MAX_LENGTH}
          />

          <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
            Log in
          </Button>
        </form>

        <p className="mt-7 border-t border-border pt-6 text-center text-sm text-text-secondary">
          Don&apos;t have an account?{" "}
          <Link
            href="/auth/register"
            className="link-accent font-semibold"
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}
