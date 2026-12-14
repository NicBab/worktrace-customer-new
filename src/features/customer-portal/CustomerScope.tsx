"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { AuthenticationResult } from "@/features/auth/auth.types";
type Membership = AuthenticationResult["customerMemberships"][number];
const Scope = createContext<Membership | null>(null);
export function CustomerScopeProvider({ membership, children }: { membership: Membership; children: ReactNode }) {
  return <Scope.Provider value={membership}>{children}</Scope.Provider>;
}
export function useCustomerScope() {
  const scope = useContext(Scope);
  if (!scope) throw new Error("Customer scope required");
  return scope;
}
