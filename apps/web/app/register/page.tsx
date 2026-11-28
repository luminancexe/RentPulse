import React, { Suspense } from "react";
import type { Metadata } from "next";
import { AuthPortalClient } from "@/components/auth/AuthPortalClient";

export const metadata: Metadata = {
  title: "Create Account | RentPulse",
  description: "Create a RentPulse renter or verified property owner account.",
};

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas flex items-center justify-center text-sm text-ink-secondary">
          Loading RentPulse registration...
        </div>
      }
    >
      <AuthPortalClient initialMode="register" />
    </Suspense>
  );
}
