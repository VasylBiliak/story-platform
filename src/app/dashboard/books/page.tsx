"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BooksDashboard } from "./BooksDashboard";
import { useAuth } from "@/components/auth/AuthProvider";

export default function DashboardBooksPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-busy="true">
        <p className="text-text-secondary">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header className="mb-8 sm:mb-10">
        <h1 className="text-4xl sm:text-5xl text-text-primary mb-2">Manage books</h1>
        <p className="text-text-secondary sm:text-lg">
          Create books and chapters, and keep track of what you have published.
        </p>
      </header>
      <BooksDashboard />
    </div>
  );
}
