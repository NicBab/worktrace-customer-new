"use client";
import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CustomerDocumentsContent } from "@/components/layout/CustomerDocumentsContent";
function Content() {
  const search = useSearchParams();
  const router = useRouter();
  const tab = search.get("tab");
  return (
    <CustomerDocumentsContent
      key={tab ?? "documents"}
      initialTab={tab === "labor" || tab === "safety" ? tab : "documents"}
      onBack={() => router.push("/portal")}
    />
  );
}
export default function Page() {
  return (
    <Suspense fallback={<p role="status">Loading documents…</p>}>
      <Content />
    </Suspense>
  );
}
