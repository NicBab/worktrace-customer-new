"use client";
import { useState } from "react";
import { FolderOpen, FileText, ShieldCheck } from "lucide-react";
import { PortalRecords } from "./PortalRecords";
import { PortalUnavailablePanel } from "./PortalUnavailablePanel";
const tabs = [{ id: "documents", label: "Documents", icon: FolderOpen }, { id: "labor", label: "Daily Labor Reports", icon: FileText }, { id: "safety", label: "Job Safety Reports", icon: ShieldCheck }] as const;
export function PortalDocuments() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("documents");
  return <div className="max-w-5xl space-y-4">
    <div className="flex flex-wrap gap-2 border-b border-border pb-3">{tabs.map(({id,label,icon: Icon}) => <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)} className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm ${tab === id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent"}`}><Icon className="size-4" />{label}</button>)}</div>
    {tab === "documents" ? <PortalRecords section="documents" /> : <PortalUnavailablePanel title={tab === "labor" ? "Daily Labor Reports" : "Job Safety Reports"} icon={tab === "labor" ? <FileText className="size-6"/> : <ShieldCheck className="size-6"/>} />}
  </div>;
}
