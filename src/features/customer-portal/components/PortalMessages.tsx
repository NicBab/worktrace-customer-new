import { MessageSquare, Send } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import { PortalUnavailablePanel } from "./PortalUnavailablePanel";
export function PortalMessages() {
  return <div className="max-w-3xl space-y-4">
    <PageHeader title="Messages" description="Communicate with your service team" breadcrumbs={["Portal", "Messages"]} icon={<MessageSquare className="size-4"/>}/>
    <PortalUnavailablePanel title="Conversation" icon={<MessageSquare className="size-6"/>}/>
    <SectionCard title="Send a Message"><div className="flex flex-wrap items-end gap-2 p-4"><textarea disabled aria-label="Message" placeholder="Type your message…" rows={3} className="min-w-0 flex-1 rounded-md border border-input bg-background p-3 text-sm opacity-60"/><button disabled className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground opacity-50"><Send className="size-4"/>Send</button></div></SectionCard>
  </div>;
}
