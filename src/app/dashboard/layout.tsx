import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "../auth-actions";
import type { ReactNode } from "react";
import { DashboardNavigation } from "./navigation";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: memberships, error } = await supabase.from("memberships").select("organization_id").limit(1);
  if (error) throw new Error("Unable to load memberships");
  if (!memberships.length) redirect("/onboarding");
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:flex">
      <aside className="border-b border-slate-200 bg-white px-5 py-6 md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col md:border-r md:border-b-0 md:px-6">
        <Link href="/" className="w-fit rounded text-xl font-bold tracking-tight text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
          Talent AI
        </Link>
        <p className="mt-1 text-sm text-slate-500">Recruitment workspace</p>
        <DashboardNavigation />
        <form action={signOut} className="mt-8 md:mt-auto"><button className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Sign out</button></form>
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
