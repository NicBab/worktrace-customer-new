"use client";
import { useRouter } from "next/navigation";
import { useCustomerScope } from "../CustomerScope";
import { usePortalProfileQuery } from "@/store/api/customerPortalApi";
import { PortalDashboard } from "./PortalDashboard";
import { PortalProfileView } from "./PortalProfileView";
export function CustomerProfileSection({ dashboard = false }: { dashboard?: boolean }) {
  const member = useCustomerScope();
  const router = useRouter();
  const query = usePortalProfileQuery({ organizationId: member.customer.organizationId, customerId: member.customerId, mode: "customer" });
  if (query.isError) return <div role="alert">Unable to load customer profile. <button className="text-primary" onClick={() => query.refetch()}>Retry</button></div>;
  if (!query.currentData) return <p role="status">Loading customer profile…</p>;
  return dashboard ? <PortalDashboard profile={query.currentData} onNavigate={section => router.push(section === "dashboard" ? "/portal" : `/portal/${section}`)} /> : <PortalProfileView profile={query.currentData} />;
}
