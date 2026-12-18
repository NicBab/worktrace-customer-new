import { SecurityPanel } from "@/features/account-security/SecurityPanel";
export default function Page() {
  return (
    <div className="max-w-3xl space-y-4">
      <h1 className="text-xl font-semibold">Account Security</h1>
      <SecurityPanel />
    </div>
  );
}
