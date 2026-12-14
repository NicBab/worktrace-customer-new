import { AuthShell } from "@/features/auth/components/AuthShell";
import { LoginForm } from "@/features/auth/components/LoginForm";
export default function Page() {
 return <AuthShell title="Welcome back" subtitle="Sign in to your customer portal" footer="New customers must use the invitation sent by their administrator."><LoginForm /></AuthShell>;
}
