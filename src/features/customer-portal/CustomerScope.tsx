"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { AuthenticationResult } from "@/features/auth/auth.types";
type Membership = AuthenticationResult["customerMemberships"][number];
type CustomerWorkspace = {
  membership: Membership;
  memberships: readonly Membership[];
  select: (id: string) => void;
};
const Scope = createContext<CustomerWorkspace | null>(null);
export function CustomerScopeProvider({
  membership,
  memberships,
  select,
  children,
}: CustomerWorkspace & { children: ReactNode }) {
  return (
    <Scope.Provider value={{ membership, memberships, select }}>
      {children}
    </Scope.Provider>
  );
}
export function useCustomerWorkspace() {
  const scope = useContext(Scope);
  if (!scope) throw new Error("Customer scope required");
  return scope;
}
export function useCustomerScope() {
  return useCustomerWorkspace().membership;
}
