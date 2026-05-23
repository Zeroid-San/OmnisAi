import { cookies } from "next/headers";
import { createServerComponentSupabaseClient } from "@supabase/auth-helpers-nextjs";

interface CurrentUserOptions {
  includeRole?: boolean;
}

export async function getCurrentUser({ includeRole = false }: CurrentUserOptions = {}) {
  const supabase = createServerComponentSupabaseClient({ cookies });
  const {
    data: { session }
  } = await supabase.auth.getSession();

  if (!session?.user) {
    return null;
  }

  const selectFields = includeRole ? "id, username, avatar_url, role" : "id, username, avatar_url";
  const { data: profile } = await supabase
    .from("profiles")
    .select(selectFields)
    .eq("id", session.user.id)
    .single();

  return profile;
}
