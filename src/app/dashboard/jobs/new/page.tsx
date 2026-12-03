import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { createJob } from "../actions";

export default async function NewJobPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const supabase = await createClient();
  const { data: organizations, error } = await supabase.from("organizations").select("id, name").order("name");
  if (error) throw new Error("Unable to load organizations");
  const params = await searchParams;
  return (
    <div className="mx-auto max-w-3xl px-6 py-10 sm:px-10 sm:py-12">
      <Link href="/dashboard/jobs" className="text-sm font-semibold text-blue-700 hover:underline">← Back to job openings</Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">Create job opening</h1><p className="mt-3 text-slate-600">Add the basic details. New openings start as drafts.</p>
      {params.error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">Unable to create the job opening. Check the details and try again.</p>}
      <form action={createJob} className="mt-8 space-y-6 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
        <div><label htmlFor="organizationId" className="block text-sm font-semibold">Organization</label><select id="organizationId" name="organizationId" required defaultValue={organizations.length === 1 ? organizations[0].id : ""} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 focus:outline-2 focus:outline-blue-700">{organizations.length !== 1 && <option value="" disabled>Select an organization</option>}{organizations.map((org) => <option key={org.id} value={org.id}>{org.name}</option>)}</select></div>
        <div><label htmlFor="title" className="block text-sm font-semibold">Job title</label><input id="title" name="title" required maxLength={150} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-2 focus:outline-blue-700" /></div>
        <div><label htmlFor="description" className="block text-sm font-semibold">Description</label><textarea id="description" name="description" required maxLength={10000} rows={8} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-2 focus:outline-blue-700" /></div>
        <button className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Create draft</button>
      </form>
    </div>
  );
}
