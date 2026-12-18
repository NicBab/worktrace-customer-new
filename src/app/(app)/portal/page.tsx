"use client";
import { useRouter } from "next/navigation";
import { useCustomerScope } from "@/features/customer-portal/CustomerScope";
import { usePortalProfileQuery } from "@/store/api/customerPortalApi";
import { CustomerDashboard } from "@/features/dashboard/components/CustomerDashboard";
export default function Page() {
  const member = useCustomerScope();
  const router = useRouter();
  const query = usePortalProfileQuery({
    organizationId: member.customer.organizationId,
    customerId: member.customerId,
    mode: "customer",
  });
  if (query.isError)
    return (
      <div role="alert">
        Unable to load customer profile.{" "}
        <button className="text-primary" onClick={() => query.refetch()}>
          Retry
        </button>
      </div>
    );
  if (!query.currentData) return <p role="status">Loading customer profile…</p>;
  return (
    <CustomerDashboard
      name={query.currentData.name}
      onNavigate={(section) => router.push(`/portal/${section}`)}
    />
  );
}
