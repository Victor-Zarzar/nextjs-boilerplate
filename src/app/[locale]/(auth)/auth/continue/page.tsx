import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/guard";

export default async function ContinuePage() {
  const session = await requireSession();
  redirect(session.user.isAdmin ? "/admin" : "/dashboard");
}
