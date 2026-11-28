import React, { Suspense } from "react";
import type { Metadata } from "next";
import { AuthPortalClient } from "@/components/auth/AuthPortalClient";

export const metadata: Metadata = {
  title: "Sign In | RentPulse",
  description: "Sign in to your RentPulse renter or landlord account.",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas flex items-center justify-center text-sm text-ink-secondary">
          Loading RentPulse sign in...
        </div>
      }
    >
      <AuthPortalClient initialMode="signin" />
    </Suspense>
  );
}
