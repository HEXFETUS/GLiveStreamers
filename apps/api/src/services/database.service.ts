import { getSupabaseAdmin, isSupabaseConfigured } from "../lib/supabase.js"

export async function getDatabaseStatus() {
  if (!isSupabaseConfigured()) {
    return {
      provider: "supabase-postgresql",
      configured: false,
      connected: false,
      error: "Supabase environment variables are missing",
    }
  }

  const { data, error } = await getSupabaseAdmin().rpc("check_database_health")

  return {
    provider: "supabase-postgresql",
    configured: true,
    connected: !error && data === true,
    error: error?.message,
  }
}
