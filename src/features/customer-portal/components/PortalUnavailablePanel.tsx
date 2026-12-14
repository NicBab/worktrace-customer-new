import type { ReactNode } from "react";
import { SectionCard } from "@/components/ui/WorkspaceTable";
export function PortalUnavailablePanel({ title, icon, children }: { title: string; icon: ReactNode; children?: ReactNode }) {
  return <SectionCard title={title}>
    {children}
    <div className="flex flex-col items-center gap-2 p-8 text-center text-sm text-muted-foreground">
      {icon}<p>Business data is not connected yet.</p>
    </div>
  </SectionCard>;
}
