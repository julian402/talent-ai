import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateJob } from "../actions";

export default async function JobPage({ params, searchParams }: { params: Promise<{ jobId: string }>; searchParams: Promise<{ error?: string; saved?: string }> }) {
  const { jobId } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jobId)) notFound();
  const supabase = await createClient();
  const { data: job, error } = await supabase.from("jobs").select("id, title, description, status").eq("id", jobId).maybeSingle();
  if (error) throw new Error("Unable to load job opening");
  if (!job) notFound();
  const query = await searchParams;
  return (
    <div className="mx-auto max-w-3xl px-6 py-10 sm:px-10 sm:py-12">
      <Link href="/dashboard/jobs" className="text-sm font-semibold text-blue-700 hover:underline">Back to job openings</Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">Edit job opening</h1>
      <p className="mt-3 text-slate-600">Update the details and manage the status of this opening.</p>
      {query.error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">Unable to save changes. Check the details and try again.</p>}
      {query.saved && !query.error && <p role="status" className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-800">Changes saved.</p>}
      <form action={updateJob.bind(null, job.id)} className="mt-8 space-y-6 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
        <div><label htmlFor="title" className="block text-sm font-semibold">Job title</label><input id="title" name="title" required maxLength={150} defaultValue={job.title} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-2 focus:outline-blue-700" /></div>
        <div><label htmlFor="description" className="block text-sm font-semibold">Description</label><textarea id="description" name="description" required maxLength={10000} rows={8} defaultValue={job.description} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-2 focus:outline-blue-700" /></div>
        <div><label htmlFor="status" className="block text-sm font-semibold">Status</label><select id="status" name="status" defaultValue={job.status} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 focus:outline-2 focus:outline-blue-700"><option value="draft">Draft</option><option value="open">Open</option><option value="closed">Closed</option></select></div>
        <button className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Save changes</button>
      </form>
    </div>
  );
}
