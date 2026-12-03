import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "../auth-actions";
import { createOrganization } from "./actions";

export default async function OnboardingPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: memberships, error } = await supabase.from("memberships").select("organization_id").limit(1);
  if (error) throw new Error("Unable to load memberships");
  if (memberships.length) redirect("/dashboard");
  const params = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12 text-slate-900">
      <div className="w-full max-w-md rounded-2xl border border-blue-100 bg-white p-8 shadow-sm">
        <p className="font-bold text-blue-700">Talent AI</p>
        <h1 className="mt-8 text-3xl font-bold tracking-tight">Create your workspace</h1>
        <p className="mt-2 text-slate-600">Set up an organization to get started.</p>
        {params.error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">Unable to create your workspace. Check the name and try again.</p>}
        <form action={createOrganization} className="mt-6 space-y-5">
          <div><label htmlFor="name" className="block text-sm font-medium">Organization name</label><input id="name" name="name" required maxLength={200} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-2 focus:outline-blue-700" /></div>
          <button className="w-full rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Create workspace</button>
        </form>
        <form action={signOut} className="mt-6"><button className="text-sm font-semibold text-blue-700 hover:underline">Sign out</button></form>
      </div>
    </main>
  );
}
