"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createOrganization(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name || name.length > 200) redirect("/onboarding?error=invalid_name");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { error } = await supabase.rpc("create_organization", { organization_name: name });
  if (error) redirect("/onboarding?error=create_failed");
  redirect("/dashboard");
}
