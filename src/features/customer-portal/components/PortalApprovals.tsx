import { CheckSquare, FileText } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { PortalUnavailablePanel } from "./PortalUnavailablePanel";
export function PortalApprovals() {
  return <div className="max-w-5xl space-y-4">
    <PageHeader title="Approvals" description="Review and approve pending estimates and change orders" breadcrumbs={["Portal", "Approvals"]} icon={<CheckSquare className="size-4"/>}/>
    <PortalUnavailablePanel title="Pending Estimates" icon={<FileText className="size-6"/>}/>
    <PortalUnavailablePanel title="Pending Change Orders" icon={<FileText className="size-6"/>}/>
  </div>;
}
