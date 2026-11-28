import React, { Suspense } from "react";
import type { Metadata } from "next";
import { AuthPortalClient } from "@/components/auth/AuthPortalClient";

export const metadata: Metadata = {
  title: "Register / Login | RentPulse",
  description:
    "Sign in or create a RentPulse renter or verified landlord account for Dhaka housing discovery and lease automation.",
};

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas flex items-center justify-center text-sm text-ink-secondary">
          Loading RentPulse authentication portal...
        </div>
      }
    >
      <AuthPortalClient initialMode="signin" />
    </Suspense>
  );
}
