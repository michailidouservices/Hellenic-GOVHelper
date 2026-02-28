import { createClient } from "./client";
import type {
  BarAssociation,
  LawyerProfile,
  LawyerProfileCreate,
  LawyerSearchParams,
  LawyerSearchResult,
} from "@/types";

// --- Bar Association Service ---

export async function listBarAssociations(): Promise<BarAssociation[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("bar_associations")
    .select("*")
    .order("name_el");

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getBarAssociation(id: string): Promise<BarAssociation> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("bar_associations")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// --- Lawyer Profile Service ---

export async function searchLawyers(
  params: LawyerSearchParams
): Promise<LawyerSearchResult> {
  const supabase = createClient();
  const page = params.page ?? 1;
  const pageSize = params.page_size ?? 20;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from("lawyer_profiles")
    .select("*, bar_associations!inner(name_el, name_en)", { count: "exact" })
    .eq("is_published", true);

  if (params.practice_area) {
    query = query.contains("practice_areas", [params.practice_area]);
  }

  if (params.language) {
    query = query.contains("languages", [params.language]);
  }

  if (params.city) {
    query = query.ilike("city", `%${params.city}%`);
  }

  if (params.bar_association_id) {
    query = query.eq("bar_association_id", params.bar_association_id);
  }

  if (params.query) {
    const q = params.query;
    query = query.or(
      `full_name.ilike.%${q}%,profile_text.ilike.%${q}%,city.ilike.%${q}%`
    );
  }

  query = query.order("full_name").range(from, to);

  const { data, count, error } = await query;

  if (error) throw new Error(error.message);

  const results: LawyerProfile[] = (data ?? []).map((row) => ({
    ...row,
    bar_association_name: (row.bar_associations as { name_el: string })?.name_el,
  }));

  const total = count ?? 0;

  return {
    results,
    total,
    page,
    page_size: pageSize,
    total_pages: Math.ceil(total / pageSize),
  };
}

export async function getLawyerProfile(
  id: string
): Promise<LawyerProfile | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("lawyer_profiles")
    .select("*, bar_associations(name_el, name_en)")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null;
    throw new Error(error.message);
  }

  return {
    ...data,
    bar_association_name: (data.bar_associations as { name_el: string })
      ?.name_el,
  };
}

export async function getMyLawyerProfile(): Promise<LawyerProfile | null> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("lawyer_profiles")
    .select("*, bar_associations(name_el, name_en)")
    .eq("user_id", user.id)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null;
    throw new Error(error.message);
  }

  return {
    ...data,
    bar_association_name: (data.bar_associations as { name_el: string })
      ?.name_el,
  };
}

export async function createLawyerProfile(
  profileData: LawyerProfileCreate
): Promise<LawyerProfile> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { gdpr_consent, ...rest } = profileData;

  const { data, error } = await supabase
    .from("lawyer_profiles")
    .insert({
      ...rest,
      user_id: user.id,
      gdpr_consent_at: gdpr_consent ? new Date().toISOString() : null,
    })
    .select("*, bar_associations(name_el, name_en)")
    .single();

  if (error) throw new Error(error.message);

  return {
    ...data,
    bar_association_name: (data.bar_associations as { name_el: string })
      ?.name_el,
  };
}

export async function updateLawyerProfile(
  profileData: Partial<LawyerProfileCreate>
): Promise<LawyerProfile> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { gdpr_consent, ...rest } = profileData;

  const { data, error } = await supabase
    .from("lawyer_profiles")
    .update(rest)
    .eq("user_id", user.id)
    .select("*, bar_associations(name_el, name_en)")
    .single();

  if (error) throw new Error(error.message);

  return {
    ...data,
    bar_association_name: (data.bar_associations as { name_el: string })
      ?.name_el,
  };
}

export async function deleteLawyerProfile(): Promise<void> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase
    .from("lawyer_profiles")
    .delete()
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);
}
