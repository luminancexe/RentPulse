"use client";

import React from "react";
import { RoleAccessGate } from "@/components/auth/RoleAccessGate";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export default function AdminPanelPage() {
  return (
    <RoleAccessGate
      allowedRoles={["admin"]}
      currentPath="/admin"
      badgeText="Admin Console"
      title="RentPulse Compliance Admin Panel"
      description="Access to the Title Deed Anti-Fraud Registry, listing moderation, and user verification desk is restricted to authorized RentPulse administrators."
    >
      {(adminUser) => <AdminDashboardClient adminUser={adminUser} />}
    </RoleAccessGate>
  );
}
