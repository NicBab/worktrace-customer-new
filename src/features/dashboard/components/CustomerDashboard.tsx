"use client";
import {
  ClipboardList,
  FolderKanban,
  FileText,
  Receipt,
  CheckSquare,
  FolderOpen,
} from "lucide-react";
import { RecordBadge, RecordRow } from "@/components/ui/RecordPanel";
import type { CustomerDashboardData } from "../customer-dashboard.types";
type Destination =
  | "work-orders"
  | "projects"
  | "estimates"
  | "approvals"
  | "invoices"
  | "documents";
export function CustomerDashboard({
  name,
  data,
  onNavigate,
}: {
  name?: string;
  data?: CustomerDashboardData;
  onNavigate: (section: Destination, id?: string) => void;
}) {
  const metrics = [
    {
      label: "Active Work Orders",
      value: data?.metrics.activeWorkOrders,
      color: "text-blue-400",
      icon: ClipboardList,
    },
    {
      label: "Active Projects",
      value: data?.metrics.activeProjects,
      color: "text-purple-400",
      icon: FolderKanban,
    },
    {
      label: "Pending Estimates",
      value: data?.metrics.pendingEstimates,
      color: "text-amber-400",
      icon: FileText,
    },
    {
      label: "Pending Approvals",
      value: data?.metrics.pendingApprovals,
      color: "text-orange-400",
      icon: CheckSquare,
    },
    {
      label: "Open Invoices",
      value: data?.metrics.openInvoices,
      color: "text-cyan-400",
      icon: Receipt,
    },
    {
      label: "Amount Due",
      value: data?.metrics.amountDue,
      color: "text-red-400",
      icon: Receipt,
    },
  ] as const;
  const panels = [
    {
      label: "Active Work Orders",
      slug: "work-orders",
      icon: ClipboardList,
      rows: data?.workOrders,
    },
    {
      label: "Pending Estimates",
      slug: "estimates",
      icon: FileText,
      rows: data?.estimates,
    },
    {
      label: "Open Invoices",
      slug: "invoices",
      icon: Receipt,
      rows: data?.invoices,
    },
    {
      label: "Recent Documents",
      slug: "documents",
      icon: FolderOpen,
      rows: data?.documents,
    },
  ] as const;
  return (
    <div className="max-w-5xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">
          {name ? `Welcome, ${name}` : "Customer dashboard"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your work orders, projects, estimates, invoices, and documents.
        </p>
      </header>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
        {metrics.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-lg border border-border bg-card p-3"
          >
            <Icon className={`mb-2 size-4 ${color}`} />
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 break-words text-xl font-semibold">
              {value ?? "—"}
            </p>
          </div>
        ))}
      </div>
      <div className="grid gap-4">
        {panels.map(({ label, slug, icon: Icon, rows }) => (
          <section
            className="overflow-hidden rounded-lg border border-border bg-card"
            key={slug}
          >
            <header className="flex items-center justify-between gap-2 border-b border-border p-4">
              <h2 className="text-sm font-medium">{label}</h2>
              <button
                type="button"
                className="cursor-pointer text-xs text-primary hover:underline wt-focus-ring"
                onClick={() => onNavigate(slug)}
              >
                View all
              </button>
            </header>
            {rows?.length ? (
              rows.map((r) => (
                <RecordRow
                  key={r.id}
                  title={r.title}
                  subtitle={r.subtitle}
                  aside={
                    "amount" in r ? (
                      <span className="text-sm text-primary">{r.amount}</span>
                    ) : "status" in r ? (
                      <RecordBadge status={r.status} />
                    ) : undefined
                  }
                  onOpen={() => onNavigate(slug, r.id)}
                />
              ))
            ) : (
              <div className="p-8 text-center text-xs text-muted-foreground">
                <Icon className="mx-auto mb-2 size-6" />
                {rows ? "No records yet" : "Business data not connected yet."}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
