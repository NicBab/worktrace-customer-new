"use client";
import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCustomerWorkspace } from "@/features/customer-portal/CustomerScope";
import { usePortalLocation } from "@/features/locations/PortalLocationScope";
import { usePortalProfileQuery } from "@/store/api/customerPortalApi";
import { CustomerProfileContent } from "@/components/layout/CustomerProfileContent";
import { SecurityPanel } from "@/features/account-security/SecurityPanel";
function ProfilePage() {
  const { membership, memberships, select } = useCustomerWorkspace();
  const location = usePortalLocation();
  const router = useRouter();
  const params = useSearchParams();
  const q = usePortalProfileQuery({
    organizationId: membership.customer.organizationId,
    customerId: membership.customerId,
    mode: "customer",
  });
  if (q.isError)
    return (
      <p role="alert" className="text-sm text-destructive">
        Unable to load customer profile.{" "}
        <button className="text-primary" onClick={() => void q.refetch()}>
          Retry
        </button>
      </p>
    );
  if (!q.currentData)
    return (
      <p role="status" className="text-sm text-muted-foreground">
        Loading customer profile…
      </p>
    );
  return (
    <CustomerProfileContent
      key={params.get("tab") ?? "info"}
      profile={q.currentData}
      initialTab={params.get("tab") ?? undefined}
      onBack={() => router.push("/portal")}
      organization={{
        accountId: membership.id,
        accountName: membership.customer.name,
        accounts: memberships.map((m) => ({ id: m.id, name: m.customer.name })),
        onAccountChange: select,
        locationId: location.locationId,
        locations: location.locations,
        onLocationChange: location.select,
      }}
      security={<SecurityPanel />}
    />
  );
}
export default function Page() {
  return (
    <Suspense fallback={<p role="status">Loading profile…</p>}>
      <ProfilePage />
    </Suspense>
  );
}
