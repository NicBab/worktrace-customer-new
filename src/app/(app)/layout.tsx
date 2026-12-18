"use client";
import type { ReactNode } from "react";
import { RequireCustomerSession } from "@/features/auth/components/RequireCustomerSession";
import { CustomerPortalShell } from "@/components/layout/CustomerPortalShell";
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <RequireCustomerSession>
      {(session) => (
        <CustomerPortalShell session={session}>{children}</CustomerPortalShell>
      )}
    </RequireCustomerSession>
  );
}
