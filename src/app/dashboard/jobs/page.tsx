import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function JobsPage() {
  const supabase = await createClient();
  const { data: jobs, error } = await supabase.from("jobs").select("id, organization_id, title, description, status, created_at").order("created_at", { ascending: false });
  if (error) throw new Error("Unable to load job openings");
  const { data: organizations, error: organizationsError } = await supabase.from("organizations").select("id, name");
  if (organizationsError) throw new Error("Unable to load organizations");
  const organizationNames = new Map(organizations.map((organization) => [organization.id, organization.name]));
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-12">
      <header className="flex flex-wrap items-end justify-between gap-5 border-b border-slate-200 pb-8">
        <div><p className="text-sm font-semibold uppercase tracking-widest text-blue-700">Recruitment workspace</p><h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Job openings</h1><p className="mt-4 text-slate-600">Keep track of your recruitment opportunities.</p></div>
        <Link href="/dashboard/jobs/new" className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Create job opening</Link>
      </header>
      {jobs.length === 0 ? (
        <section className="mt-10 rounded-2xl border border-blue-100 bg-white px-6 py-16 text-center shadow-sm"><h2 className="text-lg font-semibold">No job openings yet</h2><p className="mt-2 text-slate-600">Create your first job opening to get started.</p></section>
      ) : (
        <ul className="mt-8 space-y-4">{jobs.map((job) => (
          <li key={job.id} className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3"><h2 className="text-lg font-semibold"><Link href={`/dashboard/jobs/${job.id}`} className="hover:text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">{job.title}</Link></h2><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">{job.status}</span></div>
            <p className="mt-2 text-sm text-slate-500">{organizationNames.get(job.organization_id)}</p><p className="mt-3 whitespace-pre-wrap text-slate-600">{job.description}</p>
          </li>
        ))}</ul>
      )}
    </div>
  );
}

