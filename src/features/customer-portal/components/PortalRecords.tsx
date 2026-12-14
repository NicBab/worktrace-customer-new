import { Search } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { compactField } from "@/components/ui/WorkspaceTable";
import { PortalUnavailablePanel } from "./PortalUnavailablePanel";
import { portalNavigation } from "../portal.config";
const descriptions = {
  "work-orders": "Track the status of your service requests",
  projects: "View your project portfolio",
  estimates: "Review and approve estimates for your projects",
  invoices: "View and download your invoices",
  documents: "View and download documents shared with you",
};
type RecordSection = keyof typeof descriptions;
export function PortalRecords({ section }: { section: RecordSection }) {
  const item = portalNavigation.find(item => item.slug === section);
  if (!item) return null;
  const Icon = item.icon;
  return <div className="max-w-5xl space-y-4">
    <PageHeader title={item.label} description={descriptions[section]} breadcrumbs={["Portal", item.label]} icon={<Icon className="size-4" />} />
    <PortalUnavailablePanel title={item.label} icon={<Icon className="size-6" />}>
      <div className="flex flex-wrap gap-2 border-b border-border p-3">
        <div className="relative min-w-0 flex-1"><Search className="absolute left-3 top-2.5 size-4 text-muted-foreground"/><input disabled aria-label={`Search ${item.label.toLowerCase()}`} placeholder={`Search ${item.label.toLowerCase()}…`} className={`${compactField} w-full pl-9 disabled:opacity-60`} /></div>
        {(section === "work-orders" || section === "invoices") && <select disabled aria-label="Status" className={`${compactField} disabled:opacity-60`}><option>All Statuses</option></select>}
      </div>
    </PortalUnavailablePanel>
  </div>;
}
