"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function createJob(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const organizationId = String(formData.get("organizationId") ?? "");
  if (!title || title.length > 150 || !description || description.length > 10000 || !organizationId) redirect("/dashboard/jobs/new?error=invalid");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { error } = await supabase.from("jobs").insert({ organization_id: organizationId, title, description });
  if (error) redirect("/dashboard/jobs/new?error=create_failed");
  revalidatePath("/dashboard/jobs");
  redirect("/dashboard/jobs");
}

export async function updateJob(jobId: string, formData: FormData) {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jobId)) redirect("/dashboard/jobs");
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const status = String(formData.get("status") ?? "");
  if (!title || title.length > 150 || !description || description.length > 10000 || !["draft", "open", "closed"].includes(status)) redirect(`/dashboard/jobs/${jobId}?error=invalid`);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data, error } = await supabase.from("jobs").update({ title, description, status }).eq("id", jobId).select("id").maybeSingle();
  if (error || !data) redirect(`/dashboard/jobs/${jobId}?error=update_failed`);
  revalidatePath("/dashboard/jobs");
  revalidatePath(`/dashboard/jobs/${jobId}`);
  redirect(`/dashboard/jobs/${jobId}?saved=1`);
}
