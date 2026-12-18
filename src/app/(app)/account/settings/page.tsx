import { redirect } from "next/navigation";
export default function Page() {
  redirect("/portal/profile?tab=appearance");
}
